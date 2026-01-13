
import React, { useEffect, useState } from 'react';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Test from './pages/Test';
import Report from './pages/Report';
import Me from './pages/Me';
import Appointment from './pages/Appointment';
import Mall from './pages/Mall';
import Discovery from './pages/Discovery';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [points, setPoints] = useState<number>(1280); // 全局积分状态
  const [communityName, setCommunityName] = useState<string>('碧桂园·凤凰城'); // 全局小区状态

  useEffect(() => {
    document.title = '我的AI健康助手';
  }, []);

  const handleEarnPoints = (amount: number) => {
    setPoints(prev => prev + amount);
  };

  const handleSpendPoints = (amount: number) => {
    if (points >= amount) {
      setPoints(prev => prev - amount);
      return true;
    }
    return false;
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.HOME:
        return (
          <Home 
            setTab={setActiveTab} 
            points={points} 
            onEarnPoints={handleEarnPoints} 
            communityName={communityName}
          />
        );
      case Tab.DISCOVERY:
        return <Discovery />;
      case Tab.TEST:
        return <Test onBack={() => setActiveTab(Tab.HOME)} onEarnPoints={handleEarnPoints} />;
      case Tab.REPORT:
        return <Report onBack={() => setActiveTab(Tab.HOME)} />;
      case Tab.ME:
        return (
          <Me 
            points={points} 
            communityName={communityName}
            onUpdateCommunity={setCommunityName}
          />
        );
      case Tab.APPOINTMENT:
        return <Appointment onBack={() => setActiveTab(Tab.HOME)} />;
      case Tab.MALL:
        return <Mall onBack={() => setActiveTab(Tab.HOME)} points={points} onSpendPoints={handleSpendPoints} />;
      default:
        return (
          <Home 
            setTab={setActiveTab} 
            points={points} 
            onEarnPoints={handleEarnPoints} 
            communityName={communityName}
          />
        );
    }
  };

  // 只有在主要Tab时才显示底部导航
  const showBottomNav = [Tab.HOME, Tab.DISCOVERY, Tab.ME].includes(activeTab);

  return (
    <div className="font-sans text-gray-900 bg-sky-50 min-h-screen">
      {renderContent()}
      {showBottomNav && <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />}
    </div>
  );
};

export default App;
