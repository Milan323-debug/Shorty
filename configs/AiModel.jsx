const {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
} = require("@google/generative-ai");

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
});

const generationConfig = {
    temperature: 0.7,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "application/json",
};

// Export the initialized chat model
export const generateScript = model.startChat({
    generationConfig,
    history: [
        {
            role: "user",
            parts: [
                {text: "write a 2 different scripts for 30 seconds video on Topic:(AI Innovation),\n => Give me response in json format and follow schema\n {\n    script:[\n        {\n        content:\"\n    },\n    ],\n }"},
            ],
        },
        {
            role: "model",
            parts: [
                {text: "```json\n{\n    \"script\": [\n        {\n            \"content\": [\n                {\n                    \"time\": \"0-5\",\n                    \"visual\": \"Fast montage of futuristic cityscapes, robots working, data streams flowing.\",\n                    \"audio\": \"Upbeat, futuristic music intro.\",\n                    \"voiceover\": \"The world is changing. Faster than ever before.\"\n                },\n                {\n                    \"time\": \"5-15\",\n                    \"visual\": \"Close-up of a doctor using AI to diagnose a patient; an engineer designing a bridge with AI assistance.\",\n                    \"audio\": \"Music continues, slightly intensifying.\",\n                    \"voiceover\": \"AI is driving innovation in every field. From healthcare to engineering...\"\n                },\n                {\n                    \"time\": \"15-25\",\n                    \"visual\": \"AI-powered robots working in a warehouse, self-driving cars navigating a city.\",\n                    \"audio\": \"Music reaches its peak.\",\n                    \"voiceover\": \"...to logistics and transportation. AI is reshaping our reality.\"\n                },\n                {\n                    \"time\": \"25-30\",\n                    \"visual\": \"A human hand interacts with a holographic interface, displaying the company logo and website.\",\n                    \"audio\": \"Music fades slightly, becoming more hopeful and inspiring.\",\n                    \"voiceover\": \"Discover the future, today. [Company Name]. Where innovation meets intelligence. Visit us at [website address].\"\n                }\n            ]\n        },\n        {\n            \"content\": [\n                {\n                    \"time\": \"0-5\",\n                    \"visual\": \"Animated graphic of neural network expanding and connecting.\",\n                    \"audio\": \"Intriguing, technological sound effect.\",\n                    \"voiceover\": \"What if we could solve humanity's biggest challenges faster?\"\n                },\n                {\n                    \"time\": \"5-15\",\n                    \"visual\": \"Images of climate change solutions, disease research, and sustainable energy initiatives powered by AI.\",\n                    \"audio\": \"Music starts: A hopeful, inspiring orchestral piece.\",\n                    \"voiceover\": \"AI innovation is empowering us to fight climate change, cure diseases, and create a more sustainable future.\"\n                },\n                {\n                    \"time\": \"15-25\",\n                    \"visual\": \"Shot of diverse team of researchers working collaboratively, using AI tools.\",\n                    \"audio\": \"Music builds, becoming more powerful.\",\n                    \"voiceover\": \"At [Company Name], we're harnessing the power of AI to build a better tomorrow, together.\"\n                },\n                {\n                    \"time\": \"25-30\",\n                    \"visual\": \"Company logo and tagline displayed prominently with clean, modern design.\",\n                    \"audio\": \"Music swells to a positive and conclusive end. A short sound logo is played.\",\n                    \"voiceover\": \"[Company Name]. Innovating for a brighter future. [website address]\"\n                }\n            ]\n        }\n    ]\n}\n```"},
            ],
        }
    ],
});

export const generateImageScript = model.startChat({
      generationConfig,
      history: [
        {
          role: "user",
          parts: [
            {text: "Generate Image prompt of Cinematic style with all details for each scene for 30 second video: script: Rosa Parks refused to give up her seat on a bus in 1955. Her quiet act of defiance sparked the Montgomery Bus Boycott and ignited a movement that changed the course of history. In that moment, one woman’s courage inspired thousands to rise, to march, and to demand justice. She sat down so others could stand up—and her legacy still moves the world forward today.\nJust Give Specifying image prompt depends on the story line\nDo not include camera angle image prompt\nFollow the Following schema and return the JSON data (MAX 4-5 images)\n[\n{\nimagePrompt:'',\nsceneContent:'<Script content>',\n}\n]\nGenarate only the Json format"},
          ],
        },
        {
          role: "model",
          parts: [
            {text: "```json\n[\n  {\n    \"imagePrompt\": \"Cinematic still of a crowded bus interior in 1955 Montgomery, Alabama. Rosa Parks, a Black woman with a determined expression, sits calmly in a seat near the front. White passengers stand nearby, looking on with varying expressions of annoyance and disapproval. Soft, natural lighting with a slightly desaturated color palette.\",\n    \"sceneContent\": \"Rosa Parks refused to give up her seat on a bus in 1955.\"\n  },\n  {\n    \"imagePrompt\": \"Wide, cinematic shot of the bus pulling to a stop. A white police officer stands in the aisle, gesturing towards Rosa Parks. Her face is resolute and dignified. The other passengers are blurred in the background, creating a sense of tension and focus on Rosa. Use shallow depth of field. The color palette is muted, emphasizing the historical context.\",\n    \"sceneContent\": \"Her quiet act of defiance sparked the Montgomery Bus Boycott and ignited a movement that changed the course of history.\"\n  },\n  {\n    \"imagePrompt\": \"Epic, cinematic shot of thousands of African Americans marching peacefully down a street in Montgomery. They carry signs demanding equal rights. The image is filled with a sense of hope and determination. Bright, slightly warm lighting with long shadows to emphasize the scale of the crowd. The composition is symmetrical and powerful.\",\n    \"sceneContent\": \"In that moment, one woman’s courage inspired thousands to rise, to march, and to demand justice.\"\n  },\n  {\n    \"imagePrompt\": \"Close-up, cinematic portrait of Rosa Parks, aged but still possessing a strong and inspiring gaze. She looks directly at the viewer. Her face is etched with lines of wisdom and experience. Soft, diffused lighting with a warm color palette. Focus on her eyes and her quiet strength.\",\n    \"sceneContent\": \"She sat down so others could stand up—and her legacy still moves the world forward today.\"\n  }\n]\n```\n"},
          ],
        },
      ],
});
