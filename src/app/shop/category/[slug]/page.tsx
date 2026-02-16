"use client";
import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/products";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const filteredProducts = PRODUCTS.filter(p => p.category === slug);
  const categoryName = slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/shop" className="inline-flex items-center text-gray-500 hover:text-brand-goldenrod mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to all products
        </Link>

        <h1 className="text-4xl font-bold text-brand-charcoal mb-2">{categoryName}</h1>
        <p className="text-gray-500 mb-12">Explore our collection of {categoryName.toLowerCase()}.</p>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 bg-gray-50 rounded-xl">
            <h2 className="text-2xl font-bold text-gray-400">No products found in this category.</h2>
            <Link href="/shop" className="text-brand-goldenrod hover:underline mt-4 inline-block">Browse all products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                  <Link href={`/shop/product/${product.id}`} className="relative h-64 overflow-hidden">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-brand-charcoal hover:text-brand-goldenrod transition-colors mb-2">
                      <Link href={`/shop/product/${product.id}`}>{product.name}</Link>
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-brand-charcoal">₦{product.price.toLocaleString()}</span>
                      <button className="p-2 bg-gray-100 rounded-full hover:bg-brand-goldenrod transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
