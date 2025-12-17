// src/app/contact/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link'; 
import { Mail, Phone, Facebook, Instagram, Briefcase, Send, Heart, Flame, Zap } from 'lucide-react';

const contactData = {
    chapter: "CHAPTER 5: THE FATED CALL",
    title: "JOINT ARC: BEGIN DEPLOYMENT", 
    intro: "THE FATEFUL CLASH! Our development arcs are intertwined. Ready to deploy a powerful, synergistic solution? Reach out directly to begin the ultimate joint mission.",
    contactInfo: [
        { 
            icon: <Mail className="w-6 h-6 text-green" />, 
            label: "Email (Izuku's Intel):", 
            value: "rarances@gbox.ncf.edu.ph",
            bgColor: "bg-green/10",
            hoverShadow: "shadow-green/80", 
            link: "mailto:rarances@gbox.ncf.edu.ph"
        },
        { 
            icon: <Phone className="w-6 h-6 text-orange" />, 
            label: "Phone (Katsuki's Direct Line):", 
            value: "09512084213",
            bgColor: "bg-orange/10",
            hoverShadow: "shadow-orange/80",
            link: "tel:+639512084213"
        },
        { 
            icon: <Facebook className="w-6 h-6 text-blue-600" />, 
            label: "Facebook:", 
            value: "Ryza Rances",
            bgColor: "bg-blue-100",
            hoverShadow: "shadow-blue-500/80",
            link: "https://www.facebook.com/ryza.rances.2024"
        },
        { 
            icon: <Instagram className="w-6 h-6 text-pink-600" />, 
            label: "Instagram:", 
            value: "@za.ngrncs",
            bgColor: "bg-pink-100",
            hoverShadow: "shadow-pink-500/80",
            link: "https://www.instagram.com/za.ngrncs/"
        },
    ]
};

const ContactPage: React.FC = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        window.location.href = `mailto:rarances@gbox.ncf.edu.ph?subject=Mission Briefing from ${name}&body=Sender Email: ${email}%0A%0A---%0A%0A${message}`;
    };
    
    // Panel Component (Slightly cleaner shadow effect)
    const ContactPanel: React.FC<{ info: typeof contactData.contactInfo[0] }> = ({ info }) => (
        <Link 
            href={info.link}
            target="_blank"
            rel="noopener noreferrer"
            // High-energy focus on Green/Orange
            className={`flex items-center p-4 border-4 border-ink rounded-lg shadow-xl ${info.bgColor} 
                         transition-all duration-300 transform 
                         hover:scale-[1.05] 
                         hover:shadow-[0_0_0_8px_var(--color-orange),_0_8px_0_8px_var(--color-green)] 
                         hover:${info.hoverShadow} 
                         hover:bg-white relative z-10`}
        >
            <div className="p-3 rounded-md border-4 border-ink mr-4 bg-white shadow-inner shadow-ink/30">
                {info.icon}
            </div>
            <div>
                <p className="text-sm font-black text-ink uppercase tracking-widest">{info.label.replace(':', '')}</p>
                <p className="text-xl font-mono font-extrabold text-ink leading-tight">{info.value}</p>
            </div>
        </Link>
    );

    return (
        <div className="site-wrapper px-4 md:px-8">
            {/* 1. Top Tape Strip - SHARP AND BOLD */}
            <div className="top-tape bg-ink/90 border-b-6 border-orange">
                <Zap className="inline w-4 h-4 mb-0.5 text-green animate-pulse-slow" /> {contactData.chapter} - MAXIMUM OVERDRIVE DEPLOYMENT!
            </div>

            <main className="page-frame flex flex-col gap-12 pt-8 pb-16">
                
                {/* 2. Header Section */}
                <div className="text-center mb-10 relative z-10">
                    {/* Skewed Title - ORANGE Core with GREEN Shadow */}
                    <h1 className="hero-title text-6xl md:text-7xl font-black text-orange transform skew-x-[-10deg] drop-shadow-2xl" style={{ textShadow: '4px 4px 0px var(--green)' }}>
                        {contactData.title}
                    </h1>
                    {/* Intro with Purple Heart Focus */}
                    <p className="max-w-4xl mx-auto text-xl font-black text-ink border-b-6 border-purple/70 pb-4 mt-6">
                        <Heart className="inline w-5 h-5 mr-2 text-pink" />{contactData.intro}
                    </p>
                </div>

                {/* 3. DYNAMIC DUEL SECTION (THE CORE) - Removed gap-0 for mobile stacking */}
                <div className="flex flex-col lg:flex-row lg:gap-0"> 
                    
                    {/* --- A. LEFT PANEL: KATSUKI'S IMPACT (Orange/Explosion) --- */}
                    <div 
                        // Mobile: Full width, stacked. Desktop: 1/3 width
                        className="lg:w-1/3 p-10 space-y-8 border-8 border-green shadow-2xl shadow-green/70 relative overflow-hidden mb-6 lg:mb-0" // Add margin bottom for mobile separation
                        style={{
                            backgroundColor: 'var(--paper)',
                            // Exploding radial gradient - Orange focus
                            backgroundImage: 'radial-gradient(circle at top right, rgba(var(--orange-rgb), 0.7) 10%, transparent 40%), radial-gradient(circle at bottom left, rgba(var(--pink-rgb), 0.3) 10%, transparent 30%)',
                            // JAGGED EDGE - Only apply on large screens
                            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', // Default (mobile) is rectangular
                        }}
                        // Override inline style for desktop clipPath and ensure desktop width is consistent
                        data-lg-style={{ 
                            clipPath: 'polygon(0 0, 95% 0, 100% 100%, 0 100%)',
                            width: '33.333333%'
                        }}
                    >
                         {/* Bakugo Sticker Vignette (Embedded) */}
                         <div className="absolute top-0 right-0 w-60 h-60 opacity-40 pointer-events-none transform rotate-12 -translate-y-12 translate-x-12">
                            <img src="/bakugoPOV.png" alt="Katsuki POV sticker" className="w-full h-full object-contain" />
                         </div>

                         {/* Title uses ORANGE FLAME */}
                         <h2 className="text-3xl font-black text-orange mb-8 flex items-center gap-3 border-b-6 border-orange pb-3 relative z-10">
                              <Flame className="w-7 h-7 text-red-600" /> KATSUKI&apos;S DIRECT IMPACT
                         </h2>
                        {contactData.contactInfo.map((info, index) => (
                            <ContactPanel key={index} info={info} />
                        ))}
                    </div>

                    {/* --- B. RIGHT PANEL: DEKU'S INTEL (Green/Analysis) --- */}
                    <div 
                        // Mobile: Full width, stacked. Desktop: 2/3 width, overlapped.
                        className="lg:w-2/3 p-10 border-8 border-orange shadow-2xl shadow-orange/70 relative overflow-hidden"
                         style={{
                            backgroundColor: 'var(--paper)',
                            // Analytical Lightning Pattern (Green)
                            backgroundImage: 'repeating-linear-gradient(-45deg, rgba(var(--green-rgb), 0.2), rgba(var(--green-rgb), 0.2) 2px, transparent 2px, transparent 15px)',
                            // JAGGED EDGE - Only apply on large screens, remove negative margin for mobile
                            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', // Default (mobile) is rectangular
                        }}
                        // Override inline style for desktop clipPath and overlap
                        data-lg-style={{
                            clipPath: 'polygon(5% 0, 100% 0, 100% 100%, 0 100%)',
                            marginLeft: '-40px', 
                            width: '66.666667%'
                        }}
                    >
                         {/* Deku Sticker Vignette (Embedded) */}
                         <div className="absolute bottom-0 left-0 w-60 h-60 opacity-40 pointer-events-none transform -rotate-12 translate-y-12 -translate-x-12">
                             <img src="/dekuPOV.png" alt="Izuku POV sticker" className="w-full h-full object-contain" />
                         </div>

                        {/* Title uses GREEN FOCUS */}
                        <h2 className="text-3xl font-black text-green mb-10 flex items-center gap-3 border-b-6 border-green pb-3 relative z-10">
                            <Zap className="w-7 h-7 text-green" /> IZUKU&apos;S ANALYTICAL BRIEF
                        </h2>
                        
                        <form onSubmit={handleSubmit} className="grid gap-8">
                            <input
                                type="text"
                                placeholder="YOUR FULL HERO NAME (REQUIRED)"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="input-field p-5 border-6 border-ink rounded-lg w-full font-mono shadow-2xl shadow-ink/20 focus:border-green focus:ring-4 focus:ring-orange/70 outline-none transition duration-300 relative z-10 font-bold text-lg"
                                required
                            />
                            <input
                                type="email"
                                placeholder="YOUR AGENCY EMAIL (REQUIRED)"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field p-5 border-6 border-ink rounded-lg w-full font-mono shadow-2xl shadow-ink/20 focus:border-green focus:ring-4 focus:ring-orange/70 outline-none transition duration-300 relative z-10 font-bold text-lg"
                                required
                            />
                            <textarea
                                placeholder="MISSION BRIEFING (PROJECT DETAILS - MAXIMUM DETAIL)"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="input-field p-5 border-6 border-ink rounded-lg w-full h-48 font-mono shadow-2xl shadow-ink/20 focus:border-green focus:ring-4 focus:ring-orange/70 outline-none transition duration-300 relative z-10 font-bold text-lg"
                                required
                            />
                            
                            {/* CTA Button: The Ultimate Fusion - ORANGE Core, GREEN Border, PINK Heart */}
                            <button
                                type="submit"
                                className="w-full bg-orange text-white font-black text-2xl p-5 mt-4 rounded-lg 
                                            border-6 border-green 
                                            shadow-3xl shadow-pink/90 
                                            inline-flex items-center justify-center gap-4 transition-all duration-150 
                                            hover:scale-[1.03] 
                                            hover:shadow-[0_0_0_10px_var(--color-orange),_0_0_0_20px_var(--color-purple)]
                                            relative overflow-hidden"
                            >
                                <Heart className="w-8 h-8 z-10 text-pink animate-pulse" /> FATED DEPLOYMENT: SEND NOW!
                            </button>
                        </form>
                    </div>
                </div>

            </main>
            
            <div className="episode-preview">
                PLUS ULTRA COMPLETE: THANK YOU FOR VIEWING OUR HERO PORTFOLIO!
            </div>

            <footer className="site-footer">
                © {new Date().getFullYear()} Bakugo & Deku: Fated Devs. Let&apos;s make the impossible possible.
            </footer>
        </div>
    );
};

export default ContactPage;