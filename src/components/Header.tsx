
import React from 'react';
import { LogIn, Crown, LogOut, History, User as UserIcon, LayoutDashboard } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  user: UserType | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onHistoryClick: () => void;
  onAdminClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLoginClick, onLogoutClick, onHistoryClick, onAdminClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
              P
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-slate-800">UniParse</span>
              <span className="text-[10px] uppercase font-semibold text-indigo-600 tracking-wider">VIP Edition</span>
            </div>
          </div>

          {/* Navigation/User Actions */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                {user.role === 'admin' && (
                  <button 
                    onClick={onAdminClick}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                  >
                    <LayoutDashboard size={16} />
                    <span>管理后台</span>
                  </button>
                )}
                
                <button 
                  onClick={onHistoryClick}
                  className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                >
                  <History size={16} />
                  <span>历史</span>
                </button>
                
                <div className="h-8 w-[1px] bg-gray-200 hidden md:block"></div>

                <div className="flex items-center gap-3 pl-2">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-semibold text-slate-700">{user.username}</span>
                    <span className="text-xs flex items-center gap-1 text-amber-500 font-bold">
                      {user.role === 'admin' ? (
                         <span className="text-indigo-600 font-bold">管理员</span>
                      ) : user.isVip ? (
                        <>
                          <Crown size={12} fill="currentColor" /> VIP会员
                        </>
                      ) : (
                        <span className="text-slate-400 font-normal">普通用户</span>
                      )}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                    <UserIcon size={20} className="text-indigo-600" />
                  </div>
                  <button 
                    onClick={onLogoutClick}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    title="退出登录"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-full hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200"
              >
                <LogIn size={16} />
                <span>登录 / 注册</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
