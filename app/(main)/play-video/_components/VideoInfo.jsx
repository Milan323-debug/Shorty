"use client"
import { ArrowLeft } from 'lucide-react';
import React, { useState } from 'react'
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

const VideoInfo = ({videoData}) => {
  const router = useRouter();
  const [downloadError, setDownloadError] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (e) => {
    e.preventDefault();
    setDownloadError(null);
    setIsDownloading(true);

    try {
      // Validate URL
      if (!videoData?.downloadUrl) {
        throw new Error('Download URL not available');
      }

      // Create filename from video title
      const filename = `${videoData?.title || 'video'}-${Date.now()}.mp4`;

      // Use our download API route
      const downloadUrl = `/api/download-video?url=${encodeURIComponent(videoData.downloadUrl)}`;
      const response = await fetch(downloadUrl);
      
      if (!response.ok) {
        throw new Error('Failed to download video');
      }

      // Create a blob from the video data
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download error:', error);
      setDownloadError('Failed to download video. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  // Check if we have images
  const hasImages = (() => {
    try {
      const images = JSON.parse(videoData?.images || '[]');
      return images.length > 0;
    } catch {
      return false;
    }
  })();

  return (
    <div className="bg-gradient-to-br from-black/40 to-black/60 backdrop-blur-sm rounded-2xl p-6 h-full">
      <button 
        onClick={() => router.push('/dashboard')}
        className="flex items-center gap-2 text-lg font-semibold text-[#03e37e] mb-6 hover:text-[#1d8bf9] transition-colors duration-300 group"
      >
        <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"/>
        <span>Back to Dashboard</span>
      </button>

      <div className="mb-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">
          {videoData?.title || "Untitled"}
        </h1>
      </div>
      
      <div className="space-y-4">
        <div className="bg-black/30 rounded-xl p-4">
          <h2 className="text-lg font-semibold text-[#03e37e] mb-2">Topic</h2>
          <p className="text-gray-300">{videoData?.topic}</p>
        </div>
        
        <div className="bg-black/30 rounded-xl p-4">
          <h2 className="text-lg font-semibold text-[#03e37e] mb-2">Script</h2>
          <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{videoData?.script}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-black/30 rounded-xl p-4">
            <h2 className="text-lg font-semibold text-[#03e37e] mb-2">Style</h2>
            <p className="text-gray-300">{videoData?.videoStyle || "Standard"}</p>
          </div>
          <div className="bg-black/30 rounded-xl p-4">
            <h2 className="text-lg font-semibold text-[#03e37e] mb-2">Voice</h2>
            <p className="text-gray-300">{videoData?.voice || "Default"}</p>
          </div>
        </div>

        <div className="flex flex-col space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-[#03e37e]/20 text-[#03e37e]`}>
              <span className={`w-2 h-2 rounded-full mr-2 bg-[#03e37e]`}></span>
              {hasImages ? (videoData?.downloadUrl ? 'Ready to Download' : 'Processing Video...') : 'Generating Content...'}
            </span>
          </div>
          
          {hasImages && (
            <div className="flex flex-col space-y-4">
              {videoData?.downloadUrl ? (
                <Button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="w-full bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] text-white font-medium hover:opacity-90 transition-opacity py-6"
                >
                  {isDownloading ? 'Downloading...' : 'Export & Download Video'}
                </Button>
              ) : (
                <Button
                  disabled
                  className="w-full bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] text-white font-medium opacity-50 py-6"
                >
                  Rendering Video...
                </Button>
              )}
              {downloadError && (
                <p className="text-red-500 text-sm text-center">{downloadError}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VideoInfo