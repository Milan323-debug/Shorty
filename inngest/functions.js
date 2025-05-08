import axios from "axios";
import { inngest } from "./client";
import { createClient } from "@deepgram/sdk";
import { generateImageScript } from "@/configs/AiModel";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api"; // Add missing import
import {getServices, renderMediaOnCloudrun} from '@remotion/cloudrun/client';

const ImagePromptScript = `Generate Image prompt of {style} stylewith all dwtails for each scene for 30 second video : script: {script}
- Juast Give Specifing image prompt depends on the story line
- Do not include camera angle image prompt
- Follow the Following schema and return the JSON data (MAX 4-5 images)
- [
{
       imagePrompt:'',
       sceneContent:'<Script content>',
}
]`

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { message: `Hello ${event.data.email}!` };
  },
);

const BASE_URL = 'https://aigurulab.tech';
export const GenarateVideoData = inngest.createFunction(
  { id: "generate-video-data" },
  { event: "generate-video-data" },
  async ({ event, step }) => {
      const {
        recordId,
        script,
        voice,
        title,
        topic,
        videoStyle,
        caption,
      } = event.data.formData;

      const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL);

      try {
          // Set initial processing status
          await convex.mutation(api.videoData.UpdateVideoRecord, {
              recordId: recordId,
              status: 'processing'
          });

          if (!script || !voice) {
              throw new Error("Missing required fields: script or voice");
          }

          // Generate Audio File MP3
          const GenerateAudioFile = await step.run(
              "GenerateAudioFile",
              async () => {
                  try {
                      const API_KEY = process.env.NEXT_PUBLIC_AIGURULAB_API_KEY;
                      if (!API_KEY) {
                          throw new Error("API key is not configured");
                      }

                      const result = await axios.post(
                          `${BASE_URL}/api/text-to-speech`,
                          {
                              input: script,
                              voice: voice
                          },
                          {
                              headers: {
                                  'x-api-key': API_KEY,
                                  'Content-Type': 'application/json'
                              },
                              timeout: 30000
                          }
                      );

                      if (!result.data || !result.data.audio) {
                          throw new Error("Invalid response from text-to-speech API");
                      }

                      return result.data.audio;
                  } catch (error) {
                      console.error("Audio generation error:", error);
                      throw error;
                  }
              }
          );

          // Generate Captions
          const GenerateCaptions = await step.run(
            "GenerateCaptions",
            async () => {
              try {
                const deepgram = createClient(process.env.NEXT_PUBLIC_DEEPGRAM_API_KEY);
                const {result, error} = await deepgram.listen.prerecorded.transcribeUrl(
                  {
                    url: GenerateAudioFile,
                  },
                  {
                    model: "nova-3"
                  }
                );
                return result.results?.channels[0]?.alternatives[0]?.words || [];
              } catch (error) {
                console.error("Caption generation failed:", error);
                throw error;
              }
            }
          );

          // Generate Image Prompt from Script
          const GenerateImagePrompt = await step.run(
            "GenerateImagePrompt",
            async () => {
              const FINAL_PROMPT = ImagePromptScript.replace("{script}", script)
              .replace("{style}", videoStyle);
              const result = await generateImageScript.sendMessage(FINAL_PROMPT);
              const response = JSON.parse(result.response.text());
              return response;
            }
          );

          // Generate Image using AI
          const GenerateImages = await step.run(
            "GenerateImages",
            async () => {
              let images = [];
              // Process images sequentially instead of in parallel
              for (const element of GenerateImagePrompt) {
                try {
                  // Add a small delay between requests
                  await new Promise(resolve => setTimeout(resolve, 1000));
                  
                  const result = await axios.post(
                    `${BASE_URL}/api/generate-image`,
                    {
                        width: 1024,
                        height: 1024,
                        input: element?.imagePrompt,
                        model: 'sdxl',
                        aspectRatio: "1:1"
                    },
                    {
                        headers: {
                            'x-api-key': process.env.NEXT_PUBLIC_AIGURULAB_API_KEY,
                            'Content-Type': 'application/json',
                        },
                        // Add timeout
                        timeout: 30000
                    }
                  );

                  if (!result.data?.image) {
                    throw new Error('No image data in response');
                  }

                  images.push(result.data.image);
                } catch (error) {
                  console.error('Image generation error:', {
                    status: error.response?.status,
                    data: error.response?.data,
                    message: error.message
                  });
                  
                  if (error.response?.status === 500) {
                    throw new Error('Image generation service temporarily unavailable. Please try again later.');
                  }
                  
                  throw new Error(`Failed to generate image: ${error.response?.data?.message || error.message}`);
                }
              }
              return images;
            }
          );

          // Mark as completed as soon as we have images and save data
          await convex.mutation(api.videoData.UpdateVideoRecord, {
            recordId: recordId,
            audioUrl: GenerateAudioFile,
            images: JSON.stringify(GenerateImages || []),
            captionJson: JSON.stringify(GenerateCaptions || []),
            caption: caption,
            status: 'completed' // Mark as completed here
          });

          // Start video rendering in background
          try {
              const services = await getServices({
                  region: 'us-east1',
                  compatibleOnly: true,
              });
              
              if (!services || services.length === 0) {
                  console.error('No compatible Cloud Run services found');
                  return;
              }

              const serviceName = services[0].serviceName;
              const serveUrl = process.env.GCP_SERVE_URL;

              if (!serveUrl) {
                  console.error('GCP_SERVE_URL environment variable is not configured');
                  return;
              }

              const result = await renderMediaOnCloudrun({
                  serviceName,
                  region: 'us-east1',
                  serveUrl,
                  composition: "ShortyVideo",
                  inputProps: {
                      videoData: {
                          audioUrl: GenerateAudioFile,
                          captionJson: GenerateCaptions,
                          images: GenerateImages,
                          caption
                      }
                  },
                  fps: 30,
                  height: 1280,
                  width: 720,
                  imageFormat: 'jpeg',
                  codec: "h264",
                  chromiumOptions: {
                      puppeteerTimeout: 120000,
                      gl: 'angle'
                  },
                  timeoutInMilliseconds: 300000,
                  verbose: true
              });

              if (result.type === 'success') {
                  const downloadUrl = result.bucketUrl || result.publicUrl;
                  // Update only the download URL, keep completed status
                  await convex.mutation(api.videoData.UpdateVideoRecord, {
                      recordId: recordId,
                      downloadUrl: downloadUrl
                  });
              }
          } catch (error) {
              console.error('Video render error:', error);
              // Don't change the completed status on render error
          }

          return { status: 'success' };
      } catch (error) {
          console.error("Video generation failed:", error);
          
          // Update status to error with error message
          await convex.mutation(api.videoData.UpdateVideoRecord, {
              recordId: recordId,
              status: 'error',
              errorMessage: error.message || 'Unknown error occurred'
          });
          
          throw error;
      }
  }
);



