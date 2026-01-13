
import React, { useState } from 'react';
import { ChevronLeft, Share2, RotateCw, Activity, Heart, Zap, Brain, ChevronDown, AlertTriangle, TestTube, ThermometerSun, Sparkles, Bot, FileText, ShieldCheck } from 'lucide-react';
import { ActionPlanItem, BodyPartStatus, HealthTrend } from '../types';
import { analyzeHealthReport } from '../services/geminiService';

interface ReportProps {
  onBack: () => void;
}

interface ReportItem {
  name: string;
  value: string;
  unit?: string;
  range?: string;
  status: 'normal' | 'high' | 'low' | 'positive' | 'negative';
  category: string;
}

const Report: React.FC<ReportProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'body' | 'details' | 'trends'>('overview');
  const [rotate, setRotate] = useState(false);
  const [selectedPart, setSelectedPart] = useState<BodyPartStatus | null>(null);
  
  // AI Analysis State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  // Mock Data for Details
  const reportItems: ReportItem[] = [
    { name: '幽门螺旋杆菌 (HP)', value: '阳性 (+)', status: 'positive', category: 'infectious' },
    { name: 'C13呼气试验', value: '1250', unit: 'DOB', range: '< 4.0', status: 'high', category: 'infectious' },
    { name: '血清铁 (Fe)', value: '8.5', unit: 'μmol/L', range: '11.0 - 30.0', status: 'low', category: 'elements' },
    { name: '钙 (Ca)', value: '2.25', unit: 'mmol/L', range: '2.10 - 2.60', status: 'normal', category: 'elements' },
    { name: '锌 (Zn)', value: '68', unit: 'μmol/L', range: '76 - 170', status: 'low', category: 'elements' },
    { name: '维生素 D', value: '18', unit: 'ng/mL', range: '30 - 100', status: 'low', category: 'elements' },
  ];

  // Mock Data for Body
  const bodyParts: BodyPartStatus[] = [
    { id: 'brain', name: '脑部疲劳', status: 'warning', score: 75, desc: '近期睡眠不足，压力指数偏高', x: 50, y: 10 },
    { id: 'thyroid', name: '甲状腺', status: 'good', score: 95, desc: '功能指标正常', x: 50, y: 18 },
    { id: 'heart', name: '心血管', status: 'good', score: 92, desc: '心律整齐，负荷正常', x: 55, y: 28 },
    { id: 'gut', name: '肠胃消化', status: 'warning', score: 68, desc: '菌群活跃度低，建议补充益生菌', x: 45, y: 40 },
    { id: 'joint', name: '关节', status: 'good', score: 88, desc: '骨密度良好', x: 30, y: 60 },
  ];

  const trends: HealthTrend[] = [
    { date: '8月', value: 72 },
    { date: '9月', value: 78 },
    { date: '10月', value: 82 },
  ];

  const actionPlans: ActionPlanItem[] = [
    {
        type: 'diet',
        icon: '🥣',
        title: '食补建议',
        desc: '每日增加红肉50g，推荐菜谱：西红柿炖牛腩',
    },
    {
        type: 'supplement',
        icon: '💊',
        title: '营养补充',
        desc: '建议补充：血红素铁 + 维D',
        isGoods: true,
        price: 199,
        actionText: '一键购买组合包'
    },
  ];

  const handleAIAnalysis = async () => {
    if (analysisResult) return; // Already analyzed
    setIsAnalyzing(true);
    const result = await analyzeHealthReport(reportItems);
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col pb-24 font-sans">
      {/* Sticky Header */}
      <div className="bg-white/90 backdrop-blur-md px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-3 p-1 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
              <ChevronLeft size={24} />
            </button>
            <div className="flex flex-col">
              <h1 className="text-base font-bold text-gray-800 leading-none">李女士</h1>
              <span className="text-[10px] text-gray-400 mt-0.5">检测日期: 2023-10-24</span>
            </div>
        </div>
        <div className="flex space-x-2">
            <button className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full text-xs font-bold flex items-center">
               家庭档案 <ChevronDown size={12} className="ml-1" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors">
                <Share2 size={20} />
            </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 pt-4 pb-2">
        <div className="bg-gray-200/50 p-1 rounded-xl flex">
          {['overview', 'details', 'body', 'trends'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex-1 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all ${
                activeTab === tab 
                ? 'bg-white text-teal-600 shadow-sm' 
                : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab === 'overview' ? '综合评分' : tab === 'details' ? '检测明细' : tab === 'body' ? '数字孪生' : '趋势'}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        
        {/* 3. OVERVIEW TAB (Redesigned Compact) */}
        {activeTab === 'overview' && (
          <div className="p-5 space-y-5 animate-fade-in">
             {/* Compact Score Summary */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-5 text-white shadow-lg flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="relative w-14 h-14 flex items-center justify-center">
                        <svg className="transform -rotate-90 w-14 h-14">
                             <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-600" />
                             <circle cx="28" cy="28" r="24" stroke="#2dd4bf" strokeWidth="4" fill="transparent" strokeDasharray={150} strokeDashoffset={150 - (82/100)*150} strokeLinecap="round" />
                        </svg>
                        <span className="absolute text-lg font-bold">82</span>
                    </div>
                    <div>
                        <div className="flex items-center space-x-1.5 opacity-80 mb-0.5">
                            <ShieldCheck size={14} className="text-teal-400" />
                            <span className="text-xs font-medium">综合评分</span>
                        </div>
                        <p className="text-sm text-white/90 leading-tight">超越 92% 同龄人<br/>状态良好</p>
                    </div>
                </div>
                <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
                <div className="text-right">
                   <p className="text-[10px] text-slate-400">风险项</p>
                   <p className="text-lg font-bold text-white">2 <span className="text-xs font-normal text-slate-400">个</span></p>
                </div>
            </div>

            {/* Vital Signs Grid */}
            <div className="grid grid-cols-2 gap-3">
                {[
                    { label: 'BMI', val: '21.5', unit: '标准', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
                    { label: '心率', val: '72', unit: 'bpm', icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
                    { label: '压力', val: '高', unit: '需放松', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50' },
                    { label: '睡眠', val: '6.5', unit: '小时', icon: Brain, color: 'text-purple-500', bg: 'bg-purple-50' },
                ].map((item, idx) => (
                    <div key={idx} className="bg-white p-3.5 rounded-2xl shadow-sm border border-gray-50 flex items-center justify-between">
                        <div>
                            <p className="text-[10px] text-gray-400 mb-0.5">{item.label}</p>
                            <p className="text-base font-bold text-gray-800">{item.val} <span className="text-[10px] font-normal text-gray-400">{item.unit}</span></p>
                        </div>
                        <div className={`w-8 h-8 rounded-xl ${item.bg} flex items-center justify-center ${item.color}`}>
                            <item.icon size={16} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Action Plans */}
            <div>
                <h3 className="text-base font-bold text-gray-800 mb-3 px-1">碧喜计划</h3>
                <div className="space-y-3">
                    {actionPlans.map((plan, idx) => (
                        <div key={idx} className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-50 flex items-center">
                            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-lg mr-3.5">
                                {plan.icon}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-800 text-sm mb-0.5">{plan.title}</h4>
                                <p className="text-xs text-gray-500 line-clamp-1">{plan.desc}</p>
                            </div>
                            <button className="bg-teal-50 text-teal-700 px-3 py-1.5 rounded-lg text-xs font-bold">
                                {plan.isGoods ? '购买' : '查看'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        )}

        {/* 1. DETAILS TAB */}
        {activeTab === 'details' && (
            <div className="p-5 space-y-6 animate-fade-in">
                {/* Alert Card for Positives */}
                <div className="bg-red-50 border border-red-100 rounded-2xl p-5 relative overflow-hidden">
                    <div className="absolute -right-4 -top-4 text-red-100 opacity-50 rotate-12">
                        <AlertTriangle size={100} />
                    </div>
                    <div className="relative z-10">
                        <div className="flex items-center space-x-2 mb-3">
                            <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded animate-pulse">
                                需关注
                            </div>
                            <h2 className="text-red-800 font-bold text-lg">幽门螺旋杆菌 (HP)</h2>
                        </div>
                        <div className="flex items-baseline space-x-2 mb-2">
                            <span className="text-3xl font-bold text-red-600">阳性 (+)</span>
                            <span className="text-sm text-red-400">数值: 1250 DOB</span>
                        </div>
                        <p className="text-xs text-red-700/80 leading-relaxed">
                            提示胃部存在幽门螺旋杆菌感染，建议进行更详细的胃部检查或咨询医生进行四联疗法根除。
                        </p>
                    </div>
                </div>

                {/* Elements List */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="font-bold text-gray-800 flex items-center text-sm">
                            <TestTube size={16} className="mr-2 text-teal-500" /> 微量元素及维生素
                        </h3>
                        <span className="text-[10px] text-gray-400">采样: 静脉血</span>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {reportItems.filter(i => i.category === 'elements').map((item, idx) => (
                            <div key={idx} className="p-4 flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-gray-800 text-sm">{item.name}</p>
                                    <p className="text-[10px] text-gray-400 mt-0.5">
                                        参考值: {item.range}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-baseline justify-end space-x-1">
                                        <span className={`text-base font-bold ${
                                            item.status === 'low' ? 'text-orange-500' : 
                                            item.status === 'high' ? 'text-red-500' : 'text-gray-800'
                                        }`}>
                                            {item.value}
                                        </span>
                                        <span className="text-[10px] text-gray-400">{item.unit}</span>
                                    </div>
                                    {item.status !== 'normal' && (
                                        <span className={`inline-block mt-1 text-[10px] px-1.5 rounded ${
                                            item.status === 'low' ? 'bg-orange-100 text-orange-600' : 'bg-red-100 text-red-600'
                                        }`}>
                                            {item.status === 'low' ? '↓ 偏低' : '↑ 偏高'}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* AI Interpretation Section */}
                <div className="pt-2 pb-8">
                    {!analysisResult ? (
                        <button 
                            onClick={handleAIAnalysis}
                            disabled={isAnalyzing}
                            className="w-full bg-gradient-to-r from-teal-600 to-teal-500 text-white rounded-xl p-1 shadow-lg shadow-teal-200 group overflow-hidden relative"
                        >
                            <div className="absolute top-0 left-0 w-full h-full bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg py-4 flex flex-col items-center justify-center border border-white/10">
                                {isAnalyzing ? (
                                    <>
                                        <RotateCw size={24} className="animate-spin mb-2" />
                                        <span className="text-sm font-bold">碧喜专家正在分析数据...</span>
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={24} className="mb-2 animate-pulse text-yellow-300" />
                                        <span className="text-sm font-bold">点击生成 AI 深度解读报告</span>
                                        <span className="text-[10px] opacity-80 mt-1">基于当前所有异常指标的综合建议</span>
                                    </>
                                )}
                            </div>
                        </button>
                    ) : (
                        <div className="bg-gradient-to-b from-white to-teal-50/30 rounded-2xl p-5 shadow-sm border border-teal-100 animate-fade-in relative">
                            <div className="flex items-center space-x-3 mb-4 border-b border-gray-100 pb-3">
                                <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                                    <Bot size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800 text-sm">碧喜 AI 专家解读</h3>
                                    <p className="text-[10px] text-teal-600">刚刚生成</p>
                                </div>
                            </div>
                            
                            <div className="prose prose-sm prose-p:text-gray-600 prose-headings:text-gray-800">
                                <p className="whitespace-pre-line text-sm leading-relaxed">
                                    {analysisResult}
                                </p>
                            </div>

                            <div className="mt-4 flex space-x-3">
                                <button className="flex-1 bg-white border border-gray-200 text-gray-600 text-xs py-2.5 rounded-lg hover:bg-gray-50 font-bold">
                                    保存报告
                                </button>
                                <button className="flex-1 bg-teal-600 text-white text-xs py-2.5 rounded-lg shadow-md shadow-teal-200 font-bold">
                                    预约复诊
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* 2. BODY TAB (Existing) */}
        {activeTab === 'body' && (
          <div className="animate-fade-in flex flex-col h-full">
             <div className="relative h-[450px] w-full flex items-center justify-center perspective-1000 overflow-hidden">
                {/* Background Grid Effect */}
                <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-10 pointer-events-none">
                    {Array.from({ length: 144 }).map((_, i) => (
                        <div key={i} className="border-[0.5px] border-teal-300"></div>
                    ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-50 pointer-events-none"></div>

                {/* Controls */}
                <button 
                  onClick={() => setRotate(!rotate)} 
                  className="absolute top-4 right-4 bg-white/80 backdrop-blur p-2 rounded-full shadow-sm text-teal-600 z-20 border border-teal-100 active:scale-90 transition-transform"
                >
                  <RotateCw size={20} className={rotate ? 'animate-spin' : ''} />
                </button>

                {/* The 3D Avatar Container */}
                <div 
                  className={`relative w-64 h-[400px] transition-transform duration-700 preserve-3d ${rotate ? 'rotate-y-180' : ''}`}
                >
                    {/* Front Side */}
                    <div className="absolute inset-0 backface-hidden flex items-center justify-center">
                        {/* Scanning Effect */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-teal-400 shadow-[0_0_15px_2px_rgba(45,212,191,0.6)] z-10 animate-scan opacity-50"></div>
                        
                        {/* Body Silhouette (SVG) */}
                        <svg viewBox="0 0 200 400" className="h-full drop-shadow-2xl text-gray-200 fill-current">
                           <path d="M100,20 C115,20 125,30 125,45 C125,55 120,62 115,65 L135,75 C150,80 155,90 150,130 L145,160 L155,160 C160,160 165,165 165,170 L160,230 C160,235 155,240 150,240 L140,240 L140,350 C140,365 130,380 120,380 L110,380 L110,280 L90,280 L90,380 L80,380 C70,380 60,365 60,350 L60,240 L50,240 C45,240 40,235 40,230 L35,170 C35,165 40,160 45,160 L55,160 L50,130 C45,90 50,80 65,75 L85,65 C80,62 75,55 75,45 C75,30 85,20 100,20 Z" />
                        </svg>
                        
                        {/* Organs / Hotspots */}
                        {bodyParts.map((part) => (
                            <button
                                key={part.id}
                                onClick={() => setSelectedPart(part)}
                                className={`absolute w-8 h-8 -ml-4 -mt-4 rounded-full flex items-center justify-center z-20 transition-all duration-300 ${
                                    selectedPart?.id === part.id ? 'scale-125 ring-4 ring-white/50' : 'hover:scale-110'
                                }`}
                                style={{ left: `${part.x}%`, top: `${part.y}%` }}
                            >
                                <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${
                                    part.status === 'good' ? 'bg-teal-400' : 'bg-orange-500'
                                }`}></span>
                                <span className={`relative inline-flex rounded-full h-4 w-4 border-2 border-white ${
                                    part.status === 'good' ? 'bg-teal-500' : 'bg-orange-500'
                                }`}></span>
                            </button>
                        ))}
                    </div>

                    {/* Back Side (Simulated for 3D effect) */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center opacity-50">
                       <svg viewBox="0 0 200 400" className="h-full drop-shadow-xl text-gray-300 fill-current transform scale-x-[-1]">
                           <path d="M100,20 C115,20 125,30 125,45 C125,55 120,62 115,65 L135,75 C150,80 155,90 150,130 L145,160 L155,160 C160,160 165,165 165,170 L160,230 C160,235 155,240 150,240 L140,240 L140,350 C140,365 130,380 120,380 L110,380 L110,280 L90,280 L90,380 L80,380 C70,380 60,365 60,350 L60,240 L50,240 C45,240 40,235 40,230 L35,170 C35,165 40,160 45,160 L55,160 L50,130 C45,90 50,80 65,75 L85,65 C80,62 75,55 75,45 C75,30 85,20 100,20 Z" />
                        </svg>
                        <div className="absolute top-[30%] text-gray-500 text-xs font-bold bg-white/80 px-2 py-1 rounded">脊柱健康良好</div>
                    </div>
                </div>
             </div>

             {/* Detail Card (Slide Up) */}
             <div className="flex-1 bg-white rounded-t-[2rem] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] p-6 -mt-6 relative z-10 animate-fade-in">
                <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
                
                {selectedPart ? (
                    <div className="space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="flex items-center space-x-2">
                                    <h2 className="text-2xl font-bold text-gray-800">{selectedPart.name}</h2>
                                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                                        selectedPart.status === 'good' ? 'bg-teal-100 text-teal-700' : 'bg-orange-100 text-orange-600'
                                    }`}>
                                        {selectedPart.status === 'good' ? '健康' : '需关注'}
                                    </span>
                                </div>
                                <p className="text-gray-500 mt-1 text-sm">{selectedPart.desc}</p>
                            </div>
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg ${
                                selectedPart.status === 'good' ? 'bg-teal-500 shadow-teal-200' : 'bg-orange-500 shadow-orange-200'
                            }`}>
                                {selectedPart.score}
                            </div>
                        </div>

                        {/* Recommendations */}
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                            <h3 className="text-sm font-bold text-gray-700 mb-3">改善建议</h3>
                            {selectedPart.status === 'warning' ? (
                                <ul className="space-y-2">
                                    <li className="flex items-start text-sm text-gray-600">
                                        <span className="text-orange-500 mr-2">•</span>
                                        建议增加富含膳食纤维的食物
                                    </li>
                                    <li className="flex items-start text-sm text-gray-600">
                                        <span className="text-orange-500 mr-2">•</span>
                                        每晚顺时针按摩腹部10分钟
                                    </li>
                                </ul>
                            ) : (
                                <p className="text-sm text-gray-500">状态很好，继续保持规律作息即可。</p>
                            )}
                        </div>
                        <button className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-teal-200 active:scale-95 transition-transform">
                            查看详细指标报告
                        </button>
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-400">
                        <Activity size={48} className="mx-auto mb-3 opacity-20" />
                        <p>点击上方人体光点，查看详细健康画像</p>
                    </div>
                )}
             </div>
          </div>
        )}

        {/* 4. TRENDS TAB (Existing) */}
        {activeTab === 'trends' && (
            <div className="p-5 animate-fade-in">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 mb-6">
                    <h3 className="font-bold text-gray-800 mb-6">健康分趋势</h3>
                    <div className="h-40 flex items-end justify-between px-2 relative">
                        {/* Grid Lines */}
                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                            <div className="border-t border-dashed border-gray-100 w-full"></div>
                            <div className="border-t border-dashed border-gray-100 w-full"></div>
                            <div className="border-t border-dashed border-gray-100 w-full"></div>
                        </div>
                        
                        {trends.map((t, i) => (
                            <div key={i} className="flex flex-col items-center z-10 group">
                                <div 
                                    className="w-12 bg-teal-200 rounded-t-lg relative transition-all duration-500 group-hover:bg-teal-400"
                                    style={{ height: `${t.value}%` }}
                                >
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        {t.value}分
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 mt-3 font-medium">{t.date}</span>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                    <h4 className="text-blue-800 font-bold text-sm mb-2">数据洞察</h4>
                    <p className="text-blue-600 text-xs leading-relaxed">
                        相比上个月，您的健康分提升了 <span className="font-bold">4分</span>。
                        其中<span className="font-bold">睡眠质量</span>改善最明显，建议继续保持当前的运动频率。
                    </p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Report;
