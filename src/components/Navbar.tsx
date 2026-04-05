
"use client";

import Link from "next/link";
import { useState } from "react";
import { Gamepad2, Menu, X, Trophy, List, User, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary rounded-lg group-hover:rotate-12 transition-transform duration-300">
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tighter text-white">
            KAVISITH
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/games" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
            <List className="w-4 h-4" /> Games
          </Link>
          <Link href="/leaderboard" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
            <Trophy className="w-4 h-4" /> Leaderboard
          </Link>
          <div className="h-6 w-px bg-white/10 mx-2" />
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-muted-foreground">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">Get Started</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-card border-b border-white/10 p-4 space-y-4 animate-in slide-in-from-top-4 duration-300">
          <Link href="/games" className="block p-2 text-lg font-medium hover:bg-white/5 rounded-md" onClick={() => setIsOpen(false)}>Games</Link>
          <Link href="/leaderboard" className="block p-2 text-lg font-medium hover:bg-white/5 rounded-md" onClick={() => setIsOpen(false)}>Leaderboard</Link>
          <hr className="border-white/10" />
          <div className="grid grid-cols-2 gap-3">
            <Link href="/auth/login" className="w-full">
              <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)}>Login</Button>
            </Link>
            <Link href="/auth/signup" className="w-full">
              <Button className="w-full bg-primary" onClick={() => setIsOpen(false)}>Sign Up</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
