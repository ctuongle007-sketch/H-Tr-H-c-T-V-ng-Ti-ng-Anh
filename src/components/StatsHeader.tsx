import { Flame, Trophy, Award } from 'lucide-react';

interface StatsHeaderProps {
  streak: number;
  mastery: number;
  badge: string;
}

export default function StatsHeader({ streak, mastery, badge }: StatsHeaderProps) {
  return (
    <div className="w-full max-w-md bg-white/80 backdrop-blur-sm p-4 rounded-3xl border-b-4 border-red-200 shadow-lg flex justify-between items-center relative z-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
          <Flame size={24} className="animate-pulse" />
        </div>
        <div>
          <div className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Streak</div>
          <div className="font-black text-orange-600 leading-none">{streak} Days</div>
        </div>
      </div>

      <div className="text-center">
        <div className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Mastery</div>
        <div className="font-black text-2xl text-red-600 leading-none">{mastery}%</div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Badge</div>
          <div className="font-black text-yellow-600 leading-none text-xs">{badge}</div>
        </div>
        <div className="w-10 h-10 bg-yellow-100 rounded-2xl flex items-center justify-center text-yellow-600">
          <Award size={24} />
        </div>
      </div>
    </div>
  );
}
