// src/app/favorites/characters/page.tsx
'use client';

import Link from "next/link";
import Image from "next/image"; 
import { ArrowLeft, Zap, Trophy, TrendingUp, Shield, Star } from "lucide-react";

// --- TYPE DEFINITIONS ---
type ThemeColor = 'orange' | 'green' | 'purple';

interface CharacterCardProps {
    name: string;
    series: string;
    img: string;
    rank: number; 
    theme: ThemeColor; // Use the defined type
}

interface CharacterData {
    name: string;
    series: string;
    img: string;
    theme: ThemeColor; // Use the defined type
    rank: number;
}
// ------------------------


const CharacterCard: React.FC<CharacterCardProps> = ({ name, series, img, rank, theme }) => {
    // Determine rank-based styling
    const rankColorClass = `text-${theme}`;
    const borderColorClass = `border-${theme}`;
    // Correctly reference the RGB variable name (e.g., orange-rgb)
    const shadowColorClass = `shadow-[0_0_15px_rgba(var(--${theme}-rgb),_0.7)]`; 

    const isTopTier = rank <= 3;

    return (
        <div 
            // Applying panel-card styling with custom theme-based shadow
            className={`
                panel-card relative block overflow-hidden p-0 bg-white 
                border-[6px] border-ink rounded-lg shadow-[5px_5px_0_var(--ink)] 
                hover:transform hover:translate-x-[-4px] hover:translate-y-[-4px] 
                hover:shadow-[10px_10px_0_var(--ink),_16px_16px_0_var(--${theme})]
                transition-all duration-300 cursor-pointer group flex flex-col h-full
            `}
        >
            {/* --- RANK BADGE (EXPLOSIVE BANNER) --- */}
            <div 
                className={`absolute top-4 right-[-10px] z-20 px-6 py-2 pl-8 pr-6 font-black uppercase text-white 
                             ${rankColorClass} bg-ink transform rotate-[5deg] 
                             border-y-4 border-l-4 ${borderColorClass} text-xl transition-all duration-300
                             ${isTopTier ? 'scale-110' : 'scale-100'} 
                             ${isTopTier ? shadowColorClass : ''}
                            `}
            >
                {isTopTier ? <Zap className={`inline w-5 h-5 mr-1 text-white ${rankColorClass}`} /> : <Trophy className={`inline w-5 h-5 mr-1 ${rankColorClass}`} />} 
                RANK {rank}
            </div>

            {/* --- IMAGE BOX (Manga Frame Style + Glitch/Distortion Effect) --- */}
            <div className="w-full h-80 bg-paper border-b-4 border-ink flex items-center justify-center overflow-hidden relative">
                <Image 
                    src={img} 
                    alt={name} 
                    className={`
                        w-full h-full object-cover transition-transform duration-700
                        group-hover:scale-105 
                        group-hover:animate-title-jump
                    `}
                    width={500}
                    height={320}
                    priority={rank <= 2}
                />
            </div>

            {/* --- DETAILS BLOCK --- */}
            <div className="p-4 text-center flex flex-col flex-grow">
                <h2 className={`text-3xl font-black uppercase text-ink mb-1 border-b-2 border-ink/30 pb-1
                                ${isTopTier ? 'shadow-text-orange' : ''} transition-shadow duration-300`}>
                    {name}
                </h2>
                <p className={`text-base font-extrabold ${rankColorClass} italic`}>{series}</p>
            </div>
            
            {/* --- CALL TO ACTION BAR --- */}
            <div className={`p-3 bg-paper border-t-4 ${borderColorClass} text-center font-black text-ink text-md uppercase opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                <TrendingUp className={`inline w-4 h-4 mr-2 ${rankColorClass}`} /> 
                <span className="text-sm">ENTER BATTLE ANALYSIS</span>
            </div>
        </div>
    );
};

export default function FavoriteCharactersPage() {
    // Explicitly define the array type here to satisfy TypeScript
    const characters: CharacterData[] = [
        { name: "Katsuki Bakugou", series: "My Hero Academia", img: "/katsu.webp", theme: 'orange', rank: 1 },
        { name: "Izuku Midoriya", series: "My Hero Academia", img: "/deku.jpg", theme: 'green', rank: 2 },
        { name: "Tamaki Amajiki", series: "My Hero Academia", img: "/tamaki.jpg", theme: 'purple', rank: 3 },
        { name: "Fumikage Tokoyami", series: "My Hero Academia", img: "/tokoyami.jpg", theme: 'purple', rank: 4 },
        { name: "All Might", series: "My Hero Academia", img: "/allmight.png", theme: 'orange', rank: 5 },
        { name: "Ars Louvent", series: "As a Reincarnated Aristocrat...", img: "/ars.webp", theme: 'green', rank: 6 },
        { name: "Yor Forger", series: "Spy x Family", img: "/yor.png", theme: 'purple', rank: 7 },
        { name: "Kyo Sohma", series: "Fruits Basket", img: "/kyo.jpg", theme: 'green', rank: 8 },
    ];

    return (
        // Apply site-wrapper and page-frame for consistent styling
        <div className="site-wrapper px-4 md:px-8">
            <main className="page-frame flex flex-col gap-10">
                
                {/* --- BACK LINK --- */}
                <Link 
                    href="/favorites" 
                    className="flex items-center gap-2 text-ink font-black text-lg hover:text-purple transition-colors w-fit border-b-4 border-ink hover:border-purple pb-1"
                >
                    <ArrowLeft className="w-6 h-6" /> 
                    RETURN TO BATTLE RECORDS
                </Link>

                {/* --- TITLE SECTION (Added Tear Effect) --- */}
                <header className="text-center relative pt-8">
                    {/* Simulated Paper Tear/Damage */}
                    <div 
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-1 bg-paper border-t-4 border-b-4 border-ink 
                                   transform skew-x-[-15deg] shadow-lg shadow-ink/50" 
                        style={{ clipPath: 'polygon(0% 0%, 100% 0%, 95% 100%, 5% 100%)' }}
                        aria-hidden="true"
                    ></div>
                    
                    <h1 
                        className="hero-title text-5xl md:text-7xl font-black uppercase inline-block border-b-8 border-green pb-2 mb-3 transform skew-x-[-5deg] relative z-10 
                        shadow-text-orange" 
                    >
                        HERO ROSTER RANKS
                    </h1>
                    <p className="text-xl font-black text-purple max-w-3xl mx-auto mt-4 uppercase">
                        <Star className="inline w-6 h-6 mr-1 text-orange animate-bounce-slow" /> 
                        ANALYSIS COMPLETE!
                    </p>
                </header>

                {/* --- GRID LAYOUT --- */}
                <div className="panel-grid">
                    {characters
                        .sort((a, b) => a.rank - b.rank) 
                        .map((char) => (
                            <CharacterCard 
                                key={char.rank}
                                name={char.name}
                                series={char.series}
                                img={char.img}
                                rank={char.rank}
                                theme={char.theme} // Now correctly typed
                            />
                        ))}
                </div>
                
                {/* Episode Preview Footer */}
                <div className="episode-preview mt-8 text-2xl font-black">
                    **FINAL WORD:** The strength of a hero is not just power, but resolve!
                </div>

            </main>
        </div>
    );
}