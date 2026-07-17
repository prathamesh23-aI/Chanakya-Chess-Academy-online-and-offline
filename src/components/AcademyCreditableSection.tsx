import React from 'react';
import { motion } from 'motion/react';
import { BadgeCheck, Medal, Sparkles } from 'lucide-react';

const creditablePoints = [
  {
    icon: Medal,
    title: 'Proud student moments',
    description: 'The academy celebrates real outcomes through tournaments, awards, and steady student progress.',
  },
  {
    icon: BadgeCheck,
    title: 'Trusted coaching culture',
    description: 'Parents value the consistency, discipline, and personal attention built into every training batch.',
  },
  {
    icon: Sparkles,
    title: 'Growing academy identity',
    description: 'From classrooms to recognition events, the academy continues to build a strong and visible presence.',
  },
];

export default function AcademyCreditableSection() {
  return (
    <section id="creditable" className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative"
          >
            <div className="absolute -top-5 -left-5 w-24 h-24 rounded-[28px] bg-[#FFD166] border-2 border-[#1A1A1A] -rotate-12 hidden sm:block" />
            <div className="group relative overflow-hidden rounded-[30px] border-2 border-[#1A1A1A] bg-[#FFF8E1] shadow-[10px_10px_0px_0px_#1A1A1A]">
              <img
                src="/academy-creditable.jpg"
                alt="Chanakya Chess Academy students proudly holding trophies in a classroom celebration"
                className="w-full aspect-[4/3] object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#1A1A1A] bg-[#FFD166] text-[#1A1A1A] shadow-[4px_4px_0px_0px_#1A1A1A] mb-6">
              <BadgeCheck className="w-5 h-5" />
              <span className="font-['Gochi_Hand'] text-xl">Recognition and reputation</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-['Architects_Daughter'] font-bold text-[#1A1A1A] mb-4">
              Academy Creditable
            </h2>
            <p className="text-lg sm:text-xl text-[#1A1A1A]/70 leading-relaxed mb-8 max-w-2xl">
              Recognized achievements and milestones of our academy
            </p>

            <div className="bg-[#FDFCF8] border-2 border-[#1A1A1A] rounded-[28px] p-6 sm:p-8 shadow-[8px_8px_0px_0px_#FFD166]">
              <p className="text-base sm:text-lg leading-relaxed text-[#1A1A1A]/75 mb-6">
                Chanakya Chess Academy has grown through committed coaching, student success, and proud moments that
                reflect the academy&apos;s discipline and vision. This section highlights the kind of environment where
                learning turns into achievement.
              </p>

              <div className="space-y-4">
                {creditablePoints.map((point, index) => (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="flex items-start gap-4 rounded-2xl border border-[#1A1A1A]/10 bg-white p-4 hover:-translate-y-1 transition-transform"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-2xl border-2 border-[#1A1A1A] bg-[#FFF0B3] flex items-center justify-center">
                      <point.icon className="w-6 h-6 text-[#1A1A1A]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#1A1A1A] mb-1">{point.title}</h3>
                      <p className="text-[#1A1A1A]/70 leading-relaxed">{point.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
