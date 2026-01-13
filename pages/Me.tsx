
import React, { useState, useRef, useEffect } from 'react';
import { Settings, ChevronRight, User, FileText, ShieldCheck, MapPin, Users, LogOut, X, Plus, CheckCircle, Headphones, Send, MoreHorizontal } from 'lucide-react';
import { FamilyMember } from '../types';

interface MeProps {
  points: number;
  communityName: string;
  onUpdateCommunity: (name: string) => void;
}

const Me: React.FC<MeProps> = ({ points, communityName, onUpdateCommunity }) => {
  // State for interactivity
  const [showFamilyModal, setShowFamilyModal] = useState(false);
  const [showCommunityModal, setShowCommunityModal] = useState(false);
  const [showCommunityToast, setShowCommunityToast] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);

  // Chat State
  const [messages, setMessages] = useState<{text: string, isUser: boolean}[]>([
      { text: '您好，碧喜健康管家为您服务。请问有什么可以帮您？', isUser: false }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if(showServiceModal) scrollToBottom();
  }, [messages, showServiceModal]);

  // Local state for family list manipulation
  const [family, setFamily] = useState<FamilyMember[]>([
    { id: '1', name: '李女士', relation: '本人', avatar: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=100', isMain: true, age: 32, healthScore: 82 },
    { id: '2', name: '王先生', relation: '丈夫', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100', age: 35, healthScore: 78 },
    { id: '3', name: '小宝', relation: '儿子', avatar: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&q=80&w=100', age: 5, healthScore: 98 },
  ]);

  const handleAddMember = () => {
    const newMember: FamilyMember = {
      id: Date.now().toString(),
      name: '新成员',
      relation: '亲属',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
      age: 0,
      healthScore: 0
    };
    setFamily([...family, newMember]);
  };

  const handleChangeCommunity = () => {
    // Mock switching community
    const newComm = communityName.includes('凤凰城') ? '碧桂园·星作' : '碧桂园·凤凰城';
    onUpdateCommunity(newComm);
    setShowCommunityModal(false);
    
    setShowCommunityToast(true);
    setTimeout(() => setShowCommunityToast(false), 2000);
  };

  const handleSendMessage = () => {
      if(!inputMsg.trim()) return;
      const newMsgs = [...messages, { text: inputMsg, isUser: true }];
      setMessages(newMsgs);
      setInputMsg('');
      
      // Mock Auto Reply
      setTimeout(() => {
          setMessages(prev => [...prev, { text: '收到您的问题，正在为您转接人工客服，请稍候...', isUser: false }]);
      }, 1000);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24 relative">
       
       {/* Toast */}
       {showCommunityToast && (
         <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-slate-800/90 backdrop-blur text-white px-6 py-3 rounded-xl shadow-xl flex items-center animate-fade-in">
             <CheckCircle size={18} className="text-green-400 mr-2" />
             <span className="text-sm font-medium">已切换至：{communityName}</span>
         </div>
       )}

       {/* Profile Header - Clean Centered */}
       <div className="bg-white pt-16 pb-10 px-6 flex flex-col items-center border-b border-slate-50 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-slate-50 opacity-50 z-0"></div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0"></div>
           
           <div className="relative z-10 flex flex-col items-center">
               <div className="w-24 h-24 rounded-full p-1 bg-white shadow-lg mb-4">
                    <img src={family[0].avatar} className="w-full h-full rounded-full object-cover" alt="avatar" />
               </div>
               <h1 className="text-2xl font-bold text-slate-800 mb-2">李女士</h1>
               <div className="flex items-center space-x-2">
                   <button 
                    onClick={() => setShowCommunityModal(true)}
                    className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-100 active:scale-95 transition-transform flex items-center"
                   >
                       <MapPin size={10} className="mr-1" /> {communityName}
                   </button>
                   <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">积分 {points}</span>
               </div>
           </div>
           
           <button className="absolute top-6 right-6 p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors z-20">
               <Settings size={20} />
           </button>
       </div>

       {/* Menu Lists - Card Groups */}
       <div className="px-5 -mt-6 relative z-20 space-y-5">
           
           {/* Group 1: Management */}
           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
               <div 
                onClick={() => setShowFamilyModal(true)}
                className="px-5 py-4 border-b border-slate-50 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group"
               >
                   <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center">
                           <Users size={18} />
                       </div>
                       <span className="text-slate-700 font-medium">家庭成员管理</span>
                   </div>
                   <div className="flex items-center text-slate-400 text-xs">
                        <span className="mr-2">{family.length}人</span>
                        <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                   </div>
               </div>
               <div 
                onClick={() => setShowCommunityModal(true)}
                className="px-5 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group"
               >
                   <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-orange-50 text-orange-500 rounded-lg flex items-center justify-center">
                           <MapPin size={18} />
                       </div>
                       <span className="text-slate-700 font-medium">我的地址</span>
                   </div>
                   <div className="flex items-center text-slate-400 text-xs">
                       <span className="mr-2 max-w-[100px] truncate">{communityName}</span>
                       <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                   </div>
               </div>
           </div>

           {/* Group 2: Records */}
           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
               <div className="px-5 py-4 border-b border-slate-50 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                   <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-teal-50 text-teal-500 rounded-lg flex items-center justify-center">
                           <ShieldCheck size={18} />
                       </div>
                       <span className="text-slate-700 font-medium">检测订单</span>
                   </div>
                   <div className="flex items-center">
                       <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                       <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                   </div>
               </div>
               <div className="px-5 py-4 border-b border-slate-50 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                   <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-indigo-50 text-indigo-500 rounded-lg flex items-center justify-center">
                           <FileText size={18} />
                       </div>
                       <span className="text-slate-700 font-medium">健康报告</span>
                   </div>
                   <div className="flex items-center text-slate-400 text-xs">
                        <span className="mr-2">3份新报告</span>
                        <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                   </div>
               </div>
               <div className="px-5 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                   <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-rose-50 text-rose-500 rounded-lg flex items-center justify-center">
                           <User size={18} />
                       </div>
                       <span className="text-slate-700 font-medium">碧喜严选订单</span>
                   </div>
                   <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
               </div>
           </div>
           
           {/* Group 3: Service */}
           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
               <div 
                onClick={() => setShowServiceModal(true)}
                className="px-5 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group"
               >
                   <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-cyan-50 text-cyan-500 rounded-lg flex items-center justify-center">
                           <Headphones size={18} />
                       </div>
                       <span className="text-slate-700 font-medium">联系客服</span>
                   </div>
                   <div className="flex items-center text-slate-400 text-xs">
                       <span className="mr-2">9:00-18:00</span>
                       <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                   </div>
               </div>
           </div>

           {/* Group 4: Actions */}
           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
               <button className="w-full px-5 py-4 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors font-medium text-sm">
                   <LogOut size={16} className="mr-2" />
                   退出登录
               </button>
           </div>
       </div>

       <div className="mt-8 text-center">
            <p className="text-slate-300 text-xs font-medium">碧喜 BiXi · Health & Care</p>
            <p className="text-slate-200 text-[10px] mt-1">Version 2.0.3</p>
       </div>

       {/* FAMILY MODAL */}
       {showFamilyModal && (
           <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
               <div className="bg-white w-full max-w-md sm:rounded-2xl rounded-t-3xl shadow-2xl overflow-hidden">
                   <div className="p-4 border-b border-slate-50 flex justify-between items-center">
                       <h3 className="font-bold text-lg text-slate-800">家庭成员</h3>
                       <button onClick={() => setShowFamilyModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                           <X size={20} className="text-slate-500" />
                       </button>
                   </div>
                   <div className="p-5 max-h-[60vh] overflow-y-auto">
                       <div className="space-y-3">
                           {family.map(member => (
                               <div key={member.id} className="flex items-center p-3 border border-slate-100 rounded-xl shadow-sm hover:border-teal-100 transition-colors">
                                   <img src={member.avatar} className="w-12 h-12 rounded-full object-cover border border-slate-100" alt={member.name} />
                                   <div className="ml-4 flex-1">
                                       <div className="flex items-center">
                                            <h4 className="font-bold text-slate-800">{member.name}</h4>
                                            {member.isMain && <span className="ml-2 text-[10px] bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded">本人</span>}
                                       </div>
                                       <p className="text-xs text-slate-500">{member.relation}</p>
                                   </div>
                                   <button className="text-slate-400 hover:text-slate-600 p-2">
                                       <Settings size={16} />
                                   </button>
                               </div>
                           ))}
                       </div>
                       <button 
                        onClick={handleAddMember}
                        className="w-full mt-4 border-2 border-dashed border-slate-200 text-slate-500 font-bold py-3 rounded-xl flex items-center justify-center hover:bg-slate-50 hover:border-teal-200 hover:text-teal-600 transition-all"
                       >
                           <Plus size={18} className="mr-2" /> 添加新成员
                       </button>
                   </div>
               </div>
           </div>
       )}

       {/* COMMUNITY MODAL */}
       {showCommunityModal && (
           <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
               <div className="bg-white w-full max-w-md sm:rounded-2xl rounded-t-3xl shadow-2xl overflow-hidden">
                   <div className="p-4 border-b border-slate-50 flex justify-between items-center">
                       <h3 className="font-bold text-lg text-slate-800">当前小区</h3>
                       <button onClick={() => setShowCommunityModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                           <X size={20} className="text-slate-500" />
                       </button>
                   </div>
                   <div className="p-6 flex flex-col items-center text-center">
                       <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mb-4 text-teal-600">
                           <MapPin size={32} />
                       </div>
                       <h2 className="text-xl font-bold text-slate-800 mb-1">{communityName}</h2>
                       <p className="text-sm text-slate-400 mb-8">已绑定物业服务</p>
                       
                       <button 
                        onClick={handleChangeCommunity}
                        className="w-full bg-slate-800 text-white font-bold py-3 rounded-xl shadow-lg active:scale-95 transition-transform"
                       >
                           切换到其他小区 (模拟)
                       </button>
                   </div>
               </div>
           </div>
       )}

       {/* CUSTOMER SERVICE CHAT MODAL */}
       {showServiceModal && (
           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in p-4">
               <div className="bg-white w-full max-w-sm h-[600px] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
                   {/* Chat Header */}
                   <div className="bg-slate-800 p-4 flex justify-between items-center shrink-0">
                       <div className="flex items-center space-x-3">
                           <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-md">
                               <Headphones size={20} />
                           </div>
                           <div>
                               <h3 className="font-bold text-white text-sm">碧喜官方客服</h3>
                               <p className="text-teal-200 text-[10px] flex items-center">
                                   <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1"></span>
                                   在线
                               </p>
                           </div>
                       </div>
                       <div className="flex items-center space-x-2">
                           <button className="text-slate-400 hover:text-white p-1">
                               <MoreHorizontal size={20} />
                           </button>
                           <button onClick={() => setShowServiceModal(false)} className="text-slate-400 hover:text-white p-1">
                               <X size={20} />
                           </button>
                       </div>
                   </div>

                   {/* Chat Messages */}
                   <div className="flex-1 bg-slate-50 p-4 overflow-y-auto space-y-4">
                       <div className="text-center text-[10px] text-slate-400 my-2">今天 10:23</div>
                       {messages.map((msg, idx) => (
                           <div key={idx} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                               {!msg.isUser && (
                                   <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-bold mr-2 shrink-0">
                                       碧
                                   </div>
                               )}
                               <div className={`max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed ${
                                   msg.isUser 
                                   ? 'bg-teal-600 text-white rounded-tr-none' 
                                   : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                               }`}>
                                   {msg.text}
                               </div>
                               {msg.isUser && (
                                   <img src={family[0].avatar} className="w-8 h-8 rounded-full ml-2 shrink-0 border border-slate-200" alt="me" />
                               )}
                           </div>
                       ))}
                       <div ref={chatEndRef}></div>
                   </div>

                   {/* Input Area */}
                   <div className="p-4 bg-white border-t border-slate-100 shrink-0">
                       <div className="flex items-center bg-slate-50 rounded-full px-4 py-2 border border-slate-200">
                           <input 
                               type="text" 
                               value={inputMsg}
                               onChange={(e) => setInputMsg(e.target.value)}
                               onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                               placeholder="输入您的问题..."
                               className="flex-1 bg-transparent outline-none text-sm text-slate-700 placeholder-slate-400"
                           />
                           <button 
                            onClick={handleSendMessage}
                            disabled={!inputMsg.trim()}
                            className="ml-2 p-1.5 bg-teal-600 text-white rounded-full hover:bg-teal-700 disabled:opacity-50 disabled:bg-slate-300 transition-colors"
                           >
                               <Send size={16} />
                           </button>
                       </div>
                   </div>
               </div>
           </div>
       )}
    </div>
  );
};

export default Me;
