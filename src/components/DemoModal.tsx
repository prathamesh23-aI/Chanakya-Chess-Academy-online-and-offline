import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, ChevronDown, Loader2 } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const academyPhone = '919769434181';
  const [formData, setFormData] = useState({
    studentName: '',
    age: '',
    parentName: '',
    email: '',
    phone: '',
    level: 'beginner'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const message = [
        'New Book Demo Class Request',
        `Student Name: ${formData.studentName}`,
        `Age: ${formData.age}`,
        `Parent/Guardian Name: ${formData.parentName}`,
        `Phone Number: ${formData.phone}`,
        `Email Address: ${formData.email}`,
        `Current Chess Level: ${formData.level}`,
      ].join('\n');

      const whatsappUrl = `https://wa.me/${academyPhone}?text=${encodeURIComponent(message)}`;
      const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      if (!popup) {
        window.location.href = whatsappUrl;
      }

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        onClose();
        setFormData({ studentName: '', age: '', parentName: '', phone: '', email: '', level: 'beginner' });
      }, 3000);
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/60 backdrop-blur-sm z-[100] flex items-start justify-center p-4 sm:p-6 overflow-y-auto"
          >
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-2xl rounded-[32px] sm:rounded-[40px] border-4 sm:border-8 border-ink shadow-[8px_8px_0px_0px_#FFD166] sm:shadow-[16px_16px_0px_0px_#FFD166] overflow-hidden my-4 sm:my-8 relative flex-shrink-0"
            >
              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 bg-paper border-2 sm:border-4 border-ink rounded-full flex items-center justify-center hover:bg-marker-yellow transition-colors z-10"
              >
                <X className="text-ink w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <div className="p-6 pt-16 sm:p-12 sm:pt-12">
                <div className="mb-8 sm:mb-10 pr-4 sm:pr-12">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-doodle font-black mb-2 sm:mb-4 leading-tight">Book Your Free Demo</h2>
                  <p className="text-lg sm:text-xl text-ink/70 font-medium">Fill out the details below and your request will be sent directly to our academy WhatsApp.</p>
                </div>

                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-green-50 border-4 border-green-500 rounded-3xl p-8 text-center"
                  >
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send className="text-white w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-black font-doodle text-green-700 mb-2">Request Sent!</h3>
                    <p className="text-lg text-green-600 font-medium">Your demo request has been redirected to the academy contact.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label className="font-bold text-ink uppercase tracking-wider text-sm flex items-center">
                          Student Name <span className="text-red-500 ml-1">*</span>
                        </label>
                        <input 
                          required
                          type="text" 
                          name="studentName"
                          value={formData.studentName}
                          onChange={handleChange}
                          className="w-full bg-paper border-2 sm:border-4 border-ink rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 font-medium focus:outline-none focus:border-marker-blue focus:ring-4 focus:ring-marker-blue/20 focus:-translate-y-1 hover:-translate-y-0.5 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                          placeholder="Enter student's name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-bold text-ink uppercase tracking-wider text-sm flex items-center">
                          Age <span className="text-red-500 ml-1">*</span>
                        </label>
                        <input 
                          required
                          type="number" 
                          name="age"
                          value={formData.age}
                          onChange={handleChange}
                          min="4"
                          max="99"
                          className="w-full bg-paper border-2 sm:border-4 border-ink rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 font-medium focus:outline-none focus:border-marker-blue focus:ring-4 focus:ring-marker-blue/20 focus:-translate-y-1 hover:-translate-y-0.5 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                          placeholder="Student's age"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label className="font-bold text-ink uppercase tracking-wider text-sm flex items-center">
                          Parent/Guardian Name <span className="text-red-500 ml-1">*</span>
                        </label>
                        <input 
                          required
                          type="text" 
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleChange}
                          className="w-full bg-paper border-2 sm:border-4 border-ink rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 font-medium focus:outline-none focus:border-marker-blue focus:ring-4 focus:ring-marker-blue/20 focus:-translate-y-1 hover:-translate-y-0.5 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                          placeholder="Enter parent's name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-bold text-ink uppercase tracking-wider text-sm flex items-center">
                          Phone Number <span className="text-red-500 ml-1">*</span>
                        </label>
                        <input 
                          required
                          type="tel" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-paper border-2 sm:border-4 border-ink rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 font-medium focus:outline-none focus:border-marker-blue focus:ring-4 focus:ring-marker-blue/20 focus:-translate-y-1 hover:-translate-y-0.5 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                          placeholder="Your contact number"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-bold text-ink uppercase tracking-wider text-sm flex items-center">
                        Email Address <span className="text-red-500 ml-1">*</span>
                      </label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-paper border-2 sm:border-4 border-ink rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 font-medium focus:outline-none focus:border-marker-blue focus:ring-4 focus:ring-marker-blue/20 focus:-translate-y-1 hover:-translate-y-0.5 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-bold text-ink uppercase tracking-wider text-sm flex items-center">
                        Current Chess Level <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="relative">
                        <select 
                          name="level"
                          value={formData.level}
                          onChange={handleChange}
                          className="w-full bg-paper border-2 sm:border-4 border-ink rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 font-medium focus:outline-none focus:border-marker-blue focus:ring-4 focus:ring-marker-blue/20 focus:-translate-y-1 hover:-translate-y-0.5 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300 appearance-none cursor-pointer"
                        >
                          <option value="beginner">Beginner (Just starting out)</option>
                          <option value="intermediate">Intermediate (Knows rules & basic tactics)</option>
                          <option value="advanced">Advanced (Tournament player / Rated)</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 sm:right-6 flex items-center pointer-events-none">
                          <ChevronDown className="w-5 h-5 text-ink/50" />
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="text-red-500 font-medium text-sm text-center bg-red-50 p-3 rounded-xl border border-red-200">
                        {error}
                      </div>
                    )}

                    <motion.button
                      disabled={isLoading}
                      whileHover={isLoading ? {} : "hover"}
                      whileTap={isLoading ? {} : { scale: 0.98, y: 0 }}
                      variants={{
                        hover: { scale: 1.02, backgroundColor: "#FFD166", color: "#1A1A1A", y: -2 }
                      }}
                      type="submit"
                      className={`group w-full bg-ink text-white font-black text-xl sm:text-2xl py-4 sm:py-6 rounded-xl sm:rounded-2xl border-4 border-transparent transition-all mt-6 sm:mt-8 flex items-center justify-center gap-3 shadow-[0_8px_0_0_rgba(0,0,0,0.1)] ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:border-ink hover:shadow-[0_12px_0_0_rgba(0,0,0,0.1)] active:shadow-none'}`}
                    >
                      {isLoading ? (
                        <>
                          Processing...
                          <Loader2 className="animate-spin sm:w-6 sm:h-6" size={20} />
                        </>
                      ) : (
                        <>
                          Submit Request 
                          <motion.div
                            variants={{
                              hover: { x: 5, y: -5 }
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Send size={20} className="sm:w-6 sm:h-6" />
                          </motion.div>
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
