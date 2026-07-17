import React from 'react';
import { motion } from 'motion/react';
import { Focus, GraduationCap, Hourglass, Lightbulb, Target, Trophy } from 'lucide-react';

const benefits = [
  {
    title: 'Improves Focus & Concentration',
    description: 'Sharpens attention span and mental clarity through deep calculation.',
    icon: Focus,
  },
  {
    title: 'Enhances Problem-Solving',
    description: 'Teaches how to navigate complex challenges and find creative solutions.',
    icon: Lightbulb,
  },
  {
    title: 'Develops Strategic Thinking',
    description: 'Builds the habit of planning several moves ahead and anticipating outcomes.',
    icon: Target,
  },
  {
    title: 'Builds Patience & Discipline',
    description: 'Fosters emotional control, resilience, and long-term thinking habits.',
    icon: Hourglass,
  },
  {
    title: 'Boosts Confidence',
    description: 'Empowers students through mastery, achievement, and healthy competition.',
    icon: Trophy,
  },
  {
    title: 'Supports Academic Growth',
    description: 'Strengthens logic, pattern recognition, and mathematical reasoning.',
    icon: GraduationCap,
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-24 bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(26,26,26,0.6) 1px, transparent 1px), linear-gradient(rgba(26,26,26,0.6) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-black mb-6"
          >
            Benefits of Learning Chess
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 leading-relaxed mb-6"
          >
            Chess strengthens the mind in ways that go far beyond the board, helping students develop habits that
            support learning, decision-making, and confidence.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-yellow-400 mx-auto"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-[28px] shadow-[8px_8px_0px_0px_#1A1A1A] border-2 border-[#1A1A1A] transition-all duration-300 hover:shadow-[12px_12px_0px_0px_#1A1A1A]"
            >
              <motion.div
                className="w-14 h-14 bg-yellow-100 rounded-2xl border-2 border-[#1A1A1A] flex items-center justify-center mb-6"
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.2,
                }}
              >
                <benefit.icon className="w-7 h-7 text-yellow-600" strokeWidth={1.5} />
              </motion.div>
              <h3 className="text-xl font-bold text-black mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
