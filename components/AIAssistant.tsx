
import React, { useState } from 'react';
import { chatWithArchive } from '../services/geminiService';

interface Props {
  currentProjectTitle: string | null;
}

const AIAssistant: React.FC<Props> = ({ currentProjectTitle }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;
    
    const userMsg = query;
    setQuery("");
    setHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const aiMsg = await chatWithArchive(userMsg, currentProjectTitle);
    setHistory(prev => [...prev, { role: 'ai', text: aiMsg || "ไม่สามารถตอบได้ในขณะนี้" }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-10 right-10 z-[2000]">
      {isOpen ? (
        <div className="w-80 md:w-96 h-[500px] bg-black/90 backdrop-blur-2xl border border-amber-400/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 border-bottom border-white/10 bg-amber-400/10 flex justify-between items-center">
             <span className="header-font text-amber-400 text-xs font-bold tracking-widest uppercase">AI Assistant</span>
             <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">✕</button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {history.length === 0 && (
              <p className="text-white/30 text-xs text-center mt-10">สอบถามข้อมูลเพิ่มเติมเกี่ยวกับพระราชกรณียกิจได้ที่นี่</p>
            )}
            {history.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-amber-400 text-black font-medium' : 'bg-white/10 text-white/90'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-3 rounded-2xl flex gap-1">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-white/10 flex gap-2">
            <input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="พิมพ์คำถามของคุณ..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-amber-400/50"
            />
            <button 
              onClick={handleSend}
              className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center text-black"
            >
              ➔
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-amber-400 rounded-full shadow-lg flex items-center justify-center text-black text-2xl hover:scale-110 transition-transform border-4 border-black group"
        >
          <span className="group-hover:animate-bounce">💬</span>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
