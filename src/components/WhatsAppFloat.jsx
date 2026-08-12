import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_RESPONSES = [
  {
    keywords: ['wedding', 'marriage', 'bridal', 'bride', 'red', 'crimson'],
    response: "For bridal occasions, our Varanasi Brocade Heritage Saree in Crimson is a classic favorite. You can also explore our deep wine Velvet Lehengas for grand receptions. Would you like to schedule an online bridal video consultation with our couture styling specialists?"
  },
  {
    keywords: ['silk', 'kanjivaram', 'banarasi', 'fabric'],
    response: "We source our silks from heritage weaving belts: pure mulberry Kanjivarams from Tamil Nadu and double-ply katan Banarasis from Varanasi. Both come with certified pure zari. May I know what color or pattern you have in mind?"
  },
  {
    keywords: ['price', 'cost', 'expensive', 'discount', 'coupon'],
    response: "We craft each outfit individually, focusing on authentic materials. For new guests, we offer code 'LUXURY10' for a 10% privilege discount on checkout, and code 'ROYAL20' for a 20% privilege discount on orders exceeding ₹2,00,000."
  },
  {
    keywords: ['stitch', 'fitting', 'blouse', 'custom', 'size'],
    response: "Yes, we offer complimentary custom tailoring. Once you place an order selecting 'Custom Made-To-Measure Blouse', our atelier styling team will reach out via WhatsApp/Email to send you our custom measurements form."
  },
  {
    keywords: ['hello', 'hi', 'hey', 'help'],
    response: "Pranam! I am Ananya, your digital styling advisor. I can guide you through our fabrics, draping styles, order tracking, or custom sizing. What style are you looking for today?"
  }
];

const DEFAULT_RESPONSE = "Thank you for reaching out to the GG Fashion Couture Concierge. A dedicated styling specialist will review your request shortly. In the meantime, feel free to ask about our 'Bridal collections', 'Silks', 'Custom stitching', or current 'Privilege discount codes'.";

const WhatsAppFloat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: "Pranam! Welcome to the GG Fashion Couture Concierge. I am Ananya, your digital styling advisor. How may I assist you in finding your perfect drape today?",
      time: 'Just now'
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userText = userInput;
    const newMsg = {
      sender: 'user',
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setUserInput('');
    setIsTyping(true);

    // Simulated typing delay
    setTimeout(() => {
      let botText = '';
      const textLower = userText.toLowerCase();

      // Find keyword match
      const matched = MOCK_RESPONSES.find(r => 
        r.keywords.some(k => textLower.includes(k))
      );

      if (matched) {
        botText = matched.response;
      } else {
        botText = DEFAULT_RESPONSE;
      }

      setMessages(prev => [...prev, {
        sender: 'agent',
        text: botText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Chat Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-80 sm:w-96 bg-white rounded-2xl shadow-luxury border border-borderLight overflow-hidden mb-4 flex flex-col max-h-[480px]"
          >
            {/* Header */}
            <div className="bg-textMain text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center font-serif-luxury font-bold text-lg text-primary">
                    A
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-wide">Atelier Concierge</h4>
                  <p className="text-[10px] text-textSec">Online • Styling Advisor</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:text-primary transition-colors text-white/70"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-cardBg min-h-[250px] max-h-[300px]">
              {messages.map((msg, index) => (
                <div 
                  key={index}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.sender === 'user' 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-white text-textMain rounded-tl-none shadow-sm border border-borderLight/50'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-textSec mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start">
                  <div className="bg-white text-textMain rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-borderLight/50 text-xs italic text-textSec flex space-x-1">
                    <span className="w-1.5 h-1.5 bg-textSec rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-textSec rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-textSec rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-borderLight flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask our styling concierge..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="flex-1 bg-cardBg border border-borderLight rounded-full px-4 py-2 text-xs focus:outline-none focus:border-primary"
              />
              <button 
                type="submit"
                disabled={!userInput.trim()}
                className="p-2 bg-textMain text-white hover:bg-primary disabled:opacity-40 disabled:hover:bg-textMain transition-colors rounded-full"
                aria-label="Send message"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-primary hover:bg-accent text-white rounded-full flex items-center justify-center shadow-luxury cursor-pointer focus:outline-none relative group"
        aria-label="Toggle chat widget"
      >
        <span className="absolute inset-0 bg-primary rounded-full animate-ping opacity-25 group-hover:hidden"></span>
        <MessageSquare size={24} />
      </motion.button>

    </div>
  );
};

export default WhatsAppFloat;
