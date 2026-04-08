import { motion } from 'motion/react';

export default function TetBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Lanterns */}
      <motion.div 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute top-0 left-10 flex flex-col items-center"
      >
        <div className="w-1 h-10 bg-yellow-600" />
        <div className="w-12 h-16 bg-red-600 rounded-full shadow-lg border-2 border-yellow-500 flex items-center justify-center">
          <div className="w-8 h-12 border-x border-yellow-500/30 rounded-full" />
        </div>
        <div className="w-4 h-2 bg-yellow-600" />
        <div className="w-1 h-4 bg-yellow-600" />
      </motion.div>

      <motion.div 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="absolute top-0 right-10 flex flex-col items-center"
      >
        <div className="w-1 h-16 bg-yellow-600" />
        <div className="w-10 h-14 bg-red-600 rounded-full shadow-lg border-2 border-yellow-500 flex items-center justify-center">
          <div className="w-6 h-10 border-x border-yellow-500/30 rounded-full" />
        </div>
        <div className="w-3 h-2 bg-yellow-600" />
        <div className="w-1 h-3 bg-yellow-600" />
      </motion.div>

      {/* Flowers (Mai Vàng) */}
      <div className="absolute bottom-10 left-10 opacity-20">
        <FlowerIcon className="w-32 h-32 text-yellow-400 rotate-12" />
      </div>
      <div className="absolute top-40 right-20 opacity-10">
        <FlowerIcon className="w-48 h-48 text-yellow-400 -rotate-12" />
      </div>
      <div className="absolute bottom-40 right-10 opacity-20">
        <FlowerIcon className="w-24 h-24 text-red-400 rotate-45" />
      </div>
    </div>
  );
}

function FlowerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor">
      <path d="M50 50 Q60 20 80 30 Q90 50 70 60 Q90 80 70 90 Q50 70 30 90 Q10 80 30 60 Q10 50 20 30 Q40 20 50 50" />
      <circle cx="50" cy="50" r="8" fill="rgba(0,0,0,0.1)" />
    </svg>
  );
}
