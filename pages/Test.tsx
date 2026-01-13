
import React, { useState, useRef } from 'react';
import { Camera, Scan, ChevronLeft, CheckCircle, PlayCircle, Upload, User, MapPin, Phone, Gift, Truck, Box } from 'lucide-react';
import { analyzeSampleImage } from '../services/geminiService';

interface TestProps {
  onBack: () => void;
  onEarnPoints: (amount: number) => void;
}

const Test: React.FC<TestProps> = ({ onBack, onEarnPoints }) => {
  const [step, setStep] = useState(1);
  const [member, setMember] = useState('me');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [logisticsMethod, setLogisticsMethod] = useState<'sf' | 'property' | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScan = () => {
    setTimeout(() => setStep(2), 600);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsAnalyzing(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      const base64Data = base64.split(',')[1]; 
      const result = await analyzeSampleImage(base64Data);
      setAiResult(result);
      setIsAnalyzing(false);
    };
  };

  const handleFinishLogistics = () => {
      if (!logisticsMethod) return;
      setIsFinished(true);
      onEarnPoints(100); // Award points
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col pb-safe">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center shadow-sm sticky top-0 z-30">
        <button onClick={onBack} className="mr-3 p-1 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">绑定与采样</h1>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        {/* Progress Bar */}
        {!isFinished && (
            <div className="flex justify-between mb-10 px-4 relative">
                {/* Line */}
                <div className="absolute top-4 left-8 right-8 h-0.5 bg-gray-200 -z-10">
                    <div className="h-full bg-bixi-500 transition-all duration-500 ease-out" style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
                </div>
                {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex flex-col items-center space-y-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors duration-300 ${step >= s ? 'border-bixi-500 bg-bixi-500 text-white shadow-md shadow-bixi-200' : 'border-gray-300 bg-white text-gray-400'}`}>
                            {s}
                        </div>
                        <span className={`text-[10px] font-medium ${step >= s ? 'text-bixi-600' : 'text-gray-400'}`}>
                            {s === 1 ? '扫码' : s === 2 ? '对象' : s === 3 ? '采样' : '寄送'}
                        </span>
                    </div>
                ))}
            </div>
        )}

        {/* Step 1: Scan */}
        {step === 1 && (
          <div className="flex flex-col items-center animate-fade-in flex-1">
            <div className="text-center mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-2">第1步：扫码绑定</h2>
              <p className="text-gray-500 text-sm">请扫描检测盒侧面的二维码</p>
            </div>
            <button 
                onClick={handleScan}
                className="w-64 h-64 border-2 border-dashed border-bixi-400 bg-bixi-50/50 rounded-[2rem] flex flex-col items-center justify-center space-y-4 hover:bg-bixi-50 transition-all active:scale-95 relative group"
            >
                <div className="absolute inset-0 rounded-[2rem] border border-bixi-200 opacity-0 group-hover:opacity-100 animate-pulse"></div>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md text-bixi-600 z-10">
                     <Scan size={32} />
                </div>
                <span className="text-bixi-700 font-medium z-10">点击模拟扫码</span>
            </button>
            <div className="mt-8 bg-white px-4 py-3 rounded-xl shadow-sm flex items-center space-x-3 border border-gray-100 w-full max-w-xs">
                <div className="w-10 h-10 bg-pink-50 rounded-lg flex items-center justify-center text-pink-500">
                    <span className="font-bold text-xs">气血</span>
                </div>
                <div className="text-left">
                    <p className="text-xs text-gray-400">已自动识别</p>
                    <p className="text-sm font-bold text-gray-800">碧喜·女性气血宝</p>
                </div>
            </div>
          </div>
        )}

        {/* Step 2: Who */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in flex-1">
             <div className="text-center">
                <h2 className="text-xl font-bold text-gray-800">第2步：谁在使用？</h2>
                <p className="text-gray-500 text-sm mt-1">建立全家人的健康档案</p>
             </div>
             <div className="space-y-3 mt-4">
                <label className={`flex items-center p-4 border-2 rounded-2xl cursor-pointer transition-all ${member === 'me' ? 'border-bixi-500 bg-bixi-50 shadow-sm' : 'border-gray-100 bg-white hover:border-bixi-200'}`}>
                    <input type="radio" name="member" value="me" checked={member === 'me'} onChange={() => setMember('me')} className="w-5 h-5 text-bixi-600 accent-bixi-600" />
                    <img src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=100" className="w-10 h-10 rounded-full ml-4 border border-gray-200 object-cover" alt="me" />
                    <div className="ml-3">
                        <p className="font-bold text-gray-800">我自己</p>
                        <p className="text-xs text-gray-500">李女士 (32岁)</p>
                    </div>
                </label>
                <label className={`flex items-center p-4 border-2 rounded-2xl cursor-pointer transition-all ${member === 'husband' ? 'border-bixi-500 bg-bixi-50 shadow-sm' : 'border-gray-100 bg-white hover:border-bixi-200'}`}>
                    <input type="radio" name="member" value="husband" checked={member === 'husband'} onChange={() => setMember('husband')} className="w-5 h-5 text-bixi-600 accent-bixi-600" />
                    <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" className="w-10 h-10 rounded-full ml-4 border border-gray-200 object-cover" alt="husband" />
                    <div className="ml-3">
                        <p className="font-bold text-gray-800">丈夫</p>
                        <p className="text-xs text-gray-500">王先生 (35岁)</p>
                    </div>
                </label>
             </div>
             
             <div className="flex-1"></div>
             <button onClick={() => setStep(3)} className="w-full bg-bixi-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-bixi-200 active:scale-95 transition-transform">
                 下一步
             </button>
          </div>
        )}

        {/* Step 3: Video & AI Check */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in flex-1 flex flex-col">
             <div>
                <h2 className="text-xl font-bold text-gray-800 mb-1">第3步：视频采样跟练</h2>
                <p className="text-gray-500 text-sm">跟着视频做，仅需3分钟</p>
             </div>
             
             {/* Video Placeholder */}
             <div className="aspect-video bg-gray-900 rounded-2xl flex items-center justify-center relative overflow-hidden group shadow-lg">
                 <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-60 transition-opacity group-hover:opacity-40" alt="video thumbnail" />
                 <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                    <PlayCircle size={56} className="text-white drop-shadow-lg mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-white text-xs font-medium bg-black/30 px-2 py-1 rounded backdrop-blur-sm">真人护士演示 · 指尖采血</span>
                 </div>
             </div>

             <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                 <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <Camera size={18} className="mr-2 text-bixi-600" />
                    样本核验 <span className="text-xs font-normal text-gray-400 ml-2">AI智能辅助</span>
                 </h3>
                 
                 {!aiResult ? (
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 transition-colors relative overflow-hidden"
                    >
                        {isAnalyzing && <div className="absolute inset-0 bg-white/80 z-10 flex items-center justify-center"><div className="w-8 h-8 border-4 border-bixi-500 border-t-transparent rounded-full animate-spin"></div></div>}
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                            <Upload size={20} className="text-gray-500" />
                        </div>
                        <span className="text-sm font-medium">{isAnalyzing ? '正在识别中...' : '📸 拍照上传样本'}</span>
                        <p className="text-xs text-gray-400 mt-1">自动识别样本是否合格</p>
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            className="hidden" 
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                    </div>
                 ) : (
                     <div className="bg-green-50 border border-green-100 p-4 rounded-xl animate-fade-in">
                         <div className="flex items-center text-green-700 font-bold mb-2">
                             <CheckCircle size={18} className="mr-2" />
                             识别结果：合格
                         </div>
                         <p className="text-sm text-green-800 bg-white/50 p-2 rounded-lg border border-green-100/50 italic">“{aiResult}”</p>
                         <button onClick={() => setAiResult(null)} className="text-xs text-gray-400 underline mt-3 block text-right">重新拍照</button>
                     </div>
                 )}
             </div>
             
             <div className="flex-1"></div>
             <button 
                onClick={() => setStep(4)} 
                className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all active:scale-95 ${aiResult ? 'bg-bixi-600 text-white shadow-bixi-200' : 'bg-gray-100 text-gray-400'}`}
                disabled={!aiResult && false} 
             >
                 {aiResult ? '确认合格，下一步' : '跳过核验 (演示用)'}
             </button>
          </div>
        )}

        {/* Step 4: Logistics & Rewards */}
        {step === 4 && !isFinished && (
          <div className="flex flex-col animate-fade-in pt-4 flex-1">
              <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">第4步：预约回收</h2>
                  <p className="text-gray-500 text-sm mt-1">您的位置：凤鸣湾 3栋-202</p>
              </div>

              <div className="w-full space-y-4">
                  <button 
                    onClick={() => setLogisticsMethod('sf')}
                    className={`w-full p-4 rounded-2xl shadow-sm flex items-center justify-between group transition-all border-2 ${
                        logisticsMethod === 'sf' ? 'border-bixi-500 bg-bixi-50' : 'border-transparent bg-white hover:bg-gray-50'
                    }`}
                  >
                      <div className="flex items-center">
                          <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center mr-4 shadow-md">
                              <Truck size={24} />
                          </div>
                          <div className="text-left">
                              <p className="font-bold text-gray-800">一键呼叫顺丰上门</p>
                              <p className="text-xs text-gray-500">预计 1小时内 上门取件</p>
                          </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${logisticsMethod === 'sf' ? 'border-bixi-500' : 'border-gray-300'}`}>
                          {logisticsMethod === 'sf' && <div className="w-3 h-3 bg-bixi-500 rounded-full"></div>}
                      </div>
                  </button>

                  <button 
                     onClick={() => setLogisticsMethod('property')}
                     className={`w-full p-4 rounded-2xl shadow-sm flex items-center justify-between group transition-all border-2 ${
                        logisticsMethod === 'property' ? 'border-bixi-500 bg-bixi-50' : 'border-transparent bg-white hover:bg-gray-50'
                    }`}
                  >
                      <div className="flex items-center">
                          <div className="w-12 h-12 bg-bixi-100 text-bixi-600 rounded-full flex items-center justify-center mr-4">
                              <Box size={24} />
                          </div>
                          <div className="text-left">
                              <p className="font-bold text-gray-800">我放到物业前台</p>
                              <p className="text-xs text-gray-500">需在 18:00 前送达</p>
                          </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${logisticsMethod === 'property' ? 'border-bixi-500' : 'border-gray-300'}`}>
                          {logisticsMethod === 'property' && <div className="w-3 h-3 bg-bixi-500 rounded-full"></div>}
                      </div>
                  </button>
              </div>
              
              <div className="flex-1"></div>
              
              <div className="bg-orange-50 p-3 rounded-xl mb-4 flex items-center justify-center text-orange-700 text-sm border border-orange-100">
                  <Gift size={16} className="mr-2" />
                  完成寄送可获得 <span className="font-bold mx-1">100</span> 积分
              </div>

              <button 
                onClick={handleFinishLogistics}
                disabled={!logisticsMethod}
                className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all active:scale-95 mb-4 ${logisticsMethod ? 'bg-bixi-600 text-white shadow-bixi-200' : 'bg-gray-200 text-gray-400'}`}
              >
                  确认并领取积分
              </button>
          </div>
        )}

        {/* Success State */}
        {isFinished && (
            <div className="flex flex-col items-center animate-fade-in justify-center h-full pt-10">
                <div className="relative mb-8">
                    <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center animate-[bounce_1s_ease-in-out_1]">
                        <CheckCircle size={64} className="text-green-500" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-joy-500 text-white text-sm font-bold px-3 py-1 rounded-full animate-pulse shadow-lg transform rotate-12">
                        +100 积分
                    </div>
                </div>
                
                <h2 className="text-2xl font-bold text-gray-800 mb-2">提交成功！</h2>
                <p className="text-gray-500 text-center mb-8 px-10">快递员将尽快与您联系。<br/>检测报告预计 24小时 后生成。</p>
                
                <button onClick={onBack} className="w-full max-w-xs bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm">
                    返回首页查看积分
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default Test;
