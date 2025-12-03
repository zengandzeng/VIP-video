import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Player from './components/Player';
import Controls from './components/Controls';
import SiteGrid from './components/SiteGrid';
import AuthModal from './components/AuthModal';
import HistoryDrawer from './components/HistoryDrawer';
import AdminDashboard from './components/AdminDashboard';
import { PARSING_LINES, SUPPORTED_SITES } from './constants';
import { User, HistoryItem } from './types';
import { MessageCircle, Heart, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [url, setUrl] = useState('');
  const [selectedLine, setSelectedLine] = useState(PARSING_LINES[0].id);
  const [playUrl, setPlayUrl] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  
  // App View State
  const [currentView, setCurrentView] = useState<'home' | 'admin'>('home');
  
  // UI State
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  
  // Mock Database for Admin
  const [allUsers, setAllUsers] = useState<User[]>([]);

  // Load user from local storage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('uniparse_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Load mock database
    const savedUsers = localStorage.getItem('uniparse_all_users');
    if (savedUsers) {
      setAllUsers(JSON.parse(savedUsers));
    } else {
      // Seed some initial users if empty
      const initialUsers: User[] = [
        { id: '1', username: 'demo_user', role: 'user', isVip: false, history: [], joinDate: Date.now() - 10000000 },
        { id: '2', username: 'vip_member', role: 'user', isVip: true, history: [], joinDate: Date.now() - 5000000 },
      ];
      setAllUsers(initialUsers);
      localStorage.setItem('uniparse_all_users', JSON.stringify(initialUsers));
    }
  }, []);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('uniparse_user', JSON.stringify(loggedInUser));
    
    // Add to mock database if not exists
    setAllUsers(prev => {
      const exists = prev.find(u => u.username === loggedInUser.username);
      let newUsers;
      if (exists) {
        newUsers = prev; // In a real app we might update last login
      } else {
        newUsers = [...prev, loggedInUser];
      }
      localStorage.setItem('uniparse_all_users', JSON.stringify(newUsers));
      return newUsers;
    });

    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('uniparse_user');
    setCurrentView('home'); // Reset view to home
    // If watching a VIP line, reset to default
    const currentLine = PARSING_LINES.find(l => l.id === selectedLine);
    if (currentLine?.isVipOnly) {
      setSelectedLine(PARSING_LINES[0].id);
    }
  };

  const addToHistory = useCallback((videoUrl: string) => {
    if (!user) return;
    
    const newHistoryItem: HistoryItem = {
      id: Date.now().toString(),
      title: videoUrl, 
      url: videoUrl,
      timestamp: Date.now()
    };

    const updatedUser = {
      ...user,
      history: [newHistoryItem, ...user.history].slice(0, 50) // Keep last 50
    };
    
    setUser(updatedUser);
    localStorage.setItem('uniparse_user', JSON.stringify(updatedUser));
  }, [user]);

  const handlePlay = () => {
    if (!url) {
      alert('请先输入视频地址');
      return;
    }

    const line = PARSING_LINES.find(l => l.id === selectedLine);
    if (!line) return;

    if (line.isVipOnly && (!user || !user.isVip)) {
      setIsAuthOpen(true);
      return;
    }

    setIsParsing(true);
    setPlayUrl(''); // Reset to trigger loading state

    // Simulate parsing delay for effect
    setTimeout(() => {
      setPlayUrl(`${line.url}${url}`);
      setIsParsing(false);
      addToHistory(url);
    }, 500);
  };

  const clearHistory = () => {
    if (!user) return;
    const updatedUser = { ...user, history: [] };
    setUser(updatedUser);
    localStorage.setItem('uniparse_user', JSON.stringify(updatedUser));
  };

  // Admin Actions
  const handleUpdateUser = (updatedUser: User) => {
    const newUsers = allUsers.map(u => u.id === updatedUser.id ? updatedUser : u);
    setAllUsers(newUsers);
    localStorage.setItem('uniparse_all_users', JSON.stringify(newUsers));
    
    // Update current user session if it's the same user being edited
    if (user && user.id === updatedUser.id) {
       setUser(updatedUser);
       localStorage.setItem('uniparse_user', JSON.stringify(updatedUser));
    }
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('确定要删除该用户吗？')) {
      const newUsers = allUsers.filter(u => u.id !== userId);
      setAllUsers(newUsers);
      localStorage.setItem('uniparse_all_users', JSON.stringify(newUsers));
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-50 font-sans text-slate-800">
      <Header 
        user={user} 
        onLoginClick={() => setIsAuthOpen(true)} 
        onLogoutClick={handleLogout}
        onHistoryClick={() => setIsHistoryOpen(true)}
        onAdminClick={() => setCurrentView('admin')}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {currentView === 'admin' && user?.role === 'admin' ? (
           <AdminDashboard 
             users={allUsers}
             onUpdateUser={handleUpdateUser}
             onDeleteUser={handleDeleteUser}
           />
        ) : (
          <>
            {/* Hero / Player Section */}
            <section className="mb-10">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Player Column */}
                <div className="flex-1 min-w-0">
                  <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                      <div className="w-1.5 h-8 bg-indigo-600 rounded-full"></div>
                      视频播放
                    </h1>
                    {playUrl && (
                        <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2 py-1 rounded">
                          Source: {PARSING_LINES.find(l=>l.id===selectedLine)?.name}
                        </span>
                    )}
                  </div>
                  
                  <Player playUrl={playUrl} isParsing={isParsing} />
                  
                  <Controls 
                    url={url} 
                    setUrl={setUrl} 
                    selectedLine={selectedLine}
                    setSelectedLine={setSelectedLine}
                    lines={PARSING_LINES}
                    onPlay={handlePlay}
                    user={user}
                    triggerLogin={() => setIsAuthOpen(true)}
                  />
                </div>

                {/* Sidebar / Info Column (Desktop only) */}
                <div className="lg:w-80 flex-shrink-0 hidden lg:block space-y-6">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                      <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <ShieldCheck className="text-green-500" size={18}/>
                        解析说明
                      </h3>
                      <ul className="space-y-3 text-sm text-gray-500">
                        <li className="flex gap-2">
                          <span className="font-bold text-indigo-500">1.</span>
                          <span>复制各大视频网站VIP视频地址。</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-bold text-indigo-500">2.</span>
                          <span>粘贴到输入框，点击播放。</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-bold text-indigo-500">3.</span>
                          <span>如果无法播放，请尝试切换线路。</span>
                        </li>
                      </ul>
                    </div>

                    {/* Ad Placeholder / Member Promo */}
                    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-xl shadow-indigo-200">
                      <Heart className="w-10 h-10 mb-4 text-pink-300 fill-pink-300/20" />
                      <h3 className="font-bold text-lg mb-2">加入会员</h3>
                      <p className="text-indigo-100 text-sm mb-4">
                        解锁4K超清线路，去广告，多端同步播放记录。
                      </p>
                      {!user && (
                        <button 
                          onClick={() => setIsAuthOpen(true)}
                          className="w-full py-2 bg-white text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition-colors text-sm"
                        >
                          立即注册
                        </button>
                      )}
                    </div>
                </div>
              </div>
            </section>

            {/* Supported Sites */}
            <SiteGrid sites={SUPPORTED_SITES} />
          </>
        )}
        
        {/* Footer Area with Links */}
        <footer className="mt-auto border-t border-gray-200 pt-8 pb-12">
           <div className="text-center">
             <div className="flex justify-center gap-6 mb-4 text-sm font-medium text-gray-500">
               <a href="#" className="hover:text-indigo-600">免责声明</a>
               <a href="#" className="hover:text-indigo-600">联系我们</a>
               <a href="#" className="hover:text-indigo-600">关于我们</a>
             </div>
             <p className="text-xs text-gray-400">
               本站仅提供解析服务，所有资源均来源于网络，本站不存储任何视频内容。
             </p>
             <p className="text-xs text-gray-400 mt-2">
               Copyright © 2024 UniParse VIP. All Rights Reserved.
             </p>
           </div>
        </footer>
      </main>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 lg:hidden z-40">
        <button 
          onClick={() => window.open('mailto:support@example.com')}
          className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-400/50 hover:bg-indigo-700 transition-all"
        >
          <MessageCircle size={24} />
        </button>
      </div>

      {/* Modals */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLogin={handleLogin} 
      />
      
      {user && (
        <HistoryDrawer 
          isOpen={isHistoryOpen} 
          onClose={() => setIsHistoryOpen(false)}
          history={user.history}
          onPlayHistory={(hUrl) => {
            setUrl(hUrl);
            // Switch back to home if in admin
            setCurrentView('home');
            const line = PARSING_LINES.find(l => l.id === selectedLine);
            if (line) {
              setPlayUrl(`${line.url}${hUrl}`);
            }
          }}
          onClearHistory={clearHistory}
        />
      )}
    </div>
  );
};

export default App;