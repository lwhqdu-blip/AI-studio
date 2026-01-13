
import React, { useState } from 'react';
import { ChevronLeft, Calendar, Clock, MapPin, User, CheckCircle, Stethoscope, Thermometer, Activity, Shield } from 'lucide-react';

interface AppointmentProps {
  onBack: () => void;
}

const Appointment: React.FC<AppointmentProps> = ({ onBack }) => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [confirmed, setConfirmed] = useState(false);

  const services = [
    { id: 'blood', name: '上门采血', desc: '专业护士，无痛操作', price: 50, time: '15分钟', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'care', name: '术后护理', desc: '伤口换药，拆线服务', price: 120, time: '30分钟', icon: Stethoscope, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 'check', name: '老人体检', desc: '血压/血糖/心率检测', price: 80, time: '20分钟', icon: Thermometer, color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 'tcm', name: '中医理疗', desc: '推拿按摩，拔罐刮痧', price: 150, time: '45分钟', icon: Shield, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
  
  // Generate next 5 days
  const dates = Array.from({ length: 5 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      val: d.toISOString().split('T')[0],
      display: `${d.getMonth() + 1}月${d.getDate()}日`,
      week: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()]
    };
  });

  const handleBooking = () => {
    if (selectedService && selectedDate && selectedTime) {
      // Simulate API call
      setTimeout(() => {
        setConfirmed(true);
      }, 500);
    }
  };

  if (confirmed) {
      return (
        <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-6 text-center animate-fade-in">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6 animate-[bounce_1s_ease-in-out_1]">
                <CheckCircle size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">预约已提交</h2>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
              护士长正在为您调度最近的医护人员。<br/>
              接单后将通过短信通知您（约10分钟）。
            </p>
            
            <div className="bg-white p-4 rounded-xl shadow-sm w-full max-w-xs mb-8 border border-gray-100">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">服务项目</span>
                <span className="font-bold text-gray-800">{services.find(s => s.id === selectedService)?.name}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">预约时间</span>
                <span className="font-bold text-gray-800">{dates.find(d => d.val === selectedDate)?.display} {selectedTime}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">预估费用</span>
                <span className="font-bold text-orange-600">¥{services.find(s => s.id === selectedService)?.price}</span>
              </div>
            </div>

            <button 
              onClick={onBack} 
              className="w-full max-w-xs bg-bixi-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-bixi-200 active:scale-95 transition-transform"
            >
                返回首页
            </button>
        </div>
      );
  }

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col pb-safe">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center shadow-sm sticky top-0 z-30">
        <button onClick={onBack} className="mr-3 p-1 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">预约上门服务</h1>
      </div>

      <div className="p-5 flex-1 overflow-y-auto space-y-6">
        {/* Section 1: Services */}
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">第一步：选择服务</h2>
          <div className="grid grid-cols-1 gap-3">
            {services.map(service => (
              <div 
                key={service.id}
                onClick={() => setSelectedService(service.id)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center ${
                  selectedService === service.id 
                  ? 'border-bixi-500 bg-bixi-50 shadow-sm' 
                  : 'border-transparent bg-white hover:bg-gray-50 shadow-sm'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl ${service.bg} ${service.color} flex items-center justify-center mr-4`}>
                  <service.icon size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">{service.name}</h3>
                    <span className="text-orange-600 font-bold text-sm">¥{service.price}</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                     <p className="text-xs text-gray-500">{service.desc}</p>
                     <p className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded flex items-center">
                        <Clock size={10} className="mr-1" /> {service.time}
                     </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Date & Time */}
        {selectedService && (
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">第二步：选择时间</h2>
            
            {/* Dates */}
            <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
              {dates.map(d => (
                <button
                  key={d.val}
                  onClick={() => { setSelectedDate(d.val); setSelectedTime(''); }}
                  className={`flex-shrink-0 w-20 py-3 rounded-xl border-2 flex flex-col items-center transition-all ${
                    selectedDate === d.val
                    ? 'border-bixi-500 bg-bixi-600 text-white shadow-md shadow-bixi-200'
                    : 'border-gray-100 bg-white text-gray-600'
                  }`}
                >
                  <span className={`text-xs mb-1 ${selectedDate === d.val ? 'text-bixi-100' : 'text-gray-400'}`}>{d.week}</span>
                  <span className="text-sm font-bold">{d.display}</span>
                </button>
              ))}
            </div>

            {/* Time Slots */}
            {selectedDate && (
              <div className="grid grid-cols-3 gap-3 mt-3">
                {timeSlots.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedTime === time
                      ? 'bg-bixi-100 text-bixi-700 ring-2 ring-bixi-500'
                      : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Section 3: Info */}
        {selectedService && selectedDate && selectedTime && (
           <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <h2 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">第三步：确认信息</h2>
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center mb-4 pb-4 border-b border-gray-50">
                     <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mr-3">
                        <User size={20} />
                     </div>
                     <div>
                        <p className="font-bold text-gray-800">李女士 (本人)</p>
                        <p className="text-xs text-gray-500">138****8888</p>
                     </div>
                     <button className="ml-auto text-bixi-600 text-xs font-bold">修改</button>
                  </div>
                  <div className="flex items-start">
                     <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mr-3">
                        <MapPin size={20} />
                     </div>
                     <div>
                        <p className="font-bold text-gray-800 text-sm">碧桂园·凤鸣湾 3栋-202</p>
                        <p className="text-xs text-gray-500 mt-0.5">广东省 佛山市</p>
                     </div>
                  </div>
              </div>
           </div>
        )}
      </div>

      {/* Footer Action */}
      <div className="bg-white border-t border-gray-100 p-4 pb-safe">
        <button
          onClick={handleBooking}
          disabled={!selectedService || !selectedDate || !selectedTime}
          className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold shadow-lg disabled:opacity-50 disabled:shadow-none active:scale-95 transition-all flex justify-center items-center"
        >
           {selectedService ? `确认预约 (¥${services.find(s => s.id === selectedService)?.price})` : '请选择服务'}
        </button>
      </div>
    </div>
  );
};

export default Appointment;
