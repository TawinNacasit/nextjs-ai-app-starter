import React, { useEffect, useState } from 'react';
import AppButton from "./app-button";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";

export default function AppHeader() {
  const [user, setUser] = useState<{ role?: string | null } | null>(null);

  useEffect(() => {
    authClient.getSession().then((res) => {
      setUser(res.data?.user);
    });
  }, []);

  return (
    <div className="flex items-center justify-between p-4 bg-[#1E1E1E] text-white border-b border-[#2C2C2E]">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-[#00E5FF]">WattVision</h1>
          <nav className="flex gap-4 ml-6">
            <Link href="/" className="text-sm hover:text-[#00E5FF] transition-colors">Home</Link>
            <Link href="/about" className="text-sm hover:text-[#00E5FF] transition-colors">About</Link>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          {user && user.role === 'admin' && (
            <Link 
              href="/dashboard" 
              className="px-4 py-2 text-sm font-medium bg-[#00E5FF] text-[#121212] rounded-lg hover:bg-cyan-300 transition-colors"
            >
              Dashboard
            </Link>
          )}
          <AppButton />
        </div>
    </div>
  );
}
