import React from 'react';
import { motion } from 'framer-motion';

const IntroVideo: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-8 md:px-12 relative z-10">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase text-white"
          >
            DISCOVER OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">ACADEMY</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg md:text-xl font-medium max-w-2xl mx-auto"
          >
            Watch our introduction video and see what makes Chanakya Chess Academy the best choice for your chess journey.
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-5xl mx-auto rounded-[2rem] md:rounded-[3rem] overflow-hidden border-4 border-white/10 shadow-2xl relative aspect-video bg-black/50"
        >
          <iframe 
            className="w-full h-full"
            src="https://drive.google.com/file/d/1WP5kTZ4zwGphsgC1t6-KCCpxhm_CG2UE/preview" 
            title="Chanakya Chess Academy Intro Video"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default IntroVideo;
