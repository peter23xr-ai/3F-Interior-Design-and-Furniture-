"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Filter, ShoppingBag, ArrowUpDown } from "lucide-react";
import { PRODUCTS as PRODUCTS_DATA, CATEGORIES } from "@/lib/products";

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = selectedCategory === "all"
    ? PRODUCTS_DATA
    : PRODUCTS_DATA.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-brand-charcoal py-16 text-white text-center">
        <h1 className="text-4xl font-bold mb-4">Digital Store</h1>
        <p className="text-gray-400">Discover multi-functional, modular, and space-saving furniture.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-24">
              <div className="flex items-center space-x-2 font-bold text-brand-charcoal mb-6">
                <Filter className="w-5 h-5" />
                <span>Filter Categories</span>
              </div>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`w-full text-left px-4 py-2 rounded-md transition-colors ${selectedCategory === "all" ? "bg-brand-goldenrod text-brand-charcoal font-bold" : "hover:bg-gray-100 text-gray-600"}`}
                  >
                    All Products
                  </button>
                </li>
                {CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-4 py-2 rounded-md transition-colors ${selectedCategory === cat.id ? "bg-brand-goldenrod text-brand-charcoal font-bold" : "hover:bg-gray-100 text-gray-600"}`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-grow">
            <div className="flex justify-between items-center mb-8">
              <p className="text-gray-500">Showing {filteredProducts.length} results</p>
              <button className="flex items-center space-x-2 text-sm font-medium text-gray-600 border px-4 py-2 rounded-md hover:bg-gray-50">
                <ArrowUpDown className="w-4 h-4" />
                <span>Sort by: Latest</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                  <Link href={`/shop/product/${product.id}`} className="relative h-64 overflow-hidden">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.isNew && (
                      <span className="absolute top-4 left-4 bg-brand-goldenrod text-brand-charcoal text-xs font-bold px-2 py-1 rounded">NEW</span>
                    )}
                    {product.isSale && (
                      <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">SALE</span>
                    )}
                  </Link>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="text-xs text-gray-400 uppercase mb-2">{product.category}</div>
                    <Link href={`/shop/product/${product.id}`} className="text-lg font-bold text-brand-charcoal hover:text-brand-goldenrod transition-colors mb-2">
                      {product.name}
                    </Link>
                    <div className="mt-auto flex items-center justify-between">
                      <div>
                        {product.discountPrice ? (
                          <div className="flex items-center space-x-2">
                            <span className="text-xl font-bold text-brand-charcoal">₦{product.discountPrice.toLocaleString()}</span>
                            <span className="text-sm text-gray-400 line-through">₦{product.price.toLocaleString()}</span>
                          </div>
                        ) : (
                          <span className="text-xl font-bold text-brand-charcoal">₦{product.price.toLocaleString()}</span>
                        )}
                      </div>
                      <button className="p-2 bg-gray-100 rounded-full hover:bg-brand-goldenrod hover:text-brand-charcoal transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
