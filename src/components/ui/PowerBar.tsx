// src/components/PowerBar.tsx

import React from 'react';
import { cn } from '@/lib/utils'; // Assuming you have a utility for class merging

interface PowerBarProps {
  label: string;
  value: number; // Percentage value (0-100)
  color: 'orange' | 'green' | 'purple';
}

const PowerBar: React.FC<PowerBarProps> = ({ label, value, color }) => {
  // Determine the Tailwind/CSS class for the bar color
  const barClass = `bar-${color}`;

  // Calculate the inline style for the width
  const widthStyle = {
    width: `${value}%`,
  };

  return (
    <div className="stat">
      <div className="flex justify-between items-center">
        {/* Stat Label */}
        <span className="text-sm font-bold uppercase tracking-wider">
          {label}
        </span>
        
        {/* Stat Value (Hidden for a cleaner manga look, but good for accessibility/debug) */}
        {/* <span className="text-xs opacity-70">{value}%</span> */}
      </div>
      
      {/* Power Bar Container */}
      <div className="bar relative h-[10px] overflow-hidden">
        {/* Actual Bar Fill */}
        <div 
          className={cn(
            'absolute inset-0 origin-left transition-transform duration-500 ease-out',
            barClass
          )}
          style={{ transform: `scaleX(${value / 100})` }}
        >
          {/* Optional: Add a subtle inner shadow/texture for manga feel */}
          <div className="absolute inset-0 bg-black opacity-[0.05] shadow-inner"></div>
        </div>

        {/* Optional: Manga-style text overlay on the bar itself */}
        <span className="absolute left-1 top-[-2px] text-[8px] font-bold text-white z-10 mix-blend-difference">
            {value}%
        </span>
      </div>
    </div>
  );
};

export default PowerBar;