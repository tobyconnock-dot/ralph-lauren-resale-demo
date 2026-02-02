import type { Product } from '../types/Product';

interface Props {
  products: Product[];
}

export default function ProductShowcase({ products }: Props) {
  // Separate new vs resale products
  const newProducts = products.filter(p => p.source === 'ralphlauren');
  const resaleProducts = products.filter(p => p.source !== 'ralphlauren');

  return (
    <div className="space-y-8">
      {/* NEW Products Section */}
      {newProducts.length > 0 && (
        <div>
          <h3 className="font-rl-serif text-2xl mb-4">From Ralph Lauren</h3>
          <div className="space-y-6">
            {newProducts.map((product, index) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-rl-serif text-xl">New Arrival</h4>
                    <span className="text-sm text-gray-500">Look {index + 1} of {newProducts.length}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="flex flex-col justify-between">
                      <div>
                        <h5 className="font-semibold mb-2">{product.title}</h5>
                        <p className="text-2xl font-bold mb-2">{product.currency}{product.price}</p>
                        {product.condition && (
                          <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-xs uppercase">
                            {product.condition}
                          </span>
                        )}
                      </div>
                      <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
                        View on ralphlauren.com
                      </button>
                    </div>
                  </div>
                  <button className="text-sm text-gray-600">+ View Look</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESALE Products Section */}
      {resaleProducts.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-rl-serif text-2xl">Resale Options</h3>
            <span className="text-xs bg-pentatonic-mint text-white px-3 py-1 rounded-full font-semibold">
              PENTATONIC
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-6">
            Authenticated pre-owned Ralph Lauren pieces from trusted resale platforms
          </p>
          <div className="space-y-6">
            {resaleProducts.map((product, index) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden border-2 border-pentatonic-mint/20">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="bg-pentatonic-mint text-white px-3 py-1 rounded-full text-xs font-semibold">
                        RESALE
                      </span>
                      {product.verified && (
                        <span className="flex items-center text-xs text-gray-600">
                          <svg className="w-4 h-4 mr-1 text-pentatonic-mint" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          RL Verified
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-gray-500">Look {newProducts.length + index + 1}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="flex flex-col justify-between">
                      <div>
                        <h5 className="font-semibold mb-2">{product.title}</h5>
                        <p className="text-2xl font-bold text-pentatonic-mint mb-1">
                          {product.currency}{product.price}
                        </p>
                        <p className="text-xs text-gray-500 mb-3">Save vs. retail</p>

                        {product.condition && (
                          <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-xs uppercase mb-3">
                            {product.condition}
                          </span>
                        )}

                        {/* Seller Info */}
                        {product.seller && (
                          <div className="text-xs text-gray-600 space-y-1">
                            <p className="flex items-center">
                              <span className="font-semibold mr-1">Seller:</span>
                              @{product.seller.name}
                            </p>
                            <p className="flex items-center">
                              <svg className="w-3 h-3 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              {product.seller.rating.toFixed(1)} • {product.seller.location}
                            </p>
                          </div>
                        )}

                        {/* Platform */}
                        {product.platform && (
                          <div className="mt-2">
                            <span className="inline-block bg-gray-800 text-white px-2 py-1 rounded text-xs capitalize">
                              via {product.platform.name}
                            </span>
                          </div>
                        )}
                      </div>

                      <button className="w-full bg-pentatonic-mint text-white py-3 rounded-lg hover:bg-opacity-90 transition font-semibold">
                        Buy Now
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-500">Facilitated by Pentatonic</span>
                    <button className="text-sm text-gray-600">+ View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
