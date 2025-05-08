"use client"
import React from "react";
import { Player } from "@remotion/player";
import RemotionComposition from "@/app/_components/RemotionComposition";

const RemotionPlayer = ({ videoData }) => {
  if (!videoData) {
    return <div className="w-full h-[70vh] flex items-center justify-center">Loading...</div>;
  }

  const parseVideoData = (data, key) => {
    try {
      if (!data[key]) return [];
      
      // If it's already an array, return it
      if (Array.isArray(data[key])) return data[key];
      
      // If it's an object, stringify it first
      const jsonString = typeof data[key] === 'object' 
        ? JSON.stringify(data[key])
        : data[key];
        
      // Now parse the string
      return JSON.parse(jsonString);
    } catch (e) {
      console.error(`Error parsing ${key}:`, e);
      return [];
    }
  };

  const captions = parseVideoData(videoData, 'captionJson');
  const images = parseVideoData(videoData, 'images');
  
  const calculateDurationInFrames = () => {
    try {
      return Number(((captions?.[captions.length - 1]?.end * 30) || 30 * 30).toFixed(0));
    } catch (error) {
      console.error('Error calculating duration:', error);
      return 30 * 30; // Default 30 seconds
    }
  };

  const calculatedDuration = calculateDurationInFrames();

  // Prepare video data with properly parsed arrays
  const processedVideoData = {
    ...videoData,
    captionJson: captions,
    images: images
  };

  return (
    <div className="h-full w-full flex items-center justify-center">
      <div className="w-auto h-full relative">
        <Player
          component={RemotionComposition}
          durationInFrames={calculatedDuration}
          compositionWidth={720}
          compositionHeight={1280}
          fps={30}
          controls
          style={{
            height: '100%',
            width: 'auto',
            maxWidth: '100%',
            aspectRatio: '9/16',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
          inputProps={{
            videoData: processedVideoData
          }}
        />
      </div>
    </div>
  );
};

export default RemotionPlayer;
