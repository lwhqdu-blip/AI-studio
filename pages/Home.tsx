
import React, { useState } from 'react';
import { MapPin, Bell, Scan, FileText, Plus, ChevronRight, Lightbulb, CheckCircle, Calendar, BookOpen, X, ArrowRight, Activity, ShieldCheck, Sparkles, Clock } from 'lucide-react';
import { Tab } from '../types';
import { getHealthAdvice } from '../services/geminiService';

interface HomeProps {
  setTab: (tab: Tab) => void;
  points: number;
  onEarnPoints: (amount: number) => void;
  communityName: string;
}

interface Task {
  id: string;
  title: string;
  desc: string;
  icon: React.ElementType;
  completed: boolean;
  color: string;
  bg: string;
}

const Home: React.FC<HomeProps> = ({ setTab, points, onEarnPoints, communityName }) => {
  // State
  const [showInsightModal, setShowInsightModal] = useState(false);
  
  // Reminder Modal State
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');

  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: '服用锌补充剂', desc: '随餐服用，促进吸收', icon: Activity, completed: false, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: '2', title: '预约复查', desc: '呼吸道抗体复测', icon: Calendar, completed: false, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: '3', title: '今日必读', desc: '《流感高发季防护指南》', icon: BookOpen, completed: true, color: 'text-orange-500', bg: 'bg-orange-50' },
  ]);
  
  // Health Score Config
  const score = 92;
  const radius = 24; // Smaller radius for compact card
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleAddTask = () => {
    if (!newTaskName) return;
    const newTask: Task = {
        id: Date.now().toString(),
        title: newTaskName,
        desc: newTaskTime ? `提醒时间: ${newTaskTime}` : '自定义提醒',
        icon: Bell,
        completed: false,
        color: 'text-teal-600',
        bg: 'bg-teal-50'
    };
    setTasks([...tasks, newTask]);
    setShowTaskModal(false);
    setNewTaskName('');
    setNewTaskTime('');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24 relative selection:bg-teal-100 font-sans">
      
      {/* Header - Clean & Integrated */}
      <div className="bg-white/90 backdrop-blur-xl pt-safe px-6 pb-3 sticky top-0 z-30 flex justify-between items-center shadow-[0_1px_10px_-2px_rgba(0,0,0,0.05)]">
         <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200/60 px-3 py-1.5 rounded-full">
            <MapPin size={14} className="text-teal-600" />
            <span className="font-bold text-xs text-slate-700 truncate max-w-[160px] tracking-tight">{communityName}</span>
         </div>
         <button className="relative p-2 rounded-full hover:bg-slate-50 transition-colors">
            <Bell size={20} className="text-slate-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white shadow-sm"></span>
         </button>
      </div>

      <div className="px-4 pt-4 space-y-4">
         
         {/* 1. COMPACT HEALTH DASHBOARD (Premium Card) */}
         <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-5 text-white shadow-xl shadow-slate-300/50 relative overflow-hidden animate-fade-in flex items-center justify-between">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

            <div className="flex items-center space-x-4 relative z-10">
                {/* Compact Gauge */}
                <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                  <svg className="transform -rotate-90 w-14 h-14">
                     <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="transparent"
                        className="text-slate-600"
                     />
                     <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        stroke="#2dd4bf"
                        strokeWidth="4"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                     />
                  </svg>
                  <span className="absolute text-base font-bold tracking-tighter">92</span>
                </div>

                <div>
                   <div className="flex items-center space-x-1.5 mb-0.5 opacity-80">
                      <ShieldCheck size={12} className="text-teal-400" />
                      <span className="text-[10px] font-medium tracking-wider uppercase">Health Score</span>
                   </div>
                   <h2 className="text-lg font-bold tracking-tight">状态极佳</h2>
                </div>
            </div>
            
            {/* Mini Action */}
            <div className="relative z-10 border-l border-white/10 pl-4 ml-2">
                <p className="text-[10px] text-slate-400 mb-1">上次检测</p>
                <p className="text-xs font-bold">3天前</p>
            </div>
         </div>

         {/* 2. BiXi HEALTH PLAN (New) */}
         <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 relative overflow-hidden group animate-fade-in" style={{ animationDelay: '0.05s' }}>
             <div className="flex justify-between items-center mb-3">
                 <div className="flex items-center space-x-2">
                     <div className="w-6 h-6 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center">
                        <Sparkles size={14} strokeWidth={2.5} />
                     </div>
                     <h3 className="font-bold text-slate-800 text-sm">碧喜定制计划</h3>
                 </div>
                 <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">进行中</span>
             </div>

             <div className="mb-3">
                 <div className="flex justify-between text-[10px] mb-1.5">
                     <span className="font-bold text-slate-700">阶段 1: 免疫力提升</span>
                     <span className="text-slate-400 font-medium">Day 12 / 30</span>
                 </div>
                 <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                     <div className="h-full bg-gradient-to-r from-teal-400 to-teal-600 w-[40%] rounded-full shadow-[0_0_10px_rgba(45,212,191,0.5)]"></div>
                 </div>
             </div>
             <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-50/50">
                 💡 基于近期筛查，本周建议重点补充<span className="font-bold text-teal-700">维生素C</span>，提升呼吸道防御力。
             </p>
        </div>

         {/* 3. CORE ACTIONS (2 Columns) */}
         <div className="grid grid-cols-2 gap-3 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <button 
                onClick={() => setTab(Tab.TEST)}
                className="bg-white p-4 h-28 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between group hover:border-teal-200 hover:shadow-md transition-all active:scale-[0.98]"
            >
                <div className="flex justify-between items-start">
                    <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Scan size={20} strokeWidth={2.5} />
                    </div>
                    <ArrowRight size={16} className="text-slate-300 group-hover:text-teal-400 transition-colors" />
                </div>
                <div className="text-left">
                    <h3 className="font-bold text-slate-800 text-base">绑定送检</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">扫码 · 一键呼叫顺丰</p>
                </div>
            </button>

            <button 
                onClick={() => setTab(Tab.REPORT)}
                className="bg-white p-4 h-28 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between group hover:border-indigo-200 hover:shadow-md transition-all active:scale-[0.98]"
            >
                <div className="flex justify-between items-start">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FileText size={20} strokeWidth={2.5} />
                    </div>
                    <ArrowRight size={16} className="text-slate-300 group-hover:text-indigo-400 transition-colors" />
                </div>
                <div className="text-left">
                    <h3 className="font-bold text-slate-800 text-base">查看报告</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">历史 · 趋势 · 解读</p>
                </div>
            </button>
         </div>

         {/* 4. SMART INSIGHTS */}
         <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div 
                onClick={() => setShowInsightModal(true)}
                className="bg-amber-50/80 border border-amber-100/60 rounded-2xl p-4 flex items-center cursor-pointer relative overflow-hidden group active:scale-[0.99] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-amber-500 shadow-sm mr-4 flex-shrink-0">
                    <Lightbulb size={20} className="animate-pulse" />
                </div>
                <div className="flex-1 z-10">
                    <h4 className="font-bold text-slate-800 text-sm mb-0.5">微量元素优化建议</h4>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-1">
                        您的<span className="font-bold text-amber-600">锌 (Zn)</span> 含量偏低，建议调整饮食。
                    </p>
                </div>
                <ChevronRight size={16} className="text-amber-400" />
            </div>
         </div>

         {/* 5. DAILY WELLNESS (Interactive) */}
         <div className="animate-fade-in pb-6" style={{ animationDelay: '0.3s' }}>
             <div className="flex justify-between items-center mb-3 px-1">
                <h3 className="font-bold text-slate-800 text-base">今日健康管理</h3>
                <span className="text-[10px] bg-slate-100 px-2 py-1 rounded-full text-slate-500 font-bold">{tasks.filter(t => t.completed).length}/{tasks.length} 完成</span>
            </div>

            <div className="space-y-3">
                {tasks.map((task) => (
                    <div 
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        className={`bg-white p-3.5 rounded-2xl shadow-sm border transition-all cursor-pointer flex items-center justify-between ${
                            task.completed ? 'border-slate-100 bg-slate-50/50' : 'border-slate-100 hover:border-teal-100 hover:shadow-md'
                        }`}
                    >
                        <div className="flex items-center space-x-3.5">
                            <div className={`w-9 h-9 rounded-xl ${task.completed ? 'bg-slate-200 text-slate-400' : `${task.bg} ${task.color}`} flex items-center justify-center transition-colors`}>
                                <task.icon size={16} />
                            </div>
                            <div>
                                <h4 className={`font-bold text-sm ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                                    {task.title}
                                </h4>
                                <p className="text-[10px] text-slate-400 mt-0.5">{task.desc}</p>
                            </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            task.completed ? 'bg-teal-500 border-teal-500 text-white' : 'border-slate-200 text-transparent group-hover:border-teal-300'
                        }`}>
                            <CheckCircle size={12} fill="currentColor" />
                        </div>
                    </div>
                ))}
                
                <button 
                    onClick={() => setShowTaskModal(true)}
                    className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-xs font-bold flex items-center justify-center hover:bg-slate-50 hover:border-teal-200 hover:text-teal-500 transition-all active:scale-95"
                >
                    <Plus size={14} className="mr-1" /> 添加自定义提醒
                </button>
            </div>
         </div>
      </div>

      {/* SMART INSIGHT MODAL */}
      {showInsightModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-6 animate-fade-in">
            <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-32 bg-amber-50"></div>
                <button 
                    onClick={() => setShowInsightModal(false)}
                    className="absolute top-4 right-4 bg-white/50 p-2 rounded-full hover:bg-white transition-colors z-10"
                >
                    <X size={20} className="text-slate-500" />
                </button>

                <div className="relative z-10 p-6 pt-10">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center text-amber-500 mb-4 mx-auto">
                        <Lightbulb size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 text-center mb-2">锌元素补充指南</h3>
                    <p className="text-xs text-slate-500 text-center mb-6 px-4">
                        锌是人体必需的微量元素，对免疫系统和代谢功能至关重要。
                    </p>
                    <button 
                        onClick={() => setShowInsightModal(false)}
                        className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl mt-2 shadow-lg active:scale-95 transition-transform"
                    >
                        我记住了
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* ADD TASK MODAL */}
      {showTaskModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white w-full max-w-sm rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 pb-10 sm:pb-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800">添加健康提醒</h3>
                    <button onClick={() => setShowTaskModal(false)}><X size={20} className="text-slate-400" /></button>
                </div>
                
                <div className="space-y-4 mb-8">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">提醒事项</label>
                        <input 
                            type="text" 
                            value={newTaskName}
                            onChange={(e) => setNewTaskName(e.target.value)}
                            placeholder="例如：吃钙片"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">时间 (可选)</label>
                        <div className="relative">
                            <input 
                                type="time" 
                                value={newTaskTime}
                                onChange={(e) => setNewTaskTime(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                            />
                            <Clock size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                <div className="flex space-x-3">
                    <button 
                        onClick={() => setShowTaskModal(false)}
                        className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm hover:bg-slate-200 transition-colors"
                    >
                        取消
                    </button>
                    <button 
                        onClick={handleAddTask}
                        disabled={!newTaskName}
                        className="flex-1 py-3 rounded-xl bg-teal-600 text-white font-bold text-sm shadow-lg shadow-teal-200 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95"
                    >
                        保存提醒
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Home;
