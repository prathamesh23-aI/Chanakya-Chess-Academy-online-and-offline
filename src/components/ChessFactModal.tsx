import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

interface ChessFactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChessFactModal: React.FC<ChessFactModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white border-2 border-[#1A1A1A] p-8 rounded-2xl shadow-[8px_8px_0px_0px_#1A1A1A] max-w-md w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-[#1A1A1A] hover:text-gray-600">
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-3xl font-['Architects_Daughter'] font-bold mb-4 text-[#1A1A1A]">
              Chess Fact!
            </h3>
            <p className="font-sans text-lg text-gray-700 leading-relaxed">
              Did you know? The longest chess game theoretically possible is 5,949 moves. That is a lot of thinking.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChessFactModal;
