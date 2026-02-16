"use client";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/products";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([
    PRODUCTS[1],
    PRODUCTS[2],
  ]);

  const removeItem = (id: string) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4">
        <Heart className="w-20 h-20 text-gray-200 mb-6" />
        <h1 className="text-3xl font-bold text-brand-charcoal mb-4">Your wishlist is empty</h1>
        <p className="text-gray-500 mb-8">Save your favorite furniture pieces here.</p>
        <Link href="/shop" className="btn-primary">Start Exploring</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-brand-charcoal mb-10">My Wishlist</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlistItems.map((item) => (
            <div key={item.id} className="group flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all">
              <div className="relative h-64 overflow-hidden">
                <Image src={item.images[0]} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full text-red-500 hover:bg-white transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-brand-charcoal mb-2">{item.name}</h3>
                <div className="text-xl font-bold text-brand-charcoal mb-4">₦{item.price.toLocaleString()}</div>
                <button className="w-full btn-outline flex items-center justify-center space-x-2 py-2">
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
