// src/app/components/ui/navigation-menu.tsx

'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, Zap, Notebook, MessageSquare, Heart } from 'lucide-react';
import { Button } from './button';

const cn = (...classes: (string | boolean | undefined | null)[]) => classes.filter(Boolean).join(' '); 

// --- Ship-Themed Nav Items ---
const navItems = [
  { 
    title: 'Origin Story', 
    href: '/about', 
    icon: Zap, // Deku: Determined
    color: 'var(--green)'
  },
  { 
    title: 'Training Arc', 
    href: '/education', 
    icon: Notebook, // Neutral/Training
    color: 'var(--orange)' // Bakugo color
  },
  { 
    title: 'Fandom Core', 
    href: '/favorites', 
    icon: Heart, // Fandom Core / Ship
    color: 'var(--pink)' // Ship color
  },
  { 
    title: 'Contact', 
    href: '/contact', 
    icon: MessageSquare, // Communication
    color: 'var(--ink)' // Bold ink color
  },
];

export function NavigationMenuDemo() {
  const pathname = usePathname();

  return (
    // Navigation bar with a border/shadow that complements the manga theme
    <nav className="sticky top-[1.875rem] md:top-6 z-40 w-full bg-[color:var(--paper)] border-b-6 border-b-[color:var(--ink)] shadow-lg shadow-[color:var(--ink)]/30">
      <div className="site-wrapper !py-0 !px-4 h-16 flex items-center justify-between">
        
        {/* Logo/Home Link - Explosive Themed */}
        <Link 
            href="/" 
            className="flex items-center space-x-1 text-3xl font-black uppercase tracking-wider transition-transform duration-300 hover:scale-[1.05] text-[color:var(--ink)]"
        >
            <Flame className="w-6 h-6 text-[color:var(--orange)]" />
            <span className="text-[color:var(--orange)]">RYZA</span>
            <span className="text-[color:var(--green)]">CODE</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden space-x-2 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} passHref legacyBehavior>
                <Button
                  variant="ghost"
                  // Using inline style for color variables for the bold effect
                  style={{ color: isActive ? item.color : 'var(--ink)' }}
                  className={cn(
                    'text-base font-black uppercase transition-all duration-300 rounded-none flex items-center space-x-2 px-4 py-2',
                    'border-b-4 border-transparent hover:bg-transparent',
                    'hover:border-b-4 hover:border-[color:var(--ink)]/50', // Standard hover underline
                    isActive
                      // ACTIVE STATE: Thick bottom border (border-b-8) matching the color,
                      // and a small scale transformation for emphasis.
                      ? `!border-b-8 !border-b-8 !border-[color:var(--ink)] !bg-[color:var(--ink)]/10 transform scale-y-[1.05] !shadow-none` 
                      : 'text-[color:var(--ink)]/80',
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.title}</span>
                </Button>
              </Link>
            );
          })}
        </div>

        {/* Mobile/Menu Toggle placeholder (Cleaned up a bit) */}
        <div className="md:hidden">
          <Button variant="ghost" className="text-[color:var(--ink)] hover:bg-[color:var(--ink)]/10">
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </Button>
        </div>
      </div>
    </nav>
  );
}