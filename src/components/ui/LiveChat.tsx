"use client";
import { useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi! I'm your 3F AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "ai", text: "Thank you for your message. One of our designers will be with you shortly, or you can ask me anything about our furniture!" }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white w-[350px] h-[500px] rounded-3xl shadow-2xl flex flex-col border border-gray-100 overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-brand-charcoal p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-goldenrod rounded-full flex items-center justify-center text-brand-charcoal">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">3F Live Support</p>
                  <p className="text-xs text-green-400">AI Powered • Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-brand-goldenrod transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-gray-50">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-brand-charcoal text-white rounded-br-none' : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none shadow-sm'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-grow bg-gray-100 px-4 py-2 rounded-full text-sm outline-none focus:ring-2 focus:ring-brand-goldenrod"
              />
              <button onClick={handleSend} className="p-2 bg-brand-goldenrod text-brand-charcoal rounded-full hover:bg-brand-amber transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-brand-charcoal text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
      >
        {isOpen ? <X className="w-8 h-8" /> : (
          <div className="relative">
            <MessageCircle className="w-8 h-8" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-goldenrod rounded-full border-2 border-brand-charcoal"></span>
          </div>
        )}
      </button>
    </div>
  );
}
