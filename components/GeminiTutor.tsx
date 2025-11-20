import React, { useState, useRef, useEffect } from 'react';
import { askGeminiTutor } from '../services/geminiService';
import { Send, Bot, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

const GeminiTutor: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: 'Halo! Aku Si Pintar. Kamu mau tanya apa tentang bentuk-bentuk? 🤖' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiResponse = await askGeminiTutor(input);
    const aiMsg: ChatMessage = { sender: 'ai', text: aiResponse };

    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] md:h-[600px] max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl border-4 border-secondary overflow-hidden">
      <div className="bg-secondary p-4 flex items-center text-white">
        <Bot size={32} className="mr-2" />
        <div>
          <h3 className="font-bold font-comic text-xl">Si Pintar</h3>
          <p className="text-xs opacity-80">Asisten Belajarmu</p>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-blue-50">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
               <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mx-2 ${msg.sender === 'user' ? 'bg-primary' : 'bg-secondary'}`}>
                  {msg.sender === 'user' ? <User size={16} className="text-white"/> : <Bot size={16} className="text-white"/>}
               </div>
               <div className={`p-3 rounded-2xl text-sm shadow-sm ${
                 msg.sender === 'user' 
                   ? 'bg-primary text-white rounded-tr-none' 
                   : 'bg-white text-gray-800 rounded-tl-none'
               }`}>
                 {msg.text}
               </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start items-center ml-12">
             <div className="animate-bounce bg-gray-400 w-2 h-2 rounded-full mr-1"></div>
             <div className="animate-bounce bg-gray-400 w-2 h-2 rounded-full mr-1 delay-100"></div>
             <div className="animate-bounce bg-gray-400 w-2 h-2 rounded-full delay-200"></div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Tanya sesuatu..."
            className="flex-grow bg-transparent outline-none text-gray-700 placeholder-gray-400"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="ml-2 p-2 bg-secondary text-white rounded-full hover:bg-teal-500 transition-colors disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeminiTutor;