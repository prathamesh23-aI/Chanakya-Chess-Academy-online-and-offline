
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const MapSection: React.FC = () => {
  return (
    <section id="location" className="py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none">Visit the <br/><span className="text-white/30 italic">Academy.</span></h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-lg">
                  <MapPin className="text-black w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-black text-xl mb-2 text-white">Our Location</h5>
                  <p className="text-white/50 text-lg leading-snug">near Joggers Park Rd, Indokids, Chikoowadi, Borivali West, Mumbai, Maharashtra 400092</p>
                </div>
              </div>

              <div className="flex items-start gap-5 cursor-pointer group" onClick={() => window.open('https://wa.me/917972278213', '_blank')}>
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all">
                  <Phone className="text-white group-hover:text-black w-6 h-6 transition-colors" />
                </div>
                <div>
                  <h5 className="font-black text-xl mb-1 text-white group-hover:text-yellow-400 transition-colors">WhatsApp</h5>
                  <p className="text-white/50 text-lg">Chat with our Management Team</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <Mail className="text-white w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-black text-xl mb-1 text-white">Inquiries</h5>
                  <p className="text-white/50 text-lg">info@chanakyachess.com</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => window.open('https://maps.app.goo.gl/SNtzcEKBJbvVHrDXA', '_blank')}
              className="mt-14 primary-button px-10 py-5 text-lg rounded-full w-full sm:w-auto"
            >
              Open in Google Maps
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 h-[600px] rounded-[3rem] overflow-hidden border-4 border-white/10 relative shadow-2xl cursor-pointer group"
            onClick={() => window.open('https://maps.app.goo.gl/SNtzcEKBJbvVHrDXA', '_blank')}
          >
            {/* Invisible overlay to capture clicks since the iframe swallows them */}
            <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-white/5 transition-colors duration-300" />
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.123!2d72.844!3d19.234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDE0JzAyLjQiTiA3MsKwNTAnMzguNCJF!5e0!3m2!1sen!2sin!4v1625484837265!5m2!1sen!2sin" 
              className="w-full h-full dark-map-filter"
              loading="lazy"
              title="Academy Location"
              style={{ border: 0 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
