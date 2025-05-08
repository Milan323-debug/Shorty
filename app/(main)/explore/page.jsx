"use client";
import React, { useState } from 'react'
import { Input } from "@/components/ui/input";
import { Search } from 'lucide-react';
import { api } from '@/convex/_generated/api';
import { useQuery } from 'convex/react';
import Image from 'next/image';
import Link from 'next/link';
import moment from 'moment';
import { ScrollArea } from "@/components/ui/scroll-area";

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const videos = useQuery(api.videoData.getAllPublicVideos);
  
  const filteredVideos = videos?.filter(video => 
    video.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    video.topic?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className='text-2xl font-semibold mb-6'>Explore Videos</h2>
        
        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search videos by title or topic..."
            className="pl-10 bg-[#00203F]/5 border-[#03e37e]/20 focus-visible:ring-[#03e37e]/50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Videos Grid */}
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filteredVideos?.map((video, index) => (
              video.status === "completed" && (
                <Link href={`/play-video/${video._id}`} key={index}>
                  <div className="group relative overflow-hidden rounded-lg border border-[#03e37e]/20 bg-gradient-to-b from-[#00203F]/5 to-transparent hover:shadow-lg hover:shadow-[#03e37e]/10 hover:border-[#03e37e]/30 transition-all duration-300">
                    {video.images && (() => {
                      try {
                        const imageUrls = JSON.parse(video.images);
                        if (imageUrls && imageUrls.length > 0 && imageUrls[0]) {
                          return (
                            <>
                              <div className="relative" style={{ aspectRatio: '3/4' }}>
                                <Image 
                                  src={imageUrls[0]} 
                                  alt={video.title || 'Video thumbnail'} 
                                  fill
                                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                                  priority={index < 5}
                                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              <div className="p-2">
                                <h3 className="text-sm font-medium text-gray-200 truncate">
                                  {video.title || 'Untitled'}
                                </h3>
                                <p className="text-xs text-gray-400 mt-0.5">
                                  {video.topic}
                                </p>
                                <p className="text-[11px] text-gray-500 mt-0.5">
                                  {moment(video._creationTime).fromNow()}
                                </p>
                              </div>
                            </>
                          );
                        }
                      } catch (error) {
                        console.error("Error parsing image URL:", error);
                      }
                      return null;
                    })()}
                  </div>
                </Link>
              )
            ))}
          </div>
        </ScrollArea>

        {/* Empty State */}
        {(!filteredVideos || filteredVideos.length === 0) && (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-300">No videos found</h3>
            <p className="text-gray-400 mt-2">
              {searchQuery ? 'Try different search terms' : 'Videos will appear here once they are created'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Explore