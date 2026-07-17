import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Footprints, BookOpen, Zap, Compass, Brain, Swords, Crown, ChevronDown, ChevronUp } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Beginner (First Moves)",
    desc: "Learn the board, piece movements, and basic rules.",
    icon: Footprints,
    color: "bg-[#C7F9CC]",
    details: "Understand how each piece moves, the concept of check and checkmate, and the basic rules of the game.",
    resources: ["Chess.com Beginner Guide", "Basic Rules Video"],
    quiz: "Which piece can only move diagonally?"
  },
  {
    id: 2,
    title: "Basics Mastery",
    desc: "Understand opening principles and simple checkmates.",
    icon: BookOpen,
    color: "bg-[#A2D2FF]",
    details: "Learn to control the center, develop pieces quickly, and execute basic checkmates like King+Queen vs King.",
    resources: ["Opening Principles PDF", "Checkmate Practice Tool"],
    quiz: "What is the most important part of the board to control in the opening?"
  },
  {
    id: 3,
    title: "Tactical Thinking",
    desc: "Spot pins, forks, skewers, and tactical combinations.",
    icon: Zap,
    color: "bg-[#FFD166]",
    details: "Train your eyes to see tactical opportunities, learn to calculate simple lines, and defend against threats.",
    resources: ["Tactics Puzzle Set", "Common Tactical Motifs Guide"],
    quiz: "What is a pin in chess?"
  },
  {
    id: 4,
    title: "Positional Understanding",
    desc: "Master pawn structures, outposts, and piece activity.",
    icon: Compass,
    color: "bg-[#FFC8DD]",
    details: "Learn to evaluate positions, understand the value of different pawn structures, and improve your piece placement.",
    resources: ["Positional Play Basics", "Pawn Structure Analysis"],
    quiz: "What is an outpost for a Knight?"
  },
  {
    id: 5,
    title: "Advanced Strategies",
    desc: "Deepen your middle-game planning and endgame technique.",
    icon: Brain,
    color: "bg-[#C7F9CC]",
    details: "Develop long-term plans, master complex endgames, and study classic games of great masters.",
    resources: ["Middle-game Strategy Book", "Endgame Tablebase Guide"],
    quiz: "What is a prophylactic move?"
  },
  {
    id: 6,
    title: "Tournament Ready",
    desc: "Time management, psychology, and opening repertoires.",
    icon: Swords,
    color: "bg-[#A2D2FF]",
    details: "Prepare for competitive play, build a solid opening repertoire, and manage your time effectively under pressure.",
    resources: ["Tournament Psychology Tips", "Opening Repertoire Builder"],
    quiz: "How do you manage time in a blitz game?"
  },
  {
    id: 7,
    title: "Champion Level",
    desc: "Grandmaster analysis, blindfold visualization, and mastery.",
    icon: Crown,
    color: "bg-[#FFD166]",
    details: "Achieve deep understanding, analyze games at a high level, and develop intuition for complex positions.",
    resources: ["Grandmaster Game Database", "Visualization Training"],
    quiz: "What is the ultimate goal in chess?"
  },
];

export default function Roadmap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-24 bg-white border-y-2 border-[#1A1A1A] relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ 
        backgroundImage: `linear-gradient(45deg, #1A1A1A 25%, transparent 25%, transparent 75%, #1A1A1A 75%, #1A1A1A),
                          linear-gradient(45deg, #1A1A1A 25%, transparent 25%, transparent 75%, #1A1A1A 75%, #1A1A1A)`,
        backgroundSize: '40px 40px',
        backgroundPosition: '0 0, 20px 20px'
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl sm:text-6xl font-['Architects_Daughter'] font-bold mb-4 text-[#1A1A1A]">
              Your Chess Journey
            </h2>
            <div className="inline-block relative">
              <span className="text-2xl font-['Gochi_Hand'] text-[#1A1A1A] bg-[#FFD166] px-4 py-1 border-2 border-[#1A1A1A] rounded-md shadow-[4px_4px_0px_0px_#1A1A1A] -rotate-2 inline-block">
                From Beginner to Champion
              </span>
            </div>
          </motion.div>
        </div>

        <div className="relative" ref={containerRef}>
          {/* Central Wavy Line (Desktop) & Left Line (Mobile) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 md:-ml-0.5">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <motion.line
                x1="50%"
                y1="0"
                x2="50%"
                y2="100%"
                stroke="#1A1A1A"
                strokeWidth="4"
                strokeDasharray="12 12"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            </svg>
          </div>

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === step.id;
              return (
                <div key={step.id} className={`flex flex-col md:flex-row items-start md:items-center relative ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Center Node */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20 mt-6 md:mt-0">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", bounce: 0.5 }}
                      className={`w-16 h-16 ${step.color} border-4 border-[#1A1A1A] rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_#1A1A1A] z-20`}
                    >
                      <step.icon className="w-8 h-8 text-[#1A1A1A]" strokeWidth={2.5} />
                    </motion.div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="bg-white border-2 border-[#1A1A1A] p-6 rounded-2xl shadow-[6px_6px_0px_0px_#1A1A1A] transition-all duration-300 relative group"
                    >
                      {/* Step Number Badge */}
                      <div className={`absolute -top-4 ${isEven ? 'md:-right-4 md:left-auto -left-4' : '-left-4'} w-10 h-10 bg-[#1A1A1A] text-white font-['Architects_Daughter'] text-xl font-bold rounded-full flex items-center justify-center border-2 border-white shadow-md rotate-12 group-hover:rotate-0 transition-transform`}>
                        {step.id}
                      </div>

                      <h3 className="text-2xl font-['Architects_Daughter'] font-bold text-[#1A1A1A] mb-2 group-hover:text-[#FFD166] transition-colors">
                        {step.title}
                      </h3>
                      <p className="font-sans text-gray-600 text-lg mb-4">
                        {step.desc}
                      </p>

                      <button 
                        onClick={() => setExpandedId(isExpanded ? null : step.id)}
                        className="flex items-center gap-2 text-[#1A1A1A] font-['Gochi_Hand'] text-lg hover:text-[#FFD166] transition-colors"
                      >
                        {isExpanded ? 'See Less' : 'See More'}
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-6 border-t-2 border-[#1A1A1A] mt-4 font-sans text-gray-700">
                              <p className="mb-4">{step.details}</p>
                              <div className="mb-4">
                                <h4 className="font-bold mb-2">Resources:</h4>
                                <ul className="list-disc list-inside">
                                  {step.resources.map((res, i) => <li key={i}>{res}</li>)}
                                </ul>
                              </div>
                              <div className="bg-[#FDFCF8] p-4 rounded-lg border border-[#1A1A1A]">
                                <h4 className="font-bold mb-2">Quick Quiz:</h4>
                                <p>{step.quiz}</p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Doodle Decoration */}
                      <svg className={`absolute -bottom-4 ${isEven ? 'md:-left-4 md:right-auto -right-4' : '-right-4'} w-8 h-8 text-[#FFC8DD] opacity-0 group-hover:opacity-100 transition-opacity`} viewBox="0 0 100 100" fill="currentColor">
                        <path d="M50,10 L60,40 L90,50 L60,60 L50,90 L40,60 L10,50 L40,40 Z" />
                      </svg>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
