import { useState } from 'react';
import type { Product } from '../types/Product';
import { mockProducts } from '../data/mockProducts';
import ProductShowcase from './ProductShowcase';

export default function AskRalphInterface() {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<Product[]>([]);

  const handleSearch = () => {
    if (!query.trim()) return;

    setIsLoading(true);
    setShowResults(true);

    // Simulate loading and show results
    setTimeout(() => {
      setResults(mockProducts);
      setIsLoading(false);
    }, 2000);
  };

  if (showResults && !isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <button onClick={() => setShowResults(false)} className="p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="font-rl-serif text-lg">Ask Ralph</h2>
          <div className="flex items-center space-x-4">
            <button className="p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </button>
          </div>
        </div>

        {/* User Query Display */}
        <div className="bg-gray-100 px-4 py-3">
          <p className="text-sm text-gray-700">{query}</p>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4">
          <ProductShowcase products={results} />
        </div>

        {/* Input */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
            <input
              type="text"
              placeholder="Send a message"
              className="flex-1 bg-transparent outline-none text-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch} className="ml-2 text-gray-400">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="bg-white border-t border-gray-200 px-6 py-2">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center py-2 text-xs">
              <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span>For You</span>
            </button>
            <button className="flex flex-col items-center py-2 text-xs">
              <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              <span>Scan</span>
            </button>
            <button className="flex flex-col items-center py-2 text-xs font-semibold border-b-2 border-black">
              <div className="w-6 h-6 mb-1 flex items-center justify-center">
                <span className="font-rl-serif text-lg">RL</span>
              </div>
              <span>Restaurant</span>
            </button>
            <button className="flex flex-col items-center py-2 text-xs">
              <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Stores</span>
            </button>
            <button className="flex flex-col items-center py-2 text-xs">
              <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Account</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-64 h-64 bg-gradient-to-b from-blue-100 to-transparent rounded-lg mb-8 animate-pulse"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h2 className="font-rl-serif text-2xl mb-2">Ask Ralph AI</h2>
              <p className="text-gray-600 italic">Assembling your look</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Landing Screen (Dark Theme)
  return (
    <div className="min-h-screen bg-rl-dark text-white flex flex-col">
      {/* Top Bar */}
      <div className="bg-rl-dark px-4 py-3 flex items-center justify-between">
        <button className="p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="font-rl-serif text-lg">Ask Ralph</h2>
        <div className="flex items-center space-x-4">
          <button className="p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button className="p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-32">
        {/* Info Button */}
        <button className="self-start mb-8">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>

        {/* History Button */}
        <button className="self-end mb-12 px-4 py-2 border border-gray-600 rounded-full text-sm flex items-center space-x-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>HISTORY</span>
        </button>

        {/* Ask Ralph Logo */}
        <div className="text-center mb-12">
          <h1 className="font-rl-serif text-5xl mb-2">
            Ask Ralph
            <span className="inline-block ml-1">✨</span>
          </h1>
          <p className="text-gray-400 text-sm">Your AI Style Assistant</p>
        </div>

        {/* Search Input */}
        <div className="w-full max-w-md">
          <div className="flex items-center bg-white rounded-full px-6 py-4 shadow-lg">
            <input
              type="text"
              placeholder="Show me how to style a Polo Bear sweater"
              className="flex-1 bg-transparent outline-none text-gray-900 text-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              onClick={handleSearch}
              className="ml-4 bg-rl-blue text-white rounded-full p-2 hover:bg-opacity-90 transition"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Style Guides Section */}
      <div className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm text-gray-400">GET INSPIRED</h3>
          <span className="text-sm text-gray-400">1 | 5</span>
        </div>
        <h2 className="font-rl-serif text-xl mb-4 italic">Ralph's Style Guides</h2>
        <div className="bg-gray-800 rounded-xl p-4 flex items-center space-x-4">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200"
            alt="Style Guide"
            className="w-24 h-24 rounded-lg object-cover"
          />
          <div>
            <h4 className="font-semibold mb-1">OUR FAVORITE SEASIDE LOOKS</h4>
            <p className="text-sm text-gray-400">The Hamptons is many things, but to Ralph it's a tapestry of inspiration...</p>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="bg-white px-6 py-2">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center py-2 text-xs text-gray-600">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span>For You</span>
          </button>
          <button className="flex flex-col items-center py-2 text-xs text-gray-600">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
            <span>Scan</span>
          </button>
          <button className="flex flex-col items-center py-2 text-xs font-semibold border-b-2 border-black text-black">
            <div className="w-6 h-6 mb-1 flex items-center justify-center">
              <span className="font-rl-serif text-lg">RL</span>
            </div>
            <span>Restaurant</span>
          </button>
          <button className="flex flex-col items-center py-2 text-xs text-gray-600">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Stores</span>
          </button>
          <button className="flex flex-col items-center py-2 text-xs text-gray-600">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Account</span>
          </button>
        </div>
      </div>
    </div>
  );
}
