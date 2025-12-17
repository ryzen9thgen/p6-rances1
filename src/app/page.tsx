// src/app/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
// Importing specific icons to use in the design
import { User, GraduationCap, Code, Zap, ArrowRight, Heart, Star, Bug } from 'lucide-react';

// --- Interface for ActionButton Component ---
interface ActionButtonProps {
    href: string;
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    themeColor: 'green' | 'orange' | 'purple';
    className?: string;
}

// --- ActionButton Component ---
/**
 * A highly-styled, aggressively-themed call-to-action button for main navigation.
 * Uses clashing shadows and dynamic theme colors.
 */
const ActionButton: React.FC<ActionButtonProps> = ({ href, icon, title, subtitle, themeColor, className = '' }) => {
    // Determine the clashing border color for visual pop (Ink is the implicit third color)
    const clashColor = themeColor === 'green' ? 'orange' : (themeColor === 'orange' ? 'green' : 'ink');

    return (
        <Link
            href={href}
            // Base Styles: Aggressive border and clashing shadow effect
            className={`
                flex flex-col items-center justify-center p-8 md:p-12 /* Increased padding for size */
                bg-white rounded-xl border-[6px] border-ink
                
                /* Aggressive Shadow: Using CSS variables */
                shadow-[0_4px_0_4px_var(--${themeColor}),_0_12px_0_12px_var(--${clashColor})]
                
                text-center transition-all duration-300 transform
                
                /* Increased hover aggression using rotation and translation */
                hover:scale-[1.02] hover:rotate-[1deg] /* Slightly reduced rotation for large elements */
                hover:translate-x-[-1px] hover:translate-y-[-1px]
                hover:shadow-[0_6px_0_6px_var(--ink),_0_14px_0_14px_var(--${themeColor})]
                
                relative overflow-hidden
                group /* Use group for inner element styling on hover */
                ${className}
            `}
        >
            {/* Background Themed Splash */}
            <div 
                className={`
                    absolute inset-0 opacity-70 group-hover:opacity-80 transition-opacity
                    bg-${themeColor}/10
                `} 
                aria-hidden="true" 
            />
            
            <span className={`text-7xl text-${themeColor} mb-4 relative z-10 drop-shadow-md group-hover:animate-title-jump`}>
                {icon}
            </span>
            
            <h3 className={`font-black text-3xl uppercase text-ink relative z-10 border-b-[6px] border-${themeColor} pb-2`}>
                {title}
            </h3>
            
            <p className="text-base text-ink/70 font-mono mt-2 relative z-10">{subtitle}</p>
            
            {/* Call to Action Arrow - Flashes purple on hover */}
            <ArrowRight className={`w-8 h-8 mt-6 text-${themeColor} relative z-10 animate-bounce-slow group-hover:text-purple`} />
        </Link>
    );
};

// --- Main Page Component ---
export default function HomePage() {
    return (
        // The site-wrapper class handles the max-width and center alignment
        <div className="site-wrapper px-4 md:px-8">
            
            {/* Top Tape Strip */}
            <div className="top-tape bg-ink/90 border-b-[6px] border-purple/70">
                <Star className="inline w-4 h-4 mb-0.5 text-orange mr-1" /> PLUS ULTRA INITIATE! - WELCOME TO MY HERO ACADEMIA
            </div>

            <main className="page-frame flex flex-col gap-12 pt-0 pb-16 min-h-[85vh]">
                
                {/* --- HERO SECTION: EXPLOSIVE LOBBY (GLITCHY BACKGROUND) --- */}
                <header className="relative w-full h-[400px] md:h-[500px] border-8 border-ink rounded-xl overflow-hidden shadow-2xl shadow-ink-lg -mx-4 md:-mx-8 homepage-hero-main" role="banner">
                    
                    {/* 1. Base Bakugo Background Image (bg2.jpg) */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: 'url("/bg2.jpg")' }}
                        aria-hidden="true"
                    ></div>
                    
                    {/* 1.5. Semi-Transparent White Overlay to Mute the BG for Contrast */}
                    <div className="absolute inset-0 bg-white/70 mix-blend-screen" aria-hidden="true"></div>

                    {/* 2. Manga Speed Lines Overlay - Reduced opacity */}
                    <div className="speed-lines-bg opacity-40" aria-hidden="true"></div>

                    {/* 3. Glitch/Explosion Overlay (Green & Orange Data Lines) - Stronger Glitch */}
                    <div 
                        className="absolute inset-0 opacity-90 animate-glitch-data"
                        style={{
                            backgroundImage: 'repeating-linear-gradient(90deg, rgba(var(--green-rgb), 0.4), rgba(var(--green-rgb), 0.4) 3px, transparent 3px, transparent 10px), repeating-linear-gradient(0deg, rgba(var(--orange-rgb), 0.4), rgba(var(--orange-rgb), 0.4) 3px, transparent 3px, transparent 10px)',
                            backgroundBlendMode: 'overlay',
                        }}
                        aria-hidden="true"
                    ></div>
                    
                    {/* 4. Dark/Ink Gradient Overlay for Text Readability - Stays Strong */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent/50 to-ink/60" aria-hidden="true"></div>

                    {/* --- STICKER 1: BAKUGO POV --- */}
                    <div className="absolute top-4 right-4 z-30 transform rotate-[-15deg] opacity-90 hover:rotate-[-25deg] transition-transform">
                        <Image 
                            src="/bakugoPOV.png" 
                            alt="Bakugo Perspective Sticker" 
                            width={100} 
                            height={100} 
                            className="w-16 h-16 md:w-24 md:h-24 filter invert" 
                            priority 
                        />
                    </div>

                    {/* --- TEXT CONTENT OVERLAYS --- */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center z-20"> 
                        
                        <h1 
                            className="hero-title text-8xl md:text-[10rem] font-black leading-none transform skew-x-[-10deg] relative 
                            text-orange uppercase
                            shadow-text-orange"
                        >
                            RAYZA
                        </h1>
                        
                        <h2 
                            className="text-4xl md:text-5xl font-extrabold text-green mt-2 mb-8 transform skew-x-[-10deg] relative
                            shadow-text-green"
                        >
                            THE CODE HERO
                        </h2>
                        
                        {/* Quote Box - Uses the 'shout-bubble' CSS class for styling and animation */}
                        <div 
                            className="shout-bubble bg-purple/90 border-[6px] border-ink p-4 md:p-6 shadow-ink-lg max-w-sm md:max-w-lg mx-auto rounded-lg relative mt-8"
                        >
                            <p className="text-xl md:text-2xl font-black text-white italic leading-relaxed">
                                The next generation of heroes is here. My quirk? Relentless Creation.
                            </p>
                        </div>
                    </div>
                </header>

                {/* -----------------------------------------------------
                    --- BIG PANEL WRAPPER FOR NAVIGATION BUTTONS --- 
                    (Now centered and using a 1-column layout on medium screens, 2-column on large)
                    ----------------------------------------------------- */}
                <section 
                    // Added subtle purple border element to maintain the tri-color theme presence here
                    className="p-8 md:p-12 rounded-2xl border-[6px] border-ink shadow-[10px_10px_0_0_var(--ink),_20px_20px_0_0_rgba(var(--purple-rgb),0.5)] transform rotate-1deg relative"
                    style={{
                        backgroundColor: 'var(--paper)',
                        backgroundImage: 'radial-gradient(var(--ink) 1px, transparent 1px)',
                        backgroundSize: '16px 16px',
                    }}
                    aria-labelledby="main-navigation-title"
                >
                    <h2 id="main-navigation-title" className="sr-only">Main Hero Navigation</h2>

                    {/* --- STICKER 2: DEKU POV --- */}
                    <div className="absolute top-[-40px] left-[-30px] z-10 transform rotate-[10deg] opacity-90 hover:rotate-[20deg] transition-transform">
                        <Image 
                            src="/dekuPOV.png" 
                            alt="Deku Perspective Sticker" 
                            width={100} 
                            height={100} 
                            className="w-16 h-16 md:w-24 md:h-24 opacity-80"
                            priority 
                        />
                    </div>
                    
                    {/* --- MAIN NAVIGATION GRID (Max-width container for center-aligning two large buttons) --- */}
                    <nav 
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10 max-w-4xl mx-auto" // Increased max-width and set to 2 columns on large screens
                        role="navigation"
                    >
                        {/* 1. HERO PROFILE */}
                        <ActionButton
                            href="/about"
                            icon={<User />}
                            title="HERO PROFILE"
                            subtitle="View Personal File & Quirk Status"
                            themeColor="green"
                        />

                        {/* 2. TRAINING ARC */}
                        <ActionButton
                            href="/education"
                            icon={<GraduationCap />}
                            title="TRAINING ARC"
                            subtitle="Academic Milestones & Skills"
                            themeColor="orange"
                        />
                        
                    </nav>
                </section>

                {/* --- FOOTER CALL TO ACTION --- */}
                <div className="text-center mt-8 relative">
                    
                    {/* --- STICKER 3: DEKU SKETCH (Left Side) --- */}
                    <div className="absolute left-0 bottom-[-20px] z-0 transform rotate-[-5deg] opacity-70 hidden md:block hover:rotate-[-15deg] transition-transform">
                        <Image 
                            src="/deku_sketch.png" 
                            alt="Deku Sketch Sticker" 
                            width={150} 
                            height={150} 
                            className="w-24 h-24"
                            unoptimized 
                        />
                    </div>
                    
                    {/* --- STICKER 4: BAKUGO SKETCH (Right Side) --- */}
                    <div className="absolute right-0 top-[-10px] z-0 transform rotate-[8deg] opacity-70 hidden md:block hover:rotate-[18deg] transition-transform">
                        <Image 
                            src="/bakugo_sketch.png" 
                            alt="Bakugo Sketch Sticker" 
                            width={150} 
                            height={150} 
                            className="w-24 h-24"
                            unoptimized 
                        />
                    </div>

                    <Link 
                        href="/contact" 
                        // Utilizes the new .btn-warp-hover class for a more explosive visual effect
                        className="btn-warp-hover bg-ink text-white font-black text-xl p-4 rounded-lg shadow-2xl shadow-ink/50 border-4 border-orange inline-flex items-center gap-3 relative z-10"
                    >
                        <Zap className="w-6 h-6 text-yellow-400" /> ACTIVATE JOINT TRAINING (CONTACT)
                    </Link>
                </div>

            </main>

            <footer className="site-footer">
                © {new Date().getFullYear()} Rayza Rances Portfolio. Go Beyond. **PLUS ULTRA!**
            </footer>
        </div>
    );
}