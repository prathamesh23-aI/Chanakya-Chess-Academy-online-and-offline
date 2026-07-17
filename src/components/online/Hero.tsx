
import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="z-10"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/20 border border-white/30 text-[12px] font-black tracking-[0.3em] text-white mb-10 uppercase shadow-lg"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,1)] animate-pulse" />
            Elite Strategic Academy
          </motion.div>
          
          <h1 className="text-7xl md:text-[9rem] font-black tracking-tighter leading-[0.8] mb-10 text-white drop-shadow-2xl">
            Master <span className="text-white/40 italic">Strategy.</span><br />
            Dominate <span className="text-white">The Board.</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-white/80 max-w-xl mb-14 font-bold leading-tight drop-shadow-md">
            The premier destination for professional chess mastery in Borivali. Your journey to Grandmaster starts here.
          </p>
          
          <div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="primary-button px-14 py-7 text-2xl rounded-2xl"
            >
              Book Free Trial
            </motion.button>
          </div>
        </motion.div>

        <div className="relative h-[600px] lg:h-[850px] w-full flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/40 via-red-600/30 to-transparent rounded-full blur-[150px] opacity-70" />
          
          <div className="relative w-full h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ 
                opacity: 1, 
                scale: [1, 1.03, 1],
                rotate: [0, 2, -1, 0],
                y: [0, -15, 0]
              }}
              transition={{ 
                opacity: { duration: 1.2, delay: 0.2 },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
              whileHover={{ scale: 1.1, rotate: 5, transition: { duration: 0.4 } }}
              className="absolute z-20 w-[60%] aspect-square max-w-[450px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1586165368502-1bad197a6461?q=80&w=1000&auto=format&fit=crop" 
                alt="Realistic White Chess Knight"
                className="w-full h-full object-cover rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] border-2 border-white/30"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -60, y: -100, rotate: -10 }}
              animate={{ 
                opacity: 0.9,
                y: [-100, -130, -100],
                x: [-60, -75, -60],
                rotate: [-10, -15, -8, -10]
              }}
              transition={{ 
                opacity: { duration: 1.5, delay: 0.4 },
                y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                x: { duration: 9, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 10, repeat: Infinity, ease: "easeInOut" }
              }}
              whileHover={{ scale: 1.15, opacity: 1, transition: { duration: 0.4 } }}
              className="absolute z-10 w-[45%] aspect-square max-w-[320px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=1000&auto=format&fit=crop" 
                alt="Realistic Dark Chess Knight"
                className="w-full h-full object-cover rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)] border-2 border-white/20"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80, y: 120, rotate: 12 }}
              animate={{ 
                opacity: 1,
                y: [120, 150, 120],
                x: [80, 100, 80],
                rotate: [12, 8, 15, 12]
              }}
              transition={{ 
                duration: 1.8, 
                delay: 0.6, 
                y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
                x: { duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 },
                rotate: { duration: 12, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
              }}
              whileHover={{ scale: 1.15, transition: { duration: 0.4 } }}
              className="absolute z-30 w-[40%] aspect-square max-w-[300px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1528819622765-d6bcf132f793?q=80&w=1000&auto=format&fit=crop" 
                alt="Realistic Wooden Chess Knight"
                className="w-full h-full object-cover rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)] border-2 border-white/20"
              />
            </motion.div>
          </div>
          
          <motion.div 
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 1, -1, 0]
            }}
            transition={{ 
              y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute top-[5%] right-[0%] glass-card px-10 py-6 rounded-[2.5rem] border-white/30 shadow-2xl z-40"
          >
            <div className="text-[12px] font-black text-white/70 tracking-[0.3em] uppercase mb-1">Live AI Engine</div>
            <div className="text-xl font-black text-white">Tactical Precision</div>
          </motion.div>

          <motion.div 
            animate={{ 
              y: [0, 15, 0],
              rotate: [0, -1, 1, 0]
            }}
            transition={{ 
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
              rotate: { duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
            }}
            className="absolute bottom-[5%] left-[-5%] glass-card px-10 py-6 rounded-[2.5rem] border-white/30 shadow-2xl z-40"
          >
            <div className="text-[12px] font-black text-white/70 tracking-[0.3em] uppercase mb-1">Master Class</div>
            <div className="text-xl font-black text-white">Elite Coaching</div>
          </motion.div>
        </div>

      </div>
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(#ffffff20_2px,transparent_2px)] [background-size:80px_80px] opacity-20" />
    </section>
  );
};

export default Hero;
