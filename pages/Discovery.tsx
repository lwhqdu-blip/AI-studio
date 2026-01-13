
import React, { useState } from 'react';
import { BookOpen, ChevronRight, ExternalLink, Info, ShoppingBag } from 'lucide-react';
import { Article, Product } from '../types';

const Discovery: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'knowledge' | 'products'>('knowledge');
  const [showToast, setShowToast] = useState(false);

  const handleBuyClick = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const articles: Article[] = [
    {
      id: '1',
      title: '为什么尿液微量元素检测很重要？',
      snippet: '及早发现钙、锌流失，预防骨质疏松与免疫力下降。',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
      date: '2023-10-22',
      readCount: 1205
    },
    {
      id: '2',
      title: '读懂“呼吸道三联检”',
      snippet: '甲流、乙流、支原体，一次检测，精准用药。',
      image: 'https://images.unsplash.com/photo-1584036561566-b93cae392e58?auto=format&fit=crop&q=80&w=800',
      date: '2023-10-20',
      readCount: 3402
    },
    {
      id: '3',
      title: '儿童早筛：守护成长的第一道防线',
      snippet: '这3种隐形健康隐患，家长必须警惕。',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=800',
      date: '2023-10-18',
      readCount: 890
    },
  ];

  const products: Product[] = [
    { 
        id: 'p1', 
        name: '居家微量元素检测', 
        desc: '采用国际先进的干化学分析技术，仅需少量晨尿即可分析钙、锌、铁等关键指标。', 
        image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400', 
        tag: '基础筛查' 
    },
    { 
        id: 'p2', 
        name: '呼吸道病原体三联检', 
        desc: '秋冬流感高发季必备。一次采样同时检测甲型流感、乙型流感及肺炎支原体。', 
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=300&q=80', // FIXED: Reliable URL
        tag: '家庭常备'
    },
    { 
        id: 'p3', 
        name: '肠道微生态评估', 
        desc: '通过高通量测序技术，全面分析肠道菌群多样性及有益菌/有害菌比例。', 
        image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=400',
        tag: '高端定制'
    },
    { 
        id: 'p4', 
        name: '遗传性疾病风险早筛', 
        desc: '针对家族遗传病史的专项基因检测服务。涵盖心血管、代谢类等常见慢性病的遗传风险评估。', 
        image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=400',
        tag: '基因科技'
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-24 relative">
      {/* Toast */}
      {showToast && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-900/90 text-white px-6 py-4 rounded-2xl backdrop-blur-md z-50 animate-fade-in flex items-center space-x-3 shadow-2xl">
          <ExternalLink size={20} className="text-teal-400" />
          <div>
            <p className="font-bold text-sm">正在跳转碧喜小程序</p>
            <p className="text-[10px] text-slate-400">请在小程序中完成购买</p>
          </div>
        </div>
      )}

      {/* Simplified Header Title Only */}
      <div className="bg-white/90 backdrop-blur-xl pt-safe px-6 pb-2 sticky top-0 z-30 border-b border-slate-50 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
        <div className="flex items-center justify-center h-12 relative">
            <h1 className="text-lg font-bold text-slate-800">健康指南</h1>
        </div>
      </div>

      {/* Floating Segment Control */}
      <div className="pt-6 pb-2 px-6 flex justify-center">
        <div className="bg-white p-1.5 rounded-full shadow-sm border border-slate-100 inline-flex space-x-1">
             <button 
                onClick={() => setActiveSubTab('knowledge')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${activeSubTab === 'knowledge' ? 'bg-slate-800 text-white shadow-md transform scale-105' : 'text-slate-500 hover:bg-slate-50'}`}
             >
                科普知识
             </button>
             <button 
                onClick={() => setActiveSubTab('products')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${activeSubTab === 'products' ? 'bg-slate-800 text-white shadow-md transform scale-105' : 'text-slate-500 hover:bg-slate-50'}`}
             >
                优选检测
             </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-4 space-y-6">
         
         {/* KNOWLEDGE TAB */}
         {activeSubTab === 'knowledge' && (
            <div className="space-y-5 animate-fade-in">
               {articles.map(article => (
                   <div key={article.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 group cursor-pointer active:scale-[0.99] transition-all">
                       <div className="flex space-x-4">
                           <div className="flex-1">
                               <div className="flex items-center space-x-2 mb-2">
                                   <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">科普</span>
                                   <span className="text-[10px] text-slate-400">{article.date}</span>
                               </div>
                               <h3 className="font-bold text-slate-800 text-base mb-2 leading-tight group-hover:text-teal-600 transition-colors">{article.title}</h3>
                               <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{article.snippet}</p>
                           </div>
                           <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 shadow-inner">
                               <img src={article.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={article.title} />
                           </div>
                       </div>
                       <div className="mt-3 pt-3 border-t border-slate-50 flex justify-between items-center">
                           <div className="flex items-center text-slate-400 text-[10px]">
                               <BookOpen size={12} className="mr-1" /> {article.readCount} 次阅读
                           </div>
                           <span className="text-xs font-bold text-slate-800 flex items-center">
                               阅读全文 <ChevronRight size={12} className="ml-0.5" />
                           </span>
                       </div>
                   </div>
               ))}
               <div className="text-center py-8">
                    <div className="inline-block h-1 w-1 bg-slate-300 rounded-full mx-1"></div>
                    <div className="inline-block h-1 w-1 bg-slate-300 rounded-full mx-1"></div>
                    <div className="inline-block h-1 w-1 bg-slate-300 rounded-full mx-1"></div>
               </div>
            </div>
         )}

         {/* PRODUCTS TAB (Media Object Style) */}
         {activeSubTab === 'products' && (
             <div className="space-y-4 animate-fade-in">
                 {products.map(product => (
                     <div key={product.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-start space-x-4 group hover:border-teal-100 transition-colors">
                         {/* Square Image - STRICT object-cover and flex-shrink-0 */}
                         <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 shadow-inner">
                             <img 
                                src={product.image} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                alt={product.name}
                                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} 
                             />
                             {product.tag && (
                                <div className="absolute top-1 left-1 bg-black/60 backdrop-blur text-[10px] text-white px-1.5 py-0.5 rounded-md z-10">
                                    {product.tag}
                                </div>
                             )}
                         </div>
                         
                         {/* Content Column */}
                         <div className="flex-1 flex flex-col h-24 justify-between py-0.5 min-w-0">
                             <div>
                                 <h3 className="text-sm font-bold text-slate-800 mb-1 line-clamp-1">{product.name}</h3>
                                 <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                     {product.desc}
                                 </p>
                             </div>
                             
                             <div className="flex justify-end">
                                 <button 
                                    onClick={handleBuyClick}
                                    className="flex items-center text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1.5 rounded-full hover:bg-teal-100 transition-colors active:scale-95"
                                 >
                                     选购 <ChevronRight size={12} className="ml-0.5" />
                                 </button>
                             </div>
                         </div>
                     </div>
                 ))}
             </div>
         )}
      </div>
    </div>
  );
};

export default Discovery;
