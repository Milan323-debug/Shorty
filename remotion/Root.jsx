import React from 'react';
import { Composition } from 'remotion';
import RemotionComposition from './../app/_components/RemotionComposition';

export const RemotionRoot = () => {
  const calculateDurationInFrames = (captions) => {
    try {
      return Number(((captions?.[captions.length - 1]?.end * 30) || 30 * 30).toFixed(0));
    } catch (error) {
      console.error('Error calculating duration:', error);
      return 30 * 30; // Default 30 seconds
    }
  };

  // Initial duration will be calculated inside RemotionComposition 
  // based on actual captions
  return (
    <>
      <Composition
        id="ShortyVideo"
        component={RemotionComposition}
        durationInFrames={calculateDurationInFrames([])}
        fps={30}
        width={720}
        height={1280}
        defaultProps={{
          videoData: {
            audioUrl: '',
            captionJson: [],
            images: []
          }
        }}
      />
    </>
  );
};