"use client"

import React from "react";
import { useParams } from "next/navigation";

const mockProducts = [
  {
    id: "1",
    name: "Sample Product 1",
    image: "https://via.placeholder.com/400x300",
    price: "$49.99",
    description: "Description for product 1.",
    features: ["High quality", "Modern design"],
  },
  {
    id: "2",
    name: "Sample Product 2",
    image: "https://via.placeholder.com/400x300",
    price: "$59.99",
    description: "Description for product 2.",
    features: ["Durable", "Eco-friendly"],
  },
];

const ProductDetails: React.FC = () => {
  const params = useParams();
  const id = params?.id as string;
  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return <div className="text-center mt-10">Product not found.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto my-10 p-8 bg-white rounded-lg shadow-lg">
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full md:w-1/2 rounded-lg object-cover"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2 text-gray-800">
            {product.name}
          </h1>
          <p className="text-xl text-blue-600 font-semibold mb-4">
            {product.price}
          </p>
          <p className="mb-4 text-gray-700">{product.description}</p>
          <h2 className="text-lg font-semibold mb-2 text-gray-800">
            Features:
          </h2>
          <ul className="list-disc list-inside mb-6 text-gray-700">
            {product.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
          <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;