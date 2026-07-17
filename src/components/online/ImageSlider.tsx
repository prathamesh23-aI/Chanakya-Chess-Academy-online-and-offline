import React from 'react';

interface ImageSliderProps {
  images: string[];
  speed?: number;
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images, speed = 30 }) => {
  return (
    <div className="relative w-full overflow-hidden flex flex-col items-center">
      <div className="w-full relative overflow-hidden mask-image-fade py-8 line-clamp-none">
        <div 
          className="flex gap-6 w-max animate-slider"
          style={{ '--slider-speed': `${speed}s` } as React.CSSProperties}
        >
          {/* Create copies of the elements to make infinite scrolling seamless */}
          {[...images, ...images, ...images].map((src, idx) => (
            <div
              key={idx}
              className="relative w-[280px] md:w-[400px] aspect-[4/3] rounded-3xl overflow-hidden shrink-0 border border-white/10 bg-white/5 group"
            >
              <img
                src={src}
                alt={`Gallery ${idx}`}
                className="w-full h-full object-cover shadow-xl transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .mask-image-fade {
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        
        @keyframes slide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-33.333333% - 8px));
          }
        }
        
        .animate-slider {
          animation: slide var(--slider-speed) linear infinite;
        }
        
        .animate-slider:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default ImageSlider;
