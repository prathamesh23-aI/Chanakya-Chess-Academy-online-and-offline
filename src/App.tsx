import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Crown,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Target,
  Zap,
} from 'lucide-react';
import AcademyCreditableSection from './components/AcademyCreditableSection';
import BenefitsSection from './components/BenefitsSection';
import ChessFactModal from './components/ChessFactModal';
import CoachProfile from './components/CoachProfile';
import CountUpNumber from './components/CountUpNumber';
import { DemoModal } from './components/DemoModal';
import Roadmap from './components/Roadmap';
import ModeToggle from './components/ModeToggle';

import OnlineHome from './pages/online/Home';
import OnlineStudents from './pages/online/Students';
import TrialFormModal from './components/online/TrialFormModal';

const proofPoints = [
  { label: 'Students mentored', value: 10000, suffix: '+' },
  { label: 'Years of coaching', value: 25, suffix: '+' },
  { label: 'Tournament winners', value: 500, suffix: '+' },
];

const quickWins = [
  {
    icon: Target,
    title: 'Focused coaching',
    description: 'Clear teaching and structured practice help students improve with confidence.',
  },
  {
    icon: BookOpen,
    title: 'Academy milestones',
    description: 'The homepage now highlights recognitions and proud moments from the academy journey.',
  },
  {
    icon: Zap,
    title: 'Simple next step',
    description: 'Families can explore the academy and move straight into a demo booking flow.',
  },
];

export default function App() {
  const [academyMode, setAcademyMode] = useState<'online' | 'offline'>('online');
  const [showTrialModal, setShowTrialModal] = useState(false);

  const [clickCount, setClickCount] = useState(0);
  const [isFactModalOpen, setIsFactModalOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [academyMode]);

  useEffect(() => {
    if (clickCount === 5) {
      setIsFactModalOpen(true);
      setClickCount(0);
    }
  }, [clickCount]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX - window.innerWidth / 2);
    mouseY.set(clientY - window.innerHeight / 2);
  };

  const springConfig = { damping: 25, stiffness: 150 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const heroCrownX = useTransform(mouseXSpring, [-1000, 1000], [-80, 80]);
  const heroCrownY = useTransform(mouseYSpring, [-1000, 1000], [-80, 80]);
  const heroStarX = useTransform(mouseXSpring, [-1000, 1000], [100, -100]);
  const heroStarY = useTransform(mouseYSpring, [-1000, 1000], [100, -100]);

  const openDemo = () => setIsDemoOpen(true);

  if (academyMode === 'online') {
    return (
      <Router>
        <TrialFormModal
          isOpen={showTrialModal}
          onClose={() => setShowTrialModal(false)}
        />
        <Routes>
          <Route
            path="/"
            element={
              <OnlineHome
                onJoinClick={() => setShowTrialModal(true)}
                academyMode={academyMode}
                onToggleMode={setAcademyMode}
              />
            }
          />
          <Route
            path="/students"
            element={
              <OnlineStudents
                onJoinClick={() => setShowTrialModal(true)}
                academyMode={academyMode}
                onToggleMode={setAcademyMode}
              />
            }
          />
        </Routes>
      </Router>
    );
  }

  return (
    <div
      className="offline-academy-theme min-h-screen bg-[#FDFCF8] text-[#1A1A1A] font-sans selection:bg-[#FFD166] selection:text-[#1A1A1A]"
      onMouseMove={handleMouseMove}
    >
      <nav className="border-b-2 border-[#1A1A1A] bg-white/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => setClickCount((prev) => prev + 1)}>
            <div className="w-12 h-12 bg-[#0A1128] border-2 border-[#1A1A1A] rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_#1A1A1A]">
              <img src="/chanakya-logo.jpg" alt="Chanakya Logo" className="w-full h-full object-cover object-center" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-serif font-bold text-lg tracking-wider text-[#1A1A1A] leading-none">CHANAKYA</span>
              <span className="font-['Gochi_Hand'] text-xs font-semibold tracking-widest text-gray-700">CHESS ACADEMY</span>
            </div>
          </div>

          <ModeToggle mode={academyMode} onToggle={setAcademyMode} />

          <div className="hidden md:flex items-center gap-6 lg:gap-8 font-['Gochi_Hand'] text-xl">
            <a href="#about" className="hover:text-[#A2D2FF] transition-colors">About</a>
            <a href="#roadmap" className="hover:text-[#FFC8DD] transition-colors">Journey</a>
            <a href="#creditable" className="hover:text-[#C7F9CC] transition-colors">Creditable</a>
            <a href="#contact" className="hover:text-[#FFD166] transition-colors">Contact</a>
          </div>

          <button
            onClick={openDemo}
            className="bg-[#A2D2FF] px-4 sm:px-6 py-2 border-2 border-[#1A1A1A] font-['Gochi_Hand'] text-lg sm:text-xl shadow-[4px_4px_0px_0px_#1A1A1A] hover:shadow-[2px_2px_0px_0px_#1A1A1A] hover:translate-x-[2px] hover:translate-y-[2px] transition-all rounded-lg -rotate-2"
          >
            Book Demo
          </button>
        </div>
      </nav>

      <section className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 overflow-hidden">
        <motion.div style={{ x: heroCrownX, y: heroCrownY }} className="absolute top-16 left-4 sm:left-10 z-0">
          <motion.div
            className="opacity-20"
            animate={{ y: [0, -20, 0], rotate: [12, 20, 12] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Crown className="w-20 h-20 sm:w-24 sm:h-24" strokeWidth={1} />
          </motion.div>
        </motion.div>

        <motion.div style={{ x: heroStarX, y: heroStarY }} className="absolute bottom-16 right-4 sm:right-10 z-0">
          <motion.div
            className="opacity-20"
            animate={{ y: [0, 20, 0], rotate: [-12, -20, -12] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <Star className="w-24 h-24 sm:w-32 sm:h-32" strokeWidth={1} />
          </motion.div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            <div>
              <div className="inline-block mb-6 relative">
                <span className="font-['Gochi_Hand'] text-2xl text-[#1A1A1A] bg-[#FFD166] px-4 py-1 border-2 border-[#1A1A1A] rounded-full rotate-3 inline-block shadow-[4px_4px_0px_0px_#1A1A1A]">
                  Chess coaching with clarity, confidence, and competition focus
                </span>
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-['Architects_Daughter'] font-bold text-[#1A1A1A] mb-6 leading-[0.95]">
                Build Thinkers,
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10">Not Just Players</span>
                  <svg className="absolute w-full h-6 -bottom-2 left-0 text-[#FFC8DD] -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <path d="M0 10 Q 50 20 100 10" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-700 max-w-2xl mb-10 leading-relaxed">
                Chanakya Chess Academy helps students grow through focused coaching, strategic thinking, and a joyful
                learning experience that builds confidence on and off the board.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-10">
                <button
                  onClick={openDemo}
                  className="bg-[#FFD166] px-8 py-4 border-2 border-[#1A1A1A] font-['Gochi_Hand'] text-2xl shadow-[6px_6px_0px_0px_#1A1A1A] hover:shadow-[2px_2px_0px_0px_#1A1A1A] hover:translate-x-[4px] hover:translate-y-[4px] transition-all rounded-xl flex items-center gap-3"
                >
                  Book Free Demo <ArrowRight className="w-6 h-6" />
                </button>
                <a
                  href="#creditable"
                  className="bg-white px-8 py-4 border-2 border-[#1A1A1A] font-['Gochi_Hand'] text-2xl shadow-[6px_6px_0px_0px_#1A1A1A] hover:shadow-[2px_2px_0px_0px_#1A1A1A] hover:translate-x-[4px] hover:translate-y-[4px] transition-all rounded-xl"
                >
                  See Milestones
                </a>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 max-w-3xl">
                {proofPoints.map((item) => (
                  <div key={item.label} className="bg-white/90 border-2 border-[#1A1A1A] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#1A1A1A]">
                    <CountUpNumber
                      value={item.value}
                      suffix={item.suffix}
                      className="block text-3xl font-['Architects_Daughter'] font-bold mb-1"
                    />
                    <p className="text-sm uppercase tracking-[0.18em] text-[#1A1A1A]/60">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-white border-2 border-[#1A1A1A] rounded-[32px] p-6 sm:p-8 shadow-[10px_10px_0px_0px_#1A1A1A]">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-[#1A1A1A]/60 mb-2">Why to choose us</p>
                    <h2 className="text-3xl sm:text-4xl font-['Architects_Daughter'] font-bold">A learning space with purpose</h2>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-[#C7F9CC] border-2 border-[#1A1A1A] flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-[#1A1A1A]" />
                  </div>
                </div>

                <div className="space-y-4">
                  {quickWins.map((item) => (
                    <div key={item.title} className="flex items-start gap-4 bg-[#FDFCF8] border border-[#1A1A1A]/10 rounded-2xl p-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#A2D2FF] border-2 border-[#1A1A1A] flex items-center justify-center shrink-0">
                        <item.icon className="w-6 h-6 text-[#1A1A1A]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                        <p className="text-[#1A1A1A]/70 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-5 rounded-2xl bg-[#1A1A1A] text-white">
                  <p className="text-sm uppercase tracking-[0.18em] text-white/60 mb-2">Best next step</p>
                  <p className="text-lg leading-relaxed text-white/80 mb-4">
                    Book a free demo session and see how the academy matches your child's current level and goals.
                  </p>
                  <button
                    onClick={openDemo}
                    className="inline-flex items-center gap-2 bg-[#FFD166] text-[#1A1A1A] px-5 py-3 rounded-2xl border-2 border-[#FFD166] font-semibold"
                  >
                    Open booking form
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="roadmap">
        <Roadmap />
      </div>

      <div id="about">
        <CoachProfile />
      </div>

      <AcademyCreditableSection />

      <div id="benefits">
        <BenefitsSection />
      </div>

      <footer id="contact" className="bg-[#1A1A1A] text-white py-16 border-t-8 border-[#FFD166]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr_0.8fr] gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#0A1128] border-2 border-[#FFD166] rounded-xl overflow-hidden">
                  <img src="/chanakya-logo.jpg" alt="Chanakya Logo" className="w-full h-full object-cover object-center" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-2xl tracking-wider text-[#FFD166] leading-none">CHANAKYA</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-gray-300 uppercase mt-1">CHESS ACADEMY</span>
                </div>
              </div>
              <p className="font-sans text-gray-400 max-w-xl mb-6 leading-relaxed">
                Empowering students through strategy, discipline, and purposeful coaching for every stage of the chess journey.
              </p>
              <a
                href="https://www.instagram.com/chanakyachessacademy1?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 mb-6 bg-white text-[#1A1A1A] px-5 py-3 rounded-2xl border-2 border-white font-semibold hover:bg-[#FFD166] hover:border-[#FFD166] transition-colors"
              >
                <span className="w-10 h-10 rounded-full border-2 border-[#1A1A1A] bg-[#FFD166] flex items-center justify-center">
                  <Instagram className="w-5 h-5 text-[#1A1A1A]" />
                </span>
                Follow us on Instagram
              </a>
              <button
                onClick={openDemo}
                className="bg-[#FFD166] text-[#1A1A1A] px-6 py-3 rounded-2xl border-2 border-[#FFD166] font-semibold hover:bg-white hover:border-white transition-colors"
              >
                Book a free demo class
              </button>
            </div>

            <div>
              <h4 className="font-['Architects_Daughter'] text-2xl mb-6 text-[#A2D2FF]">Contact Us</h4>
              <ul className="space-y-4 font-sans text-gray-300">
                <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#FFD166]" /> 9769434181</li>
                <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-[#FFD166]" /> nitinwarde2004@yahoo.com</li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FFD166] shrink-0 mt-1" />
                  1 Devi Nagar, New Link Rd, near Metro Station, Eksar Village, Eksar Borivali West, Mumbai, Maharashtra 400103, India
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-['Architects_Daughter'] text-2xl mb-6 text-[#FFC8DD]">Quick Links</h4>
              <ul className="space-y-3 font-['Gochi_Hand'] text-xl text-gray-300">
                <li><a href="#about" className="hover:text-[#FFD166] transition-colors">About Coach</a></li>
                <li><a href="#creditable" className="hover:text-[#FFD166] transition-colors">Academy Creditable</a></li>
                <li><a href="#benefits" className="hover:text-[#FFD166] transition-colors">Benefits</a></li>
                <li><button onClick={openDemo} className="hover:text-[#FFD166] transition-colors">Register / Demo</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center font-sans text-gray-500">
            <p>&copy; {new Date().getFullYear()} Chanakya Chess Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <ChessFactModal isOpen={isFactModalOpen} onClose={() => setIsFactModalOpen(false)} />
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </div>
  );
}
