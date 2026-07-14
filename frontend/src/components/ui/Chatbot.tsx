import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
}

// Initialize Gemini API (Make sure VITE_GEMINI_API_KEY is in your .env file)
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// Using gemini-2.5-flash as the standard model for quick chat responses
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: "You are a helpful, polite, and elegant customer service assistant for 'Cebu Flower Shop', a luxury flower shop in Cebu. You help customers with flower arrangements, shipping (nationwide for preserved, local for fresh), pricing, and custom orders. Keep responses concise, warm, and professional. The brand aesthetic is minimal and luxurious.",
});

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "bot",
      text: "Welcome to Cebu Flower Shop! How can we assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // Keep track of the chat history for context
  const [chatSession, setChatSession] = useState<any>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Initialize chat session once when component mounts or API key becomes available
  useEffect(() => {
    if (apiKey && apiKey !== "YOUR_API_KEY_HERE" && !chatSession) {
      try {
        const session = model.startChat({
          history: [],
        });
        setChatSession(session);
      } catch (error) {
        console.error("Error starting chat session", error);
      }
    }
  }, [apiKey]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: userText,
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInput("");
    setIsTyping(true);

    // Check if API key is valid before calling
    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "bot",
            text: "It looks like the Gemini API Key is missing or invalid. Please update your .env file with a valid VITE_GEMINI_API_KEY.",
          },
        ]);
        setIsTyping(false);
      }, 1000);
      return;
    }

    try {
      if (chatSession) {
        const result = await chatSession.sendMessage(userText);
        const responseText = result.response.text();
        
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "bot",
            text: responseText,
          },
        ]);
      } else {
        throw new Error("Chat session not initialized");
      }
    } catch (error) {
      console.error("Error sending message to Gemini:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "bot",
          text: "I'm sorry, I'm having trouble connecting right now. Please try again later or contact us at hello@okayfloral.com.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-charcoal text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gold transition-colors duration-300"
            aria-label="Open Chat"
          >
            <img src="/images/chatboticon.webp" alt="Open Chat" className="w-8 h-8 object-contain" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] bg-white border border-champagne/50 shadow-2xl flex flex-col overflow-hidden font-ui"
          >
            {/* Header */}
            <div className="h-16 bg-ivory border-b border-champagne/50 flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                  <img src="/images/chatboticon.webp" alt="Support Icon" className="w-5 h-5 object-contain" />
                </div>
                <div>
                  <h3 className="font-heading text-charcoal font-medium">Cebu Flower Shop Support</h3>
                  <p className="text-[11px] text-warm-gray uppercase tracking-widest">Powered by AI</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-warm-gray hover:text-charcoal transition-colors p-1"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 custom-scrollbar">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 text-[13px] leading-relaxed ${
                      msg.role === "user"
                        ? "bg-charcoal text-white rounded-2xl rounded-tr-sm"
                        : "bg-white border border-champagne/50 text-charcoal rounded-2xl rounded-tl-sm shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-champagne/50 p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1">
                    <motion.div
                      className="w-1.5 h-1.5 bg-warm-gray rounded-full"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                      className="w-1.5 h-1.5 bg-warm-gray rounded-full"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div
                      className="w-1.5 h-1.5 bg-warm-gray rounded-full"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form
              onSubmit={handleSend}
              className="p-3 bg-white border-t border-champagne/50 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold transition-colors text-charcoal"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 rounded-full bg-charcoal text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gold transition-colors"
              >
                <Send className="w-4 h-4 ml-1" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
