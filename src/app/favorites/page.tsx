// src/app/favorites/page.tsx
'use client';

import Link from "next/link";
// Swapped to Lucide icons for consistency with the homepage, keeping some Fa icons where Lucide lacks direct equivalents
import { Music, Utensils, Clapperboard, Quote, PawPrint, Star, UserPlus, Flame } from "lucide-react";
// Re-importing specific Fa icons that were good fits
import { FaUserNinja } from "react-icons/fa"; 

// --- Component for the individual Favorite Panel (Replaces the generic card) ---
interface FavoritePanelProps {
    href: string;
    icon: React.ReactNode;
    title: string;
    description: string;
    // We'll use the theme colors to add a unique splash to each card
    themeColor: 'green' | 'orange' | 'purple'; 
}

const FavoritePanel: React.FC<FavoritePanelProps> = ({ href, icon, title, description, themeColor }) => {
    // Determine color for the internal highlight border
    const borderColor = `border-${themeColor}`;

    return (
        <Link 
            href={href} 
            // 1. Uses the custom panel-card class for border/shadow/hover effects from globals.css
            className={`panel-card block text-ink transition-all duration-300 group`}
        >
            <div className={`p-1.5 border-b-[4px] ${borderColor} inline-block mb-4`}>
                {/* Icon uses a large size and the theme color */}
                <span className={`text-5xl text-${themeColor} transition-transform duration-300 group-hover:scale-110 group-hover:animate-title-jump`}>
                    {icon}
                </span>
            </div>
            
            {/* Title uses aggressive manga-style typography */}
            <h2 className="text-3xl font-black uppercase mb-1 leading-tight border-b-2 border-ink/20 pb-1">
                {title}
            </h2>
            
            <p className="text-sm font-mono text-ink/80 mt-2">
                {description}
            </p>
            
            {/* Added a subtle "EXPLORE" arrow using a purple tint */}
            <div className={`mt-4 text-right font-bold text-base text-purple transition-colors duration-300 group-hover:text-ink`}>
                EXPLORE <Flame className="inline w-4 h-4 ml-1 mb-0.5" />
            </div>
        </Link>
    );
};


export default function FavoritesPage() {
    return (
        // Apply the general site-wrapper and page-frame classes
        <div className="site-wrapper px-4 md:px-8">
            <main className="page-frame flex flex-col gap-8 min-h-[80vh]">
                
                {/* --- HERO BANNER & TITLE --- */}
                <header className="text-center mb-8">
                    {/* Use aggressive title styling, leveraging the green/orange contrast */}
                    <h1 
                        className="hero-title text-ink text-5xl md:text-6xl font-black uppercase inline-block border-b-8 border-orange pb-2 mb-4 
                        transform skew-x-[-5deg] relative z-10 
                        shadow-text-green /* Uses aggressive text shadow from globals.css */"
                    >
                        My Battle Records
                    </h1>

                    {/* Subtitle using the purple accent for emphasis */}
                    <p className="text-lg font-bold text-purple max-w-3xl mx-auto mt-4">
                        <Star className="inline w-5 h-5 mb-1 mr-1 text-orange animate-bounce-slow" /> 
                        These are the inspirations, comforts, and creative fuel that power my Quirk.
                    </p>
                </header>

                {/* --- Cards Grid (Uses custom panel-grid class) --- */}
                <div className="panel-grid">

                    <FavoritePanel
                        href="/favorites/music"
                        icon={<Music />}
                        title="SOUNDTRACK OF HEROISM"
                        description="My daily rotation. The beats and lyrics playing in my head 24/7."
                        themeColor="orange"
                    />

                    <FavoritePanel
                        href="/favorites/food"
                        icon={<Utensils />}
                        title="POWER-UP MEALS"
                        description="A collection of flavors that bring me pure joy and comfort—fuel for coding sprints."
                        themeColor="green"
                    />

                    <FavoritePanel
                        href="/favorites/shows"
                        icon={<Clapperboard />}
                        title="STORY ARCS"
                        description="The movies and series that made me laugh, cry, and everything in between."
                        themeColor="purple"
                    />

                    <FavoritePanel
                        href="/favorites/characters"
                        icon={<FaUserNinja />} 
                        title="HERO ROSTER"
                        description="The anime and manga characters whose determination inspires my own work ethic."
                        themeColor="orange"
                    />

                    <FavoritePanel
                        href="/favorites/pets"
                        icon={<PawPrint />}
                        title="SIDEKICK SQUAD"
                        description="Cute and fun pets I love—the true MVPs (Most Valuable Paws) of my life."
                        themeColor="green"
                    />

                    <FavoritePanel
                        href="/favorites/qoutes"
                        icon={<Quote />}
                        title="MANTRA COLLECTION"
                        description="A collection of my favorite lines and timeless passages that drive me forward."
                        themeColor="purple"
                    />
                </div>

                {/* --- EPISODE PREVIEW FOOTER --- */}
                <div className="episode-preview mt-12">
                    NEXT ON THE AGENDA: Exploring the detailed logs of a specific favorite item!
                </div>

            </main>
        </div>
    );
}