import React, { useState } from 'react';

function VariantSelector({ variants = {} }) {
  const [selectedVariants, setSelectedVariants] = useState({});

  // Initialize selected variants with first option
  React.useEffect(() => {
    const initial = {};
    Object.keys(variants).forEach(key => {
      if (Array.isArray(variants[key]) && variants[key].length > 0) {
        initial[key] = variants[key][0];
      }
    });
    setSelectedVariants(initial);
  }, [variants]);

  if (!variants || Object.keys(variants).length === 0) {
    return null;
  }

  const handleSelectVariant = (variantType, value) => {
    setSelectedVariants(prev => ({
      ...prev,
      [variantType]: value
    }));
  };

  return (
    <div className="space-y-6 py-6 border-y border-gray-200">
      {Object.entries(variants).map(([variantType, options]) => {
        if (!Array.isArray(options) || options.length === 0) return null;

        const isColor = variantType.toLowerCase() === 'color';
        const isSize = variantType.toLowerCase() === 'size';

        return (
          <div key={variantType}>
            <h3 className="text-lg font-bold text-gray-900 mb-3 capitalize">
              Choose {variantType}
            </h3>

            {/* Color Variant */}
            {isColor ? (
              <div className="flex flex-wrap gap-3">
                {options.map(option => {
                  const displayColor = getColorCode(option);
                  return (
                    <button
                      key={option}
                      onClick={() => handleSelectVariant(variantType, option)}
                      className={`group relative p-0.5 rounded-lg transition-all ${
                        selectedVariants[variantType] === option
                          ? 'ring-2 ring-orange-600'
                          : 'hover:ring-2 hover:ring-gray-400'
                      }`}
                      title={option}
                    >
                      <div
                        className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer transition-transform group-hover:scale-110"
                        style={{ backgroundColor: displayColor }}
                      />
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        {option}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Size/Storage Variant */
              <div className="flex flex-wrap gap-2">
                {options.map(option => (
                  <button
                    key={option}
                    onClick={() => handleSelectVariant(variantType, option)}
                    className={`px-4 py-2 rounded-lg border-2 font-semibold transition-all ${
                      selectedVariants[variantType] === option
                        ? 'border-orange-600 bg-orange-50 text-orange-600'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-orange-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {/* Selected Variant Display */}
            {selectedVariants[variantType] && (
              <div className="mt-3 inline-block bg-gray-100 px-3 py-1 rounded-full text-sm">
                <span className="text-gray-600">Selected: </span>
                <span className="font-semibold text-gray-900">{selectedVariants[variantType]}</span>
              </div>
            )}
          </div>
        );
      })}

      {/* Variant Summary */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
        <h4 className="font-semibold text-gray-900 mb-2">📦 Your Selection</h4>
        <ul className="space-y-1 text-sm">
          {Object.entries(selectedVariants).map(([key, value]) => (
            <li key={key} className="text-gray-700">
              <span className="font-medium capitalize">{key}:</span> {value}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Helper function to get color code from color name
function getColorCode(colorName) {
  const colorMap = {
    'black': '#000000',
    'white': '#FFFFFF',
    'red': '#FF0000',
    'blue': '#0000FF',
    'green': '#00AA00',
    'gray': '#808080',
    'grey': '#808080',
    'gold': '#FFD700',
    'silver': '#C0C0C0',
    'purple': '#800080',
    'pink': '#FFC0CB',
    'orange': '#FFA500',
    'yellow': '#FFFF00',
    'brown': '#8B4513',
    'navy': '#000080',
    'navy blue': '#000080',
    'light blue': '#ADD8E6',
    'dark blue': '#00008B',
    'sky blue': '#87CEEB',
    'cream': '#FFFDD0',
    'beige': '#F5F5DC',
    'tan': '#D2B48C',
    'khaki': '#F0E68C',
    'charcoal': '#36454F',
    'slate': '#708090',
  };

  const key = colorName.toLowerCase();
  return colorMap[key] || '#CCCCCC'; // Default to light gray if color not found
}

export default VariantSelector;
