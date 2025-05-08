"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";
import { Authentication } from "./Authentication";
import { useAuthContext } from "../provider";
import Link from "next/link";


const Header = () => {
  const {user} = useAuthContext();
  return (
    <div className="w-full px-10 py-3 flex items-center justify-between bg-transparent text-white shadow-lg">
      <div className="flex items-center gap-4">
        <div className="hover:animate-spin transition-all duration-300 rounded-full">
          <Image
            src="/logo.png"
            alt="logo"
            width={65}
            height={65}
            className="object-cover rounded-full"
          />
        </div>
        <h1 className="text-4xl font-bold text-[#03e37e]">Shorty</h1>
      </div>
      <div>
        {!user ? (
          <Authentication>
            <Button className="text-1.5xl bg-[#03e37e] text-[#00203F] hover:bg-[#89ff8f] font-semibold px-9 py-5 rounded-xl shadow-lg transition-all duration-300 hover:scale-105">
              Sign up
            </Button>
          </Authentication>
        ) : (
          <div className="flex items-center gap-4">
            <Link href={"/dashboard"} >
            <Button className="button-transition bg-[#00203F] text-[#1d8bf9] border-2 border-transparent hover:bg-[#03e37e] hover:text-[#00203F] hover:border-[#00203F] hover:scale-105 font-semibold px-8 py-6 rounded-xl shadow-lg">
              Dashboard
            </Button>
            </Link>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] rounded-full blur opacity-60 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative">
                <Image 
                  src={user?.photoURL} 
                  alt="userImage" 
                  width={50} 
                  height={50} 
                  className="rounded-full hover:scale-110 transition-transform duration-300 border-2 border-[#03e37e] hover:border-[#1d8bf9]" 
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
