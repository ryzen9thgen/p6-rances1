// src/app/favorites/pets/page.tsx
'use client';

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, PawPrint, Star, Heart, Shield } from "lucide-react";

// --- TYPE DEFINITIONS ---
type PetTheme = 'orange' | 'green';

interface PetData {
    name: string;
    img: string;
    rank: number;
    theme: PetTheme;
    specialty: string; // The "Quirk" of the pet
}

interface PetCardProps {
    pet: PetData;
}

const PetCard: React.FC<PetCardProps> = ({ pet }) => {
    // Theme setup
    const theme = pet.theme;
    const borderColorClass = `border-${theme}`;
    const textColorClass = `text-${theme}`;
    // Use the contrasting color for the shadow pop
    const shadowColor = theme === 'orange' ? 'green' : 'orange';

    const isMVP = pet.rank <= 2; // Top 2 get special glow/badge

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
            {/* --- RANK BADGE (MVP Status Banner) --- */}
            <div 
                className={`absolute top-4 right-[-10px] z-10 px-4 py-1.5 pl-6 pr-4 font-black uppercase text-white bg-ink transform rotate-[5deg] 
                             border-y-4 border-l-4 ${borderColorClass} text-sm 
                             ${isMVP ? 'shadow-[0_0_10px_rgba(var(--orange-rgb),_0.9)]' : ''}`}
            >
                {isMVP ? <Star className="inline w-4 h-4 mr-1 text-white" fill='white' /> : <Heart className={`inline w-4 h-4 mr-1 ${textColorClass}`} />} 
                MVP RANK {pet.rank}
            </div>

            {/* --- IMAGE BOX (Manga Frame Style) --- */}
            <div className={`w-full h-56 bg-paper border-b-4 border-ink flex items-center justify-center overflow-hidden relative`}>
                <Image 
                    src={pet.img} 
                    alt={pet.name} 
                    // Use object-contain to ensure the whole pet is visible
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                    width={400}
                    height={224} // h-56 in pixels
                    priority={pet.rank === 1} 
                />
            </div>

            {/* --- DETAILS BLOCK --- */}
            <div className="p-4 text-center flex flex-col flex-grow">
                <h2 className={`text-2xl font-black uppercase text-ink mb-1 border-b-2 ${borderColorClass} pb-1
                                ${isMVP ? 'shadow-text-orange' : ''}`}>
                    {pet.name}
                </h2>
                <p className={`text-sm font-bold text-ink/70 italic mt-1`}>{pet.specialty}</p>
            </div>
            
            {/* --- ACTION BAR --- */}
            <div className={`p-3 bg-paper border-t-4 ${borderColorClass} text-center font-black text-ink text-md uppercase opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                <Shield className={`inline w-4 h-4 mr-2 ${textColorClass}`} /> 
                <span className="text-sm">DEPLOY SIDEKICK</span>
            </div>
        </div>
    );
};

export default function FavoritePetsPage() {
    // Explicitly define the array type here
    const pets: PetData[] = [
        // Assigning ranks, themes, and "quirks"
        { name: "Melon", img: "/pet1.jpg", rank: 1, theme: 'orange', specialty: "Quirk: Emotional Support" },
        { name: "Bantay", img: "/pet2.jpg", rank: 3, theme: 'green', specialty: "Quirk: Guard Dog" },
        { name: "Chubby", img: "/pet3.jpg", rank: 2, theme: 'green', specialty: "Quirk: Cuddle Expert" },
        { name: "Mingming", img: "/pet4.jpg", rank: 4, theme: 'orange', specialty: "Quirk: Stealth Operation" },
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
                        className="hero-title text-5xl md:text-6xl font-black uppercase inline-block border-b-8 border-green pb-2 mb-3 transform skew-x-[-5deg] relative z-10 
                        shadow-text-orange" // Using theme contrast shadow
                    >
                        SIDEKICK SQUAD ROSTER
                    </h1>
                    <p className="text-xl font-black text-orange max-w-3xl mx-auto mt-4 uppercase">
                        <PawPrint className="inline w-6 h-6 mr-1 text-green" /> 
                        The most valuable paws in the entire organization!
                    </p>
                </header>

                {/* --- GRID LAYOUT --- */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {pets.map((pet) => (
                        <PetCard 
                            key={pet.name} 
                            pet={pet} 
                        />
                    ))}
                </div>
                
                {/* Episode Preview Footer */}
                <div className="episode-preview mt-8 text-2xl font-black">
                    RECOVERY PHASE: Time for belly rubs and treats!
                </div>

            </main>
        </div>
    );
}