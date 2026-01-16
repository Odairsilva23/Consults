
import React from 'react';
import { TrendingUp, AlertCircle, Calendar, ArrowUpRight, Search, FileText } from 'lucide-react';
import { TaxDeadline } from '../types';

const DEADLINES: TaxDeadline[] = [
  { date: '20/05/2024', event: 'Pagamento do Simples Nacional', category: 'Federal' },
  { date: '31/05/2024', event: 'Entrega da Declaração IRPF 2024', category: 'Federal' },
  { date: '15/06/2024', event: 'Recolhimento FGTS/INSS', category: 'Federal' },
];

const Dashboard: React.FC<{ onChatRequest: () => void }> = ({ onChatRequest }) => {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Selic Atual" value="10.75%" change="+0.5%" trend="up" icon={<TrendingUp className="text-blue-600" />} />
        <StatCard title="IPCA (12m)" value="4.50%" change="-0.2%" trend="down" icon={<TrendingUp className="text-teal-600" />} />
        <StatCard title="Novas Normativas" value="12" change="Esta semana" trend="neutral" icon={<FileText className="text-amber-600" />} />
        <StatCard title="Status RFB" value="Normal" change="API Operacional" trend="up" icon={<AlertCircle className="text-green-600" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* News/Updates Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-800">Alertas e Notícias da Receita</h3>
              <button className="text-blue-600 text-sm font-semibold hover:underline">Ver todas</button>
            </div>
            <div className="space-y-4">
              <NewsItem 
                title="Novo prazo para Declaração de Importação via DUIMP" 
                date="Há 2 horas" 
                tag="Aduaneiro" 
              />
              <NewsItem 
                title="Receita Federal atualiza regras de tributação de investimentos no exterior" 
                date="Há 5 horas" 
                tag="IRPF" 
              />
              <NewsItem 
                title="Consulta ao 1º lote de restituição do IRPF 2024 liberada" 
                date="Há 1 dia" 
                tag="Restituição" 
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl font-bold">Precisa de auxílio jurídico ou técnico?</h3>
              <p className="text-blue-100 max-w-md">Nossa IA está conectada às bases da Receita Federal e legislações vigentes para tirar suas dúvidas instantaneamente.</p>
            </div>
            <button 
              onClick={onChatRequest}
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              Iniciar Consultoria <Search size={20} />
            </button>
          </div>
        </div>

        {/* Sidebar widgets */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="text-blue-600" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Calendário Fiscal</h3>
            </div>
            <div className="space-y-4">
              {DEADLINES.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0">
                  <div className="bg-slate-50 p-2 rounded text-center min-w-[60px]">
                    <span className="block text-xs font-bold text-blue-600 uppercase">{item.date.split('/')[2]}</span>
                    <span className="block text-sm font-bold text-slate-800">{item.date.split('/')[0]}/{item.date.split('/')[1]}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 leading-tight">{item.event}</h4>
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">{item.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: string, change: string, trend: 'up' | 'down' | 'neutral', icon: React.ReactNode }> = ({ title, value, change, trend, icon }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
        trend === 'up' ? 'bg-green-100 text-green-700' : 
        trend === 'down' ? 'bg-red-100 text-red-700' : 
        'bg-slate-100 text-slate-700'
      }`}>
        {change}
      </span>
    </div>
    <h4 className="text-sm text-slate-500 font-medium mb-1">{title}</h4>
    <p className="text-2xl font-bold text-slate-900">{value}</p>
  </div>
);

const NewsItem: React.FC<{ title: string, date: string, tag: string }> = ({ title, date, tag }) => (
  <div className="group cursor-pointer flex items-center justify-between gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
    <div className="flex-1">
      <div className="flex items-center gap-3 mb-1">
        <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">{tag}</span>
        <span className="text-xs text-slate-400">• {date}</span>
      </div>
      <h4 className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors leading-relaxed">
        {title}
      </h4>
    </div>
    <ArrowUpRight size={18} className="text-slate-300 group-hover:text-blue-600" />
  </div>
);

export default Dashboard;
