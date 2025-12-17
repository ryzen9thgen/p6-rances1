// src/app/favorites/shows/page.tsx
'use client';

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clapperboard, Film, Video, Star, Zap, Monitor, Tv } from "lucide-react";

// --- TYPE DEFINITIONS ---
type ShowTheme = 'purple' | 'orange';
type MediaType = "Movie" | "Anime" | "Series/Gameshow" | "Series";

interface ShowData {
    name: string;
    type: MediaType;
    img: string;
    theme: ShowTheme;
    rank: number;
}

interface ShowCardProps {
    show: ShowData;
}

const getIconForType = (type: MediaType) => {
    switch (type) {
        case "Movie":
            return <Film className="w-5 h-5" />;
        case "Anime":
            return <Monitor className="w-5 h-5" />;
        case "Series":
        case "Series/Gameshow":
            return <Tv className="w-5 h-5" />;
        default:
            return <Clapperboard className="w-5 h-5" />;
    }
}

const ShowCard: React.FC<ShowCardProps> = ({ show }) => {
    // Theme setup
    const theme = show.theme;
    const borderColorClass = `border-${theme}`;
    const textColorClass = `text-${theme}`;
    // Use the contrasting color for the shadow pop
    const shadowColor = theme === 'purple' ? 'orange' : 'purple';
    
    const isTopArc = show.rank <= 3;
    
    return (
        <div 
            // Aggressive Panel styling
            className={`
                panel-card relative block overflow-hidden p-0 bg-white 
                border-[6px] border-ink rounded-lg shadow-[5px_5px_0_var(--ink)] 
                hover:transform hover:translate-x-[-4px] hover:translate-y-[-4px] 
                hover:shadow-[10px_10px_0_var(--ink),_16px_16px_0_var(--${shadowColor})]
                transition-all duration-300 cursor-pointer group flex flex-col h-full
            `}
        >
            {/* --- RANK BADGE (Top Arc Badge) --- */}
            <div 
                className={`absolute top-4 right-[-10px] z-10 px-4 py-1.5 pl-6 pr-4 font-black uppercase text-white bg-ink transform rotate-[5deg] 
                             border-y-4 border-l-4 ${borderColorClass} text-sm`}
            >
                {isTopArc ? <Star className="inline w-4 h-4 mr-1 text-white" fill='white' /> : <Video className={`inline w-4 h-4 mr-1 ${textColorClass}`} />} 
                RANK {show.rank}
            </div>

            {/* --- IMAGE BOX (Manga Frame Style) --- */}
            <div className={`w-full h-64 bg-paper border-b-4 border-ink flex items-center justify-center overflow-hidden relative flex-shrink-0`}>
                <Image 
                    src={show.img} 
                    alt={show.name} 
                    // Use object-cover to make the poster fill the panel space aggressively
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    width={400}
                    height={256} // h-64 in pixels
                    priority={show.rank <= 3} 
                />
            </div>

            {/* --- DETAILS BLOCK --- */}
            <div className="p-4 text-center flex flex-col flex-grow">
                <h2 className={`text-xl font-black uppercase text-ink mb-1 border-b-2 ${borderColorClass} pb-1 leading-tight`}>
                    {show.name}
                </h2>
                <p className={`text-sm font-extrabold ${textColorClass} italic mt-2`}>
                    {show.type.toUpperCase()} FILE
                </p>
            </div>
            
            {/* --- ACTION BAR --- */}
            <div className={`p-3 bg-paper border-t-4 ${borderColorClass} text-center font-black text-ink text-md uppercase opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                {getIconForType(show.type)}
                <span className="text-sm ml-2">REVIEW STORY ARC</span>
            </div>
        </div>
    );
};

export default function FavoriteShowsPage() {
    // Explicitly define the array type here and assign themes/ranks
    const shows: ShowData[] = [
        { name: "Kissing Booth", type: "Movie", img: "/mov1.jpg", theme: 'purple', rank: 7 },
        { name: "Fruit Basket", type: "Anime", img: "/mov2.webp", theme: 'orange', rank: 2 },
        { name: "MHA", type: "Anime" , img: "/mov3.webp", theme: 'purple', rank: 1 },
        { name: "Flipped", type: "Movie", img: "/mov4.jpg", theme: 'orange', rank: 8 },
        { name: "Banana Fish", type: "Anime", img: "/mov5.jpg", theme: 'purple', rank: 4 },
        { name: "Sasaki to Miyano", type: "Anime", img: "/mov6.jpg", theme: 'orange', rank: 5 },
        { name: "Unforgettable", type: "Movie", img: "/mov7.jpg", theme: 'purple', rank: 9 },
        { name: "Going Seventeen", type: "Series/Gameshow", img: "/mov8.jpg", theme: 'orange', rank: 3 },
        { name: "Red, White & Royal Blue", type: "Movie", img: "/mov9.jpg", theme: 'purple', rank: 10 },
        { name: "XO, Kitty", type: "Series", img: "/mov0.jpg", theme: 'orange', rank: 6 },
        { name: "As a Reincarnated Aristocrat, I'll Use My Appraisal Skill to Rise in the World", type: "Series", img: "/mov12.jpg", theme: 'purple', rank: 11 },
    ];

    return (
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

                {/* --- TITLE SECTION --- */}
                <header className="text-center relative pt-4">
                    <h1 
                        className="hero-title text-5xl md:text-6xl font-black uppercase inline-block border-b-8 border-orange pb-2 mb-3 transform skew-x-[-5deg] relative z-10 
                        shadow-text-purple" // Using theme contrast shadow
                    >
                        STORY ARC DATABASE
                    </h1>
                    <p className="text-xl font-black text-purple max-w-3xl mx-auto mt-4 uppercase">
                        <Clapperboard className="inline w-6 h-6 mr-1 text-orange" /> 
                        The tales, narratives, and media that inspire my creative flow.
                    </p>
                </header>

                {/* --- GRID LAYOUT --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {shows
                        .sort((a, b) => a.rank - b.rank) // Ensure sorting by rank
                        .map((show) => (
                            <ShowCard 
                                key={show.name} 
                                show={show} 
                            />
                        ))}
                </div>
                
                {/* Episode Preview Footer */}
                <div className="episode-preview mt-8 text-2xl font-black">
                    **FINISHING MOVES:** Ready for a rewatch binge!
                </div>

            </main>
        </div>
    );
}