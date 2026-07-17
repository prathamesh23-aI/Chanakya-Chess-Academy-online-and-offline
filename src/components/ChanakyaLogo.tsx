import React from 'react';

interface ChanakyaLogoProps {
  variant?: 'full' | 'icon' | 'image';
  className?: string;
  size?: number | string;
  showText?: boolean;
  textColor?: string;
}

export const ChanakyaLogo: React.FC<ChanakyaLogoProps> = ({
  variant = 'image',
  className = '',
  size = 48,
  showText = true,
  textColor = 'text-amber-400',
}) => {
  if (variant === 'image') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="relative rounded-xl overflow-hidden border border-amber-400/30 shadow-md flex-shrink-0 bg-[#0A1128]" style={{ width: size, height: size }}>
          <img
            src="/chanakya-logo.jpg"
            alt="Chanakya Chess Academy Logo"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {showText && (
          <div className="flex flex-col">
            <span className={`font-serif text-lg font-extrabold tracking-wider leading-none ${textColor}`}>
              CHANAKYA
            </span>
            <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-amber-200/90 uppercase mt-0.5">
              CHESS ACADEMY
            </span>
          </div>
        )}
      </div>
    );
  }

  // Vector SVG Icon variant
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div 
        className="rounded-xl overflow-hidden bg-[#0A1128] border border-amber-400/40 flex items-center justify-center p-1 shadow-md flex-shrink-0"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 200 240" className="w-full h-full text-[#E5C158]" fill="currentColor">
          {/* Chanakya Profile Head */}
          <path d="M100 20 C 135 20 170 45 180 80 C 190 100 190 125 185 145 C 180 150 170 145 165 140 C 172 120 170 95 158 80 C 145 62 125 50 100 48 C 75 46 50 58 35 78 C 22 95 18 118 20 140 C 22 148 18 155 12 150 C 5 142 2 120 5 100 C 12 60 50 20 100 20 Z" />
          <path d="M35 78 C 50 58 75 46 100 48 C 125 50 145 62 158 80 C 170 95 172 120 165 140 C 160 155 152 170 145 185 C 140 195 138 205 138 215 C 145 220 155 228 160 235 L 20 235 C 28 220 40 210 45 195 C 50 180 48 165 42 152 C 38 143 32 135 30 125 C 28 110 30 92 35 78 Z" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-serif text-lg font-extrabold tracking-wider leading-none ${textColor}`}>
            CHANAKYA
          </span>
          <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-amber-200/90 uppercase mt-0.5">
            CHESS ACADEMY
          </span>
        </div>
      )}
    </div>
  );
};

export default ChanakyaLogo;
