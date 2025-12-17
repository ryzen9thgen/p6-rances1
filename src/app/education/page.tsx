// src/app/education/page.tsx
'use client';

import { useState } from "react";
import Image from "next/image";
import { GraduationCap, Zap, BookOpen, Atom, Flame, Heart } from "lucide-react";

// Helper component for the education buttons/cards
const EducationCard: React.FC<{
    level: string;
    currentLevel: string;
    onClick: () => void;
    title: string;
    years: string;
    iconSrc: string;
    themeColor: 'orange' | 'green' | 'purple'; // Define themes
}> = ({ level, currentLevel, onClick, title, years, iconSrc, themeColor }) => {
    const isActive = level === currentLevel;
    
    // Determine clashing shadow color for active state (Green <-> Orange, Purple is neutral)
    const clashColor = themeColor === 'green' ? 'orange' : (themeColor === 'orange' ? 'green' : 'ink');

    // Tailwind classes for maximum visual tension when active
    const activeClasses = isActive 
        ? `border-${themeColor} bg-${themeColor}/10 
           // Aggressive clashing shadow: 4px border color, 8px clash color 
           shadow-[0_0_0_4px_var(--color-ink),_0_0_0_8px_var(--color-${clashColor}),_0_12px_0_12px_var(--color-${themeColor}/80)] 
           transform scale-[1.05] rotate-2 cursor-default`
        : `border-ink/20 bg-paper hover:border-${themeColor} hover:shadow-lg hover:shadow-${themeColor}/30 hover:scale-[1.01] cursor-pointer`;
    
    const titleColor = isActive ? `text-${themeColor}` : 'text-ink/80';
    // Use INK for the base border, and apply the theme color on hover/active via classes
    const baseBorder = 'border-ink/50'; 

    return (
        <button
            onClick={onClick}
            // Base comic style + active/inactive classes
            className={`flex items-center p-4 rounded-xl border-4 transition-all duration-300 ${activeClasses} ${baseBorder} text-left font-sans font-extrabold`}
            disabled={isActive}
        >
            {/* Logo Container - Manga Panel Border */}
            <div className="relative w-14 h-14 mr-4 shrink-0 p-1 border-4 border-ink rounded-full bg-white shadow-ink-lg">
                <Image 
                    src={iconSrc} 
                    alt={`${title} Logo`} 
                    fill 
                    className="object-contain rounded-full" 
                />
            </div>
            {/* Text Info */}
            <div>
                <h3 className="font-black text-base md:text-lg uppercase tracking-wider text-ink/90">{title}</h3>
                <p className={`text-xs font-mono font-medium ${titleColor}`}>{years}</p>
            </div>
        </button>
    );
};


export default function EducationPage() {
    // State to control which school level is showing
    const [educationLevel, setEducationLevel] = useState("college");

    // Dynamic Header and THEME based on the active level
    const getActiveTheme = () => {
        switch (educationLevel) {
            case 'college':
                return { 
                    title: "BSIT: FULL COWL TRAINING", 
                    subTitle: "Naga College Foundation Inc.",
                    color: 'text-green',
                    theme: 'green',
                    borderColor: 'border-green',
                    imageSrc: '/deku_icon.png'
                };
            case 'highschool':
                return { 
                    title: "EIM: EXPLOSIVE FOUNDATION", 
                    subTitle: "Naga City School of Arts and Trades",
                    color: 'text-orange',
                    theme: 'orange',
                    borderColor: 'border-orange',
                    imageSrc: '/bakugo_icon.png'
                };
            default:
                return { 
                    title: "ROOTS OF THE QUIRK", 
                    subTitle: "Sabang Elementary School",
                    color: 'text-purple',
                    theme: 'purple',
                    borderColor: 'border-purple',
                    imageSrc: '/plusultra.png' 
                };
        }
    };
    
    const activeTheme = getActiveTheme();
    const isCollege = educationLevel === "college";
    const isHighSchool = educationLevel === "highschool";
    const isElementary = educationLevel === "elementary";

    // Dynamic Background Patterns for the content panel
    const getBackgroundStyle = () => {
        switch (activeTheme.theme) {
            case 'green':
                return {
                    // Analytical Green Grid/Lines
                    backgroundImage: 'repeating-linear-gradient(45deg, rgba(var(--green-rgb), 0.15), rgba(var(--green-rgb), 0.15) 20px, transparent 20px, transparent 40px)',
                    backgroundSize: '100% 100%',
                };
            case 'orange':
                return {
                    // Explosive Orange/Yellow Radial Dots
                    backgroundImage: 'radial-gradient(rgba(var(--orange-rgb), 0.3) 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                };
            default: // purple
                return {
                    // All Might Star/Burst pattern (using strong paper background)
                    backgroundColor: 'var(--paper)',
                    backgroundImage: 'radial-gradient(circle, rgba(var(--purple-rgb), 0.3) 1px, transparent 1px)',
                    backgroundSize: '8px 8px',
                };
        }
    };


    return (
        <div className="site-wrapper px-4 md:px-8">
            {/* Top Tape Strip - Always use high contrast for top banner */}
            <div className="top-tape bg-ink/90 border-b-6 border-green/70">
                <GraduationCap className="inline w-4 h-4 mb-0.5 text-orange" /> CHAPTER 3: THE LEARNING ARC - ACADEMIC MILESTONES
            </div>

            <main className="page-frame flex flex-col gap-12 pt-8 pb-16">
            
                {/* Hero Header Section - Skewed for energy */}
                <div className="text-center mb-8 relative z-10">
                    {/* Primary Title - Uses active theme color, aggressively skewed */}
                    <h1 className={`hero-title text-6xl md:text-7xl font-black ${activeTheme.color} transform skew-x-[-10deg] drop-shadow-2xl`} style={{ textShadow: '4px 4px 0px var(--ink)' }}>
                        {activeTheme.title}
                    </h1>
                    <p className={`max-w-4xl mx-auto text-2xl font-black text-ink/90 border-b-6 ${activeTheme.borderColor}/70 pb-4 mt-6 transform skew-x-[-5deg]`}>
                        <BookOpen className="inline w-6 h-6 mr-2 mb-1" /> {activeTheme.subTitle}
                    </p>
                    <p className="text-ink/80 text-lg mt-4 font-extrabold tracking-wide">
                        The journey to becoming a Hero starts with knowledge. SELECT A SCHOOL ARC!
                    </p>
                </div>

                {/* ================= BUTTONS ROW (The 3 Cards) ================= */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
                    
                    {/* 1. College Button (Deku Theme: Green) */}
                    <EducationCard
                        level="college"
                        currentLevel={educationLevel}
                        onClick={() => setEducationLevel("college")}
                        title="College (Current)"
                        years="2023 - Present"
                        iconSrc="/ncf.webp"
                        themeColor="green"
                    />

                    {/* 2. High School Button (Bakugo Theme: Orange) */}
                    <EducationCard
                        level="highschool"
                        currentLevel={educationLevel}
                        onClick={() => setEducationLevel("highschool")}
                        title="High School"
                        years="2017 - 2023"
                        iconSrc="/ncsat.jpg"
                        themeColor="orange"
                    />

                    {/* 3. Elementary Button (All Might Theme: Purple) */}
                    <EducationCard
                        level="elementary"
                        currentLevel={educationLevel}
                        onClick={() => setEducationLevel("elementary")}
                        title="Elementary"
                        years="2011 - 2017"
                        iconSrc="/ses.jpg"
                        themeColor="purple"
                    />
                </div>

                {/* ================= DYNAMIC CONTENT DISPLAY (The Main Panel) ================= */}
                <div 
                    // Dynamic Border and Shadow
                    className={`panel-card-panel p-6 md:p-10 rounded-2xl border-8 ${activeTheme.borderColor} min-h-[500px] shadow-2xl shadow-${activeTheme.theme}/70 relative overflow-hidden transition-all duration-500`}
                    style={{
                        backgroundColor: 'var(--paper)',
                        ...getBackgroundStyle(), // Apply dynamic pattern
                    }}
                >
                    {/* Dynamic Sticker Background Flourish */}
                    <div className="absolute top-1/2 left-1/2 w-48 h-48 opacity-40 pointer-events-none transform -translate-x-1/2 -translate-y-1/2 rotate-6 z-0">
                        <Image 
                            src={activeTheme.imageSrc} 
                            alt={`${educationLevel} sticker`} 
                            fill 
                            className="object-contain" 
                        />
                    </div>
                    
                    <div className="relative z-10"> {/* Content wrapper for z-index */}
                        
                        {/* --- COLLEGE VIEW (Green/Deku) --- */}
                        {isCollege && (
                            <div className="animate-fade-in-up">
                                <div className="mb-8 text-left border-l-6 border-green pl-6 shadow-md shadow-green/20">
                                    <h2 className="text-4xl font-black text-green flex items-center gap-2">
                                        <Atom className="w-8 h-8" /> FULL COWL: BSIT
                                    </h2>
                                    <p className="text-ink font-extrabold text-2xl mt-1">Naga College Foundation Inc.</p>
                                    <p className="text-ink/70 text-base mt-2 max-w-2xl">
                                        Currently a 2nd Year student, focused on developing the core strength of modern technology: Web Development, Data Structures, and Algorithms. This is where the strategy is formulated!
                                    </p>
                                </div>

                                {/* Photo Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    {['/ncf1.jpg', '/ncf2.jpg', '/ncf2.jpg', '/ncf4.jpg', '/ncf5.jpg', '/ncf6.jpg'].map((src, index) => (
                                        <div key={index} className={`relative h-48 w-full rounded-lg overflow-hidden shadow-ink-md border-4 border-green/70 hover:shadow-green-500/80 transition duration-300 hover:scale-[1.02] hover:rotate-1`}>
                                            <Image src={src} alt={`College Photo ${index + 1}`} fill className="object-cover" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* --- HIGH SCHOOL VIEW (Orange/Bakugo) --- */}
                        {isHighSchool && (
                            <div className="animate-fade-in-up">
                                <div className="mb-8 text-left border-l-6 border-orange pl-6 shadow-md shadow-orange/20">
                                    <h2 className="text-4xl font-black text-orange flex items-center gap-2">
                                        <Flame className="w-8 h-8 text-red-600" /> EXPLOSIVE FOUNDATION: EIM
                                    </h2>
                                    <p className="text-ink font-extrabold text-2xl mt-1">Naga City School of Arts and Trades</p>
                                    <p className="text-ink/70 text-base mt-2 max-w-2xl">
                                        EIM Strand Graduate with High Honors. My foundational Quirk was realized here with hands-on **Electrical Installation and Maintenance** work. This established the practical, results-driven core of my skills.
                                    </p>
                                </div>

                                {/* Photo Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    {['/tvl1.jpg', '/tvl2.jpg', '/tvl3.jpg', '/tvl4.jpg', '/tvl5.jpg', '/tvl6.jpg'].map((src, index) => (
                                        <div key={index} className={`relative h-48 w-full rounded-lg overflow-hidden shadow-ink-md border-4 border-orange/70 hover:shadow-orange-500/80 transition duration-300 hover:scale-[1.02] hover:rotate-[-1deg]`}>
                                            <Image src={src} alt={`HS Photo ${index + 1}`} fill className="object-cover" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* --- ELEMENTARY VIEW (Purple/All Might) --- */}
                        {isElementary && (
                            <div className="animate-fade-in-up">
                                <div className="text-left mb-8 border-l-6 border-purple pl-6 shadow-md shadow-purple/20">
                                    <h2 className="text-4xl font-black text-purple flex items-center gap-2">
                                        <Heart className="w-8 h-8 text-pink" /> ROOTS OF THE QUIRK
                                    </h2>
                                    <p className="text-ink font-extrabold text-2xl mt-1">Sabang Elementary School</p>
                                </div>
                                
                                {/* Memory Card - Emphasis on the nostalgic paper style */}
                                <div className="bg-white p-10 rounded-xl border-8 border-ink shadow-2xl shadow-purple/70 text-left transform rotate-1">
                                    <p className="text-ink text-xl leading-relaxed italic mb-4 font-serif font-bold">
                                        &quot;The roots of education are bitter, but the fruit is sweet.&quot;
                                    </p>
                                    <p className="text-ink/90 text-base">
                                        This was the foundation of my learning journey. I learned the values of 
                                        discipline, friendship, and curiosity here. While I don&apos;t have digital photos 
                                        from this time, the memories of early achievements are still vivid. GO BEYOND!
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

            </main>

            <footer className="site-footer">
                © {new Date().getFullYear()} Bakugo & Deku Portfolio. Education is the first step to becoming a Hero.
            </footer>
        </div>
    );
}