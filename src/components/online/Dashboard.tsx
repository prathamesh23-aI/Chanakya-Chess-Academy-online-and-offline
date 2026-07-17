import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  BookOpen, 
  Users, 
  BarChart3, 
  LogOut, 
  TrendingUp, 
  Calendar,
  CheckCircle2,
  Clock,
  Zap,
  Target
} from 'lucide-react';
import { StudentStats, HomeworkTask, Tournament, ProgressMetric } from '../../types';

interface DashboardProps {
  onLogout: () => void;
}

const mockStats: StudentStats = {
  elo: 1450,
  rank: 12,
  winRate: 68,
  puzzlesSolved: 423,
  nextClass: {
    time: "Today, 5:30 PM",
    topic: "Tactical Openings: Sicilian Defense",
    coach: "Amit Chanakya"
  }
};

const mockHomework: HomeworkTask[] = [
  { id: '1', title: 'Mate in 3 Puzzles (Pack A)', difficulty: 'Medium', dueDate: 'Tomorrow', status: 'Pending' },
  { id: '2', title: 'Tactical Sacrifice Analysis', difficulty: 'Hard', dueDate: 'Friday', status: 'Pending' },
  { id: '3', title: 'Opening Drills: Ruy Lopez', difficulty: 'Easy', dueDate: 'Done', status: 'Completed' },
];

const mockTournaments: Tournament[] = [
  { id: '1', name: 'Borivali Blitz Arena', status: 'Live', players: 42, startTime: 'Ongoing' },
  { id: '2', name: 'U-16 Strategy Open', status: 'Upcoming', players: 128, startTime: 'Sun, 10 AM' },
];

const mockProgress: ProgressMetric = {
  month: "November",
  tactics: 85,
  openings: 72,
  endgame: 64,
  timeManagement: 91
};

const DashboardCard: React.FC<{ children: React.ReactNode; title: string; icon: React.ReactNode; className?: string }> = ({ children, title, icon, className = "" }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`glass-card p-8 rounded-[3rem] border-white/10 flex flex-col h-full ${className}`}
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
        {icon}
      </div>
      <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/50">{title}</h3>
    </div>
    <div className="flex-1">{children}</div>
  </motion.div>
);

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-10 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-tr from-yellow-400 to-red-600 p-1">
              <div className="w-full h-full bg-black rounded-[1.8rem] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" 
                  alt="Student Avatar" 
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2">Welcome back, <span className="text-yellow-400">Arjun.</span></h1>
              <p className="text-white/40 font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Next Session: {mockStats.nextClass.time}
              </p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="glass-card px-8 py-4 rounded-2xl flex items-center gap-3 font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-colors border-white/10"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        {/* Bento Grid Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[minmax(300px,auto)]">
          
          {/* Main Stats Card */}
          <DashboardCard title="Personal Performance" icon={<TrendingUp size={20} />} className="md:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <p className="text-white/40 text-xs font-black uppercase mb-1">Elo Rating</p>
                <h4 className="text-4xl font-black text-yellow-400">{mockStats.elo}</h4>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <p className="text-white/40 text-xs font-black uppercase mb-1">Academy Rank</p>
                <h4 className="text-4xl font-black text-white">#{mockStats.rank}</h4>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <p className="text-white/40 text-xs font-black uppercase mb-1">Win Rate</p>
                <h4 className="text-4xl font-black text-white">{mockStats.winRate}%</h4>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <p className="text-white/40 text-xs font-black uppercase mb-1">Solved</p>
                <h4 className="text-4xl font-black text-white">{mockStats.puzzlesSolved}</h4>
              </div>
            </div>
            
            <div className="h-48 w-full bg-black/40 rounded-3xl border border-white/5 p-8 flex items-end gap-3">
              {[30, 45, 40, 60, 55, 75, 70, 85, 80, 100].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.1, duration: 1 }}
                  className="flex-1 bg-gradient-to-t from-red-600/40 to-yellow-400/60 rounded-t-lg"
                />
              ))}
            </div>
          </DashboardCard>

          {/* Next Class Card */}
          <DashboardCard title="Upcoming Session" icon={<Calendar size={20} />} className="md:col-span-4">
            <div className="bg-red-900/40 border border-white/10 rounded-3xl p-8 h-full flex flex-col justify-between">
              <div>
                <p className="text-yellow-400 font-black text-sm mb-4 flex items-center gap-2">
                  <Clock size={14} /> LIVE IN 3 HOURS
                </p>
                <h4 className="text-2xl font-black leading-tight mb-4">{mockStats.nextClass.topic}</h4>
                <p className="text-white/50 font-bold mb-8">Coach: {mockStats.nextClass.coach}</p>
              </div>
              <button className="primary-button w-full py-5 rounded-2xl flex items-center justify-center gap-3">
                <Zap size={20} fill="currentColor" /> Join Classroom
              </button>
            </div>
          </DashboardCard>

          {/* Homework Section */}
          <DashboardCard title="Active Homework" icon={<BookOpen size={20} />} className="md:col-span-6">
            <div className="space-y-4">
              {mockHomework.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5 group hover:bg-white/10 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${task.status === 'Completed' ? 'bg-emerald-500' : 'bg-yellow-500'}`} />
                    <div>
                      <h5 className="font-bold text-lg mb-1">{task.title}</h5>
                      <p className="text-white/30 text-xs font-black uppercase tracking-widest">
                        Due: {task.dueDate} • Difficulty: {task.difficulty}
                      </p>
                    </div>
                  </div>
                  {task.status === 'Pending' ? (
                    <button className="secondary-button px-6 py-3 rounded-xl text-sm font-black">Solve Now</button>
                  ) : (
                    <CheckCircle2 className="text-emerald-500" size={24} />
                  )}
                </div>
              ))}
            </div>
          </DashboardCard>

          {/* Arena Tournaments */}
          <DashboardCard title="Arena Tournaments" icon={<Trophy size={20} />} className="md:col-span-6">
            <div className="space-y-4">
              {mockTournaments.map((tournament) => (
                <div key={tournament.id} className="relative overflow-hidden p-8 bg-white/5 rounded-3xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${tournament.status === 'Live' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/50'}`}>
                        {tournament.status}
                      </span>
                      <span className="text-white/40 text-xs font-bold flex items-center gap-1">
                        <Users size={12} /> {tournament.players} Players
                      </span>
                    </div>
                    <h4 className="text-xl font-black">{tournament.name}</h4>
                    <p className="text-white/30 text-xs font-bold">{tournament.startTime}</p>
                  </div>
                  <button className={`${tournament.status === 'Live' ? 'primary-button' : 'secondary-button'} px-10 py-4 rounded-2xl relative z-10 font-black`}>
                    {tournament.status === 'Live' ? 'Enter Arena' : 'Pre-Register'}
                  </button>
                  {tournament.status === 'Live' && (
                    <div className="absolute top-0 right-0 bottom-0 w-1 bg-emerald-500 animate-pulse" />
                  )}
                </div>
              ))}
            </div>
          </DashboardCard>

          {/* Parent Report Section */}
          <DashboardCard title="Monthly Parent Insights" icon={<BarChart3 size={20} />} className="md:col-span-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <h4 className="text-3xl font-black mb-4">November Performance Report</h4>
                  <p className="text-white/50 text-lg leading-relaxed">Arjun has shown exceptional growth in <span className="text-emerald-400">Time Management</span> this month. His defensive accuracy against the Sicilian Defense improved by 24%.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Tactical Sharpness", value: mockProgress.tactics },
                    { label: "Endgame Mastery", value: mockProgress.endgame },
                    { label: "Opening Knowledge", value: mockProgress.openings },
                    { label: "Game Psychology", value: mockProgress.timeManagement },
                  ].map((metric, i) => (
                    <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5">
                      <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-2">{metric.label}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${metric.value}%` }}
                            className="h-full bg-yellow-400"
                          />
                        </div>
                        <span className="font-black text-white">{metric.value}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="primary-button px-8 py-5 rounded-2xl flex items-center gap-3">
                   <LogOut className="rotate-90" size={18} /> Download Full PDF Report
                </button>
              </div>

              <div className="relative aspect-square max-w-md mx-auto">
                 {/* Decorative Radar-like visual */}
                 <div className="absolute inset-0 border border-white/10 rounded-full" />
                 <div className="absolute inset-[15%] border border-white/10 rounded-full" />
                 <div className="absolute inset-[30%] border border-white/10 rounded-full" />
                 
                 <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-full h-full relative"
                    >
                       <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-card p-4 rounded-2xl flex items-center gap-2">
                          <Target size={16} className="text-yellow-400" />
                          <span className="text-xs font-black uppercase">Tactics</span>
                       </div>
                       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 glass-card p-4 rounded-2xl flex items-center gap-2">
                          <Users size={16} className="text-yellow-400" />
                          <span className="text-xs font-black uppercase">Endgame</span>
                       </div>
                    </motion.div>
                    
                    <div className="w-48 h-48 bg-yellow-400/20 rounded-full blur-3xl" />
                    <Trophy size={80} className="text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.5)]" />
                 </div>
              </div>
            </div>
          </DashboardCard>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
