"use client";

import React from "react";

const ShopPage: React.FC = () => {
  const books = [
    {
      img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
      title: "Atomic Habits",
      price: "$15.99",
    },
    {
      img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
      title: "Rich Dad Poor Dad",
      price: "$12.50",
    },
    {
      img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
      title: "Harry Potter Set",
      price: "$49.99",
    },
    {
      img: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80",
      title: "Deep Work",
      price: "$18.75",
    },
    {
      img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
      title: "The Psychology of Money",
      price: "$22.00",
    },
    {
      img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
      title: "Think and Grow Rich",
      price: "$14.99",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-indigo-700 mb-8 text-center">
          🛒 Welcome to Our Bookstore
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Browse our collection of bestsellers, novels, academic books, and more!
        </p>

        <div className="grid gap-10 md:grid-cols-3">
          {books.map((book) => (
            <div
              key={book.title}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition group"
            >
              <img
                src={book.img}
                alt={book.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800">{book.title}</h3>
                <p className="text-gray-600 mt-2">{book.price}</p>
                <button className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
