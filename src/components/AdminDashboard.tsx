
import React, { useState } from 'react';
import { User } from '../types';
import { Users, Settings, Shield, Search, Trash2, Edit2, CheckCircle } from 'lucide-react';

interface AdminDashboardProps {
  users: User[];
  onUpdateUser: (updatedUser: User) => void;
  onDeleteUser: (userId: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ users, onUpdateUser, onDeleteUser }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'settings'>('users');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleVip = (user: User) => {
    onUpdateUser({ ...user, isVip: !user.isVip });
  };

  return (
    <div className="w-full flex flex-col md:flex-row min-h-[600px] bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Sidebar - Responsive width */}
      <div className="w-full md:w-64 bg-slate-900 text-slate-300 p-4 flex flex-col flex-shrink-0">
        <div className="mb-8 px-2 flex items-center gap-2 text-white">
          <Shield className="text-indigo-500" />
          <span className="font-bold text-lg">管理员后台</span>
        </div>
        
        <nav className="space-y-2 flex-1 flex md:flex-col overflow-x-auto md:overflow-visible pb-2 md:pb-0">
          <button 
            onClick={() => setActiveTab('users')}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap ${activeTab === 'users' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <Users size={18} />
            用户管理
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap ${activeTab === 'settings' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <Settings size={18} />
            系统设置
          </button>
        </nav>

        <div className="mt-auto pt-4 border-t border-slate-700 text-xs text-slate-500 hidden md:block">
          v1.0.2 Admin Console
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-gray-50 p-4 md:p-8 overflow-y-auto max-h-[800px] w-full min-w-0">
        {activeTab === 'users' && (
          <div className="space-y-6 w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <h2 className="text-2xl font-bold text-slate-800">用户管理</h2>
              <div className="flex gap-4 w-full md:w-auto">
                <div className="flex-1 md:flex-none bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
                   <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Users size={20}/></div>
                   <div>
                     <div className="text-xs text-gray-500">总用户</div>
                     <div className="font-bold text-lg">{users.length}</div>
                   </div>
                </div>
                <div className="flex-1 md:flex-none bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
                   <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><CheckCircle size={20}/></div>
                   <div>
                     <div className="text-xs text-gray-500">VIP用户</div>
                     <div className="font-bold text-lg">{users.filter(u => u.isVip).length}</div>
                   </div>
                </div>
              </div>
            </div>

            {/* Search */}
            <div className="relative w-full">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="搜索用户名或邮箱..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Table - Responsive horizontal scroll */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden w-full overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[600px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-700">用户</th>
                    <th className="px-6 py-4 font-semibold text-slate-700">注册时间</th>
                    <th className="px-6 py-4 font-semibold text-slate-700">会员状态</th>
                    <th className="px-6 py-4 font-semibold text-slate-700">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredUsers.map(user => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-slate-900">{user.username}</span>
                          <span className="text-xs text-gray-500">{user.email || user.phone || '无联系方式'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {new Date(user.joinDate || Date.now()).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        {user.isVip ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                            VIP会员
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            普通用户
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => toggleVip(user)}
                            className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                            title="切换VIP状态"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={() => onDeleteUser(user.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="删除用户"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                     <tr>
                       <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                         未找到匹配的用户
                       </td>
                     </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6 w-full">
            <h2 className="text-2xl font-bold text-slate-800">系统设置</h2>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="space-y-4">
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">网站公告</label>
                   <textarea className="w-full p-3 rounded-lg border border-gray-200 h-24" defaultValue="欢迎使用LookMe VIP解析服务，仅供学习和研究，请勿用于非法用途。" />
                 </div>
                 <div className="flex items-center justify-between py-3 border-t border-gray-100">
                    <span className="text-sm font-medium text-slate-700">开启新用户注册</span>
                    <div className="w-12 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                 </div>
                 <div className="flex items-center justify-between py-3 border-t border-gray-100">
                    <span className="text-sm font-medium text-slate-700">开启全站VIP模式</span>
                    <div className="w-12 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                 </div>
                 <div className="pt-4">
                   <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">保存设置</button>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
