"use client";
import Image from 'next/image';
import React, { useState } from 'react';

export const options = [
    {
        name: 'Realistic',
        image: "/Achivement.jpg",
    },
    {
        name: 'Cinematic',
        image:"/Cinematic.png",
    },
    {
        name: 'Ghibli',
        image:"/Ghibly.png",
    },
    {
        name: 'Anime',
        image:"/Neonlight.png",
    },
    {
        name: 'Cartoon',
        image:"/Cartoon.jpg",
    },
    {
        name: 'Acrylic',
        image:"/Acrylic.png",
    },
    {
        name: 'Cyberpunk',
        image:"/Dance.png",
    },
    {
        name: 'Abstract',
        image:"/Teaching.png",
    },
    {
        name: 'Minimalist',
        image:"/Fantasy.png",
    },
    {
        name: 'Vintage',
        image:"/Historical.png",
    }
];

const VideoStyle = ({ onHandleInputChange }) => {
  const [selectedStyle, setSelectedStyle] = useState('');  // Initialize with empty string

  return (
    <div className='mt-8'>
      <h2 className="text-xl font-semibold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">Video Style</h2>
      <p className='text-sm text-gray-400 mt-1 mb-4'>Select a video style</p>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {options.map((option) => (
          <div key={option.name} className="relative group">
            <div 
              className="relative overflow-hidden rounded-lg shadow-md transition-all duration-300 hover:shadow-none"
              onClick={() => {
                setSelectedStyle(option.name);
                onHandleInputChange("videoStyle", option.name);
              }}
            >
              <Image 
                src={option.image} 
                alt={option.name} 
                width={500} 
                height={120}
                className={`cursor-pointer rounded-lg transition-transform duration-300 group-hover:scale-105 ${
                  option.name === selectedStyle ? 'border border-blue-500' : ''
                }`}
                priority={true}
                quality={100}
              />
              <div className='absolute bottom-2 left-0 right-0 z-20'>
                <h2 className='text-center text-white text-sm font-medium transition-all duration-300 group-hover:text-[#03e37e]'>
                  {option.name}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoStyle;