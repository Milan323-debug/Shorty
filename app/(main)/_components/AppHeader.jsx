"use client"
import { useAuthContext } from '@/app/provider'
import { SidebarTrigger } from '@/components/ui/sidebar'
import Image from 'next/image'
import React from 'react'

const AppHeader = () => {
    const { user } = useAuthContext();
    const avatarSrc = user?.photoURL || '/logo.png'; // Using logo.png as fallback

    return (
        <div className='p-3 flex justify-between items-center'>
            <SidebarTrigger/>
            <Image 
                src={avatarSrc}
                alt="user avatar"
                width={50} 
                height={50} 
                className='rounded-full'
                priority
            />
        </div>
    )
}

export default AppHeader