"use client"
import React from 'react'
import { AbsoluteFill, Audio, Img, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';

function RemotionComposition({ videoData }) {
  // Immediate validation with default empty structure
  const defaultData = {
    audioUrl: '',
    captionJson: [],
    images: [],
    caption: { style: '' }
  };

  // If no videoData, use defaults instead of returning null
  const data = videoData || defaultData;

  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Parse data with better error handling
  const parsedCaptions = (() => {
    try {
      if (Array.isArray(data.captionJson)) return data.captionJson;
      return typeof data.captionJson === 'string' 
        ? JSON.parse(data.captionJson) 
        : [];
    } catch (e) {
      console.error('Error parsing captions:', e);
      return [];
    }
  })();

  const parsedImages = (() => {
    try {
      if (Array.isArray(data.images)) return data.images;
      return typeof data.images === 'string'
        ? JSON.parse(data.images)
        : [];
    } catch (e) {
      console.error('Error parsing images:', e);
      return [];
    }
  })();

  const calculateDurationInFrames = () => {
    try {
      return Number(((parsedCaptions?.[parsedCaptions.length - 1]?.end * fps) || 30 * fps).toFixed(0));
    } catch (error) {
      console.error('Error calculating duration:', error);
      return 30 * fps; // Default 30 seconds
    }
  };

  const totalDuration = calculateDurationInFrames();
  const imagesCount = parsedImages.length || 1;
  // Calculate equal duration for each image
  const imageDuration = Math.floor(totalDuration / imagesCount);

  const getCurrentCaption = () => {
    const currentTime = frame / fps;
    return parsedCaptions?.find(
      (item) => currentTime >= item.start && currentTime < item.end
    )?.word || '';
  };

  const getCaptionStyles = (styleName) => {
    const styleMap = {
      'YouTuber': {
        fontSize: '52px',
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
      },
      'Neon Fire': {
        fontSize: '52px',
        fontWeight: '700',
        textTransform: 'uppercase',
        background: 'linear-gradient(to right, #f97316, #ef4444, #ec4899)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textShadow: '0 0 10px rgba(239, 68, 68, 0.5)',
      },
      'Cyberpunk': {
        fontSize: '52px',
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        background: 'linear-gradient(to right, #22d3ee, #9333ea)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        borderBottom: '4px solid #22d3ee',
      },
      'Retro Wave': {
        fontSize: '52px',
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: '0.15em',
        background: 'linear-gradient(to right, #ec4899, #9333ea, #6366f1)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      },
      'Matrix': {
        fontSize: '52px',
        fontWeight: '500',
        fontFamily: 'monospace',
        color: '#22c55e',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        border: '1px solid #22c55e',
        padding: '4px 8px',
        boxShadow: '0 0 10px #22c55e',
      },
      'Ethereal': {
        fontSize: '52px',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        background: 'linear-gradient(to right, #93c5fd, #a78bfa, #f9a8d4)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      },
      'Tech Minimal': {
        fontSize: '52px',
        fontWeight: '300',
        color: '#e5e7eb',
        textTransform: 'uppercase',
        letterSpacing: '0.15em',
        border: '1px solid rgba(107, 114, 128, 0.3)',
        padding: '4px 12px',
        borderRadius: '2px',
      }
    };

    return styleMap[styleName] || styleMap['YouTuber']; // Default to YouTuber style if not found
  };

  // If no images available, show a placeholder background instead of error
  if (!parsedImages.length) {
    return (
      <AbsoluteFill style={{ 
        background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '80px'
      }}>
        <h1 style={{
          color: '#ffffff',
          fontSize: '48px',
          textAlign: 'center',
          margin: '0 20px'
        }}>
          Processing Video...
        </h1>
        <p style={{
          color: '#888888',
          fontSize: '24px',
          textAlign: 'center',
          margin: '0 20px'
        }}>
          Please wait while we generate your content
        </p>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      {parsedImages.map((image, index) => {
        const startFrame = index * imageDuration;
        // Last image gets any remaining frames to ensure total duration is covered
        const duration = index === parsedImages.length - 1 
          ? totalDuration - (imageDuration * (parsedImages.length - 1))
          : imageDuration;
        
        const scale = interpolate(
          frame,
          [startFrame, startFrame + duration/2, startFrame + duration],
          [1, 1.1, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          }
        );

        return (
          <Sequence key={`image-${index}`} from={startFrame} durationInFrames={duration}>
            <AbsoluteFill>
              <Img 
                src={image} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  transform: `scale(${scale})`
                }} 
              />
            </AbsoluteFill>
          </Sequence>
        );
      })}

      <AbsoluteFill style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 0 180px 0',
        zIndex: 10,
      }}>
        <div style={{
          backgroundColor: 'rgba(0,0,0,0.35)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          borderRadius: '12px',
          padding: '2px',
          margin: '0 20px',
          maxWidth: '95%',
          width: 'auto',
          alignSelf: 'center',
        }}>
          <div style={{
            maxWidth: '100%',
            overflow: 'hidden',
            padding: '0 10px',
          }}>
            <h2 
              style={{
                ...getCaptionStyles(data?.caption?.name),
                display: 'inline-block',
                padding: '8px 10px',
                margin: 0,
                textAlign: 'center',
                opacity: interpolate(
                  frame % 30,
                  [0, 15, 30],
                  [1, 0.95, 1]
                ),
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                whiteSpace: 'pre-wrap',
                maxWidth: '100%',
              }}
            >
              {getCurrentCaption()}
            </h2>
          </div>
        </div>
      </AbsoluteFill>
      
      {data?.audioUrl && (
        <Audio src={data.audioUrl} />
      )}
    </AbsoluteFill>
  );
}

export default RemotionComposition