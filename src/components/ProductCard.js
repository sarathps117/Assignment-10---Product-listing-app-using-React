import React from 'react';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
      <div className="w-full h-40 mb-4 overflow-hidden rounded-md">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-500 text-sm">{product.category}</p>
      <p className="text-blue-600 font-bold mt-2">₹{product.price}</p>
    </div>
  );
}
