import { useState, useRef, useEffect } from 'react';
import type { Message } from '../types/Product';
import MessageBubble from './MessageBubble';
import { mockProducts, mockConversations } from '../data/mockProducts';

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm Ask Ralph. I can help you find Ralph Lauren pieces - both new from our collection and authenticated resale options. What are you looking for today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    const userQuery = input.toLowerCase();
    setInput('');
    setIsTyping(true);

    // Simulate AI response with product results
    setTimeout(() => {
      // Check if query matches demo keywords
      const showProducts = userQuery.includes('denim') ||
                          userQuery.includes('jacket') ||
                          userQuery.includes('vintage');

      const responseText = showProducts
        ? mockConversations['denim jacket']
        : mockConversations.default;

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        products: showProducts ? mockProducts : undefined,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-rl-cream">
      {/* Header - Ralph Lauren style */}
      <div className="bg-rl-navy text-white px-6 py-4 shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Ask Ralph</h1>
          </div>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-rl-navy font-bold text-sm">RL</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isTyping && (
          <div className="flex items-start space-x-2">
            <div className="w-8 h-8 bg-rl-navy rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">AR</span>
            </div>
            <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex space-x-1 typing-indicator">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input - Ralph Lauren style */}
      <div className="bg-white border-t border-gray-200 px-4 py-4">
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me about Ralph Lauren styles..."
            className="flex-1 bg-gray-100 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-rl-navy"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-rl-navy text-white rounded-full w-12 h-12 flex items-center justify-center hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>

        {/* Pentatonic branding - subtle */}
        <div className="mt-2 text-center text-xs text-gray-400">
          <span className="text-pentatonic-mint font-semibold">Pentatonic</span>
        </div>
      </div>
    </div>
  );
}
