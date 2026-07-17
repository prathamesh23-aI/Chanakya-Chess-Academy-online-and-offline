import React, { useEffect, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import Hero from '../../components/online/Hero';
import StatsTicker from '../../components/online/StatsTicker';
import IntroVideo from '../../components/online/IntroVideo';
import BentoOfferings from '../../components/online/BentoOfferings';
import Pricing from '../../components/online/Pricing';
import SocialProof from '../../components/online/SocialProof';
import MapSection from '../../components/online/MapSection';
import Navbar from '../../components/online/Navbar';
import { Instagram, Youtube, MessageCircle } from 'lucide-react';


interface HomeProps {
  onJoinClick: () => void;
  academyMode: 'online' | 'offline';
  onToggleMode: (mode: 'online' | 'offline') => void;
}

const Home: React.FC<HomeProps> = ({ onJoinClick, academyMode, onToggleMode }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] as any 
      } 
    }
  };

  return (
    <div className="online-academy-theme relative min-h-screen text-white selection:bg-white selection:text-red-900 bg-gradient-to-br from-red-950 via-red-900 to-amber-900">
      
      <Navbar onJoinClick={onJoinClick} academyMode={academyMode} onToggleMode={onToggleMode} />


      
      <main className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <Hero 
            onGetStarted={onJoinClick} 
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <StatsTicker />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <IntroVideo />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <BentoOfferings />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <Pricing />
        </motion.div>

        <motion.div
          id="reviews"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <SocialProof />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <MapSection />
        </motion.div>
      </main>

      <footer className="py-24 border-t border-white/20 bg-red-950/90 backdrop-blur-md text-center">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center gap-10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#0A1128] rounded-2xl overflow-hidden flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.15)] border border-amber-400/40">
                  <img 
                    src="/chanakya-logo.jpg" 
                    alt="Chanakya Chess Academy Logo" 
                    className="w-full h-full object-cover object-center"
                  />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-2xl md:text-3xl font-serif font-bold tracking-wider text-amber-300 drop-shadow-md leading-none">CHANAKYA</span>
                <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-amber-100/90 uppercase mt-1">CHESS ACADEMY • SINCE 1997</span>
              </div>
            </div>
            
            <div className="max-w-4xl">
              <p className="text-3xl md:text-5xl font-black tracking-tighter leading-tight text-white/90">
                Mastering the art of strategy in the heart of Mumbai. <span className="text-yellow-400 drop-shadow-lg italic">Borivali's premier destination for future Grandmasters.</span>
              </p>
            </div>

            <div className="w-full border-t border-white/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-white/40 text-xs font-black uppercase tracking-[0.3em]">
              <p>© {new Date().getFullYear()} Chanakya Chess Academy. All rights reserved.</p>
              <div className="flex gap-8">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div className="floating-social">
        <motion.a 
          whileHover={{ scale: 1.1 }}
          href="https://youtube.com" 
          target="_blank" 
          className="social-icon youtube"
        >
          <Youtube size={26} />
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1 }}
          href="https://instagram.com" 
          target="_blank" 
          className="social-icon instagram"
        >
          <Instagram size={26} />
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1 }}
          href="https://wa.me/917972278213" 
          target="_blank" 
          className="social-icon whatsapp"
        >
          <MessageCircle size={26} />
        </motion.a>
      </div>
    </div>
  );
};

export default Home;
