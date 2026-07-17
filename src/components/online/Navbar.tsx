
import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ModeToggle from '../ModeToggle';

interface NavbarProps {
  onJoinClick: () => void;
  academyMode: 'online' | 'offline';
  onToggleMode: (mode: 'online' | 'offline') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onJoinClick, academyMode, onToggleMode }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed header (approx 100px)
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex flex-wrap justify-between items-center px-4 md:px-12 py-4 bg-red-900/60 backdrop-blur-2xl border-b border-white/15 gap-4"
    >
      <Link to="/" className="flex items-center gap-3 group cursor-pointer" onClick={(e) => {
        if (location.pathname === '/') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }}>
        <div className="h-10 md:h-12 w-10 md:w-12 items-center justify-center rounded-xl overflow-hidden border border-amber-400/40 shadow-md transition-all group-hover:scale-105 flex-shrink-0 bg-[#0A1128]">
          <img 
            src="/chanakya-logo.jpg" 
            alt="Chanakya Chess Academy Logo" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-base md:text-lg font-serif font-bold tracking-wider text-amber-300 drop-shadow-md leading-none">CHANAKYA</span>
          <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-amber-100/80 uppercase">CHESS ACADEMY</span>
        </div>
      </Link>

      <ModeToggle mode={academyMode} onToggle={onToggleMode} />
      
      <div className="hidden lg:flex items-center gap-6">
        <a 
          href="/#offerings" 
          onClick={(e) => scrollToSection(e, 'offerings')}
          className="text-xs font-black uppercase tracking-widest text-white/70 hover:text-white transition-colors"
        >
          Offerings
        </a>
        <a 
          href="/#pricing" 
          onClick={(e) => scrollToSection(e, 'pricing')}
          className="text-xs font-black uppercase tracking-widest text-white/70 hover:text-white transition-colors"
        >
          Pricing
        </a>
        <a 
          href="/#reviews" 
          onClick={(e) => scrollToSection(e, 'reviews')}
          className="text-xs font-black uppercase tracking-widest text-white/70 hover:text-white transition-colors"
        >
          Testimonials
        </a>
        <Link 
          to="/students" 
          className={`text-xs font-black uppercase tracking-widest transition-colors ${location.pathname === '/students' ? 'text-white' : 'text-white/70 hover:text-white'}`}
        >
          Our Students
        </Link>
        <a 
          href="/#location" 
          onClick={(e) => scrollToSection(e, 'location')}
          className="text-xs font-black uppercase tracking-widest text-white/70 hover:text-white transition-colors"
        >
          Location
        </a>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onJoinClick}
        className="primary-button px-6 py-2.5 rounded-xl text-xs font-black"
      >
        Join Academy
      </motion.button>
    </motion.nav>
  );
};

export default Navbar;

