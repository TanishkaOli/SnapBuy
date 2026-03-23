import React from 'react';

function SkeletonLoader({ type = 'product', count = 6 }) {
  if (type === 'product') {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(count)].map((_, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
            <div className="skeleton-card rounded-lg mb-4"/>
            <div className="skeleton-text" />
            <div className="skeleton-text w-3/4" />
            <div className="skeleton-text w-1/2" />
            <div className="skeleton h-10 rounded-lg mt-4" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'cart-item') {
    return (
      <div className="space-y-4">
        {[...Array(count)].map((_, idx) => (
          <div key={idx} className="bg-white p-4 rounded-lg shadow-md flex gap-4 animate-pulse">
            <div className="skeleton-card w-24 h-24 flex-shrink-0" />
            <div className="flex-1">
              <div className="skeleton h-4 w-3/4 mb-2" />
              <div className="skeleton h-4 w-1/2 mb-2" />
              <div className="skeleton h-6 w-1/3" />
            </div>
            <div className="skeleton h-10 w-24" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'banner') {
    return (
      <div className="w-full h-80 md:h-96 bg-gray-300 rounded-lg animate-shimmer" />
    );
  }

  return null;
}

export default SkeletonLoader;
