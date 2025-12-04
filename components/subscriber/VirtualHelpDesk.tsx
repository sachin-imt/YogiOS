import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User as UserIcon, X, Sparkles, Loader2 } from 'lucide-react';
import { createSubscriberChat, sendMessageToChat } from '../../services/geminiService';
import { ChatMessage } from '../../types';
import { Chat } from '@google/genai';

interface VirtualHelpDeskProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VirtualHelpDesk: React.FC<VirtualHelpDeskProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Namaste! I'm ZenBot. How can I assist your practice today? Ask me about schedules, memberships, or yoga poses.",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSession = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatSession.current) {
      chatSession.current = createSubscriberChat();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim() || !chatSession.current) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToChat(chatSession.current, userMsg.text);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-full max-w-md z-40 animate-in slide-in-from-bottom-10 fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-100 flex flex-col h-[600px] max-h-[80vh]">
        {/* Header */}
        <div className="bg-zen-600 p-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold">Virtual Help Desk</h3>
              <div className="flex items-center gap-1.5 text-xs opacity-90">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Online
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-zen-600 text-white rounded-tr-none'
                    : 'bg-white text-stone-700 shadow-sm border border-stone-100 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-stone-100 shadow-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-zen-500" />
                <span className="text-xs text-stone-400">ZenBot is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-stone-100">
          <div className="relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about classes, policies..."
              className="w-full pl-4 pr-12 py-3 bg-stone-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-zen-500/50 text-stone-700 placeholder-stone-400"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !inputText.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-zen-600 text-white rounded-lg hover:bg-zen-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-center gap-1 text-[10px] text-stone-400 uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-zen-400" />
            Powered by Gemini
          </div>
        </div>
      </div>
    </div>
  );
};
