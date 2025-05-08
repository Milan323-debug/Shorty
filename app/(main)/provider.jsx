"use client"
import { SidebarProvider } from '@/components/ui/sidebar'
import React, { useEffect } from 'react'
import AppSidebar from './_components/AppSidebar'
import AppHeader from './_components/AppHeader'
import { useAuthContext } from '../provider'
import { useRouter } from 'next/navigation'

const DashboardProvider = ({children}) => {

    const { user } = useAuthContext();
    const router = useRouter();

    useEffect(() => {
        user &&CheckedUserAuthenticaed();
      }, [user]);

      const CheckedUserAuthenticaed = () => {
        if (!user) {
         router.replace("/"); // Redirect to the login page if user is not authenticated
        }
        return null;
      }
  return (
    <SidebarProvider>
        <AppSidebar/>
        <div className='w-full flex flex-col h-screen overflow-hidden'> 
            <AppHeader/>
            <div className = "p-10 ">
            {children} 
           </div>
          </div>
    </SidebarProvider>
    
  )
}

export default  DashboardProvider