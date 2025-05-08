"use client"
import React, { useEffect, useState } from 'react'
import RemotionPlayer from '../_components/RemotionPlayer'
import VideoInfo from '../_components/VideoInfo'
import { useConvex } from 'convex/react'
import { useParams } from 'next/navigation'
import { api } from '@/convex/_generated/api'

const PlayVideo = () => {
  const { videoId } = useParams();
  const convex = useConvex();
  const [videoData, setVideoData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (videoId) {
      getVideoDataById();
    }
  }, [videoId]);
    
  const getVideoDataById = async () => {
    try {
      const result = await convex.query(api.videoData.GetAllVideoById, { 
        id: videoId 
      });
      
      if (!result) {
        throw new Error('Video not found');
      }
      
      setVideoData(result);
    } catch (err) {
      console.error("Error fetching video:", err);
      setError(err.message);
    }
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-b from-black/20 to-black/40'>
      <div className='container mx-auto px-4 py-4'>
        <div className='flex flex-col lg:flex-row gap-6 max-w-[1400px] mx-auto items-start'>
          <div className='w-full lg:w-[450px] h-[75vh] flex items-center justify-center mx-auto bg-black/40 rounded-2xl p-3'>
            <div className='w-full h-full max-h-full flex items-center'>
              <RemotionPlayer videoData={videoData} />
            </div>
          </div>
          <div className='w-full lg:flex-1 lg:h-[75vh] lg:overflow-y-auto custom-scrollbar'>
            <VideoInfo videoData={videoData} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlayVideo