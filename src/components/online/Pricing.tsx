
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Star, ShieldCheck, MessageCircle } from 'lucide-react';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  const pricingData = {
    INR: [
      {
        name: 'Basic Plan',
        monthly: '2,499',
        yearly: '24,990',
        features: ['3 Group Classes / Week', '1 Hour per Lecture', 'Standard Dashboard Access', 'Daily Puzzles', 'Monthly Progress Tracker'],
        icon: <Zap className="text-white" size={24} />,
        popular: false,
        discount: '🎁 2 months FREE'
      },
      {
        name: 'Intermediate Plan',
        monthly: '3,499',
        yearly: '34,990',
        features: ['3 Group Classes / Week', '1 Hour per Lecture', 'Full Dashboard + Live Progress', 'Weekly Arena Tournaments', 'Personalized Homework', 'Daily Puzzles', 'Recomended Fide Tournament'],
        icon: <Star className="text-yellow-400" size={24} />,
        popular: true,
        discount: '🎁 2 months FREE'
      },
      {
        name: 'Advanced Plan',
        monthly: '4,499',
        yearly: '44,990',
        features: ['3 Group Classes / Week', '1 Hour per Lecture', 'Advanced Theory Materials', 'Direct Coach Mentorship', 'Personalized Homework', 'Monthly Progress Tracker', 'Daily Puzzles', 'Weekly Arena Tournaments', 'Recomended Fide Tournament'],
        icon: <ShieldCheck className="text-emerald-400" size={24} />,
        popular: false,
        discount: '🎁 2 months FREE'
      }
    ],
    USD: [
      {
        name: 'Basic Plan',
        monthly: '29',
        yearly: '290',
        features: ['3 Group Classes / Week', '1 Hour per Lecture', 'Standard Dashboard Access', 'Daily Puzzles', 'Monthly Progress Tracker'],
        icon: <Zap className="text-white" size={24} />,
        popular: false,
        discount: '🎁 2 months FREE'
      },
      {
        name: 'Intermediate Plan',
        monthly: '39',
        yearly: '390',
        features: ['3 Group Classes / Week', '1 Hour per Lecture', 'Full Dashboard + Live Progress', 'Weekly Arena Tournaments', 'Personalized Homework', 'Daily Puzzles', 'Recomended Fide Tournament'],
        icon: <Star className="text-yellow-400" size={24} />,
        popular: true,
        discount: '🎁 2 months FREE'
      },
      {
        name: 'Advanced Plan',
        monthly: '49',
        yearly: '490',
        features: ['3 Group Classes / Week', '1 Hour per Lecture', 'Advanced Theory Materials', 'Direct Coach Mentorship', 'Personalized Homework', 'Monthly Progress Tracker', 'Daily Puzzles', 'Weekly Arena Tournaments', 'Recomended Fide Tournament'],
        icon: <ShieldCheck className="text-emerald-400" size={24} />,
        popular: false,
        discount: '🎁 2 months FREE'
      }
    ]
  };

  const currentPlans = pricingData[currency];
  const symbol = currency === 'INR' ? '₹' : '$';

  /**
   * Directly handles the "Join Now" click by opening WhatsApp 
   * with a pre-filled strategic message. No popup menu appears.
   */
  const handleJoinNow = (planName: string, price: string) => {
    const academyPhone = "917972278213";
    const message = `Hello Chanakya Chess Academy! I am interested in joining the ${planName} (${symbol}${price}/${billingCycle === 'monthly' ? 'mo' : 'yr'}). Please guide me with the enrollment process.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${academyPhone}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="pricing" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-12">
            Elite Training <span className="text-white/40 italic">Plans.</span>
          </h2>

          {/* Toggles */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
            
            {/* Currency Toggle */}
            <div className="flex items-center gap-4 bg-white/5 p-1.5 rounded-full border border-white/10">
              <button
                onClick={() => setCurrency('INR')}
                className={`px-4 py-2 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
                  currency === 'INR' ? 'bg-white text-red-900 shadow-md' : 'text-white/40 hover:text-white/70'
                }`}
              >
                INR (₹)
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-4 py-2 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
                  currency === 'USD' ? 'bg-white text-red-900 shadow-md' : 'text-white/40 hover:text-white/70'
                }`}
              >
                USD ($)
              </button>
            </div>

            <div className="hidden sm:block w-px h-8 bg-white/10" />

            {/* Billing Toggle */}
            <div className="flex items-center gap-6">
              <span className={`text-sm font-black uppercase tracking-widest transition-opacity ${billingCycle === 'monthly' ? 'opacity-100' : 'opacity-40'}`}>Monthly</span>
              <div 
                className="relative w-20 h-10 bg-white/10 rounded-full cursor-pointer p-1 border border-white/20"
                onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'yearly' : 'monthly')}
              >
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="w-8 h-8 bg-white rounded-full shadow-lg"
                  style={{ x: billingCycle === 'monthly' ? 0 : 40 }}
                />
              </div>
              <span className={`text-sm font-black uppercase tracking-widest transition-opacity ${billingCycle === 'yearly' ? 'opacity-100' : 'opacity-40'}`}>
                Yearly <span className="text-emerald-400 ml-2">(Save 17%)</span>
              </span>
            </div>

          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {currentPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative glass-card p-10 rounded-[3rem] border-white/10 flex flex-col ${plan.popular ? 'border-yellow-400/30 bg-white/5 ring-1 ring-yellow-400/20' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-[0_0_20px_rgba(250,204,21,0.5)]">
                  Most Popular
                </div>
              )}

              <div className="mb-10">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-black mb-2 tracking-tight">{plan.name}</h3>
                <div className="flex flex-col mb-4">
                  {billingCycle === 'yearly' && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 mb-1"
                    >
                      <span className="text-xl font-bold text-white/30 line-through decoration-red-500 decoration-2 relative">
                        {symbol}{currency === 'INR' 
                          ? (parseInt(plan.monthly.replace(/,/g, '')) * 12).toLocaleString('en-IN')
                          : (parseInt(plan.monthly) * 12)
                        }
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ delay: 0.3, duration: 0.5 }}
                          className="absolute top-1/2 left-0 h-[2px] bg-red-500 -rotate-3 shadow-[0_0_8px_rgba(239,68,68,0.6)]"
                        />
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-tighter bg-red-500/20 text-red-400 px-2 py-0.5 rounded-md border border-red-500/30">
                        SAVE {currency === 'INR' 
                          ? symbol + (parseInt(plan.monthly.replace(/,/g, '')) * 12 - parseInt(plan.yearly.replace(/,/g, ''))).toLocaleString('en-IN')
                          : symbol + (parseInt(plan.monthly) * 12 - parseInt(plan.yearly))
                        }
                      </span>
                    </motion.div>
                  )}
                  <div className="flex items-end gap-1">
                    <motion.span 
                      key={billingCycle}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-5xl font-black tracking-tighter"
                    >
                      {symbol}{billingCycle === 'monthly' ? plan.monthly : plan.yearly}
                    </motion.span>
                    <span className="text-white/40 font-bold mb-1">
                      /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                    </span>
                  </div>
                </div>
                
                {billingCycle === 'yearly' && plan.discount && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl text-emerald-400 text-xs font-black uppercase tracking-widest mb-4 w-fit">
                    {plan.discount}
                  </div>
                )}
                
                {billingCycle === 'yearly' && (
                  <p className="text-white/40 text-xs font-bold mb-4">Pay for 10 months only</p>
                )}
              </div>

              <div className="flex-1 space-y-5 mb-10">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="text-white/40 mt-1" size={18} />
                    <p className="text-white/70 font-bold text-sm leading-relaxed">{feature}</p>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleJoinNow(plan.name, billingCycle === 'monthly' ? plan.monthly : plan.yearly)}
                className={`${plan.popular ? 'primary-button' : 'secondary-button'} w-full py-5 rounded-2xl text-lg flex items-center justify-center gap-3 relative group/btn`}
              >
                <span className="relative z-10 font-black">Join Now</span>
                <MessageCircle size={20} className="relative z-10 group-hover/btn:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background elements */}
      <div className="absolute top-[10%] right-[5%] w-[400px] h-[400px] bg-red-600/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-yellow-500/5 rounded-full blur-[120px] -z-10" />
    </section>
  );
};

export default Pricing;
