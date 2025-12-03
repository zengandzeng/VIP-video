
import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

interface PlayerProps {
  playUrl: string;
  isParsing: boolean;
}

const Player: React.FC<PlayerProps> = ({ playUrl, isParsing }) => {
  const [isLoading, setIsLoading] = useState(false);

  // Reset loading state when url changes
  useEffect(() => {
    if (playUrl) {
      setIsLoading(true);
    }
  }, [playUrl]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative border border-slate-800 ring-4 ring-slate-900/5 group">
      
      {/* Empty State / Initial State */}
      {!playUrl && !isParsing && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 bg-slate-900">
           <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
             <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-slate-600 border-b-[15px] border-b-transparent ml-2"></div>
           </div>
           <p className="text-lg font-medium">输入视频地址开始播放</p>
           <p className="text-sm text-slate-600 mt-2">支持腾讯、优酷、爱奇艺、B站等</p>
        </div>
      )}

      {/* Parsing State */}
      {isParsing && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-900 text-white">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-500 mb-3" />
          <p className="text-indigo-200 font-medium">正在解析视频资源...</p>
        </div>
      )}

      {/* Iframe Loading State */}
      {playUrl && isLoading && !isParsing && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-sm text-white">
           <Loader2 className="w-8 h-8 animate-spin text-white/70" />
        </div>
      )}

      {/* Actual Player */}
      {playUrl && (
        <iframe
          id="playbox"
          src={playUrl}
          className="w-full h-full border-0"
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          onLoad={handleLoad}
          title="Video Player"
        />
      )}
    </div>
  );
};

export default Player;
