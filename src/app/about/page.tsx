/* eslint-disable react-hooks/static-components */
// src/app/about/page.tsx
'use client'; 

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
    User, GraduationCap, Star, Gamepad, Code, 
    MapPin, Mail, Globe, Lightbulb, Zap, Heart, Flame, BookOpen, Clock, GitCommit, Shield, Smile } from "lucide-react";

// --- Theme Data ---
const aboutThemeData = {
    chapter: "CHAPTER 2: RIVALRY ARCHIVE",
    title: "HERO PROFILE: RAYZA RANCES",
    quote: "\"My goal is to surpass everyone, even myself. Go Beyond, Plus Ultra!\""
};

// --- Helper Component Definitions ---
// Refined DetailItem for better vertical padding
const DetailItem: React.FC<{ icon: React.ReactNode; label: string; value: string | React.ReactNode; iconColor: string }> = ({ icon, label, value, iconColor }) => (
    <div className="flex items-center text-ink bg-white p-4 rounded-lg border-4 border-ink shadow-lg shadow-ink/30 transition-shadow hover:shadow-xl">
        <div className={`text-xl mr-4 p-2 rounded-full border-4 border-ink ${iconColor}`}>
            {icon}
        </div>
        <div>
            <p className="text-xs text-ink/70 uppercase font-extrabold tracking-wider">{label}</p>
            <p className="font-black text-sm sm:text-base leading-tight">{value}</p>
        </div>
    </div>
);

interface StatusCardProps {
    title: string;
    description: string;
    theme: 'orange' | 'green' | 'purple' | 'blue';
    icon: React.ReactNode;
}

// **Enhanced StatusCard**
const StatusCard: React.FC<StatusCardProps> = ({ title, description, theme, icon }) => {
    // Determine clashing shadow color for the border effect
    const clashColor = theme === 'green' ? 'orange' : (theme === 'orange' ? 'green' : (theme === 'purple' ? 'green' : 'purple')); 

    return (
        // Aggressive box shadow for a sticker/panel POP effect
        <div className={`p-6 rounded-xl border-4 border-ink bg-${theme}/10 
            // Theme color shadow + Ink border shadow
            shadow-[0_4px_0_4px_var(--color-${theme}),_0_8px_0_8px_var(--color-ink)] 
            transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_4px_0_4px_var(--color-${theme}),_0_10px_0_10px_var(--color-${clashColor})] relative overflow-hidden`}>
            
            {/* Background explosion effect (subtle) */}
            <div className={`absolute top-0 right-0 h-20 w-20 bg-${theme}/40 rounded-bl-full opacity-60 transform -rotate-12`}></div> 
            
            <div className="flex items-start mb-3 z-10 relative">
                <span className={`text-4xl mr-3 text-${theme} drop-shadow-md`}>{icon}</span>
                <h3 className={`font-black text-ink text-2xl border-b-4 border-${theme} pb-1 leading-tight uppercase`}>{title}</h3>
            </div>
            <p className="text-base text-ink/90 font-mono italic z-10 relative">{description}</p>
        </div>
    );
};


export default function AboutPage() {
    // This state controls which tab is visible. Default is 'personal'
    const [activeTab, setActiveTab] = useState("personal");

    // --- Tab Button Component ---
    const TabButton: React.FC<{ tab: string; icon: React.ReactNode; label: string; color: 'purple' | 'orange' | 'green' }> = ({ tab, icon, label, color }) => (
        <button
            onClick={() => setActiveTab(tab)}
            className={`flex items-center px-4 sm:px-10 py-4 font-black border-4 border-ink/50 transition-all duration-300 transform text-base whitespace-nowrap justify-center
                        
                        ${
                            activeTab === tab
                                // **Custom CLIP-PATH for a dynamic active tab shape**
                                // The shape is a trapezoid cut from the top-left, making it look dynamic.
                                ? `bg-paper text-ink border-b-8 border-${color} shadow-inner shadow-ink/30 scale-100 relative z-10 font-extrabold
                                   before:content-[''] before:absolute before:inset-0 before:bg-paper before:border-r-4 before:border-ink
                                   clip-path-active-tab` // Apply the custom shape
                                : `bg-gray-50 text-ink/70 border-b-4 border-ink/30 hover:bg-gray-100 hover:text-ink hover:scale-[1.01] relative z-0`
                        }
                    `}
        >
            {icon} <span className="ml-2">{label}</span>
        </button>
    );
    // -------------------------------------------------------------------


    return (
        <div className="site-wrapper px-4 md:px-8">
            <div className="top-tape bg-ink/90 border-b-6 border-orange/70">
                <User className="inline w-4 h-4 mb-0.5 text-green" /> {aboutThemeData.chapter} - THE HERO&apos;S BACKGROUND CHECK
            </div>

            <main className="page-frame flex flex-col gap-10 pt-8 pb-16">
                
                {/* --- HEADER SECTION (Hero Card) --- */}
                <div className="text-center flex flex-col items-center relative">
                    {/* The "Hero Card" profile picture - Clashing border color (Green/Orange) */}
                    <div className="relative w-48 h-48 mb-6 border-8 border-ink p-1 bg-paper rounded-2xl shadow-2xl shadow-ink-lg transform hover:rotate-[-2deg] transition duration-300 border-dashed border-green">
                           {/* STATUS STICKER OVERLAY */}
                        <div className="absolute top-[-15px] right-[-15px] bg-red-600 text-white p-1 px-3 text-sm font-black rounded-full border-4 border-ink z-10 shadow-xl transform rotate-12">
                            RANK S
                        </div>
                        <Image
                            src="/me.png" 
                            alt="Rayza Rances"
                            fill
                            className="rounded-xl object-cover" 
                            sizes="(max-width: 768px) 192px, 192px"
                        />
                    </div>
                    {/* Title with maximum impact - Orange shadow on Ink text */}
                    <h1 
                        className="hero-title text-6xl sm:text-7xl font-black text-ink transform skew-x-[-5deg] leading-none"
                        style={{ textShadow: '6px 6px 0px var(--color-orange)' }}
                    >
                        {aboutThemeData.title}
                    </h1>
                    <p className="text-purple font-extrabold mt-5 text-xl border-b-4 border-purple/50 pb-2 italic max-w-2xl">
                        {aboutThemeData.quote}
                    </p>
                </div>

                {/* --- TAB NAVIGATION BUTTONS (Manga Panel Divider Style) --- */}
                {/* Updated container to use grid for equal-width, independent border control */}
                <div className="grid grid-cols-3 border-t-8 border-b-4 border-ink bg-gray-50/50 -mx-4 md:-mx-8">
                    <TabButton tab="personal" icon={<Shield />} label="PERSONAL FILE" color="green" />
                    <TabButton tab="facts" icon={<Flame />} label="QUIRK STATUS" color="orange" />
                    <TabButton tab="hobbies" icon={<Heart />} label="RECHARGE LOG" color="purple" />
                </div>

                {/* --- DYNAMIC CONTENT AREA (Panel Card Style) --- */}
                <div className="panel-card-panel bg-paper p-8 sm:p-12 border-8 border-ink shadow-ink-lg min-h-[450px]">
                    
                    {/* CONTENT 1: PERSONAL INFO */}
                    {activeTab === "personal" && (
                        <div className="animate-fade-in-up">
                            <h2 className="text-3xl font-black text-green mb-6 flex items-center gap-2 border-b-4 border-green/70 pb-2">
                                <Shield className="w-6 h-6" /> PRIMARY DETAILS: DEKU&apos;S FILE
                            </h2>
                            
                            <p className="text-lg text-ink/80 mb-10 leading-relaxed italic border-l-6 border-green pl-4">
                                Hi! I&apos;m Rayza, a curious and driven student who loves exploring technology. 
                                This website is my personal space to showcase my life, from school projects 
                                to milestones as I grow academically. I log everything!
                            </p>
                            
                            {/* Grid for Details with Screentone Background */}
                            <div 
                                className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left p-8 rounded-lg border-6 border-ink shadow-inner shadow-ink/20"
                                style={{ 
                                    backgroundColor: 'var(--paper)',
                                    backgroundImage: 'radial-gradient(var(--color-ink) 1px, transparent 1px)',
                                    backgroundSize: '16px 16px',
                                    opacity: 0.95
                                }}
                            >
                                <DetailItem icon={<User />} label="Name" value="Rayza A. Rances" iconColor="text-yellow-600 bg-yellow-100" />
                                <DetailItem icon={<GraduationCap />} label="Course" value="BSIT – 2nd Year" iconColor="text-blue-600 bg-blue-100" />
                                <DetailItem icon={<Clock />} label="Birthday" value="August 3, 3006" iconColor="text-pink-600 bg-pink-100" />
                                <DetailItem icon={<MapPin />} label="Location" value="Naga City, Philippines" iconColor="text-red-600 bg-red-100" />
                                <DetailItem icon={<Mail />} label="Personal Email" value={<a href="mailto:yzangrncs.25@gmail.com" className="hover:text-purple transition font-mono">yzangrncs.25@gmail.com</a>} iconColor="text-purple-600 bg-purple-100" />
                                <DetailItem icon={<Globe />} label="Languages" value="English, Tagalog" iconColor="text-green-600 bg-green-100" />
                            </div>
                        </div>
                    )}

                    {/* CONTENT 2: FACTS ABOUT ME (QUIRK FACTS) */}
                    {activeTab === "facts" && (
                        <div className="animate-fade-in-up">
                            <h2 className="text-3xl font-black text-orange mb-6 flex items-center gap-2 border-b-4 border-orange/70 pb-2">
                                <Flame className="w-6 h-6 animate-jiggle" /> QUIRK STATUS: ANALYTICS & DRIVE
                            </h2>
                            <p className="text-lg text-ink/80 mb-10 font-mono border-l-6 border-orange pl-4 italic">
                                My approach to development is a fusion of two powerful forces: Relentless precision (Deku) and explosive execution (Bakugo).
                            </p>

                            {/* Fact Panels - StatusCard uses aggressive shadow and theme colors */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 text-left">
                                <StatusCard 
                                    title="EXPLOSIVE EXECUTION" 
                                    description="I tackle bugs with Bakugo's force: quick, powerful, and demanding immediate resolution. Zero tolerance for instability." 
                                    theme="orange"
                                    icon={<Zap />}
                                />
                                
                                <StatusCard 
                                    title="STRATEGIC ANALYSIS" 
                                    description="Like Deku, I analyze every project intensely, focusing on long-term stability, user empathy, and optimal data structure." 
                                    theme="green"
                                    icon={<Lightbulb />}
                                />

                                <StatusCard 
                                    title="RELENTLESS CREATION" 
                                    description="From design concepts to final deployment, my passion for creation is relentless. I push code to its limit to deliver." 
                                    theme="purple"
                                    icon={<Code />}
                                />
                                
                                <StatusCard 
                                    title="ADAPTIVE URGENCY" 
                                    description="My best ideas, like a final, desperate smash, usually come to me when the world is quiet. I thrive under pressure." 
                                    theme="blue"
                                    icon={<Clock />}
                                />
                            </div>

                            {/* Facts CTA - Updated style */}
                            <div className="mt-12 text-center bg-ink/90 p-6 border-4 border-orange rounded-lg shadow-2xl shadow-orange/80">
                                <p className="font-black text-2xl text-white mb-4">WANT TO SEE THE QUIRK IN ACTION?</p>
                                <Link 
                                    href="/projects" 
                                    className="btn-warp-hover bg-orange text-white font-black text-lg p-4 rounded-lg shadow-xl shadow-white/50 border-4 border-white inline-flex items-center gap-2 hover:scale-[1.03] transition transform rotate-1"
                                >
                                    <GitCommit className="w-6 h-6" /> VIEW THE PROJECT LOG
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* CONTENT 3: HOBBIES (OFF-DUTY) - RECHARGE SCROLL */}
                    {activeTab === "hobbies" && (
                        <div className="animate-fade-in-up">
                            <h2 className="text-3xl font-black text-purple mb-6 flex items-center gap-2 border-b-4 border-purple/70 pb-2">
                                <Heart className="w-6 h-6 animate-pulse-slow text-pink" /> RECHARGE SCROLL: OFF-DUTY LOG
                            </h2>
                            <p className="text-lg text-ink/80 mb-10 font-mono italic border-l-6 border-purple pl-4">
                                Even heroes need to recharge. These are the activities that reset my focus and spark creativity.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                                {/* Hobby Card 1: Gaming - Increased border size */}
                                <div className="p-8 bg-paper rounded-xl border-6 border-ink shadow-lg text-center transition-all duration-300 hover:scale-[1.05] hover:bg-purple/10 shadow-purple/50 border-double">
                                    <span className="text-5xl block mb-3"><Gamepad className="inline w-12 h-12 text-purple animate-wiggle" /></span>
                                    <h3 className="font-black text-ink text-xl uppercase">GAMING</h3>
                                    <p className="text-sm text-ink/70 font-mono">Strategy & RPGs</p>
                                </div>
                                {/* Hobby Card 2: Music */}
                                <div className="p-8 bg-paper rounded-xl border-6 border-ink shadow-lg text-center transition-all duration-300 hover:scale-[1.05] hover:bg-orange/10 shadow-orange/50 border-double">
                                    <span className="text-5xl block mb-3"><Smile className="inline w-12 h-12 text-orange animate-wiggle" /></span>
                                    <h3 className="font-black text-ink text-xl uppercase">MUSIC</h3>
                                    <p className="text-sm text-ink/70 font-mono">Lo-Fi for flow state</p>
                                </div>
                                {/* Hobby Card 3: Reading */}
                                <div className="p-8 bg-paper rounded-xl border-6 border-ink shadow-lg text-center transition-all duration-300 hover:scale-[1.05] hover:bg-green/10 shadow-green/50 border-double">
                                    <span className="text-5xl block mb-3"><BookOpen className="inline w-12 h-12 text-green animate-wiggle" /></span>
                                    <h3 className="font-black text-ink text-xl uppercase">READING</h3>
                                    <p className="text-sm text-ink/70 font-mono">Tech Blogs & Manga</p>
                                </div>
                            </div>

                            <div className="mt-12 text-center">
                                <Link 
                                    href="/contact" 
                                    className="btn-warp-hover bg-purple text-white font-black text-xl p-4 rounded-lg shadow-2xl shadow-purple/50 border-4 border-ink inline-flex items-center gap-3 transform hover:scale-105 transition-transform duration-300"
                                >
                                    <Zap className="w-6 h-6" /> READY FOR JOINT TRAINING (CONTACT ME)
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            
            <div className="episode-preview">
                NEXT UP: CHAPTER 3 - TRAINING ARC: EDUCATION! (What exactly did they learn at UA?)
            </div>

            <footer className="site-footer">
                © {new Date().getFullYear()} Bakugo & Deku Portfolio. Made with <Heart className="inline w-4 h-4 text-pink mb-0.5 animate-bounce-slow" /> in the UA Dorms.
            </footer>
        </div>
    );
}