
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, ShieldCheck, Globe, Info } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage, GroundingChunk } from '../types';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const { text, sources } = await getGeminiResponse(input, messages);
      const modelMessage: ChatMessage = { 
        role: 'model', 
        content: text,
        sources: sources as any 
      };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "Houve um erro ao processar sua consulta. Verifique sua conexão ou tente novamente." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">TributoSmart IA</h3>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Online e conectada à RFB</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400 bg-white px-3 py-1.5 rounded-full border border-slate-200 text-xs font-medium">
          <ShieldCheck size={14} className="text-blue-500" />
          Dados Verificados
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 max-w-sm mx-auto">
            <div className="p-4 bg-blue-50 rounded-full text-blue-600">
              <Sparkles size={48} strokeWidth={1.5} />
            </div>
            <h4 className="text-xl font-bold text-slate-800">Como posso ajudar hoje?</h4>
            <p className="text-slate-500 text-sm">Realize consultas sobre IRPF, Simples Nacional, alíquotas de importação ou situação de CNPJ.</p>
            <div className="grid grid-cols-1 gap-2 w-full mt-4">
              <SuggestionButton text="Quais são as alíquotas atuais do Simples?" onClick={setInput} />
              <SuggestionButton text="O que mudou na tributação de dividendos?" onClick={setInput} />
              <SuggestionButton text="Qual a taxa SELIC atual para cálculo de multas?" onClick={setInput} />
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`p-2 rounded-xl h-fit ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
              {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
            </div>
            <div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end' : ''}`}>
              <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
              }`}>
                {msg.content.split('\n').map((line, i) => (
                  <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
                ))}
                
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Globe size={10} /> Fontes de Verificação
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {msg.sources.map((src, sIdx) => src.web && (
                        <a 
                          key={sIdx} 
                          href={src.web.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[11px] bg-slate-50 text-blue-600 hover:bg-blue-50 border border-slate-200 px-2 py-1 rounded transition-colors flex items-center gap-1"
                        >
                          {src.web.title || 'Referência Externa'} <Info size={10} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4">
            <div className="p-2 rounded-xl bg-slate-100 text-slate-600 animate-pulse">
              <Bot size={20} />
            </div>
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
              <Loader2 size={18} className="animate-spin text-blue-600" />
              <span className="text-sm text-slate-500 italic">Consultando bases oficiais...</span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <div className="flex gap-3 max-w-4xl mx-auto">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Digite sua dúvida tributária aqui..."
            className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-inner"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-900/10"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 mt-2">
          As informações fornecidas pela IA devem ser verificadas com um contador especializado.
        </p>
      </div>
    </div>
  );
};

const SuggestionButton: React.FC<{ text: string, onClick: (t: string) => void }> = ({ text, onClick }) => (
  <button 
    onClick={() => onClick(text)}
    className="text-xs text-left text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-lg hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm"
  >
    {text}
  </button>
);

export default Chat;
