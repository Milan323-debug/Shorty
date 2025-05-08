"use client"
import { useAuthContext } from '@/app/provider';
import { Button } from '@/components/ui/button';
import { api } from '@/convex/_generated/api';
import { List } from '@radix-ui/react-tabs';
import { useConvex } from 'convex/react';
import { RefreshCcw } from 'lucide-react';
import moment from 'moment';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

const VideoList = () => {
    const [videoList, setVideoList] = useState([]);
    const convex = useConvex();
    const { user } = useAuthContext();

    useEffect(() => {
        user && GetUserVideoList();
    }, [user]);

    const GetUserVideoList = async () => {
        try {
            const result = await convex.query(api.videoData.GetUserVideos, {
                uid: user?.convexId
            });
            console.log("User's Video Data:", result);
            setVideoList(result || []);
        } catch (error) {
            console.error("Error fetching videos:", error);
            setVideoList([]);
        }
    };

    return (
        <div className="h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar pr-4">
            <div className="flex flex-col items-center justify-center gap-5 p-5 border border-dashed rounded-xl py-16">
                {videoList?.length == 0 ?
                    <div>
                        <Image src="/logo.png" alt="logo" width={60} height={60} />
                        <h2 className='text-gray-400 text-lg'>You dont have any videos. Create a new video</h2>
                        <Link href={"/create-new-video"}>
                            <Button className='bg-[#03e37e] text-white hover:bg-[#1d8bf9] mt-5'>
                                Create New Video
                            </Button>
                        </Link>
                    </div>
                    :
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 w-full">
                        {videoList?.map((video, index) => (
                            <Link href={`/play-video/${video._id}`} key={index}>
                            <div key={index} className="group relative overflow-hidden rounded-lg border border-[#03e37e]/20 bg-gradient-to-b from-[#00203F]/5 to-transparent hover:shadow-lg hover:shadow-[#03e37e]/10 hover:border-[#03e37e]/30 transition-all duration-300">
                                {video?.images ? (
                                    (() => {
                                        try {
                                            const imageUrls = JSON.parse(video.images);
                                            if (imageUrls && imageUrls.length > 0 && imageUrls[0]) {
                                                return (
                                                    <>
                                                        <div className="relative" style={{ aspectRatio: '3/4' }}>
                                                            <Image 
                                                                src={imageUrls[0]} 
                                                                alt={`video ${index + 1}`} 
                                                                fill
                                                                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                                                                priority={index === 0}
                                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                            />
                                                        </div>
                                                        <div className="p-2">
                                                            <h3 className="text-sm font-medium text-gray-200 truncate">{video.title || 'Untitled'}</h3>
                                                            <p className="text-xs text-[#03e37e]">
                                                                {video.downloadUrl ? 'Ready' : 'Processing Video...'}
                                                            </p>
                                                            <p className="text-[11px] text-gray-500 mt-0.5">{moment(video._creationTime).fromNow()}</p>
                                                        </div>
                                                    </>
                                                );
                                            }
                                        } catch (error) {
                                            console.error("Error parsing image URL:", error);
                                        }
                                        return null;
                                    })()
                                ) : (
                                    <>
                                        <div className="aspect-[3/4] p-5 w-full rounded-xl bg-slate-900/50 backdrop-blur-sm flex flex-col items-center justify-center">
                                            <RefreshCcw className="w-8 h-8 text-[#03e37e] animate-spin mb-3" />
                                            <p className="text-sm text-gray-400">Generating Content...</p>
                                        </div>
                                        <div className="p-2">
                                            <h3 className="text-sm font-medium text-gray-200 truncate">{video.title || 'Untitled'}</h3>
                                            <p className="text-xs text-[#03e37e]">
                                                Working on it...
                                            </p>
                                            <p className="text-[11px] text-gray-500 mt-0.5">{moment(video._creationTime).fromNow()}</p>
                                        </div>
                                    </>
                                )}
                            </div>
                            </Link>
                        ))}
                    </div>
                }
            </div>
        </div>
    )
}

export default VideoList