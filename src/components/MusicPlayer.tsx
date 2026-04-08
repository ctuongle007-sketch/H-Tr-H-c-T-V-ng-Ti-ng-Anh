import { useState, useRef, useEffect } from 'react';
import { Music, Music2 } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Using a public royalty-free traditional-ish track
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); // Placeholder, better to have a real Dan Tranh track
    audioRef.current.loop = true;
    audioRef.current.volume = 0.1;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play blocked by browser"));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <button
      onClick={toggleMusic}
      className={`fixed top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all z-50 ${
        isPlaying ? 'bg-red-600 text-white animate-spin-slow' : 'bg-white text-red-600 border border-red-100'
      }`}
    >
      {isPlaying ? <Music size={20} /> : <Music2 size={20} />}
    </button>
  );
}
