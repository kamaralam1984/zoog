"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, MicOff, Bot, User, Sparkles, Globe, Zap, Brain, Volume2, VolumeX, Loader2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

interface Message {
  role: "user" | "assistant";
  content: string;
  time: string;
}

const QUICK_PROMPTS = [
  "Top AI startups in India 2025",
  "Summarize today's tech news",
  "Best open source tools for developers",
  "Explain machine learning in simple terms",
  "Find me top rated companies in Bengaluru",
  "What are the trending topics right now?",
];

export default function ZAIPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Namaste! Main Golu hoon, Zoogel ka AI assistant. 🙏\n\nMain aapki madad kar sakta hoon:\n• Search results summarize karna\n• Businesses aur startups analyze karna\n• News summarize karna\n• Content generate karna\n• Kuch bhi translate karna\n\nAap kya jaanna chahte hain?", time: new Date().toLocaleTimeString() }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const speak = (text: string) => {
    if (!ttsEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text.slice(0, 300));
    utt.lang = "en-IN";
    utt.rate = 0.95;
    window.speechSynthesis.speak(utt);
  };

  const send = async (text = input) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text.trim(), time: new Date().toLocaleTimeString() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const data: any = await api.ai.chat(history, text.trim());
      const reply = data.reply || "Sorry, kuch error hua.";
      setMessages(prev => [...prev, { role: "assistant", content: reply, time: new Date().toLocaleTimeString() }]);
      speak(reply);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Connection error. Backend chal raha hai?", time: new Date().toLocaleTimeString() }]);
    } finally {
      setLoading(false);
    }
  };

  const startVoice = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    if (listening) { recognitionRef.current?.stop(); setListening(false); return; }
    const rec = new SR();
    rec.lang = "en-IN"; rec.continuous = false; rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onresult = (e: any) => { const t = e.results[0][0].transcript; setInput(t); send(t); };
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    rec.start();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a73e8] via-[#4285f4] to-[#34a853] py-8 px-6">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl">🤖</div>
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              Golu <Sparkles size={20} className="text-yellow-300" />
            </h1>
            <p className="text-blue-100 text-sm">Zoogel's AI Assistant — Search, Analyze, Discover</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => setTtsEnabled(e => !e)}
              className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
              title={ttsEnabled ? "Mute TTS" : "Enable TTS"}>
              {ttsEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
          </div>
        </div>

        {/* Capabilities */}
        <div className="max-w-4xl mx-auto mt-4 flex gap-3 flex-wrap">
          {[["🔍", "Chat Search"], ["📰", "News Summary"], ["💼", "Business AI"], ["🌐", "Translate"], ["✍️", "Content"], ["📈", "Trends"]].map(([icon, label]) => (
            <span key={label} className="flex items-center gap-1.5 px-3 py-1 bg-white/15 text-white rounded-full text-xs font-medium">
              {icon} {label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 flex flex-col gap-4">

        {/* Quick prompts */}
        {messages.length <= 1 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {QUICK_PROMPTS.map(p => (
              <button key={p} onClick={() => send(p)}
                className="text-left p-3 bg-white rounded-xl border border-[#e8eaed] hover:border-[#1a73e8] hover:bg-[#e8f0fe] transition-all text-sm text-[#202124] shadow-sm">
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Messages */}
        <div className="flex flex-col gap-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                  msg.role === "assistant" ? "bg-gradient-to-br from-[#1a73e8] to-[#34a853] text-white" : "bg-[#e8f0fe] text-[#1a73e8]"
                }`}>
                  {msg.role === "assistant" ? <Bot size={18} /> : <User size={16} />}
                </div>
                <div className={`max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "assistant"
                      ? "bg-white border border-[#e8eaed] text-[#202124] shadow-sm"
                      : "bg-[#1a73e8] text-white"
                  }`}>
                    {msg.content}
                  </div>
                  <span className="text-[10px] text-[#9aa0a6] px-1">{msg.time}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1a73e8] to-[#34a853] flex items-center justify-center">
                <Bot size={18} className="text-white" />
              </div>
              <div className="bg-white border border-[#e8eaed] rounded-2xl px-4 py-3 flex items-center gap-2 shadow-sm">
                <Loader2 size={14} className="animate-spin text-[#1a73e8]" />
                <span className="text-sm text-[#5f6368]">Golu soch raha hai...</span>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="sticky bottom-4 bg-white rounded-2xl border border-[#dadce0] shadow-lg p-3 flex items-center gap-3">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
            placeholder="Golu se kuch bhi puchho..."
            className="flex-1 outline-none text-[#202124] placeholder-[#9aa0a6] text-sm"
          />
          <button onClick={startVoice}
            className={`p-2 rounded-full transition-colors ${listening ? "bg-[#ea4335] text-white" : "text-[#5f6368] hover:bg-[#f1f3f4]"}`}>
            {listening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
          <button onClick={() => send()}
            disabled={!input.trim() || loading}
            className="p-2 rounded-full bg-[#1a73e8] text-white hover:bg-[#1557b0] disabled:opacity-40 transition-colors">
            <Send size={18} />
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
