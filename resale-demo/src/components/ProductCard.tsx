import type { Product } from '../types/Product';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const isResale = product.source !== 'ralphlauren';

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      {/* Image */}
      <div className="relative h-48 bg-gray-100">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No image
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {isResale && (
            <span className="bg-pentatonic-mint text-white text-xs px-2 py-1 rounded-full font-semibold">
              RESALE
            </span>
          )}
          {product.verified && (
            <span className="bg-rl-navy text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              RL Verified
            </span>
          )}
        </div>

        {/* Platform badge */}
        {product.platform && (
          <div className="absolute top-2 right-2">
            <span className="bg-white text-gray-700 text-xs px-2 py-1 rounded-full font-semibold capitalize">
              {product.platform.name}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
          {product.title}
        </h3>

        {/* Condition */}
        {product.condition && (
          <p className="text-xs text-gray-500 mb-2">
            Condition: <span className="capitalize font-medium">{product.condition}</span>
          </p>
        )}

        {/* Seller info for resale */}
        {isResale && product.seller && (
          <div className="flex items-center space-x-2 mb-3 text-xs text-gray-600">
            <span>@{product.seller.name}</span>
            <span className="flex items-center">
              <svg className="w-3 h-3 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {product.seller.rating.toFixed(1)}
            </span>
            <span className="text-gray-400">•</span>
            <span>{product.seller.location}</span>
          </div>
        )}

        {/* Price and action */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-gray-900">
              {product.currency}{product.price}
            </p>
            {isResale && product.condition && (
              <p className="text-xs text-pentatonic-mint font-semibold">
                Save vs. retail
              </p>
            )}
          </div>

          <button
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              isResale
                ? 'bg-pentatonic-mint text-white hover:bg-opacity-90'
                : 'bg-rl-navy text-white hover:bg-opacity-90'
            }`}
          >
            {isResale ? 'Buy Now' : 'View'}
          </button>
        </div>
      </div>
    </div>
  );
}
