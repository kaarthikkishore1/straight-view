import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ChatBot.css';

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Hi! 👋 I\'m the Straight View AI assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const botReplies = [
    'I can help you find the right freelancer for your project!',
    'Our platform offers expert talent across web, mobile, AI, and Cloud.',
    'You can post a job in minutes and start receiving proposals.',
    'Would you like me to guide you through our services?',
    'Our team is available 24/7 to assist you.',
    'Check out our pricing plans for the best value!',
  ];

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const reply = botReplies[Math.floor(Math.random() * botReplies.length)];
      setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: reply }]);
    }, 800);
  };

  return (
    <>
      <motion.button
        className="chatbot-trigger"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {open ? '✕' : '🤖'}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="chatbot-window glass-card"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
          >
            <div className="chatbot-header">
              <div className="chatbot-header-info">
                <div className="chatbot-avatar">🤖</div>
                <div>
                  <h4>SV Assistant</h4>
                  <span className="chatbot-status">● Online</span>
                </div>
              </div>
            </div>

            <div className="chatbot-messages">
              {messages.map(msg => (
                <div key={msg.id} className={`chatbot-msg ${msg.sender}`}>
                  <p>{msg.text}</p>
                </div>
              ))}
            </div>

            <div className="chatbot-input">
              <input
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
              />
              <button onClick={sendMessage}>➤</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
