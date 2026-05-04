import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MessageCircle from 'lucide-react/dist/esm/icons/message-circle';
import X from 'lucide-react/dist/esm/icons/x';
import Send from 'lucide-react/dist/esm/icons/send';
import User from 'lucide-react/dist/esm/icons/user';
import Calendar from 'lucide-react/dist/esm/icons/calendar';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [step, setStep] = useState("greeting");
  const scrollRef = useRef(null);

  const botAvatar = "/assets/team.png"; // Using team photo as avatar

  useEffect(() => {
    // Auto-popup after 5 seconds
    const timer = setTimeout(() => {
      if (!isOpen) setIsOpen(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      sendBotMessage("Hi there 👋 I'm from TEAM NEXOTECH. Need help with your project?", [
        { label: "🚀 Build a Website", value: "web" },
        { label: "🎬 Video/Graphics", value: "video" },
        { label: "🤖 AI Solutions", value: "ai" },
        { label: "💬 Talk to Expert", value: "expert" }
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendBotMessage = async (text, options = [], delay = 1000) => {
    setIsTyping(true);
    // For automated messages, we still use a delay for realism
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'bot', text, options }]);
    }, delay);
  };

  const getAIResponse = async (userText) => {
    setIsTyping(true);
    try {
      const apiUrl = import.meta.env.DEV ? "http://localhost:3001" : "/.netlify/functions/chat";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_NVIDIA_API_KEY || ""}`
        },
        body: JSON.stringify({
          model: "meta/llama-3.3-70b-instruct",
          messages: [
            { 
              role: "system", 
              content: `You are a chatbot assistant for "NEXOV TECH" (India), representing TEAM NEXOTECH.

              🚫 STRICT OUTPUT RULES (VERY IMPORTANT):
              * NEVER output: <think>, </think>, reasoning, explanations, steps, or analysis.
              * NEVER describe what you are doing.
              * NEVER mention: "the user", "let me", "first", "next", "analysis", "step".
              * NEVER explain your answer.
              * ONLY reply with the final message to the user.
              * If you accidentally start reasoning, STOP and continue with only the final answer.

              🧠 RESPONSE STYLE:
              * Maximum 2 lines only.
              * Simple, human-like English.
              * Friendly and professional tone.
              * No technical jargon.
              * Always end with ONE question.

              BEHAVIOR:
              1. Understand user need.
              2. Suggest solution briefly.
              3. Ask one simple question.
              
              FINAL RULE: Only output the reply message. No extra text. No reasoning. No formatting.`
            },
            ...messages.slice(-3).filter(m => !m.options && m.text.trim() !== "").map(m => ({
              role: m.role === 'bot' ? 'assistant' : 'user',
              content: m.text
            })),
            { role: "user", content: userText }
          ],
          temperature: 0.0, 
          max_tokens: 80,
          stream: true
        })
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let botResponse = "";
      
      setMessages(prev => [...prev, { role: 'bot', text: "" }]);
      setIsTyping(false);

      let rawBuffer = "";        // accumulates everything including <think>
      let isInsideThink = false; // tracks if we're still inside a <think> block

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            if (dataStr === '[DONE]') continue;
            
            try {
              const data = JSON.parse(dataStr);
              const content = data.choices[0]?.delta?.content || "";
              rawBuffer += content;

              // Detect start of <think> block
              if (rawBuffer.includes('<think>')) isInsideThink = true;
              // Once </think> is received, we are free
              if (rawBuffer.includes('</think>')) isInsideThink = false;

              // Only render to the user once reasoning is fully done
              if (!isInsideThink) {
                const cleanResponse = rawBuffer
                  // Strip the entire <think>...</think> block
                  .replace(/<think>[\s\S]*?<\/think>/gi, "")
                  // Strip ONLY clear reasoning preamble lines (not valid replies)
                  .replace(/^(Okay, the user|Let me (think|analyze|check|follow)|The user wants|Next step:|First,? I (will|need|should))[^\n]*\n?/gim, "")
                  .trim();

                // Hard cap: take only the first 2 non-empty lines
                const lines = cleanResponse.split('\n').filter(l => l.trim() !== '');
                // Fallback to full cleanResponse if empty after filtering
                const finalResponse = lines.length > 0 
                  ? lines.slice(0, 2).join('\n') 
                  : cleanResponse;
                
                if (finalResponse) {
                  setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = finalResponse;
                    return newMessages;
                  });
                }
              }
            } catch (e) {}
          }
        }
      }
    } catch (error) {
      console.error("Detailed Chatbot Error:", error);
      setIsTyping(false);

      // Fallback response if the proxy/API is failing
      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: 'bot',
          text: "I'm currently experiencing a high volume of requests, but I'd love to help! Should I have our human experts call you instead?",
          options: [
            { label: "Yes, call me", value: "expert" },
            { label: "I'll try again later", value: "done" }
          ]
        }]);
      }, 500);
    }
  };

  const handleOptionClick = (option) => {
    setMessages(prev => [...prev, { role: 'user', text: option.label }]);

    switch (option.value) {
      case "web":
        getAIResponse("I'm interested in building a website. Tell me how Nexov Tech can help.");
        setStep("ai_chat");
        break;
      case "video":
        getAIResponse("I need video editing and graphic design services. What's your approach?");
        setStep("ai_chat");
        break;
      case "ai":
        getAIResponse("I'm looking for AI solutions for my business. What do you recommend?");
        setStep("ai_chat");
        break;
      case "expert":
        sendBotMessage("Of course! You can reach TEAM NEXOTECH directly at 👇\n\n📞 +91 7075708980\n📧 nexovtech@yahoo.com\n\nWould you like me to have someone call you instead?");
        setStep("lead_capture_start");
        break;
      default:
        break;
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInputValue("");

    if (step === "ai_chat" || step === "greeting") {
      getAIResponse(userText);
    } else if (step === "project_details") {
      sendBotMessage("Got it! That sounds like a project we can definitely handle. 🚀\n\nBefore we dive deeper, can I get your name so our team knows who they're talking to?");
      setStep("get_name");
    } else if (step === "get_name") {
      sendBotMessage(`Nice to meet you, ${userText}! 😊 What's the best email to reach you at?`);
      setStep("get_email");
    } else if (step === "get_email") {
      sendBotMessage("Perfect. One last thing—your phone number (optional)? It helps us reach out faster.");
      setStep("get_phone");
    } else if (step === "get_phone") {
      sendBotMessage("Thank you! I've shared your details with TEAM NEXOTECH. We'll be in touch within 24 hours. 🕒\n\nIn the meantime, would you like to chat with us on WhatsApp or book a free 15-min strategy call?", [
        { label: "💬 Chat on WhatsApp", value: "whatsapp" },
        { label: "📅 Book Free Call", value: "book" },
        { label: "👋 No thanks", value: "done" }
      ]);
      setStep("final");
    } else if (step === "final") {
      if (userText.toLowerCase().includes("whatsapp")) {
        window.open('https://wa.me/917075708980', '_blank');
        return;
      }
      if (userText.toLowerCase().includes("book")) {
        if (window.innerWidth < 768) {
          window.location.href = 'tel:+917075708980';
          return;
        }
        if (window.Calendly) {
          window.Calendly.initPopupWidget({ url: 'https://calendly.com/YOUR_CALENDLY_LINK' });
        }
      }
      sendBotMessage("Alright! Have a fantastic day! Let us know if you need anything else.");
    } else {
      sendBotMessage("I'm not quite sure about that, but I can connect you with an expert! Would you like that?", [
        { label: "Yes, please", value: "expert" },
        { label: "I'll keep looking", value: "done" }
      ]);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-inter">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-[calc(100vw-32px)] sm:w-[400px] h-[450px] sm:h-[550px] glass rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-nexov-blue/20 to-nexov-purple/20 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img src={botAvatar} className="w-10 h-10 rounded-full object-cover border border-nexov-blue/30" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-nexov-dark"></div>
                </div>
                <div>
                  <h4 className="text-sm font-bold font-outfit text-white">TEAM NEXOTECH</h4>
                  <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Online Now</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-hide"
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-2' : ''}`}>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${msg.role === 'user'
                        ? 'bg-nexov-blue text-white rounded-tr-none'
                        : 'bg-white/5 text-gray-300 rounded-tl-none border border-white/5'
                      }`}>
                      {msg.text}
                    </div>

                    {msg.options && msg.options.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {msg.options.map((opt, j) => (
                          <button
                            key={j}
                            onClick={() => handleOptionClick(opt)}
                            className="px-4 py-2 rounded-xl border border-nexov-blue/30 bg-nexov-blue/5 text-nexov-blue text-xs font-bold hover:bg-nexov-blue hover:text-white transition-all duration-300"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/5">
                    <div className="flex gap-1">
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-gray-500 rounded-full" />
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-gray-500 rounded-full" />
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-gray-500 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-6 pt-0 mt-auto">
              <div className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-nexov-blue/50 transition-all pr-12"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-nexov-blue hover:scale-110 transition-transform"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-16 h-16 bg-gradient-to-br from-nexov-blue to-nexov-purple rounded-full flex items-center justify-center text-white shadow-[0_10px_30px_rgba(59,130,246,0.4)] animate-pulse-glow"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
};

export default Chatbot;
