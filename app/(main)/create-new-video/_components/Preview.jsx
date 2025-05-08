"use client";
import React from 'react'
import { options } from './VideoStyle'
import Image from 'next/image'

const Preview = ({formData}) => {
    const selectVideoStyle = formData && options.find(item => item?.name === formData?.videoStyle);
    const previewImage = selectVideoStyle?.image || '/Forest.png';
    
    return (
        <div className='border border-[#03e37e]/20 rounded-xl p-5 bg-gradient-to-b from-[#00203F]/5 to-transparent backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#03e37e]/10 hover:border-[#03e37e]/30 mb-6'>
            <h3 className='mb-4 text-xl font-semibold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent'>Preview</h3>
            <div className='relative bg-[#00203F]/20 rounded-lg overflow-hidden'>
                {previewImage && (
                    <Image 
                        src={previewImage}
                        alt={selectVideoStyle?.name || 'Preview Image'} 
                        width={1920} 
                        height={1080}
                        priority
                        className="rounded-lg w-full h-[60vh] object-contain bg-black/40"
                    />
                )}
                {/* Only render caption if it exists */}
                {formData?.caption && (
                    <div className='absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent'>
                        <h2 
                            className={`${formData.caption.style || ''} text-center w-full max-w 
                            scale-75 origin-bottom`}
                            data-text={formData.caption.name}
                        >
                            {formData.caption.name}
                        </h2>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Preview