// src/app/layout.tsx
'use client';

import './globals.css';
import Link from 'next/link';
import { Home, User, BookOpen, MessageSquare, Heart } from 'lucide-react';

// --- NAV BAR DATA ---
const navLinks = [
    { href: '/', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { href: '/about', label: 'About', icon: <User className="w-5 h-5" /> },
    { href: '/education', label: 'Education', icon: <BookOpen className="w-5 h-5" /> },
    { href: '/favorites', label: 'Favorites', icon: <Heart className="w-5 h-5" /> },
    { href: '/contact', label: 'Contact', icon: <MessageSquare className="w-5 h-5" /> },
];

// --- NAV BAR COMPONENT ---
const NavBar: React.FC = () => {
    return (
        <nav className="w-full bg-paper border-b-4 border-ink shadow-md shadow-ink/10 sticky top-0 z-50">
            <div className="site-wrapper flex justify-between items-center py-4 px-4 md:px-8 max-w-7xl mx-auto">
                
                {/* Logo / Main Title - Bakugo Style */}
                <Link href="/" className="hero-title text-2xl font-black text-orange transform -skew-x-6 hover:skew-x-0 transition-transform duration-300">
                    BakuDeku DEV
                </Link>

                {/* Navigation Links - Manga Panel Style */}
                <div className="hidden md:flex gap-4">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.href} 
                            href={link.href} 
                            className="btn-warp-hover flex items-center gap-1 p-2 font-bold text-sm uppercase text-ink/80 border-b-2 border-transparent hover:border-purple transition-colors duration-200"
                        >
                            {link.icon}
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Placeholder (Not fully implemented, but standard practice) */}
                <button className="md:hidden p-2 border border-ink rounded">
                    <span className="font-bold text-lg text-ink">MENU</span>
                </button>
            </div>
        </nav>
    );
};


// --- LAYOUT COMPONENT ---
export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <NavBar />
                <div className="min-h-screen">
                    {children}
                </div>
            </body>
        </html>
    );
}