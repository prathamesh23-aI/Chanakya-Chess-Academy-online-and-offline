import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { Award, Users, Trophy, Medal, Calendar, Mic, Star, CheckCircle2 } from 'lucide-react';
import CountUpNumber from './CountUpNumber';

export default function CoachProfile() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 45]);

  // Mouse Parallax setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const springConfig = { damping: 20, stiffness: 100 };
  const mX = useSpring(mouseX, springConfig);
  const mY = useSpring(mouseY, springConfig);

  const mouseX1 = useTransform(mX, [-500, 500], [-30, 30]);
  const mouseY1 = useTransform(mY, [-500, 500], [-30, 30]);
  const mouseX2 = useTransform(mX, [-500, 500], [40, -40]);
  const mouseY2 = useTransform(mY, [-500, 500], [40, -40]);

  const stats = [
    { icon: Calendar, value: 25, suffix: '+', label: 'Years Coaching', sub: 'Since 1997' },
    { icon: Users, value: 10000, suffix: '+', label: 'Students Trained', sub: 'Worldwide' },
    { icon: Trophy, value: 500, suffix: '+', label: 'Prize Winners', sub: 'Mentored' },
    { icon: Medal, value: 100, suffix: '+', label: 'FIDE Rated', sub: 'Players Created' },
  ];

  return (
    <section 
      ref={containerRef} 
      className="py-24 bg-[#FDFCF8] text-[#1A1A1A] overflow-hidden relative"
      onMouseMove={handleMouseMove}
    >
      {/* Parallax Background Elements */}
      <motion.div style={{ x: mouseX1, y: mouseY1 }} className="absolute top-20 left-10 opacity-10 pointer-events-none z-0">
        <motion.div style={{ y: y1, rotate: rotate1 }}>
          <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="50" cy="50" r="40" strokeDasharray="10 10"/>
          </svg>
        </motion.div>
      </motion.div>
      
      <motion.div style={{ x: mouseX2, y: mouseY2 }} className="absolute bottom-40 right-10 opacity-10 pointer-events-none z-0">
        <motion.div style={{ y: y2 }}>
          <svg width="150" height="150" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="10" y="10" width="80" height="80" transform="rotate(15 50 50)"/>
            <path d="M 30 30 L 70 70 M 70 30 L 30 70" />
          </svg>
        </motion.div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-['Architects_Daughter'] font-bold mb-4">The Visionary Behind Chanakya Chess Academy</h2>
          <p className="text-xl font-['Gochi_Hand'] text-gray-600">The brain behind the strategies!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden aspect-[4/5] bg-white border-4 border-[#1A1A1A] rounded-2xl shadow-[12px_12px_0px_0px_#1A1A1A] -rotate-2 group">
              {/* Coach Image */}
              <img 
                src="/coach-nitin.png" 
                alt="FI Nitin Warde with a student holding a trophy" 
                className="w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-[1.03]"
              />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-6 -right-4 z-30 bg-[#FFD166] p-4 border-2 border-[#1A1A1A] rounded-xl shadow-[4px_4px_0px_0px_#1A1A1A] rotate-6"
              >
                <div className="flex items-center gap-3">
                  <Star className="w-8 h-8 text-[#1A1A1A] fill-[#1A1A1A]" />
                  <div>
                    <p className="text-sm font-['Gochi_Hand'] text-[#1A1A1A] leading-none mb-1">Peak Rating</p>
                    <CountUpNumber
                      value={2083}
                      className="block text-3xl font-['Architects_Daughter'] font-bold text-[#1A1A1A] leading-none"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Minimal Doodle Accent */}
            <motion.div style={{ x: mouseX1, y: mouseY1 }} className="absolute -top-10 -left-10 z-0 pointer-events-none">
              <motion.svg 
                style={{ y: y1 }}
                className="w-32 h-32 text-[#A2D2FF] opacity-80" 
                viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"
              >
                <path d="M10,50 Q30,20 50,50 T90,50" />
                <path d="M10,65 Q30,35 50,65 T90,65" />
                <path d="M10,80 Q30,50 50,80 T90,80" />
              </motion.svg>
            </motion.div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C7F9CC] border-2 border-[#1A1A1A] mb-6 shadow-[2px_2px_0px_0px_#1A1A1A] rotate-2">
              <Award className="w-5 h-5 text-[#1A1A1A]" />
              <span className="text-lg font-['Gochi_Hand'] text-[#1A1A1A]">FIDE Instructor</span>
            </div>
            
            <h3 className="text-5xl sm:text-6xl font-['Architects_Daughter'] font-bold text-[#1A1A1A] mb-6">
              Nitin Warde
            </h3>
            
            <p className="text-xl text-gray-700 font-sans mb-10 leading-relaxed max-w-2xl">
              A dedicated chess mentor with over two decades of experience shaping champions. 
              Currently serving as the <span className="marker-highlight font-bold text-[#1A1A1A] px-1">Joint Secretary of the Mumbai Suburban District Chess Association</span>.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="p-6 bg-white border-2 border-[#1A1A1A] rounded-2xl shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-[6px_6px_0px_0px_#1A1A1A] transition-all duration-300 group"
                >
                  <stat.icon className="w-8 h-8 text-[#1A1A1A] mb-4 group-hover:scale-110 transition-transform" />
                  <CountUpNumber
                    value={stat.value}
                    suffix={stat.suffix}
                    className="block text-4xl font-['Architects_Daughter'] font-bold text-[#1A1A1A] mb-1"
                  />
                  <div className="text-lg font-['Gochi_Hand'] text-gray-800">{stat.label}</div>
                  <div className="text-sm font-sans text-gray-500 mt-1">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Below: Two Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 lg:mt-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="bg-[#A2D2FF] border-2 border-[#1A1A1A] rounded-3xl p-8 sm:p-10 shadow-[8px_8px_0px_0px_#1A1A1A] group"
          >
            <div className="w-16 h-16 bg-white border-2 border-[#1A1A1A] rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_#1A1A1A] mb-6 -rotate-6 group-hover:rotate-12 transition-transform">
              <Trophy className="w-8 h-8 text-[#1A1A1A]" />
            </div>
            <h4 className="text-3xl font-['Architects_Daughter'] font-bold mb-4 text-[#1A1A1A]">Tournament Organiser</h4>
            <p className="text-[#1A1A1A] font-sans leading-relaxed mb-8 text-lg opacity-90">
              Successfully organised and executed over 100+ chess tournaments, fostering competitive excellence and providing platforms for emerging talents to shine.
            </p>
            <ul className="space-y-4 font-['Gochi_Hand'] text-xl">
              <li className="flex items-center gap-3 text-[#1A1A1A]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                100+ Tournaments Directed
              </li>
              <li className="flex items-center gap-3 text-[#1A1A1A]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                Professional Event Management
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ y: -8 }}
            className="bg-[#FFC8DD] border-2 border-[#1A1A1A] rounded-3xl p-8 sm:p-10 shadow-[8px_8px_0px_0px_#1A1A1A] group"
          >
            <div className="w-16 h-16 bg-white border-2 border-[#1A1A1A] rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_#1A1A1A] mb-6 rotate-6 group-hover:-rotate-12 transition-transform">
              <Mic className="w-8 h-8 text-[#1A1A1A]" />
            </div>
            <h4 className="text-3xl font-['Architects_Daughter'] font-bold mb-4 text-[#1A1A1A]">Motivational Speaker</h4>
            <p className="text-[#1A1A1A] font-sans leading-relaxed mb-8 text-lg opacity-90">
              Translating the profound strategies of chess into life lessons. Inspiring students and professionals on focus, discipline, and strategic thinking.
            </p>
            <ul className="space-y-4 font-['Gochi_Hand'] text-xl">
              <li className="flex items-center gap-3 text-[#1A1A1A]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                Focus & Discipline Workshops
              </li>
              <li className="flex items-center gap-3 text-[#1A1A1A]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                Strategic Life Planning
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
