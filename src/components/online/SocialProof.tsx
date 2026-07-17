
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Aarushi Desai",
    role: "Parent",
    text: "Nitin Sir is an excellent coach. My child has learned a lot and her interest in chess has grown immensely. His teaching style is patient and highly recommended!",
    stars: 5
  },
  {
    name: "Siddharth K",
    role: "Student",
    text: "Amazing place to learn chess. The coaching at Chanakya Chess Academy is top-notch. They focus on fundamentals, opening preparations, and deep middlegame strategy.",
    stars: 5
  },
  {
    name: "Neelam Shah",
    role: "Parent",
    text: "Very professional and kid-friendly environment. Nitin Sir's teaching methods are very clear and he gives personal attention to correct every student's mistakes.",
    stars: 5
  },
  {
    name: "Rohan Mehta",
    role: "FIDE Rated Player",
    text: "Best chess academy in Borivali! The regular arena tournaments have given me practical experience and significantly boosted my ELO rating. Proud to be a student here.",
    stars: 5
  },
  {
    name: "Kavita Joshi",
    role: "Parent",
    text: "We have seen great progress in our son's analytical skills since joining. The academy perfectly balances theory with practical play.",
    stars: 5
  }
];

const SocialProof: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-white/[0.02]">
      <div className="container mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <a 
            href="https://maps.app.goo.gl/BK3PN8CP3m5a2Mpr8" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-4 mb-8 bg-white/5 hover:bg-white/10 transition-all p-3 pr-6 rounded-full border border-white/10 w-fit cursor-pointer group hover:scale-[1.02]"
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1 text-yellow-500 mb-1">
                <span className="text-white font-black mr-1 leading-none text-lg">4.8</span>
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <div className="relative">
                  <Star size={16} className="text-white/20" />
                  <div className="absolute inset-0 overflow-hidden w-[80%]">
                    <Star size={16} fill="currentColor" />
                  </div>
                </div>
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/50 group-hover:text-white/80 transition-colors">Read Google Reviews</p>
            </div>
          </a>
          <h2 className="text-4xl md:text-5xl font-black">Success Stories</h2>
        </motion.div>
        <motion.p 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/60 font-light leading-snug max-w-md border-l-2 md:border-l-0 md:border-r-2 border-red-500/50 pl-4 md:pl-0 md:pr-5 md:text-right"
        >
          Hear from the parents and students who are <br className="hidden lg:block" />
          <strong className="text-white font-black tracking-tight">dominating the board</strong> with us.
        </motion.p>
      </div>

      <div className="overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
        
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 w-max px-6"
        >
          {[...reviews, ...reviews].map((review, idx) => (
            <div key={idx} className="glass-card p-8 rounded-[2rem] w-[350px] shrink-0 border border-white/5">
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-500" fill="currentColor" />
                ))}
              </div>
              <p className="text-white/80 italic mb-6 leading-relaxed">"{review.text}"</p>
              <div>
                <h5 className="font-bold text-white">{review.name}</h5>
                <p className="text-white/40 text-xs uppercase tracking-widest">{review.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;
