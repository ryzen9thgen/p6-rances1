// src/app/favorites/qoutes/page.tsx
'use client';

import Link from "next/link";
import { ArrowLeft, Quote, Zap, Book, Users, ScrollText } from "lucide-react";

// --- TYPE DEFINITIONS ---
type QuoteTheme = 'purple' | 'green';

interface QuoteData {
    text: string;
    book: string;
    author: string;
    theme: QuoteTheme; // Added theme for alternating color
    id: number;
}

interface QuoteCardProps {
    item: QuoteData;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ item }) => {
    // Theme setup
    const theme = item.theme;
    const borderColorClass = `border-${theme}`;
    const textColorClass = `text-${theme}`;
    // Use the contrasting color for the shadow pop
    const shadowColor = theme === 'purple' ? 'green' : 'purple';
    
    // Add aggressive visual flair to the "Plus Ultra" quote
    const isPlusUltra = item.text.includes("Plus Ultra");
    
    return (
        <div 
            // Aggressive Panel styling with custom height adjustments for text flow
            className={`
                panel-card relative block p-6 md:p-8 bg-white 
                border-[6px] border-ink rounded-lg shadow-[5px_5px_0_var(--ink)] 
                hover:transform hover:translate-x-[-4px] hover:translate-y-[-4px] 
                hover:shadow-[10px_10px_0_var(--ink),_16px_16px_0_var(--${shadowColor})]
                transition-all duration-300 cursor-pointer group flex flex-col h-full
                
                // Add extra shadow for the Plus Ultra quote
                ${isPlusUltra ? `shadow-[0_0_20px_rgba(var(--${shadowColor}-rgb),_0.7)]` : ''}
            `}
        >
            {/* --- TOP ACCENT: Aggressive Quote Icon --- */}
            <div className={`flex items-start gap-3 mb-4 border-b-4 ${borderColorClass} pb-2 w-full`}>
                <Quote className={`w-7 h-7 ${textColorClass} shrink-0 ${isPlusUltra ? 'animate-pulse' : ''}`} />
                <h3 className={`text-xs font-black uppercase text-ink/70 tracking-widest mt-1`}>
                    MANTRA #{item.id}
                </h3>
            </div>
            
            <div className="relative z-10 flex-grow">
                {/* --- The Quote Text - Bold, Uppercase, High Impact --- */}
                <p 
                    className={`text-xl md:text-2xl text-ink font-black leading-snug mb-6 
                                ${isPlusUltra ? `uppercase ${textColorClass} shadow-text-orange` : ''}`}
                >
                    {item.text}
                </p>

                {/* --- Footer: Book & Author --- */}
                <div className="border-t-4 border-ink/20 pt-4 mt-auto">
                    <h4 className="font-extrabold text-ink text-sm uppercase">
                        <Book className="inline w-4 h-4 mr-2 mb-0.5 text-ink/70" />
                        {item.book || "Source Unknown / Personal Insight"}
                    </h4>
                    <p className={`text-sm font-bold mt-1 ${textColorClass} italic`}>
                        — {item.author || "The Author"}
                    </p>
                </div>
            </div>

            {/* --- STAMP EFFECT (Hidden, but gives a feeling of being officially logged) --- */}
            <div className={`absolute bottom-4 right-4 text-6xl font-black ${textColorClass} opacity-10 select-none transform rotate-[-15deg]`}>
                VERIFIED
            </div>

        </div>
    );
};

export default function FavoriteQuotesPage() {
    // Explicitly define the array type here
    const quotes: QuoteData[] = [
        // Assigning themes and IDs
        { id: 1, text: "Be proud of your failures. Keep quiet when you succeed.", book: "Jonaxx's World", author: "Jonaxx", theme: 'purple' },
        { id: 2, text: "To live is to suffer, to survive is to find some meaning in the suffering.", book: "Thus Spoke Zarathustra", author: "Friedrich Nietzsche", theme: 'green' },
        { id: 3, text: "It's always for the better", book: "Self-Mantra", author: "Personal Insight", theme: 'purple' },
        { id: 4, text: "Go beyond. Plus Ultra.", book: "My Hero Academia", author: "Kohei Horikoshi", theme: 'green' },
        { id: 5, text: "Every rejection is merely a redirection; every turn away is a step toward something better.", book: "Lesson Learned", author: "Life's Curriculum", theme: 'purple' },
        { id: 6, text: "No God, No Peace. Know God, Know Peace.", book: "The Bible", author: "Unknown", theme: 'green' },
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
                        className="hero-title text-5xl md:text-6xl font-black uppercase inline-block border-b-8 border-purple pb-2 mb-3 transform skew-x-[-5deg] relative z-10 
                        shadow-text-green" // Using theme contrast shadow
                    >
                        MANTRA COLLECTION
                    </h1>
                    <p className="text-xl font-black text-green max-w-3xl mx-auto mt-4 uppercase">
                        <ScrollText className="inline w-6 h-6 mr-1 text-purple" /> 
                        The codified wisdom that guides my decisions and code.
                    </p>
                </header>

                {/* --- GRID LAYOUT (Using masonry-style grid for visual variance) --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                    {quotes.map((item) => (
                        <QuoteCard 
                            key={item.id} 
                            item={item} 
                        />
                    ))}
                </div>
                
                {/* Episode Preview Footer */}
                <div className="episode-preview mt-8 text-2xl font-black">
                    **DAILY REMINDER:** The words are power. Use them wisely!
                </div>

            </main>
        </div>
    );
}