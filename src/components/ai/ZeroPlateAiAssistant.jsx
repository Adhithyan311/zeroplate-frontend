import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Bot,
  X,
  Send,
  Minimize2,
  Maximize2,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import mascotSvg from "../../assets/images/zero-mascot.svg";

const initialPrompts = [
  "Predict surplus in Central District tomorrow",
  "Optimal volunteer route for Marine Drive pickup",
  "Summarize active NGO distribution capacity",
  "How to offset CO2 footprint for my donation",
];

const initialMessages = [
  {
    id: 1,
    sender: "ai",
    text: "Hello! I am ZeroPlate AI Assistant 👋 How can I help optimize your food rescue operations today?",
    time: "Just now",
  },
];

function ZeroPlateAiAssistant({ role = "donor" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [inputQuery, setInputQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (textToSend) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: query,
      time: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      let responseText = "Based on ZeroPlate AI real-time prediction model: Surplus capacity in Central District is currently 85% optimal. 3 nearby volunteers are ready for dispatch.";
      
      if (query.toLowerCase().includes("route") || query.toLowerCase().includes("marine")) {
        responseText = "Optimal route calculated: Take MG Road to Bypass 4. Estimated time: 14 mins (saves 8 mins traffic delay).";
      } else if (query.toLowerCase().includes("ngo") || query.toLowerCase().includes("capacity")) {
        responseText = "Kerala Food Bank (1,200 meals/day capacity) has 350 available slots open today.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: responseText,
          time: "Just now",
          quickActions: ["Dispatch Volunteer", "View Analytics"],
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating AI Button (Bottom Right) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xl hover:shadow-emerald-600/30 flex items-center gap-2.5 border-2 border-white"
            aria-label="Open ZeroPlate AI Assistant"
          >
            <img src={mascotSvg} alt="AI Mascot" className="w-7 h-7 object-contain drop-shadow-xs" />
            <span className="hidden sm:inline text-xs font-black tracking-wide pr-1">
              ZeroPlate AI
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping absolute -top-0.5 -right-0.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expandable Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`fixed right-4 sm:right-6 z-50 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-300 ${
              isMinimized
                ? "bottom-6 w-80 h-16"
                : "bottom-6 w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh]"
            }`}
          >
            {/* Header Bar */}
            <div className="p-3.5 px-5 bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <img src={mascotSvg} alt="AI Mascot" className="w-8 h-8 object-contain" />
                <div>
                  <h3 className="text-xs font-extrabold text-white flex items-center gap-1.5">
                    <span>ZeroPlate AI Assistant</span>
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  </h3>
                  <span className="text-[10px] text-emerald-300 font-semibold block">
                    Online • Real-time Predictive Engine
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-slate-300">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1.5 hover:bg-white/10 rounded-lg transition"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Minimized Content Preview */}
            {!isMinimized && (
              <>
                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                          msg.sender === "user"
                            ? "bg-emerald-600 text-white rounded-br-none"
                            : "bg-white border border-slate-200 text-slate-800 rounded-bl-none"
                        }`}
                      >
                        <p>{msg.text}</p>

                        {/* Quick Actions if available */}
                        {msg.quickActions && (
                          <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                            {msg.quickActions.map((act, idx) => (
                              <button
                                key={idx}
                                className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-[10px] border border-emerald-200 transition"
                              >
                                {act}
                              </button>
                            ))}
                          </div>
                        )}

                        <span
                          className={`text-[9px] mt-1 block text-right font-medium ${
                            msg.sender === "user" ? "text-emerald-100" : "text-slate-400"
                          }`}
                        >
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Typing Animation */}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-none text-xs text-slate-500 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                        <span className="text-[10px] font-semibold text-slate-400 ml-1">ZeroPlate AI thinking...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Suggested Prompts Pill Carousel */}
                <div className="p-2.5 px-3 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto custom-scrollbar shrink-0">
                  {initialPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt)}
                      className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-600 font-semibold text-[10px] whitespace-nowrap transition border border-slate-200/80"
                    >
                      💡 {prompt}
                    </button>
                  ))}
                </div>

                {/* Bottom Query Input Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="p-3 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0"
                >
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder="Ask ZeroPlate AI anything..."
                    className="w-full h-9 px-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition shrink-0 shadow-xs"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ZeroPlateAiAssistant;
