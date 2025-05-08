"use client";
import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Gem, HelpingHand, Home, LogOut, Search, Settings, WalletCards } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthContext } from "@/app/provider";
import { auth } from "@/configs/firebaseConfig";
import { signOut } from "firebase/auth";

const MenuItems = [
  {
    title: "Home",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Explore",
    url: "/explore",
    icon: Search,
  },
  {
    title: "Billing",
    url: "/billing",
    icon: WalletCards,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
  {
    title: "Help",
    url: "/help",
    icon: HelpingHand,
  }
];

const AppSidebar = () => {
  const path = usePathname();
  const router = useRouter();
  const { user } = useAuthContext();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Sidebar className="border-r border-[#03e37e]/20 bg-gradient-to-b from-[#00203F] to-[#012a52]">
      <SidebarHeader className="h-[120px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] rounded-full opacity-75 group-hover:opacity-100 transition duration-300 group-hover:blur-md"></div>
            <div className="relative flex items-center gap-3 p-3">
              <div className="relative transform transition-transform duration-300 hover:scale-110">
                <Image
                  src="/logo.png"
                  alt="logo"
                  width={50}
                  height={50}
                  className="rounded-full border-2 border-[#03e37e] hover:border-[#1d8bf9] transition-colors duration-300"
                />
              </div>
              <h2 className="font-bold text-2xl bg-gradient-to-r from-[#031292] to-[#000000d7] bg-clip-text text-transparent">
                Shotsy
              </h2>
            </div>
          </div>
          <h2 className="text-lg font-semibold text-[#03e37e] animate-pulse">
            AI Short Video Generator
          </h2>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-4">
        <div className="mb-8 mt-6">
          <Link href = {"/create-new-video"}>
          <Button className="w-full bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] text-[#00203F] hover:from-[#89ff8f] hover:to-[#1d8bf9] font-semibold px-6 py-6 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[#03e37e]/50 group">
            <span className="relative flex items-center gap-2">
              <span className="absolute inset-0 bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              <span className="text-lg">+</span>
              Create New Video
            </span>
          </Button>
          </Link>
        </div>

        <SidebarMenu className="space-y-2">
          {MenuItems.map((item, index) => (
            <SidebarMenuItem key={index}>
              <Link href={item.url}>
                <SidebarMenuButton
                  isActive={path === item.url}
                  className={`w-full p-4 rounded-lg transition-all duration-300 group
                    ${
                      path === item.url
                        ? "bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] text-white shadow-lg"
                        : "hover:bg-[#03e37e]/10 text-gray-300"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <item.icon
                      className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 
                        ${
                          path === item.url ? "text-white" : "text-[#03e37e]"
                        }`}
                    />
                    <span className="font-medium">{item.title}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} className="w-full p-4 rounded-lg transition-all duration-300 group hover:bg-[#03e37e]/10 text-gray-300">
              <div className="flex items-center gap-4">
                <LogOut className="w-5 h-5 text-[#03e37e] transition-transform duration-300 group-hover:scale-110" />
                <span className="font-medium">Logout</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="p-6 rounded-xl bg-gradient-to-br from-[#011b36] to-[#012a52] border border-[#03e37e]/20 shadow-lg transition-transform duration-300 hover:scale-[1.02] group">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Gem className="w-6 h-6 text-[#03e37e] animate-pulse" />
              <h2 className="font-bold text-xl text-white">Credits</h2>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">
              {user?.credits || 0}
            </span>
          </div>
          <Link href="/billing">
            <Button className="w-full bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] text-[#00203F] hover:from-[#89ff8f] hover:to-[#1d8bf9] font-semibold py-4 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 group">
              <span className="relative inline-flex items-center gap-2">
                <span className="absolute inset-0 bg-white rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                <Gem className="w-4 h-4" />
                Get More Credits
              </span>
            </Button>
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
