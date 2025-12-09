import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader2, Bot, MessageSquare } from 'lucide-react';
import { streamShopAssistantResponse } from '../services/geminiService';
import { ChatMessage, Product } from '../types';
import ReactMarkdown from 'react-markdown';

interface AIChatProps {
  currentProduct?: Product;
}

const AIChat: React.FC<AIChatProps> = ({ currentProduct }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: currentProduct
        ? `Hi! I see you're eyeing the **${currentProduct.name}**. It's a great choice. Need help with specs or sizing?`
        : "Welcome to **Stellar**. I'm your AI concierge. Looking for something futuristic today?",
      timestamp: Date.now()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: inputValue,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const historyForApi = messages.concat(userMsg).map(m => ({
        role: m.role,
        text: m.text
      }));

      const stream = await streamShopAssistantResponse(historyForApi, currentProduct);
      
      let fullResponse = "";
      const assistantMsgId = Date.now();
      
      setMessages(prev => [...prev, { role: 'model', text: '', timestamp: assistantMsgId }]);

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        if (chunkText) {
          fullResponse += chunkText;
          setMessages(prev => prev.map(msg => 
            msg.timestamp === assistantMsgId ? { ...msg, text: fullResponse } : msg
          ));
        }
      }

    } catch (error) {
      console.error("Failed to generate response", error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: "I'm having a little trouble connecting to the catalog right now. Please try again in a moment.", 
        timestamp: Date.now() 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-40 p-4 rounded-full shadow-[0_0_20px_rgba(217,70,239,0.4)] transition-all duration-300 hover:scale-110 flex items-center gap-3 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100 bg-primary text-white border border-white/20'}`}
      >
        <Sparkles size={24} className="animate-pulse" />
        <span className="font-bold hidden md:inline">Stellar AI</span>
      </button>

      {/* Chat Interface */}
      <div 
        className={`fixed bottom-8 right-8 z-50 w-full md:w-[380px] bg-surface/95 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-col transition-all duration-300 border border-white/10 overflow-hidden ${isOpen ? 'translate-y-0 opacity-100 h-[600px] max-h-[80vh]' : 'translate-y-10 opacity-0 pointer-events-none h-0'}`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-purple-800 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-md">
                <Bot size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-wide">Stellar AI</h3>
              <p className="text-[10px] text-white/70 uppercase tracking-widest">Online</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 bg-background/50 scrollbar-hide space-y-6">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-lg ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-surface text-gray-200 border border-white/5 rounded-bl-none'
                }`}
              >
                {msg.role === 'model' ? (
                   <ReactMarkdown 
                    components={{
                        strong: ({node, ...props}) => <span className="font-bold text-primary" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc ml-4 my-2 space-y-1" {...props} />
                    }}
                   >
                       {msg.text}
                   </ReactMarkdown>
                ) : (
                    msg.text
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-surface p-4 rounded-2xl rounded-bl-none border border-white/5 shadow-lg flex items-center gap-3">
                <Loader2 size={16} className="animate-spin text-primary" />
                <span className="text-xs text-gray-400">Processing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-surface border-t border-white/10">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2 items-center"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything..."
              className="flex-1 bg-background text-white placeholder-gray-500 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all border border-white/10"
            />
            <button 
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="p-3 bg-white text-black rounded-full hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AIChat;