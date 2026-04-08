import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  BookOpen, 
  LayoutGrid, 
  Settings, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  ChevronLeft,
  RotateCcw
} from 'lucide-react';

import { vocabulary } from './data/vocabulary';
import { VocabularyItem, FSRSData, UserStats } from './types';
import { schedule, createInitialFSRS } from './lib/fsrs';
import { useLocalStorage } from './hooks/useLocalStorage';

import MusicPlayer from './components/MusicPlayer';
import Flashcard from './components/Flashcard';
import StatsHeader from './components/StatsHeader';
import AIChatbot from './components/AIChatbot';
import TetBackground from './components/TetBackground';

export default function App() {
  // Persistence
  const [fsrsData, setFsrsData] = useLocalStorage<Record<string, FSRSData>>('tet_master_fsrs', {});
  const [stats, setStats] = useLocalStorage<UserStats>('tet_master_stats', {
    streak: 0,
    mastery: 0,
    badges: [],
    lastStudyDate: null
  });

  // UI State
  const [currentCategory, setCurrentCategory] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizOptions, setQuizOptions] = useState<string[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'wrong' | null>(null);

  // Filtered vocabulary
  const filteredVocab = useMemo(() => {
    if (currentCategory === 'All') return vocabulary;
    return vocabulary.filter(v => v.category === currentCategory);
  }, [currentCategory]);

  const currentItem = filteredVocab[currentIndex];

  // Update Mastery
  useEffect(() => {
    const masteredCount = Object.values(fsrsData).filter((d: any) => d.repetition >= 3).length;
    const totalCount = vocabulary.length;
    const mastery = Math.round((masteredCount / totalCount) * 100);
    
    let badge = 'Mầm Non';
    if (mastery >= 20) badge = 'Nụ Tầm Xuân';
    if (mastery >= 40) badge = 'Mai Vàng';
    if (mastery >= 60) badge = 'Đào Thắm';
    if (mastery >= 80) badge = 'Tết Master';

    setStats(prev => ({
      ...prev,
      mastery,
      badges: mastery >= 20 ? [badge] : []
    }));
  }, [fsrsData]);

  // Streak Logic
  useEffect(() => {
    const today = new Date().toDateString();
    if (stats.lastStudyDate !== today) {
      if (stats.lastStudyDate) {
        const lastDate = new Date(stats.lastStudyDate);
        const diffDays = Math.floor((new Date(today).getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          setStats(prev => ({ ...prev, streak: prev.streak + 1, lastStudyDate: today }));
        } else if (diffDays > 1) {
          setStats(prev => ({ ...prev, streak: 1, lastStudyDate: today }));
        }
      } else {
        setStats(prev => ({ ...prev, streak: 1, lastStudyDate: today }));
      }
    }
  }, []);

  const generateQuizOptions = (correctAnswer: string) => {
    const others = vocabulary
      .filter(v => v.vietnamese !== correctAnswer)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(v => v.vietnamese);
    return [correctAnswer, ...others].sort(() => 0.5 - Math.random());
  };

  const startQuiz = () => {
    setQuizOptions(generateQuizOptions(currentItem.vietnamese));
    setShowQuiz(true);
    setQuizFeedback(null);
  };

  const handleQuizAnswer = (answer: string) => {
    const isCorrect = answer === currentItem.vietnamese;
    setQuizFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff0000', '#ffd700', '#ffffff']
      });

      // Update FSRS
      const currentFSRS = fsrsData[currentItem.id] || createInitialFSRS(currentItem.id);
      const nextFSRS = schedule(currentFSRS, 4); // Assume "Easy" for correct answer in quiz
      setFsrsData(prev => ({ ...prev, [currentItem.id]: nextFSRS }));

      setTimeout(() => {
        nextCard();
        setShowQuiz(false);
      }, 1500);
    } else {
      // Update FSRS
      const currentFSRS = fsrsData[currentItem.id] || createInitialFSRS(currentItem.id);
      const nextFSRS = schedule(currentFSRS, 1); // "Again" for wrong answer
      setFsrsData(prev => ({ ...prev, [currentItem.id]: nextFSRS }));
    }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredVocab.length);
    setShowQuiz(false);
    setQuizFeedback(null);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length);
    setShowQuiz(false);
    setQuizFeedback(null);
  };

  const categories = ['All', 'Activities', 'Food', 'Symbols', 'Wishes'];

  return (
    <div className="min-h-screen bg-[#fffcfc] flex flex-col items-center p-4 sm:p-8 font-sans overflow-x-hidden">
      <TetBackground />
      
      {/* Header */}
      <StatsHeader 
        streak={stats.streak} 
        mastery={stats.mastery} 
        badge={stats.badges[0] || 'Mầm Non'} 
      />

      {/* Category Tabs */}
      <div className="w-full max-w-md mt-8 flex gap-2 overflow-x-auto pb-2 no-scrollbar relative z-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setCurrentCategory(cat);
              setCurrentIndex(0);
              setIsFlipped(false);
              setShowQuiz(false);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              currentCategory === cat 
                ? 'bg-red-600 text-white shadow-md scale-105' 
                : 'bg-white text-gray-500 border border-red-100 hover:bg-red-50'
            }`}
          >
            {cat === 'All' ? 'Tất cả' : cat}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center gap-8 w-full max-w-lg relative z-10 py-8">
        <AnimatePresence mode="wait">
          {!showQuiz ? (
            <motion.div
              key="study"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-yellow-200">
                <BookOpen size={12} />
                {currentItem.category}
              </div>

              <Flashcard 
                item={currentItem} 
                isFlipped={isFlipped} 
                onFlip={() => setIsFlipped(!isFlipped)} 
              />

              <div className="flex items-center gap-4">
                <button 
                  onClick={prevCard}
                  className="p-4 bg-white rounded-2xl shadow-md text-red-600 hover:bg-red-50 transition-colors border border-red-100"
                >
                  <ChevronLeft size={24} />
                </button>
                
                <button 
                  onClick={startQuiz}
                  className="px-8 py-4 bg-red-600 text-white rounded-2xl font-black shadow-xl hover:bg-red-700 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  Kiểm tra ngay 🧧
                </button>

                <button 
                  onClick={nextCard}
                  className="p-4 bg-white rounded-2xl shadow-md text-red-600 hover:bg-red-50 transition-colors border border-red-100"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full flex flex-col items-center gap-6"
            >
              <div className="text-center">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Chọn nghĩa đúng của</h3>
                <h2 className="text-4xl font-black text-red-600">{currentItem.word}</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                {quizOptions.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuizAnswer(option)}
                    disabled={quizFeedback !== null}
                    className={`p-6 rounded-3xl text-lg font-bold transition-all border-b-4 text-left flex justify-between items-center ${
                      quizFeedback === 'correct' && option === currentItem.vietnamese
                        ? 'bg-green-500 text-white border-green-700 scale-105'
                        : quizFeedback === 'wrong' && option === currentItem.vietnamese
                        ? 'bg-green-500 text-white border-green-700'
                        : quizFeedback === 'wrong' && option !== currentItem.vietnamese
                        ? 'bg-red-100 text-red-300 border-red-200 opacity-50'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-red-400 hover:bg-red-50'
                    }`}
                  >
                    {option}
                    {quizFeedback === 'correct' && option === currentItem.vietnamese && <CheckCircle2 size={24} />}
                    {quizFeedback === 'wrong' && option !== currentItem.vietnamese && <XCircle size={24} />}
                  </button>
                ))}
              </div>

              {quizFeedback === 'wrong' && (
                <button
                  onClick={() => setShowQuiz(false)}
                  className="mt-4 flex items-center gap-2 text-red-600 font-bold hover:underline"
                >
                  <RotateCcw size={18} /> Thử lại
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="mt-auto py-6 text-center text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] relative z-10">
        Tet Master © 2026 • Made with ❤️ for Tet
      </footer>

      <AIChatbot />
      <MusicPlayer />
    </div>
  );
}
