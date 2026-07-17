
import React, { useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { Users, Trophy, Zap } from 'lucide-react';

const Counter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { stiffness: 40, damping: 20 });
  const displayValue = useTransform(spring, (current) => Math.floor(current).toLocaleString());

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return (
    <span ref={ref}>
      <motion.span>{displayValue}</motion.span>
      {suffix}
    </span>
  );
};

interface StatsCardProps {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  delay?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ icon, value, suffix, label, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover="hover"
      className="relative group h-full"
    >
      {/* Animated Gradient Border / Glow Layer */}
      <motion.div
        variants={{
          hover: { opacity: 1, scale: 1.02 }
        }}
        initial={{ opacity: 0 }}
        className="absolute -inset-[2px] rounded-[2.5rem] overflow-hidden pointer-events-none z-0"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,#f59e0b_25%,transparent_50%,#ffffff_75%,transparent_100%)] opacity-30 group-hover:opacity-100 transition-opacity blur-[2px]"
        />
      </motion.div>

      {/* Main Content Card with specific hover scale and bg change */}
      <motion.div
        variants={{
          hover: { 
            scale: 1.03, 
            backgroundColor: "rgba(153, 27, 27, 0.8)", // Slightly brighter/more solid red on hover
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
          }
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative z-10 h-full w-full glass-card p-10 rounded-[2.5rem] flex flex-col items-center justify-center text-center border-white/10"
      >
        <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/20 transition-all border border-white/20">
          {icon}
        </div>
        <h3 className="text-5xl font-black mb-2 tracking-tighter">
          <Counter value={value} suffix={suffix} />
        </h3>
        <p className="text-white/50 text-xs font-black uppercase tracking-[0.3em]">{label}</p>
      </motion.div>
    </motion.div>
  );
};

const StatsTicker: React.FC = () => {
  return (
    <div className="relative py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <StatsCard 
            icon={<Users className="w-7 h-7" />}
            value={5000}
            suffix="+"
            label="Students Trained"
            delay={0.1}
          />

          <StatsCard 
            icon={<Trophy className="w-7 h-7" />}
            value={120}
            suffix="+"
            label="FIDE Rated Players"
            delay={0.2}
          />

          <StatsCard 
            icon={<Zap className="w-7 h-7 text-yellow-400" />}
            value={24}
            suffix=""
            label="Active Live Classes"
            delay={0.3}
          />

        </div>
      </div>
    </div>
  );
};

export default StatsTicker;
