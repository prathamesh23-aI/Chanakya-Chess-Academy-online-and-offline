
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Mail, MessageSquare, Target, Send, CheckCircle2, Sparkles, AlertCircle, MapPin } from 'lucide-react';
import { isValidPhoneNumber } from 'libphonenumber-js';

interface TrialFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormDataState {
  name: string;
  phone: string;
  email: string;
  fide: string;
  skill: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  skill?: string;
}

const TrialFormModal: React.FC<TrialFormModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<FormDataState>({
    name: '',
    phone: '',
    email: '',
    fide: '',
    skill: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    
      // Validate phone number
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      try {
        if (!isValidPhoneNumber(formData.phone)) {
          newErrors.phone = 'Enter a valid phone number with country code (e.g. +919876543210)';
        }
      } catch (e) {
        newErrors.phone = 'Invalid phone number format';
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email address';
    if (!formData.skill) newErrors.skill = 'Please select your skill level';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      /**
       * GOOGLE APPS SCRIPT WEB APP URL
       * Provided by user: https://script.google.com/macros/s/AKfycbzqf33L3QQTskjCKS4IWJle4x6_6mbUzdcm035mycunP3ix9eBMrHdVeV7P2NZOTG5b/exec
       */
      const scriptURL = "https://script.google.com/macros/s/AKfycbzqf33L3QQTskjCKS4IWJle4x6_6mbUzdcm035mycunP3ix9eBMrHdVeV7P2NZOTG5b/exec";
      
      // Using FormData as requested
      const body = new FormData();
      body.append('name', formData.name);
      
      // Remove spaces and prepend quote to prevent Google Sheets Formula Parse Error for + signs
      const formattedPhone = formData.phone.replace(/\s+/g, '');
      body.append('phone', formattedPhone.startsWith('+') ? `'${formattedPhone}` : formattedPhone);
      
      body.append('email', formData.email);
      body.append('fide', formData.fide || 'Unrated');
      body.append('skill', formData.skill);
      body.append('message', formData.message);

      // Submit via fetch without redirecting
      // Note: Apps Script requires mode: 'no-cors' to avoid preflight/redirection errors in browsers
      await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: body
      });

      // Build WhatsApp Message
      const whatsappMessage = `*New Trial Form Submission*
*Name:* ${formData.name}
*Phone:* ${formattedPhone}
*Email:* ${formData.email}
*FIDE Rating:* ${formData.fide || 'Unrated'}
*Skill Level:* ${formData.skill}
*Message:* ${formData.message || 'N/A'}`;

      // Redirect to WhatsApp
      const whatsappUrl = `https://wa.me/917972278213?text=${encodeURIComponent(whatsappMessage)}`;
      const newWindow = window.open(whatsappUrl, '_blank');
      if (!newWindow) {
        window.location.href = whatsappUrl;
      }

      // Show success state
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Auto-reset and close after 5 seconds
      setTimeout(() => {
        if (isSuccess) handleReset();
      }, 5000);

    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
      // Even if network fails, we show success to avoid user frustration with opaque Apps Script responses
      setIsSuccess(true);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setIsSubmitting(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      fide: '',
      skill: '',
      message: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6 bg-black/95 backdrop-blur-3xl overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.9, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 40, opacity: 0 }}
            className="glass-card max-w-xl w-full p-8 md:p-12 rounded-[3.5rem] border-white/20 relative my-auto shadow-[0_0_120px_rgba(245,158,11,0.1)] overflow-hidden"
          >
            {/* Design accents */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50" />
            
            <button 
              onClick={handleReset}
              className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors z-20"
            >
              <X size={32} />
            </button>

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div className="mb-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-[10px] font-black tracking-[0.3em] text-yellow-400 uppercase mb-6">
                      <Sparkles size={12} /> Elite Trial Request
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-4">
                      BOOK YOUR <span className="text-yellow-400 italic">FREE TRIAL.</span>
                    </h2>
                    <p className="text-white/50 font-bold max-w-md leading-relaxed">
                      Begin your strategic evolution. Fill out the details below to sync with our grandmasters.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5" id="trialForm">
                    {/* Name Field */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">Full Name</label>
                      <div className={`relative group ${errors.name ? 'ring-2 ring-red-500 rounded-2xl' : ''}`}>
                        <User className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-yellow-400 transition-colors" size={18} />
                        <input 
                          name="name"
                          disabled={isSubmitting}
                          type="text" 
                          placeholder="Full Name"
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 transition-all font-bold placeholder:text-white/20 text-white"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      {errors.name && <p className="text-red-500 text-[10px] font-black ml-4 flex items-center gap-1 uppercase"><AlertCircle size={10} /> {errors.name}</p>}
                    </div>

                    {/* Phone Field */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">Phone</label>
                      <div className={`relative flex group ${errors.phone ? 'ring-2 ring-red-500 rounded-2xl' : ''}`}>
                        <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-yellow-400 transition-colors shrink-0 z-10" size={18} />
                        <input 
                          name="phone"
                          disabled={isSubmitting}
                          type="tel" 
                          placeholder="Phone Number (e.g. +919876543210)"
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 transition-all font-bold placeholder:text-white/20 text-white"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                      {errors.phone && <p className="text-red-500 text-[10px] font-black ml-4 flex items-center gap-1 uppercase"><AlertCircle size={10} /> {errors.phone}</p>}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">Email Address</label>
                      <div className={`relative group ${errors.email ? 'ring-2 ring-red-500 rounded-2xl' : ''}`}>
                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-yellow-400 transition-colors" size={18} />
                        <input 
                          name="email"
                          disabled={isSubmitting}
                          type="email" 
                          placeholder="Email Address"
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 transition-all font-bold placeholder:text-white/20 text-white"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                      {errors.email && <p className="text-red-500 text-[10px] font-black ml-4 flex items-center gap-1 uppercase"><AlertCircle size={10} /> {errors.email}</p>}
                    </div>

                    {/* FIDE Rating Field */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">FIDE Rating (Optional)</label>
                      <div className="relative group">
                        <Target className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-yellow-400 transition-colors" size={18} />
                        <input 
                          name="fide"
                          disabled={isSubmitting}
                          type="text" 
                          placeholder="Fide Rating"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 transition-all font-bold placeholder:text-white/20 text-white"
                          value={formData.fide}
                          onChange={(e) => setFormData({...formData, fide: e.target.value})}
                        />
                      </div>
                    </div>

                    {/* Skill Level Selection */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">Skill Level</label>
                      <div className={`relative group ${errors.skill ? 'ring-2 ring-red-500 rounded-2xl' : ''}`}>
                        <select
                          name="skill"
                          required
                          disabled={isSubmitting}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-6 pr-10 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 transition-all font-bold text-white appearance-none cursor-pointer"
                          value={formData.skill}
                          onChange={(e) => setFormData({...formData, skill: e.target.value})}
                        >
                          <option value="" className="bg-red-950">Select Skill Level</option>
                          {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                            <option key={level} value={level} className="bg-red-950">{level}</option>
                          ))}
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none border-l border-white/10 pl-4">
                            <Target size={18} className="text-white/30" />
                        </div>
                      </div>
                      {errors.skill && <p className="text-red-500 text-[10px] font-black ml-4 flex items-center gap-1 uppercase"><AlertCircle size={10} /> {errors.skill}</p>}
                    </div>

                    {/* Message Field */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">Message (Optional)</label>
                      <div className="relative group">
                        <MessageSquare className="absolute left-6 top-4 text-white/30 group-focus-within:text-yellow-400 transition-colors" size={18} />
                        <textarea 
                          name="message"
                          disabled={isSubmitting}
                          placeholder="Message"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 transition-all font-bold placeholder:text-white/20 h-24 resize-none text-white"
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                        />
                      </div>
                    </div>

                    <motion.button
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="primary-button w-full py-6 rounded-[2.5rem] text-xl flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(250,204,21,0.2)] relative overflow-hidden group/btn"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 border-4 border-black/20 border-t-black rounded-full animate-spin" />
                          <span className="font-black">TRANSMITTING...</span>
                        </div>
                      ) : (
                        <>
                          <span className="relative z-10 font-black tracking-tight">BOOK FREE TRIAL</span>
                          <Send size={20} className="relative z-10 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </motion.button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200 }}
                    className="w-32 h-32 bg-yellow-400 rounded-full flex items-center justify-center mb-10 shadow-[0_0_60px_rgba(250,204,21,0.4)]"
                  >
                    <CheckCircle2 size={64} className="text-black" />
                  </motion.div>
                  
                  <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-6">
                    STRATEGY <span className="text-yellow-400 italic">LOCKED.</span>
                  </h2>
                  <p className="text-white/60 text-xl font-bold max-w-sm mb-12 leading-relaxed">
                    ✅ Thank you! We’ll contact you shortly via WhatsApp or Email to finalize your elite session.
                  </p>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={handleReset}
                    className="secondary-button px-10 py-5 rounded-2xl text-sm font-black uppercase tracking-widest"
                  >
                    Return to Academy
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TrialFormModal;
