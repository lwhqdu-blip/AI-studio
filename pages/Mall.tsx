
import React, { useState } from 'react';
import { ChevronLeft, Gift, ShoppingBag, Zap, ShieldCheck, Search, Ticket } from 'lucide-react';
import { Product } from '../types';

interface MallProps {
  onBack: () => void;
  points: number;
  onSpendPoints: (amount: number) => boolean;
}

const Mall: React.FC<MallProps> = ({ onBack, points, onSpendPoints }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'service' | 'goods'>('all');
  const [redeemSuccess, setRedeemSuccess] = useState<string | null>(null);

  const products: Product[] = [
    { id: 'p1', name: '上门血压监测', price: 50, pointsPrice: 500, originalPrice: 80, image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=200', tag: '热门', type: 'service' },
    { id: 'p2', name: '肠道菌群检测盒', price: 199, pointsPrice: 2000, originalPrice: 299, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=200', tag: '推荐', type: 'goods' },
    { id: 'p3', name: '维生素D3滴剂', price: 39, pointsPrice: 400, originalPrice: 59, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=200', tag: '保健', type: 'goods' },
    { id: 'p4', name: '中医体质辨识', price: 0, pointsPrice: 800, originalPrice: 100, image: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?auto=format&fit=crop&q=80&w=200', tag: '服务', type: 'service' },
    { id: 'p5', name: '碧喜·有机大米 5kg', price: 68, pointsPrice: 700, originalPrice: 88, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=200', tag: '生活', type: 'goods' },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.type === activeCategory);

  const handleRedeem = (product: Product) => {
     if (!product.pointsPrice) return;
     
     if (points >= product.pointsPrice) {
         const success = onSpendPoints(product.pointsPrice);
         if (success) {
             setRedeemSuccess(product.name);
             setTimeout(() => setRedeemSuccess(null), 2000);
         }
     } else {
         alert('积分不足');
     }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col pb-safe relative">
      {/* Success Toast */}
      {redeemSuccess && (
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-6 py-4 rounded-2xl backdrop-blur-md z-50 animate-fade-in flex flex-col items-center">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mb-2 text-white">
                  <Gift size={20} />
              </div>
              <p className="font-bold">兑换成功</p>
              <p className="text-xs text-gray-300 mt-1">已兑换: {redeemSuccess}</p>
          </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 pb-16 pt-4 px-4 rounded-b-[2.5rem] shadow-lg relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
         
         <div className="flex justify-between items-center text-white mb-6 relative z-10">
            <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                <ChevronLeft size={24} />
            </button>
            <h1 className="font-bold text-lg">健康积分商城</h1>
            <div className="w-8"></div>
         </div>

         <div className="flex items-center justify-between relative z-10 px-4">
             <div>
                 <p className="text-indigo-100 text-xs mb-1">当前可用积分</p>
                 <h2 className="text-4xl font-bold text-white tracking-tight flex items-baseline">
                     {points} <span className="text-sm font-normal ml-1 opacity-80">分</span>
                 </h2>
             </div>
             <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20">
                 <Gift size={32} className="text-white" />
             </div>
         </div>
      </div>

      {/* Categories */}
      <div className="-mt-8 px-4 relative z-20">
          <div className="bg-white rounded-xl p-1 shadow-lg shadow-indigo-100/50 flex text-sm font-bold mb-6">
              {[
                  { id: 'all', label: '全部' },
                  { id: 'service', label: '健康服务' },
                  { id: 'goods', label: '实物好货' }
              ].map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as any)}
                    className={`flex-1 py-2.5 rounded-lg transition-all ${
                        activeCategory === cat.id 
                        ? 'bg-indigo-600 text-white shadow-md' 
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                      {cat.label}
                  </button>
              ))}
          </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 flex-1">
          <div className="grid grid-cols-2 gap-4 pb-6">
              {filteredProducts.map(product => (
                  <div key={product.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-50 flex flex-col group">
                      <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 mb-3">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          {product.tag && (
                              <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full">
                                  {product.tag}
                              </div>
                          )}
                      </div>
                      <h3 className="font-bold text-gray-800 text-sm mb-1 line-clamp-1">{product.name}</h3>
                      <div className="flex items-center space-x-1 mb-3">
                          <span className="text-xs text-gray-400 line-through">¥{product.originalPrice}</span>
                          {product.type === 'service' && <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1 rounded">服务</span>}
                      </div>
                      
                      <div className="mt-auto flex items-center justify-between">
                          <div className="text-indigo-600 font-bold">
                              {product.pointsPrice} <span className="text-[10px] font-normal text-gray-500">分</span>
                          </div>
                          <button 
                            onClick={() => handleRedeem(product)}
                            disabled={points < (product.pointsPrice || 0)}
                            className={`text-xs px-2.5 py-1.5 rounded-lg font-bold transition-colors ${
                                points >= (product.pointsPrice || 0)
                                ? 'bg-gray-900 text-white shadow-sm active:scale-95'
                                : 'bg-gray-100 text-gray-400'
                            }`}
                          >
                              兑换
                          </button>
                      </div>
                  </div>
              ))}
          </div>
      </div>
      
      <div className="text-center pb-6 pt-2">
          <p className="text-xs text-gray-400">更多好物敬请期待...</p>
      </div>
    </div>
  );
};

export default Mall;
