
import React, { useState, useEffect } from 'react';
import { X, Crown, Check, Mail, Smartphone, Lock, ArrowRight, ShieldCheck, User } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserType) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(false);
  
  // Login Form State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register Form State
  const [regMethod, setRegMethod] = useState<'email' | 'phone'>('email');
  const [regIdentifier, setRegIdentifier] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regCode, setRegCode] = useState('');
  const [verificationSent, setVerificationSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setVerificationSent(false);
      setCountdown(0);
      setRegCode('');
    }
  }, [isOpen]);

  useEffect(() => {
    let timer: number;
    if (countdown > 0) {
      timer = window.setInterval(() => setCountdown(c => c - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  if (!isOpen) return null;

  const handleSendCode = () => {
    if (!regIdentifier) {
      alert(`请输入${regMethod === 'email' ? '邮箱地址' : '手机号码'}`);
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setVerificationSent(true);
      setCountdown(60);
      alert(`验证码已发送至 ${regIdentifier} (测试验证码: 123456)`);
    }, 1000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regIdentifier || !regPassword || !regCode) return;
    
    if (regCode !== '123456') {
      alert('验证码错误');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const newUser: UserType = {
        id: Date.now().toString(),
        username: regIdentifier.split('@')[0] || `User${Math.floor(Math.random()*1000)}`,
        email: regMethod === 'email' ? regIdentifier : undefined,
        phone: regMethod === 'phone' ? regIdentifier : undefined,
        isVip: false, // New users are not VIP by default
        role: 'user',
        history: [],
        joinDate: Date.now()
      };
      
      // Save to local storage "database" (handled in App usually, but we simulate success here)
      onLogin(newUser);
      setIsLoading(false);
      onClose();
    }, 1200);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier || !loginPassword) return;

    setIsLoading(true);
    setTimeout(() => {
      // Simulate Admin Login
      if (loginIdentifier === 'admin' && loginPassword === 'admin') {
         const adminUser: UserType = {
           id: 'admin-001',
           username: '超级管理员',
           role: 'admin',
           isVip: true,
           history: [],
           joinDate: Date.now()
         };
         onLogin(adminUser);
         setIsLoading(false);
         onClose();
         return;
      }

      // Simulate Regular User Login
      const mockUser: UserType = {
        id: 'user-' + Date.now(),
        username: loginIdentifier,
        role: 'user',
        isVip: true, // Auto-vip for demo login
        history: [],
        joinDate: Date.now()
      };
      onLogin(mockUser);
      setIsLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100 flex flex-col max-h-[90vh]">
        {/* Decorative Header */}
        <div className="absolute top-0 left-0 w-full h-32 bg-indigo-600 overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500 rounded-full opacity-50 blur-xl"></div>
          <div className="absolute top-10 -left-10 w-32 h-32 bg-purple-500 rounded-full opacity-40 blur-xl"></div>
        </div>

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        <div className="pt-8 pb-6 px-8 relative z-0 text-center">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-600 shadow-lg">
            <Crown size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white"> UniParse 会员中心 </h2>
          <p className="text-indigo-100 mt-1 text-sm">畅享4K极速解析体验</p>
        </div>

        <div className="flex px-2 bg-gray-50/50 border-b border-gray-100">
           <button 
             className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'login' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
             onClick={() => setActiveTab('login')}
           >
             登录
           </button>
           <button 
             className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'register' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
             onClick={() => setActiveTab('register')}
           >
             注册账号
           </button>
        </div>

        <div className="p-8 overflow-y-auto">
          {activeTab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">账号</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                    placeholder="用户名 / 手机 / 邮箱"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">密码</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                    placeholder="请输入密码"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center text-sm mt-2">
                <label className="flex items-center text-gray-500 cursor-pointer">
                  <input type="checkbox" className="mr-2 rounded text-indigo-600 focus:ring-indigo-500" />
                  记住我
                </label>
                <a href="#" className="text-indigo-600 hover:underline">忘记密码?</a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isLoading ? '登录中...' : '立即登录'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="flex gap-2 p-1 bg-gray-100 rounded-lg mb-4">
                 <button
                   type="button"
                   onClick={() => setRegMethod('email')}
                   className={`flex-1 py-1.5 text-xs font-medium rounded-md flex items-center justify-center gap-1 transition-all ${regMethod === 'email' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}
                 >
                   <Mail size={14} /> 邮箱注册
                 </button>
                 <button
                   type="button"
                   onClick={() => setRegMethod('phone')}
                   className={`flex-1 py-1.5 text-xs font-medium rounded-md flex items-center justify-center gap-1 transition-all ${regMethod === 'phone' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}
                 >
                   <Smartphone size={14} /> 手机注册
                 </button>
              </div>

              <div className="relative">
                <input
                  type={regMethod === 'email' ? 'email' : 'tel'}
                  value={regIdentifier}
                  onChange={(e) => setRegIdentifier(e.target.value)}
                  className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50"
                  placeholder={regMethod === 'email' ? '输入邮箱地址' : '输入手机号码'}
                />
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={regCode}
                  onChange={(e) => setRegCode(e.target.value)}
                  className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50"
                  placeholder="验证码"
                />
                <button
                  type="button"
                  onClick={handleSendCode}
                  disabled={verificationSent && countdown > 0}
                  className="whitespace-nowrap px-4 py-2 bg-indigo-50 text-indigo-600 font-medium rounded-xl hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {countdown > 0 ? `${countdown}s后重发` : '获取验证码'}
                </button>
              </div>

              <div className="relative">
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50"
                  placeholder="设置登录密码"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? '注册中...' : '完成注册'} <ArrowRight size={18} />
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-gray-100">
             <div className="text-center text-xs text-gray-400 mb-3">
               注册即代表同意 <a href="#" className="text-indigo-600">服务条款</a> 和 <a href="#" className="text-indigo-600">隐私政策</a>
             </div>
             <div className="flex justify-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-green-500"/> 安全加密</span>
                <span className="flex items-center gap-1"><Check size={12} className="text-green-500"/> 极速验证</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
