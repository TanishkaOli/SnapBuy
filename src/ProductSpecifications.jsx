import React from 'react';

function ProductSpecifications({ specs = {} }) {
  if (!specs || Object.keys(specs).length === 0) {
    return null;
  }

  return (
    <div className="mt-8 border-t pt-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">📋 Specifications</h2>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          {Object.entries(specs).map(([key, value], index) => (
            <div
              key={key}
              className={`flex items-center gap-4 px-4 md:px-6 py-4 ${
                index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
              } hover:bg-orange-50 transition`}
            >
              <div className="w-full md:w-1/3">
                <span className="font-semibold text-gray-900 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              </div>
              <div className="w-full md:w-2/3">
                <span className="text-gray-700">
                  {Array.isArray(value) ? value.join(', ') : value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="font-semibold text-green-900 mb-2">✓ Authentic Product</h3>
          <p className="text-sm text-green-700">100% genuine and original product guarantee</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">🔄 Easy Returns</h3>
          <p className="text-sm text-blue-700">30-day money-back guarantee</p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h3 className="font-semibold text-purple-900 mb-2">🛡️ Warranty</h3>
          <p className="text-sm text-purple-700">Manufacturer warranty included</p>
        </div>
      </div>
    </div>
  );
}

export default ProductSpecifications;
