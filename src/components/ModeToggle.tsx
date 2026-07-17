import React from 'react';
import { Globe, Building2 } from 'lucide-react';

interface ModeToggleProps {
  mode: 'online' | 'offline';
  onToggle: (newMode: 'online' | 'offline') => void;
  className?: string;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onToggle, className = '' }) => {
  return (
    <div className={`inline-flex items-center p-1 bg-black/40 backdrop-blur-md rounded-full border border-white/20 shadow-inner ${className}`}>
      <button
        onClick={() => onToggle('online')}
        type="button"
        className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
          mode === 'online'
            ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-md scale-105'
            : 'text-white/70 hover:text-white'
        }`}
      >
        <Globe size={16} />
        <span>Online</span>
      </button>

      <button
        onClick={() => onToggle('offline')}
        type="button"
        className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
          mode === 'offline'
            ? 'bg-[#FFD166] text-[#1A1A1A] shadow-md scale-105 border-2 border-[#1A1A1A]'
            : 'text-white/70 hover:text-white'
        }`}
      >
        <Building2 size={16} />
        <span>Offline</span>
      </button>
    </div>
  );
};

export default ModeToggle;
