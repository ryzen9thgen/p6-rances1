// src/app/favorites/music/page.tsx
'use client';

import Link from "next/link";
import Image from "next/image";
// Using Lucide icons for consistency, though Fa are fine too
import { ArrowLeft, User, Music, Zap, Volume2, Disc, Star } from "lucide-react";

// --- TYPE DEFINITIONS ---
interface Artist {
    name: string;
    img: string;
    genre: string;
}

interface Song {
    title: string;
    artist: string;
    img: string;
}
// ------------------------

// Custom component for the stylized list item
const MusicTrackLog: React.FC<{ item: Artist | Song, index: number, type: 'artist' | 'song' }> = ({ item, index, type }) => {
    // Alternating theme colors for visual punch
    const themeColor = index % 2 === 0 ? 'purple' : 'orange';
    const borderColorClass = `border-${themeColor}`;
    const textColorClass = `text-${themeColor}`;
    
    // Determine content based on type
    const title = type === 'artist' ? (item as Artist).name : (item as Song).title;
    const subtitle = type === 'artist' ? (item as Artist).genre : (item as Song).artist;
    const imageSrc = item.img;

    return (
        <div 
            className={`flex items-center gap-4 group cursor-default p-3 border-b-2 border-ink/20 
                        hover:bg-paper/70 transition-all duration-200 relative overflow-hidden`}
        >
            {/* Index/Rank Number */}
            <div className={`text-xl font-black ${textColorClass} shrink-0 w-8 text-right pr-2`}>
                #{index + 1}
            </div>

            {/* Image (Circular for Artist, Square for Song) */}
            <div className="relative w-16 h-16 shrink-0 border-4 border-ink group-hover:border-purple transition-colors duration-300">
                <Image 
                    src={imageSrc} 
                    alt={title}
                    fill
                    className={`object-cover ${type === 'artist' ? 'rounded-full' : 'rounded-md'} 
                                group-hover:scale-105 transition-transform duration-500`}
                    sizes="64px"
                    priority={index < 3}
                />
                {/* Visual accent: Theme stripe */}
                <div className={`absolute inset-0 border-4 ${borderColorClass} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
            </div>
            
            <div className="flex-grow">
                <h3 className={`text-xl font-black text-ink uppercase group-hover:${textColorClass} transition-colors leading-tight`}>
                    {title}
                </h3>
                <p className="text-sm font-mono text-ink/70">{subtitle}</p>
            </div>

            {/* Status Icon */}
            <Volume2 className={`w-5 h-5 ${textColorClass} opacity-50 group-hover:opacity-100 group-hover:animate-title-jump`} />
        </div>
    );
};


export default function FavoriteMusicPage() {
    // --- Data remains the same, but typed for clarity ---
    const artists: Artist[] = [
        { name: "Seventeen", img: "/favmusic0.jpg", genre: "K-Pop Group" },
        { name: "Pierce the Veil", img: "/favmusic4.jpg", genre: "Post-Hardcore / Rock" },
        { name: "Sza", img: "/favmusic2.jpg", genre: "R&B / Neo-Soul" },
        { name: "Daniel Caesar", img: "/favemusic3.webp", genre: "R&B / Soul" },
        { name: "Adie", img: "/favmusic5.jpg", genre: "OPM / Folk-Pop" },
        { name: "Arthur Nery", img: "/favmusic6.webp", genre: "OPM / R&B / Soul" },
        { name: "Rick Montgomery", img: "/favmusic1.jpg", genre: "Indie Pop / Alt-Rock" },
        { name: "Chris Brown", img: "/favmusic9.jpg", genre: "R&B / Pop / Hip-Hop" },
        { name: "Hev Abi", img: "/favmusic8.jpg", genre: "Pinoy Hip-Hop / Rap" },
        { name: "Earl Agustin", img: "/favmusic7.jpg", genre: "OPM / R&B / Soul" },
        { name: "Wave to Earth", img: "/favmusic11.jpg" , genre: "K-Indie / Lo-fi / Indie Pop"}
    ];

    const songs: Song[] = [
        { title: "Love, Money, Fame", artist: "Seventeen", img: "/songs1.jpg" },
        { title: "Ms. Pakipot", artist: "Adie", img: "/songs2.jpg" },
        { title: "Aya", artist: "Earl Agustin", img: "/songs3.jpg" },
        { title: "Chemical Kids and Mechanical Brides", artist: "Pierce the Veil", img: "/songs4.jpg" },
        { title: "Circles", artist: "Seventeen", img: "/songs5.jpg" },
        { title: "Mr. Loverman", artist: "Rick Montgomery", img: "/songs6.jpg" },
        { title: "Who Knows", artist: "Daniel Caesar", img: "/songs7.png" },
        { title: "Bad", artist: "Wave to Earth", img: "/songs8.png" },
        { title: "Better For You", artist: "Siopaolo", img: "/songs9.jpg" },
        { title: "Season", artist: "Wave to Earth", img: "/songs0.jpg" },
        { title: "Caraphernelia", artist: "Pierce the Veil", img: "/songs11.jpg" }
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
                        shadow-text-orange" // Using theme contrast shadow
                    >
                        SOUNDTRACK OF HEROISM
                    </h1>
                    <p className="text-xl font-black text-orange max-w-3xl mx-auto mt-4 uppercase">
                        <Disc className="inline w-6 h-6 mr-1 text-purple" /> 
                        The powerful beats setting the tempo for my code.
                    </p>
                </header>

                {/* --- Main Grid --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto w-full">
                    
                    {/* --- LEFT CARD: ARTISTS - Purple Theme --- */}
                    <div 
                        className="panel-card p-6 md:p-8 bg-white border-[6px] border-ink rounded-lg 
                                   shadow-[5px_5px_0_var(--ink)] 
                                   hover:shadow-[10px_10px_0_var(--ink),_16px_16px_0_var(--purple)] transition-shadow duration-300"
                    >
                        <div className="flex items-center gap-4 mb-6 border-b-4 border-purple pb-3 transform skew-x-[-5deg] w-fit">
                            <User className="text-purple w-7 h-7" />
                            <h2 className="text-3xl font-black uppercase text-ink">Artist Roster</h2>
                        </div>

                        <div className="space-y-1">
                            {artists.map((item, index) => (
                                <MusicTrackLog key={index} item={item} index={index} type="artist" />
                            ))}
                        </div>
                    </div>

                    {/* --- RIGHT CARD: SONGS - Orange Theme --- */}
                    <div 
                        className="panel-card p-6 md:p-8 bg-white border-[6px] border-ink rounded-lg 
                                   shadow-[5px_5px_0_var(--ink)] 
                                   hover:shadow-[10px_10px_0_var(--ink),_16px_16px_0_var(--orange)] transition-shadow duration-300"
                    >
                        <div className="flex items-center gap-4 mb-6 border-b-4 border-orange pb-3 transform skew-x-[-5deg] w-fit">
                            <Music className="text-orange w-7 h-7" />
                            <h2 className="text-3xl font-black uppercase text-ink">Top Tracks</h2>
                        </div>

                        <div className="space-y-1">
                            {songs.map((item, index) => (
                                <MusicTrackLog key={index} item={item} index={index} type="song" />
                            ))}
                        </div>
                    </div>

                </div>

                {/* Episode Preview Footer */}
                <div className="episode-preview mt-8 text-2xl font-black">
                    **SOUND CHECK:** Turn up the volume and code!
                </div>

            </main>
        </div>
    );
}