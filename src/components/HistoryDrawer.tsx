
import React from 'react';
import { X, PlayCircle, Clock, Trash2 } from 'lucide-react';
import { HistoryItem } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onPlayHistory: (url: string) => void;
  onClearHistory: () => void;
}

const HistoryDrawer: React.FC<HistoryDrawerProps> = ({ 
  isOpen, 
  onClose, 
  history, 
  onPlayHistory, 
  onClearHistory 
}) => {
  return (
    <div className={`fixed inset-0 z-[60] flex justify-end transition-visibility ${isOpen ? 'visible' : 'invisible'}`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className={`relative w-full max-w-sm bg-white h-full shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div className="flex items-center gap-2 text-slate-800">
              <Clock size={20} className="text-indigo-600" />
              <h2 className="font-bold text-lg">播放记录</h2>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {history.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 text-center space-y-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                  <Clock size={32} />
                </div>
                <p>暂无观看记录</p>
              </div>
            ) : (
              history.map((item) => (
                <div 
                  key={item.id} 
                  className="group bg-white border border-gray-100 hover:border-indigo-100 rounded-xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
                  onClick={() => {
                    onPlayHistory(item.url);
                    onClose();
                  }}
                >
                  <div className="flex items-start gap-3">
                    <PlayCircle className="flex-shrink-0 text-indigo-500 mt-1" size={18} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate leading-snug">
                        {item.title || item.url}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(item.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {history.length > 0 && (
            <div className="p-4 border-t border-gray-100 bg-gray-50">
              <button 
                onClick={onClearHistory}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
              >
                <Trash2 size={16} />
                清空记录
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryDrawer;
