"use client";
import React, { useState } from 'react';

const options = [
    {
        name: "YouTuber",
        style: "text-lg sm:text-xl lg:text-2xl xl:text-3xl font-extrabold uppercase tracking-wider drop-shadow-md break-words",
    },
    {
        name: "Supreme",
        style: "text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold bg-red-600 text-white px-3 py-1 rounded shadow-lg uppercase tracking-widest break-words",
    },
    {
        name: "Glitch",
        style: "text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold relative animate-pulse before:content-[attr(data-text)] before:absolute before:text-pink-500 before:left-[1px] before:top-[1px] after:content-[attr(data-text)] after:absolute after:text-blue-500 after:left-[-1px] after:top-[-1px] uppercase break-words text-cyan-400",
    },
    {
        name: "Neon Fire",
        style: "text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-transparent bg-clip-text animate-gradient uppercase break-words",
    },
    {
        name: "Cyberpunk",
        style: "text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 border-b-2 sm:border-b-4 border-cyan-400 uppercase tracking-wider break-words",
    },
    {
        name: "Retro Wave",
        style: "text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text uppercase tracking-widest break-words",
    },
    {
        name: "Matrix",
        style: "text-lg sm:text-xl lg:text-2xl xl:text-3xl font-mono text-green-500 border border-green-500 px-2 py-1 shadow-[0_0_10px_#22c55e] uppercase tracking-wider break-words",
    },
    {
        name: "Ethereal",
        style: "text-lg sm:text-xl lg:text-2xl xl:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-400 to-pink-300 animate-gradient uppercase tracking-wide break-words",
    },
    {
        name: "Tech Minimal",
        style: "text-lg sm:text-xl lg:text-2xl xl:text-3xl font-light text-gray-200 border border-gray-500/30 px-3 py-1 rounded-sm uppercase tracking-[0.15em] break-words",
    }
];

const Captions = ({onHandleInputChange}) => {
  const [selectedStyle, setSelectedStyle] = useState(null);

  const handleStyleSelect = (option) => {
    setSelectedStyle(option.name);
    // Update the structure to match what Preview component expects
    onHandleInputChange("caption", {
      name: option.name,
      style: option.style
    });
  };

  return (
    <div className='mt-8'>
      <h2 className="text-xl font-semibold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">Caption Style</h2>
      <p className='text-sm text-gray-400 mt-1 mb-4'>Select a caption style for your video</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {options.map((option, index) => (
          <div
            key={index}
            onClick={() => handleStyleSelect(option)}
            className={`cursor-pointer p-3 sm:p-4 rounded-lg transition-all duration-300 overflow-hidden ${
              selectedStyle === option.name
                ? "bg-[#03e37e]/20 border-[#03e37e] shadow-lg shadow-[#03e37e]/10"
                : "bg-[#00203F]/10 hover:bg-[#00203F]/20 border-transparent hover:border-[#03e37e]/30"
            } border min-h-[80px] flex items-center justify-center`}
          >
            <span data-text={option.name} className={option.style + " text-center"}>
              {option.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Captions;