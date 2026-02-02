import { useState } from 'react';
import type { Product } from '../types/Product';
import { mockProducts } from '../data/mockProducts';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  products?: { new: Product[]; resale: Product[] };
};

export default function ResaleDemo() {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I can help you find Ralph Lauren pieces, including vintage and resale options. What are you looking for?'
    }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate search delay
    setTimeout(() => {
      const newProducts = mockProducts.filter(p => p.source === 'ralphlauren');
      const resaleProducts = mockProducts.filter(p => p.source !== 'ralphlauren');

      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `I found ${newProducts.length + resaleProducts.length} options for you! Here's what I have - ${newProducts.length} new piece from Ralph Lauren and ${resaleProducts.length} authenticated resale options that could save you up to 70%.`,
        products: { new: newProducts, resale: resaleProducts }
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1800);
  };

  const handlePurchase = (product: Product, type: 'new' | 'resale') => {
    const confirmMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: type === 'new'
        ? `Perfect! I'm processing your order for the ${product.title} (${product.currency}${product.price}). You'll be redirected to Ralph Lauren's secure checkout to complete your purchase.`
        : `Great choice! I'm setting up your purchase of the ${product.title} (${product.currency}${product.price}) from @${product.seller?.name} on ${product.platform?.name}. Pentatonic is facilitating this transaction with buyer protection included.`
    };

    setMessages(prev => [...prev, confirmMessage]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <h1 className="text-lg font-light">Ask Ralph for Vintage</h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message) => (
          <div key={message.id}>
            {/* Text Message */}
            <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
              <div className={`max-w-[80%] px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-black text-white'
                  : 'bg-white border border-gray-200'
              }`}>
                <p className="text-sm">{message.content}</p>
              </div>
            </div>

            {/* Products */}
            {message.products && (
              <div className="space-y-6 mb-4">
                {/* NEW Products */}
                {message.products.new.length > 0 && (
                  <div>
                    <h3 className="text-xs uppercase tracking-wide text-gray-500 mb-3 px-1">New from Ralph Lauren</h3>
                    <div className="space-y-3">
                      {message.products.new.map((product) => (
                        <ProductCard key={product.id} product={product} type="new" onPurchase={handlePurchase} />
                      ))}
                    </div>
                  </div>
                )}

                {/* RESALE Products */}
                {message.products.resale.length > 0 && (
                  <div>
                    <h3 className="text-xs uppercase tracking-wide text-gray-500 mb-3 px-1">Resale Options</h3>
                    <div className="space-y-3">
                      {message.products.resale.map((product) => (
                        <ProductCard key={product.id} product={product} type="resale" onPurchase={handlePurchase} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="bg-white border border-gray-200 px-4 py-3">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Try: vintage denim jacket"
            className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            className="px-6 py-3 bg-black text-white text-sm hover:bg-gray-800"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  type,
  onPurchase
}: {
  product: Product;
  type: 'new' | 'resale';
  onPurchase: (product: Product, type: 'new' | 'resale') => void;
}) {
  const handleBuy = () => {
    onPurchase(product, type);
  };

  return (
    <div className="bg-white border border-gray-200">
      <div className="w-full h-72 bg-gray-50 flex items-center justify-center p-4">
        <img
          src={product.images[0]}
          alt={product.title}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className={`text-xs px-2 py-1 ${type === 'new' ? 'bg-black text-white' : 'bg-gray-100'}`}>
            {type === 'new' ? 'NEW' : product.condition?.toUpperCase()}
          </span>
          <span className="text-xs text-gray-500">Size {product.size}</span>
        </div>

        <h3 className="text-sm font-light">{product.title}</h3>

        <div className="text-xl font-light">{product.currency}{product.price}</div>

        {type === 'resale' && product.seller && (
          <div className="pt-2 border-t border-gray-100 text-xs text-gray-600 space-y-0.5">
            <div>@{product.seller.name} • {product.platform?.name}</div>
            <div>{product.seller.location}</div>
          </div>
        )}

        <button
          onClick={handleBuy}
          className={`w-full py-3 text-sm ${type === 'new' ? 'bg-black text-white' : 'bg-gray-900 text-white'} hover:opacity-90 transition`}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
