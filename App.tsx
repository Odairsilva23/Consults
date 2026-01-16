
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Calculator, 
  BookOpen, 
  Bell, 
  Search,
  Menu,
  X,
  ExternalLink,
  Info,
  ArrowRight
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import TaxCalculator from './components/TaxCalculator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat' | 'calc'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white transition-all duration-300 flex flex-col z-50`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <LayoutDashboard size={24} className="text-white" />
            </div>
            {isSidebarOpen && <span className="font-bold text-xl tracking-tight">TributoSmart</span>}
          </div>
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="Consultoria IA" 
            active={activeTab === 'chat'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveTab('chat')} 
          />
          <NavItem 
            icon={<Calculator size={20} />} 
            label="Simuladores" 
            active={activeTab === 'calc'} 
            collapsed={!isSidebarOpen}
            onClick={() => setActiveTab('calc')} 
          />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex items-center gap-3 w-full p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            {isSidebarOpen && <span>Recolher</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800">
            {activeTab === 'dashboard' && 'Visão Geral do Mercado Tributário'}
            {activeTab === 'chat' && 'Consultoria Tributária Inteligente'}
            {activeTab === 'calc' && 'Calculadora e Simuladores'}
          </h2>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full">
              <Bell size={20} />
            </button>
            <div className="flex items-center gap-3 border-l pl-4 border-slate-200">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                JD
              </div>
              <span className="text-sm font-medium text-slate-700 hidden sm:inline">João Diretor</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeTab === 'dashboard' && <Dashboard onChatRequest={() => setActiveTab('chat')} />}
          {activeTab === 'chat' && <Chat />}
          {activeTab === 'calc' && <TaxCalculator />}
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  active: boolean; 
  collapsed: boolean;
  onClick: () => void 
}> = ({ icon, label, active, collapsed, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {icon}
    {!collapsed && <span className="font-medium">{label}</span>}
  </button>
);

export default App;
