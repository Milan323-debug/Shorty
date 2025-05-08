"use client";
import React, { useState } from "react";
import Topic from "./_components/Topic";
import VideoStyle from "./_components/VideoStyle";
import Voice from "./_components/Voice";
import Captions from "./_components/Captions";
import { Button } from "@/components/ui/button";
import { WandSparkles, Loader2Icon, User } from "lucide-react";
import Preview from "./_components/Preview";
import axios from "axios";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAuthContext } from "@/app/provider";

const CreateNewVideo = () => {  
  const [formData, setFormData] = useState({
    caption: { // Initialize with default caption style
      name: "YouTuber",
      style: "text-lg sm:text-xl lg:text-2xl xl:text-3xl font-extrabold uppercase tracking-wider drop-shadow-md break-words"
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const CreateInitialVideoRecord = useMutation(api.videoData.CreateVideoData)
  const { user } = useAuthContext();
  
  const GenerateVideo = async () => {
    if(!formData?.topic || !formData?.script || !formData?.videoStyle || !formData?.voice) {
      setError("Please fill all fields");
      return;
    }

    if (!user?.convexId) {
      setError("You must be logged in to create a video");
      return;
    }

    if (!user?.credits || user.credits < 1) {
      setError("Insufficient credits. Please purchase more credits to continue.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // First create the initial record
      const result = await CreateInitialVideoRecord({
        title: formData?.title || "Untitled",
        topic: formData?.topic,
        script: formData?.script,
        videoStyle: formData?.videoStyle,
        voice: formData?.voice,
        uid: user.convexId,
        createdBy: user.email,
        credits: user?.credits,
        captionJson: "[]",  // Initialize empty caption timing data as a string
        caption: formData.caption
      });

      console.log("Video data saved to DB:", result);

      // Send only the necessary fields to generate-video-data
      const videoGenResult = await axios.post('/api/generate-video-data', {
        recordId: result,
        title: formData?.title || "Untitled",
        topic: formData?.topic,
        script: formData?.script,
        videoStyle: formData?.videoStyle,
        voice: formData?.voice,
        caption: formData.caption // Send only the caption style object
      });
      console.log("Video generation initiated:", videoGenResult.data);
    } catch (err) {
      console.error("Error generating video:", err);
      const errorMessage = err.message?.includes("Insufficient credits") 
        ? "Insufficient credits. Please purchase more credits to continue."
        : err.response?.data?.error || "Failed to generate video. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  const onHandleInputChange = (fieldName, fieldValue) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  };

  return (
    <div>
      <h2 className="text-3xl font-bold">Create New Video</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 mt-8 gap-7">
        <div className="col-span-2 p-7 border rounded-xl h-[72vh] overflow-y-auto">
          {/* Topic and Scripts  */}
          <Topic onHandleInputChange={onHandleInputChange}/>
          {/* Video Image Style */}
          <VideoStyle onHandleInputChange={onHandleInputChange}/>
          {/* Voice */}
          <Voice onHandleInputChange={onHandleInputChange}/>
          {/* Captions */}
          <Captions onHandleInputChange={onHandleInputChange}/>
          
          {error && (
            <p className="text-red-500 text-sm mt-2 mb-2">{error}</p>
          )}
          
          <Button 
            className="w-full mt-5"
            onClick={GenerateVideo}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <WandSparkles className="mr-2"/>
                Generate Video
              </>
            )}
          </Button>
        </div>
        <div>
          <Preview formData={formData}/>
        </div>
      </div>
    </div>
  );
};

export default CreateNewVideo;
