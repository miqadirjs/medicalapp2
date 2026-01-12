
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: "Hello! I'm your HealthConnect AI assistant. I can help you understand symptoms, provide general health tips, or help you find the right doctor. How can I assist you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: "You are a professional, empathetic health assistant for the HealthConnect app. Provide concise, helpful health information. Always advise consulting a doctor for serious symptoms. You can help users find specialties (e.g., recommend a Dermatologist for skin issues)."
        }
      });

      const botText = response.text || "I'm sorry, I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "I'm having trouble connecting right now. Please check back later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-[#F0F9F8] flex flex-col pt-12 pb-24 px-6 overflow-hidden">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-[#4FD1C5] rounded-2xl flex items-center justify-center text-white shadow-lg">
          <Bot size={28} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Health AI</h2>
          <p className="text-xs text-green-500 font-bold">Online Always</p>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 mb-4 hide-scrollbar"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-[#4FD1C5] text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 rounded-tl-none border border-slate-50'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-3xl rounded-tl-none flex items-center gap-2 text-slate-400">
              <Loader2 className="animate-spin" size={16} />
              <span className="text-xs font-semibold">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <div className="relative">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Describe symptoms or ask health tips..."
          className="w-full bg-white py-4 pl-6 pr-14 rounded-2xl shadow-md border-none focus:ring-2 focus:ring-[#4FD1C5] outline-none transition-all"
        />
        <button 
          onClick={handleSendMessage}
          disabled={isLoading}
          className="absolute right-2 top-2 w-10 h-10 bg-[#4FD1C5] text-white rounded-xl flex items-center justify-center disabled:opacity-50"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default Assistant;
