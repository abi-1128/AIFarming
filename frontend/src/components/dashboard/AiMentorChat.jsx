import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Cpu, Sparkles } from 'lucide-react';

const AiMentorChat = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I am your AI Farming Mentor. How can I help you today?", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = () => {
        if (!input.trim()) return;

        const newUserMessage = { id: Date.now(), text: input, sender: 'user' };
        setMessages([...messages, newUserMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI Response
        setTimeout(() => {
            const aiResponse = { 
                id: Date.now() + 1, 
                text: getMockResponse(input), 
                sender: 'ai' 
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const getMockResponse = (query) => {
        const q = query.toLowerCase();
        if (q.includes('wheat')) return "For wheat, ensure your soil nitrogen levels are high. Early November is the ideal planting time for your region.";
        if (q.includes('pest')) return "If you see yellow spots, it might be aphids. Try spraying a mixture of neem oil and soapy water.";
        return "That's an interesting question. Based on current weather patterns, I suggest monitoring your soil moisture closely this week.";
    };

    return (
        <div className="flex flex-col h-[calc(100vh-160px)] glass-card overflow-hidden">
            <div className="p-6 border-b border-earth-100 flex items-center justify-between bg-primary-50/50">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-600/20">
                        <Sparkles size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-earth-900">AI Farming Mentor</h3>
                        <p className="text-xs text-primary-600 font-medium flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-primary-600 rounded-full animate-pulse" />
                            Online & Ready to Help
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-earth-50/30">
                <AnimatePresence>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`flex gap-3 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center shadow-sm ${
                                    msg.sender === 'user' ? 'bg-earth-200' : 'bg-primary-600 text-white'
                                }`}>
                                    {msg.sender === 'user' ? <User size={16} /> : <Cpu size={16} />}
                                </div>
                                <div className={`p-4 rounded-2xl shadow-sm ${
                                    msg.sender === 'user' 
                                        ? 'bg-primary-600 text-white rounded-tr-none' 
                                        : 'bg-white text-earth-800 rounded-tl-none border border-earth-100'
                                }`}>
                                    <p className="text-sm leading-relaxed">{msg.text}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                            <div className="bg-white p-4 rounded-2xl border border-earth-100 ml-11">
                                <div className="flex gap-1">
                                    <span className="w-1.5 h-1.5 bg-earth-300 rounded-full animate-bounce" />
                                    <span className="w-1.5 h-1.5 bg-earth-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <span className="w-1.5 h-1.5 bg-earth-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="p-6 bg-white border-t border-earth-100">
                <div className="relative flex items-center gap-4">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask about crops, pests, soil, or weather..."
                        className="flex-1 bg-earth-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    />
                    <button 
                        onClick={handleSend}
                        className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-2xl transition-all shadow-lg shadow-primary-600/30 active:scale-95"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AiMentorChat;
