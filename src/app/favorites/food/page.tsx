// src/app/favorites/food/page.tsx
'use client';

import Link from "next/link";
import Image from "next/image"; // Switched to next/image
import { ArrowLeft, Utensils, Zap, Heart, Flame } from "lucide-react";

// --- TYPE DEFINITIONS ---
type FoodTheme = 'orange' | 'green';

interface FoodItem {
    name: string;
    img: string;
    theme: FoodTheme; // Define a theme for visual contrast
    tagline: string; // Add a short description
}

interface FoodCardProps {
    food: FoodItem;
    index: number;
}

const FoodCard: React.FC<FoodCardProps> = ({ food, index }) => {
    // Alternate theme colors based on the data
    const theme = food.theme;
    const borderColorClass = `border-${theme}`;
    const textColorClass = `text-${theme}`;
    // Use the contrasting color for the shadow pop
    const shadowColor = theme === 'orange' ? 'green' : 'orange';

    return (
        <div 
            // Aggressive Panel styling, using the opposing color for the main shadow
            className={`
                panel-card relative block overflow-hidden p-0 bg-white 
                border-[6px] border-ink rounded-lg 
                shadow-[5px_5px_0_var(--ink)] 
                hover:transform hover:translate-x-[-4px] hover:translate-y-[-4px] 
                hover:shadow-[10px_10px_0_var(--ink),_16px_16px_0_var(--${shadowColor})]
                transition-all duration-300 cursor-pointer group flex flex-col h-full
            `}
        >
            {/* --- IMAGE BOX (Manga Frame Style) --- */}
            <div className={`w-full h-56 bg-paper border-b-4 border-ink flex items-center justify-center overflow-hidden relative`}>
                <Image 
                    src={food.img} 
                    alt={food.name} 
                    // Use object-cover for a clean, panel-like crop
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    width={600}
                    height={224} // h-56 in pixels
                    priority={index < 3} 
                />
            </div>

            {/* --- NAME BADGE (Overlays the image/content break) --- */}
            <div className={`absolute top-4 right-[-10px] z-10 px-4 py-1.5 font-black uppercase text-white bg-ink transform rotate-[5deg] 
                             border-y-4 border-l-4 ${borderColorClass} text-sm`}>
                <Heart className={`inline w-4 h-4 mr-1 ${textColorClass}`} /> TOP TIER!
            </div>

            {/* --- DETAILS BLOCK --- */}
            <div className="p-5 text-center flex flex-col flex-grow">
                <h2 className={`text-2xl font-black uppercase text-ink mb-1 border-b-2 ${borderColorClass} pb-1`}>
                    {food.name}
                </h2>
                {/* Use the opposing color for the tagline */}
                <p className={`text-sm font-bold text-${shadowColor} italic mt-1`}>{food.tagline}</p>
            </div>
            
            {/* --- ACTION BAR --- */}
            <div className={`p-3 bg-paper border-t-4 ${borderColorClass} text-center font-black text-ink text-md uppercase opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                <Flame className={`inline w-4 h-4 mr-2 ${textColorClass}`} /> 
                <span className="text-sm">INITIATE EATING PHASE</span>
            </div>
        </div>
    );
};

export default function FavoriteFoodPage() {
    // Explicitly define the array type here
    const foods: FoodItem[] = [
        // Alternating themes for maximum visual pop
        { name: "Matcha Flavored Drinks", img: "/ft1.webp", theme: 'green', tagline: "My Caffeine Quirk Activation Fuel." },
        { name: "Fries with Sundae", img: "/ft2.jpg", theme: 'orange', tagline: "The ultimate hot-and-cold hero combo." },
        { name: "Sinigang", img: "/ft3.jpg", theme: 'green', tagline: "A sour punch of Filipino comfort power." },
        { name: "Mickey Sandwich", img: "/ft4.jpg", theme: 'orange', tagline: "The classic, reliable sidekick meal." },
        { name: "Chicken Inasal", img: "/ft5.jpg", theme: 'green', tagline: "Fire-grilled perfection for peak performance." },
        { name: "Coffee Jelly", img: "/ft6.jpg", theme: 'orange', tagline: "Sweet dessert tactics for a late-night push." },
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
                        shadow-text-green" // Using theme contrast shadow
                    >
                        POWER-UP MEALS LOG
                    </h1>
                    <p className="text-xl font-black text-green max-w-3xl mx-auto mt-4 uppercase">
                        <Utensils className="inline w-6 h-6 mr-1 text-orange" /> 
                        Analyzing the ultimate combat cuisine!
                    </p>
                </header>

                {/* --- GRID LAYOUT --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {foods.map((food, index) => (
                        <FoodCard 
                            key={index} 
                            food={food} 
                            index={index} 
                        />
                    ))}
                </div>
                
                {/* Episode Preview Footer */}
                <div className="episode-preview mt-8 text-2xl font-black">
                    **DAILY FUEL STATUS:** Always make room for dessert!
                </div>

            </main>
        </div>
    );
}