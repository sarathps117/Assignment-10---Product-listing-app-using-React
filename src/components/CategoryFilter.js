import React from 'react';

export default function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-6">
      {categories.map(cat => (
        <button key={cat} onClick={() => onCategoryChange(cat)}
          className={`px-4 py-2 rounded-lg border transition ${selectedCategory===cat ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
          {cat}
        </button>
      ))}
    </div>
  );
}
