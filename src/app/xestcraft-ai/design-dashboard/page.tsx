"use client";
import { useState } from "react";
import { MessageSquare, Send, User, Sparkles, Image as ImageIcon, Layout, Box, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DesignDashboard() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Welcome to your AI Design Dashboard. How can I help you transform your space today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input, type: "chat" })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "ai", text: data.content }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "ai", text: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col md:flex-row">
      {/* Side Navigation */}
      <aside className="w-full md:w-64 bg-brand-charcoal text-white p-6 flex flex-col">
        <div className="flex items-center space-x-2 text-brand-goldenrod font-bold text-xl mb-12">
            <Sparkles className="w-6 h-6" />
            <span>XestCraft AI</span>
        </div>

        <nav className="flex-grow space-y-2">
            {[
                { name: "Active Chat", icon: <MessageSquare className="w-5 h-5" />, active: true },
                { name: "My Designs", icon: <Layout className="w-5 h-5" /> },
                { name: "AR History", icon: <Box className="w-5 h-5" /> },
                { name: "Project Timeline", icon: <Clock className="w-5 h-5" /> },
            ].map((item) => (
                <button key={item.name} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${item.active ? "bg-brand-goldenrod text-brand-charcoal font-bold" : "text-gray-400 hover:bg-white/5"}`}>
                    {item.icon}
                    <span>{item.name}</span>
                </button>
            ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-goldenrod rounded-full flex items-center justify-center text-brand-charcoal font-bold">JD</div>
                <div>
                    <p className="text-sm font-bold uppercase">John Doe</p>
                    <p className="text-xs text-gray-500">Premium Member</p>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-grow flex flex-col h-[calc(100vh-80px)] md:h-screen">
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-brand-charcoal">Design Consultation</h1>
            <div className="flex space-x-2 text-sm">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-bold">AI Online</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full font-bold italic">Designer: Michael (Reviewing)</span>
            </div>
        </header>

        <div className="flex-grow overflow-y-auto p-8 space-y-6">
            <AnimatePresence initial={false}>
                {messages.map((m, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`max-w-2xl flex ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end gap-3`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'user' ? 'bg-brand-charcoal' : 'bg-brand-goldenrod'}`}>
                                {m.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Sparkles className="w-4 h-4 text-brand-charcoal" />}
                            </div>
                            <div className={`p-4 rounded-2xl shadow-sm ${m.role === 'user' ? 'bg-brand-charcoal text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'}`}>
                                <p className="text-sm leading-relaxed">{m.text}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
                {isLoading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                         <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-bl-none flex items-center space-x-2">
                            <div className="w-2 h-2 bg-brand-goldenrod rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-brand-goldenrod rounded-full animate-bounce [animation-delay:0.2s]"></div>
                            <div className="w-2 h-2 bg-brand-goldenrod rounded-full animate-bounce [animation-delay:0.4s]"></div>
                         </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Input Area */}
        <footer className="p-8 bg-white border-t border-gray-200">
            <div className="max-w-4xl mx-auto flex items-center gap-4">
                <button className="p-3 text-gray-400 hover:text-brand-goldenrod transition-colors">
                    <ImageIcon className="w-6 h-6" />
                </button>
                <div className="flex-grow relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Describe your space or ask for design advice..."
                        className="w-full pl-6 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-goldenrod transition-all"
                    />
                    <button
                        onClick={handleSend}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brand-goldenrod text-brand-charcoal rounded-xl hover:bg-brand-amber transition-colors"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>
            <div className="mt-4 text-center">
                <p className="text-xs text-gray-400">XestCraft AI can make mistakes. Please verify designs with our professionals.</p>
            </div>
        </footer>
      </main>
    </div>
  );
}
