"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuthContext } from "@/app/provider";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  const { user } = useAuthContext();

  return (
    <div className="container max-w-5xl mx-auto">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">Settings</h2>
          <p className="text-sm text-gray-400 mt-1">Manage your account settings and preferences.</p>
        </div>
        
        <Separator />

        <Tabs defaultValue="general" className="space-y-4">
          <TabsList>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[calc(100vh-12rem)]">
            <TabsContent value="general" className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Profile</h3>
                <div className="flex items-center gap-4">
                  <Image 
                    src={user?.photoURL || "/logo.png"}
                    alt="Profile picture"
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-medium">{user?.displayName}</p>
                    <p className="text-sm text-gray-400">{user?.email}</p>
                  </div>
                </div>
                <Button variant="outline" className="hover:bg-[#03e37e]/10">Update Profile</Button>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Account</h3>
                <div className="flex items-center justify-between p-4 rounded-lg border border-[#03e37e]/20 bg-[#00203F]/50">
                  <div>
                    <p className="font-medium">Available Credits</p>
                    <p className="text-sm text-gray-400">Your current credit balance</p>
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">
                    {user?.credits || 0}
                  </span>
                </div>
                <Button className="bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] hover:opacity-90">
                  Add Credits
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="appearance" className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Theme Preferences</h3>
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-[#03e37e]/20 bg-[#00203F]/50">
                    <div>
                      <p className="font-medium">Dark Mode</p>
                      <p className="text-sm text-gray-400">Toggle dark mode on/off</p>
                    </div>
                    <Button variant="outline" className="hover:bg-[#03e37e]/10">Toggle</Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Notification Settings</h3>
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-[#03e37e]/20 bg-[#00203F]/50">
                    <div>
                      <p className="font-medium">Email Notifications</p>
                      <p className="text-sm text-gray-400">Receive updates about your videos</p>
                    </div>
                    <Button variant="outline" className="hover:bg-[#03e37e]/10">Enable</Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </div>
    </div>
  );
}