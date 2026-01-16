
import React, { useState } from 'react';
import { Calculator, DollarSign, PieChart, Info, HelpCircle } from 'lucide-react';

const TaxCalculator: React.FC = () => {
  const [income, setIncome] = useState<number>(5000);
  
  // Basic Simplified IRPF Mock Calculation logic
  const calculateIRPF = (val: number) => {
    let tax = 0;
    if (val <= 2112) tax = 0;
    else if (val <= 2826) tax = (val * 0.075) - 158.40;
    else if (val <= 3751) tax = (val * 0.15) - 370.40;
    else if (val <= 4664) tax = (val * 0.225) - 651.73;
    else tax = (val * 0.275) - 884.96;
    return Math.max(0, tax);
  };

  const irpf = calculateIRPF(income);
  const netIncome = income - irpf;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
              <Calculator size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Simulador de IRPF</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                Renda Mensal Bruta (R$)
                <HelpCircle size={14} className="text-slate-400 cursor-help" />
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">R$</div>
                <input 
                  type="number"
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value))}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-lg"
                />
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex gap-3 items-start">
              <Info size={18} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700 leading-relaxed">
                Este cálculo é uma estimativa baseada na tabela progressiva mensal de 2024. Não considera deduções por dependentes, previdência ou saúde.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h4 className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-6">Resultado da Simulação</h4>
            <div className="space-y-6">
              <div>
                <span className="text-slate-400 text-sm">Imposto de Renda Estimado</span>
                <p className="text-4xl font-bold text-white mt-1">R$ {irpf.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="bg-blue-500 h-full transition-all duration-700" 
                    style={{ width: `${(irpf / income) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-800">
                <div>
                  <span className="text-slate-400 text-xs">Renda Líquida</span>
                  <p className="text-lg font-bold">R$ {netIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-xs">Alíquota Efetiva</span>
                  <p className="text-lg font-bold text-blue-400">{((irpf / income) * 100).toFixed(2)}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Base: Tabela RFB 2024</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span>IRPF</span>
              <div className="w-2 h-2 rounded-full bg-slate-700 ml-2"></div>
              <span>Líquido</span>
            </div>
          </div>
        </div>
      </div>

      {/* Other Simulators Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <MiniCard title="Simples Nacional" desc="Estimativa de DAS por anexo" icon={<PieChart size={20} />} />
        <MiniCard title="Lucro Presumido" desc="Cálculo de IRPJ e CSLL" icon={<DollarSign size={20} />} />
        <MiniCard title="Tributação Crypto" desc="Ganho de capital em ativos" icon={<Calculator size={20} />} />
      </div>
    </div>
  );
};

const MiniCard: React.FC<{ title: string, desc: string, icon: React.ReactNode }> = ({ title, desc, icon }) => (
  <button className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all text-left group">
    <div className="bg-slate-50 p-3 rounded-xl w-fit mb-4 text-slate-500 group-hover:text-blue-600 transition-colors">
      {icon}
    </div>
    <h4 className="font-bold text-slate-800">{title}</h4>
    <p className="text-xs text-slate-500 mt-1">{desc}</p>
  </button>
);

export default TaxCalculator;
