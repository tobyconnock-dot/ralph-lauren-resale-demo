import type { Message } from '../types/Product';
import ProductCard from './ProductCard';

interface Props {
  message: Message;
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-start space-x-2`}>
      {/* Assistant avatar */}
      {!isUser && (
        <div className="w-8 h-8 bg-rl-navy rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-bold">AR</span>
        </div>
      )}

      <div className="flex flex-col max-w-[80%]">
        {/* Message bubble */}
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isUser
              ? 'bg-rl-navy text-white'
              : 'bg-white text-gray-900'
          }`}
        >
          <p className="text-sm">{message.content}</p>
        </div>

        {/* Products if any */}
        {message.products && message.products.length > 0 && (
          <div className="mt-3 space-y-3">
            {message.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Timestamp */}
        <p className="text-xs text-gray-400 mt-1 px-2">
          {message.timestamp.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit'
          })}
        </p>
      </div>

      {/* User avatar */}
      {isUser && (
        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-gray-600 text-xs font-bold">You</span>
        </div>
      )}
    </div>
  );
}
