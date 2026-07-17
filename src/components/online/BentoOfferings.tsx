
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  User, 
  LayoutDashboard, 
  BookOpen, 
  Trophy, 
  BarChart3, 
  ChevronRight,
  TrendingUp,
  Target
} from 'lucide-react';

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const BentoCard: React.FC<BentoCardProps> = ({ children, className = "", delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover="hover"
      className={`relative group h-full ${className}`}
    >
      <motion.div
        variants={{
          hover: { opacity: 1, scale: 1.02 }
        }}
        initial={{ opacity: 0 }}
        className="absolute -inset-[2px] rounded-[3.1rem] overflow-hidden pointer-events-none z-0"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,#f59e0b_25%,transparent_50%,#ffffff_75%,transparent_100%)] opacity-30 group-hover:opacity-100 transition-opacity blur-[2px]"
        />
      </motion.div>

      <motion.div
        variants={{
          hover: { 
            scale: 1.03, 
            y: -10,
            backgroundColor: "rgba(99, 14, 14, 0.85)",
            boxShadow: "0 40px 100px -20px rgba(0,0,0,0.8), 0 0 30px rgba(245, 158, 11, 0.1)"
          }
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="relative z-10 h-full w-full glass-card p-10 rounded-[3rem] overflow-hidden flex flex-col justify-between cursor-pointer border-white/10"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        {children}
      </motion.div>
    </motion.div>
  );
};

const BentoOfferings: React.FC = () => {
  return (
    <section id="offerings" className="py-40 relative overflow-hidden bg-white/5">
      <div className="container mx-auto px-8 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center md:text-left"
        >
          <div className="text-white/50 text-[13px] font-black tracking-[0.4em] uppercase mb-6">The Elite Ecosystem</div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] max-w-4xl">Everything you need to <span className="text-yellow-400 drop-shadow-lg italic">dominate.</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[420px]">
          
          {/* Card 1: Group Classes */}
          <BentoCard delay={0.1}>
            <div>
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center border border-white/30 mb-8 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-3xl font-black mb-4">Group Classes</h4>
              <p className="text-white/70 text-lg leading-relaxed font-medium">Collaborative high-intensity training with peer groups. Master the psychological aspect of chess through shared arena play.</p>
            </div>
            <div className="flex items-center gap-2 text-yellow-400 font-black text-sm uppercase tracking-widest mt-6 group-hover:translate-x-2 transition-transform">
              Learn More <ChevronRight size={16} />
            </div>
          </BentoCard>

          {/* Card 2: 1-on-1 Sessions */}
          <BentoCard delay={0.2}>
            <div>
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center border border-white/30 mb-8 group-hover:scale-110 transition-transform">
                <User className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-3xl font-black mb-4">1-on-1 Sessions</h4>
              <p className="text-white/70 text-lg leading-relaxed font-medium">Surgical focus on your specific weaknesses. Custom opening theory and personalized game review with expert coaches.</p>
            </div>
            <div className="flex items-center gap-2 text-yellow-400 font-black text-sm uppercase tracking-widest mt-6 group-hover:translate-x-2 transition-transform">
              Book Session <ChevronRight size={16} />
            </div>
          </BentoCard>

          {/* Card 3: Personalized Student Dashboard */}
          <BentoCard delay={0.3} className="lg:row-span-2">
            <div className="flex flex-col h-full">
              <div className="mb-10">
                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30 mb-8 group-hover:rotate-6 transition-transform">
                  <LayoutDashboard className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="text-4xl font-black mb-6 leading-tight">Student <br/>Dashboard</h4>
                <p className="text-white/70 text-lg leading-relaxed font-medium">A high-tech terminal to track your Elo rating, win rates, and tactical sharpness in real-time.</p>
              </div>
              
              <div className="mt-auto p-6 bg-black/40 rounded-3xl border border-white/10 overflow-hidden">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs font-black uppercase text-white/40 tracking-widest">
                    <span>Performance</span>
                    <span className="text-emerald-400">+14% Up</span>
                  </div>
                  <div className="h-32 flex items-end gap-2">
                    {[20, 50, 40, 80, 60, 100, 90].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="flex-1 bg-gradient-to-t from-blue-600/20 to-blue-400/60 rounded-t-lg"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Card 4: Personally Assigned Homework */}
          <BentoCard delay={0.4}>
            <div>
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center border border-emerald-500/30 mb-8 group-hover:-rotate-6 transition-transform">
                <BookOpen className="w-8 h-8 text-emerald-400" />
              </div>
              <h4 className="text-3xl font-black mb-4">Assigned Homework</h4>
              <p className="text-white/70 text-lg leading-relaxed font-medium">Daily curated puzzles tailored to your rating level. Theory drills that ensure you never forget an opening line again.</p>
            </div>
            <div className="mt-8 flex gap-3">
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="w-[68%] h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              </div>
              <span className="text-[10px] font-black text-emerald-400">68%</span>
            </div>
          </BentoCard>

          {/* Card 5: Arena Tournament & Live Progress */}
          <BentoCard delay={0.5}>
             <div className="flex flex-col h-full">
                <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center border border-red-500/30 mb-8 group-hover:scale-125 transition-transform">
                  <Trophy className="w-8 h-8 text-red-500" />
                </div>
                <h4 className="text-3xl font-black mb-4">Arena Tournaments</h4>
                <p className="text-white/70 text-lg leading-relaxed font-medium">Live competitive tournaments with real-time progress updates. Climb the academy leaderboard every weekend.</p>
                
                <div className="mt-8 flex flex-col gap-2">
                  <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs font-bold text-white/80">LIVE: Sunday Blitz Cup</span>
                  </div>
                </div>
             </div>
          </BentoCard>

          {/* Card 6: Monthly Parent Report */}
          <BentoCard delay={0.6} className="md:col-span-2 lg:col-span-2">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-2xl flex items-center justify-center border border-yellow-500/30 mb-8 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-8 h-8 text-yellow-500" />
                </div>
                <h4 className="text-4xl font-black mb-6">Monthly Parent Reports</h4>
                <p className="text-white/70 text-lg leading-relaxed font-medium">Granular monthly PDF reports detailing behavioral progress, tactical sharpness, and long-term Elo trajectories.</p>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4 w-full">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center justify-center gap-3">
                  <TrendingUp className="text-emerald-400" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Growth</span>
                </div>
                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center justify-center gap-3">
                  <Target className="text-yellow-400" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Accuracy</span>
                </div>
              </div>
            </div>
          </BentoCard>

        </div>
      </div>

      <div className="absolute -top-[10%] -left-[5%] w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[150px] -z-10" />
    </section>
  );
};

export default BentoOfferings;
