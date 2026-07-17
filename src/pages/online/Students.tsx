import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/online/Navbar';
import ImageSlider from '../../components/online/ImageSlider';

import img7 from '../../assets/images/regenerated_image_1778612253706.jpg';
import img1 from '../../assets/images/regenerated_image_1778612259720.jpg';
import img2 from '../../assets/images/regenerated_image_1778612248035.jpg';
import img3 from '../../assets/images/regenerated_image_1778612241096.jpg';
import img4 from '../../assets/images/regenerated_image_1778612237080.jpg';
import img5 from '../../assets/images/regenerated_image_1778612239372.jpg';
import img6 from '../../assets/images/regenerated_image_1778612243299.jpg';

const tournamentImages = [
  img7,
  img1,
  img2,
  img3,
  img4,
  img5,
  img6
];

const tournamentReviews = [
  {
    name: "Fenila Shah",
    content: "Thank you Nitin Sir and Malay Sir for suggesting classical tournament for kids and constant support to motivate them after every match. It was a wonderful experience for kids. After every game analysis was the best part of the day 🤪🤪.\n\nThank you So much Alkesh ji, Prajkata ji, Sridevi ji and Both sir for taking good care of every kid, for coordination and making comfortable environment for all the kids for all 7 days.\n\nKids have performed well in tournament. It could have been better by planning strategies for games daily practice."
  },
  {
    name: "Alkesh Kakkad",
    content: "Hi All Hope everyone enjoyed ... i know few unplanned goof ups so sorry for that..... kids did their best and had the best time.. @Darshan Shetty Chess dugna lagaan from you next time 😀😀 .... thx @Nitin Sir Sir and @Malay Chess for all the hardwork... Managing kids is difficult task and you both were constantly around this.. thx again for all the efforts... This was 1st rated tournament we had attended both Manan and Tithi had great time ... Manan had best birthday with friends even when he was away from home... thx for making it special"
  },
  {
    name: "Purvi Shah",
    content: "Thank you Sir and all the parents for your constant support and for taking such good care of every child throughout the tournament. 😊\n\nA special thank you to Nitin Sir and Malay Sir for continuously motivating the kids to give their best in every match. 🙏\n\nI would also like to sincerely thank Alkesh Ji, Dharmesh Ji, and Prajakta for all the time, effort, and coordination put in to make everything smooth and comfortable for the kids.\n\nThe children are taking back wonderful memories, great experiences, and lots of learning from this tournament. 🙏🏼🙂"
  },
  {
    name: "Amit M",
    content: "Congratulations to all participants, really everybody has worked hard during last 5 days and would have learned many important moves which would improve their skills and prepare them for next level in future."
  }
];

interface StudentsProps {
  onJoinClick: () => void;
  academyMode: 'online' | 'offline';
  onToggleMode: (mode: 'online' | 'offline') => void;
}

const Students: React.FC<StudentsProps> = ({ onJoinClick, academyMode, onToggleMode }) => {
  return (
    <div className="online-academy-theme relative min-h-screen text-white selection:bg-white selection:text-red-900 pt-24 pb-12 bg-gradient-to-br from-red-950 via-red-900 to-amber-900">
      <Navbar onJoinClick={onJoinClick} academyMode={academyMode} onToggleMode={onToggleMode} />


      
      <main className="container mx-auto px-6 relative z-10 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
            Our <span className="text-red-500">Students</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-2xl mb-16">
            Meet the most Potential Player of Chanakya Chess Academy. Here we celebrate their achievements, growth, and passion for the game.
          </p>

          <div className="mb-24">
            <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold">Ramabai Ranade Rating Tournament 2026</h2>
            </div>
            <p className="text-white/60 text-lg mb-10 max-w-3xl">
              Our students showcased exceptional tactical brilliance and mental fortitude at the recent Ramabai Ranade Rating Tournament. Explore the gallery of our rising stars competing against top-rated players.
            </p>
            
            <ImageSlider images={tournamentImages} speed={30} />

            <div className="mt-16">
              <h3 className="text-2xl font-bold mb-8 text-center text-white/90">Parent & Player Reviews</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {tournamentReviews.map((review, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm flex flex-col"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center font-bold text-xl shrink-0">
                        {review.name.charAt(0)}
                      </div>
                      <h4 className="text-xl font-bold">{review.name}</h4>
                    </div>
                    <div className="text-white/70 text-sm md:text-base whitespace-pre-line leading-relaxed flex-grow">
                      "{review.content}"
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Students;
