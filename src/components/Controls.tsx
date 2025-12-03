
import React from 'react';
import { Play, Settings, Zap, Lock } from 'lucide-react';
import { ParsingLine, User } from '../types';

interface ControlsProps {
  url: string;
  setUrl: (val: string) => void;
  selectedLine: string;
  setSelectedLine: (val: string) => void;
  lines: ParsingLine[];
  onPlay: () => void;
  user: User | null;
  triggerLogin: () => void;
}

const Controls: React.FC<ControlsProps> = ({ 
  url, 
  setUrl, 
  selectedLine, 
  setSelectedLine, 
  lines, 
  onPlay,
  user,
  triggerLogin
}) => {
  
  const handleLineChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lineId = e.target.value;
    const line = lines.find(l => l.id === lineId);
    
    if (line?.isVipOnly && (!user || !user.isVip)) {
      triggerLogin();
      return;
    }
    
    setSelectedLine(lineId);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onPlay();
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
      <div className="flex flex-col md:flex-row gap-4">
        
        {/* Line Selector */}
        <div className="relative min-w-[200px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Settings className="h-5 w-5 text-gray-400" />
          </div>
          <select
            value={selectedLine}
            onChange={handleLineChange}
            className="block w-full pl-10 pr-10 py-3.5 text-base border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer appearance-none text-slate-700 font-medium"
          >
            {lines.map((line) => (
              <option key={line.id} value={line.id}>
                {line.isVipOnly ? '👑 ' : ''}{line.name}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
             <div className="bg-gray-200 h-4 w-[1px] mr-2"></div>
             <span className="text-[10px] font-bold text-gray-400">▼</span>
          </div>
        </div>

        {/* URL Input */}
        <div className="flex-1 relative">
          <input
            type="text"
            className="block w-full pl-4 pr-4 py-3.5 border-gray-200 rounded-xl bg-gray-50 text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-inner"
            placeholder="在此粘贴视频地址 (Ctrl+V)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleKeyPress}
          />
        </div>

        {/* Play Button */}
        <button
          onClick={onPlay}
          className="flex-shrink-0 inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-xl shadow-lg shadow-indigo-300 text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all hover:scale-105 active:scale-95"
        >
          <Play className="h-5 w-5 mr-2 fill-current" />
          立即播放
        </button>
      </div>

      {/* Helper / Status Text */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-1.5">
          <Zap size={14} className="text-amber-500" />
          <span>当前线路: <span className="font-semibold text-slate-700">{lines.find(l => l.id === selectedLine)?.name}</span></span>
        </div>
        {user?.isVip && (
          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">
            VIP加速已激活
          </span>
        )}
        <div className="flex-1 text-right text-xs text-gray-400 hidden sm:block">
           若播放失败，请尝试切换线路或刷新页面
        </div>
      </div>
    </div>
  );
};

export default Controls;
