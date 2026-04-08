import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2 } from 'lucide-react';
import { VocabularyItem } from '../types';

interface FlashcardProps {
  item: VocabularyItem;
  isFlipped: boolean;
  onFlip: () => void;
}

export default function Flashcard({ item, isFlipped, onFlip }: FlashcardProps) {
  const speak = (text: string) => {
    const msg = new SpeechSynthesisUtterance();
    msg.text = text;
    msg.lang = 'en-US';
    window.speechSynthesis.speak(msg);
  };

  return (
    <div 
      className="relative w-[300px] h-[400px] cursor-pointer group"
      style={{ perspective: '1000px' }}
      onClick={onFlip}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-500"
        style={{ 
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Front */}
        <div 
          className="absolute inset-0 w-full h-full bg-white rounded-3xl border-4 border-red-100 shadow-xl flex flex-col items-center justify-center p-6 backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="w-32 h-32 mb-6 bg-red-50 rounded-full flex items-center justify-center overflow-hidden">
            <img 
              src={item.image} 
              alt={item.word} 
              className="w-24 h-24 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="text-3xl font-black text-red-600 text-center leading-tight">
            {item.word}
          </h2>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              speak(item.word);
            }}
            className="mt-6 p-3 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors"
          >
            <Volume2 size={24} />
          </button>
          <p className="mt-4 text-xs text-gray-400 uppercase tracking-widest font-bold">
            Tap to flip
          </p>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 w-full h-full bg-red-50 rounded-3xl border-4 border-red-200 shadow-xl flex flex-col items-center justify-center p-8 backface-hidden"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <h2 className="text-3xl font-black text-red-700 text-center">
            {item.vietnamese}
          </h2>
          <div className="mt-6 space-y-4 text-center">
            <p className="text-gray-600 italic leading-relaxed">
              "{item.example}"
            </p>
            <div className="bg-white/80 p-4 rounded-2xl border border-red-100 text-sm text-red-800 shadow-sm">
              <span className="font-bold block mb-1">💡 Story:</span>
              {item.story}
            </div>
          </div>
          <p className="mt-8 text-xs text-red-400 uppercase tracking-widest font-bold">
            Tap to see front
          </p>
        </div>
      </motion.div>
    </div>
  );
}
