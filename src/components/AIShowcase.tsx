import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, Sparkles, MessageSquare, ShieldCheck, 
  Bot, Clock, Phone, Smartphone, CheckCheck 
} from "lucide-react";
import { AI_BOT_SCRIPT, BRAND_INFO } from "../data";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  time: string;
}

export default function AIShowcase() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial-1",
      sender: "bot",
      text: AI_BOT_SCRIPT.welcomeMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const simulateBotReply = (userQuery: string, delayMs = 1200) => {
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      let botResponseText = "";
      
      const textLower = userQuery.toLowerCase();
      
      // Smart matching logic
      if (textLower.includes("price") || textLower.includes("cost") || textLower.includes("how much") || textLower.includes("rate")) {
        botResponseText = AI_BOT_SCRIPT.options[0].reply;
      } else if (textLower.includes("video") || textLower.includes("call") || textLower.includes("schedule") || textLower.includes("book")) {
        botResponseText = AI_BOT_SCRIPT.options[1].reply;
      } else if (textLower.includes("unbox") || textLower.includes("opening") || textLower.includes("damage") || textLower.includes("rule")) {
        botResponseText = AI_BOT_SCRIPT.options[2].reply;
      } else if (textLower.includes("ship") || textLower.includes("country") || textLower.includes("delivery") || textLower.includes("express") || textLower.includes("international")) {
        botResponseText = AI_BOT_SCRIPT.options[3].reply;
      } else if (textLower.includes("mulcotton") || textLower.includes("cotton") || textLower.includes("soft")) {
        botResponseText = AI_BOT_SCRIPT.subReplies["mulcotton-info"];
      } else if (textLower.includes("order") || textLower.includes("buy") || textLower.includes("purchase")) {
        botResponseText = AI_BOT_SCRIPT.subReplies["order-how"];
      } else {
        botResponseText = "Namaste! 🌸 I am Kausheya's Smart AI Assistant. For personal curation, you can book a video call using the form below. To place an order, please send a screenshot of the saree directly to our WhatsApp at +91 95029 99013. We'll be delighted to assist you!";
      }

      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: botResponseText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, delayMs);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText;
    setInputText("");

    setMessages(prev => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: userText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    simulateBotReply(userText);
  };

  const handleChipClick = (optionId: string, label: string) => {
    setMessages(prev => [
      ...prev,
      {
        id: `user-chip-${Date.now()}`,
        sender: "user",
        text: label,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const option = AI_BOT_SCRIPT.options.find(o => o.id === optionId);
      
      setMessages(prev => [
        ...prev,
        {
          id: `bot-chip-${Date.now()}`,
          sender: "bot",
          text: option ? option.reply : "Namaste! How can I assist you with our sarees?",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1000);
  };

  return (
    <section id="smart-tech" className="py-20 bg-gradient-to-b from-brand-cream to-white border-t border-brand-gold/10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-maroon/5 border border-brand-maroon/10 rounded-full text-brand-maroon text-xs tracking-widest uppercase font-serif mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" /> Future Curation
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-maroon font-semibold tracking-tight mb-4">
            Digital Experience Powered by Smart Technology
          </h2>
          <p className="text-brand-charcoal/70 text-sm md:text-base">
            Explore how we utilize future-ready artificial intelligence to manage high-volume customer inquiries, automate catalog displays, and deliver premium personalized care.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Tech Features Description */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Tech Feature Cards */}
            <div className="space-y-4">
              <div className="p-5 bg-brand-cream/60 rounded-xl border border-brand-gold/10 hover:border-brand-gold/30 transition-all shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="p-2 bg-brand-maroon/5 rounded-lg text-brand-maroon">
                    <MessageSquare className="w-5 h-5" />
                  </span>
                  <h3 className="font-serif text-base text-brand-maroon font-semibold">WhatsApp Instant Replies</h3>
                </div>
                <p className="text-brand-charcoal/75 text-xs leading-relaxed">
                  Instant AI answers regarding price points, material specifications, stock levels, and automated shipping calculators, ensuring zero delays for buyers.
                </p>
              </div>

              <div className="p-5 bg-brand-cream/60 rounded-xl border border-brand-gold/10 hover:border-brand-gold/30 transition-all shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="p-2 bg-brand-maroon/5 rounded-lg text-brand-maroon">
                    <Clock className="w-5 h-5" />
                  </span>
                  <h3 className="font-serif text-base text-brand-maroon font-semibold">Smart Enquiry Routing</h3>
                </div>
                <p className="text-brand-charcoal/75 text-xs leading-relaxed">
                  Automatically processes unboxing videos, verifies order numbers, and updates delivery logs without the owner spending hours filtering Instagram DMs.
                </p>
              </div>

              <div className="p-5 bg-brand-cream/60 rounded-xl border border-brand-gold/10 hover:border-brand-gold/30 transition-all shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="p-2 bg-brand-maroon/5 rounded-lg text-brand-maroon">
                    <Bot className="w-5 h-5" />
                  </span>
                  <h3 className="font-serif text-base text-brand-maroon font-semibold">Automated Order Milestones</h3>
                </div>
                <p className="text-brand-charcoal/75 text-xs leading-relaxed">
                  Triggers personalized WhatsApp updates on dispatch status, courier links, and provides elegant instructions regarding our uncut unboxing guidelines.
                </p>
              </div>
            </div>

            {/* Note on Curation */}
            <div className="p-4 bg-brand-sand/35 rounded-xl border border-brand-gold/20 text-xs text-brand-maroon flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>Demonstration Sandbox:</strong> Try chatting with our interactive Kausheya AI Assistant on the right. Tap a suggestion chip or type your custom inquiry to test our high-end responsiveness.
              </span>
            </div>

          </div>

          {/* Right Column: Live Chat Interface (Styled like a premium device mockup) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="relative mx-auto w-full max-w-[430px] rounded-[3rem] p-3 bg-brand-charcoal border-[8px] border-brand-charcoal shadow-2xl overflow-hidden min-h-[550px] flex flex-col">
              
              {/* Speaker & Camera notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-32 bg-brand-charcoal rounded-b-xl z-20 flex items-center justify-center">
                <div className="h-1.5 w-12 bg-white/20 rounded-full mb-1" />
              </div>

              {/* Chat Container */}
              <div className="flex-1 bg-brand-cream rounded-[2.5rem] overflow-hidden flex flex-col relative">
                
                {/* Chat Header */}
                <div className="bg-brand-maroon px-4 pt-6 pb-3 text-white flex items-center justify-between border-b border-brand-gold/15 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <div className="w-9 h-9 rounded-full bg-brand-gold-light border border-brand-gold flex items-center justify-center text-brand-maroon font-serif font-bold text-sm">
                        K
                      </div>
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-brand-maroon" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-serif font-semibold text-xs tracking-wide">Kausheya Bot v1</span>
                        <span className="bg-brand-gold-light/20 text-[9px] text-brand-gold-light px-1.5 py-0.2 rounded font-sans uppercase">AI Curation</span>
                      </div>
                      <p className="text-[10px] text-brand-gold-light opacity-90 font-sans">Always responsive</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 text-brand-gold-light">
                    <Phone className="w-3.5 h-3.5 opacity-80 cursor-pointer hover:opacity-100" />
                    <Smartphone className="w-3.5 h-3.5 opacity-80 cursor-pointer hover:opacity-100" />
                  </div>
                </div>

                {/* Chat Screen / Message Bubbles */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3.5 min-h-[280px]">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[82%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm relative ${
                          msg.sender === "user"
                            ? "bg-brand-maroon text-brand-gold-light rounded-tr-none"
                            : "bg-white text-brand-charcoal border border-brand-gold/10 rounded-tl-none"
                        }`}
                      >
                        <p>{msg.text}</p>
                        
                        {/* Time & Read indicator */}
                        <div className="flex items-center justify-end gap-1 mt-1 opacity-70 text-[9px]">
                          <span>{msg.time}</span>
                          {msg.sender === "user" && <CheckCheck className="w-3 h-3 text-brand-gold" />}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-brand-gold/10 rounded-2xl rounded-tl-none p-3 shadow-sm">
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-bounce" />
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-bounce [animation-delay:0.2s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-bounce [animation-delay:0.4s]" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Suggestion Chips */}
                <div className="px-3 py-2 bg-brand-sand/15 border-t border-brand-gold/10 overflow-x-auto whitespace-nowrap scrollbar-none shrink-0 flex gap-2">
                  {AI_BOT_SCRIPT.options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleChipClick(opt.id, opt.label)}
                      className="inline-flex items-center bg-white hover:bg-brand-sand border border-brand-gold/20 text-brand-maroon text-[10px] font-medium px-2.5 py-1.5 rounded-full transition-all shrink-0 cursor-pointer shadow-sm"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Input Text Form */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-3 bg-white border-t border-brand-gold/15 flex items-center gap-2 shrink-0"
                >
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Type about pricing, shipping, unboxing..."
                    className="flex-1 bg-brand-cream/60 border border-brand-gold/15 focus:outline-none focus:border-brand-maroon/50 rounded-full px-4 py-2 text-xs text-brand-charcoal font-sans placeholder-brand-charcoal/40"
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-brand-maroon hover:bg-brand-maroon-dark text-white rounded-full transition-all cursor-pointer hover:scale-105"
                  >
                    <Send className="w-3.5 h-3.5 text-brand-gold-light" />
                  </button>
                </form>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
