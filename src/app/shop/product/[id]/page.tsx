"use client";
import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { ShoppingCart, Heart, Share2, Check, ArrowLeft, Box, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const product = PRODUCTS.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link href="/shop" className="text-brand-goldenrod hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/shop" className="inline-flex items-center text-gray-500 hover:text-brand-goldenrod mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-gray-100">
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${activeImage === idx ? "border-brand-goldenrod" : "border-transparent opacity-60 hover:opacity-100"}`}
                >
                  <Image src={img} alt={`${product.name} ${idx}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="mb-6">
              <span className="text-sm font-bold text-brand-goldenrod uppercase tracking-widest">{product.category}</span>
              <h1 className="text-4xl font-bold text-brand-charcoal mt-2 mb-4">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-6">
                {product.discountPrice ? (
                    <>
                        <span className="text-3xl font-bold text-brand-charcoal">₦{product.discountPrice.toLocaleString()}</span>
                        <span className="text-xl text-gray-400 line-through">₦{product.price.toLocaleString()}</span>
                        <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm font-bold">SAVE ₦{(product.price - product.discountPrice).toLocaleString()}</span>
                    </>
                ) : (
                    <span className="text-3xl font-bold text-brand-charcoal">₦{product.price.toLocaleString()}</span>
                )}
              </div>
              <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {product.features.map((feature: string, idx: number) => (
                    <div key={idx} className="flex items-center space-x-2 text-gray-700">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>{feature}</span>
                    </div>
                ))}
            </div>

            <div className="flex flex-col space-y-4 mb-10">
                <div className="flex space-x-4">
                    <button className="flex-grow btn-primary flex items-center justify-center space-x-2 py-4">
                        <ShoppingCart className="w-5 h-5" />
                        <span>Add to Cart</span>
                    </button>
                    <button className="p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
                        <Heart className="w-5 h-5 text-gray-400" />
                    </button>
                    <button className="p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
                        <Share2 className="w-5 h-5 text-gray-400" />
                    </button>
                </div>

                {product.arModelUrl && (
                    <Link href={`/xestcraft-ai/ar-viewer?model=${product.id}`} className="flex items-center justify-center space-x-2 py-4 border-2 border-brand-goldenrod text-brand-goldenrod rounded-md font-bold hover:bg-brand-goldenrod hover:text-brand-charcoal transition-all">
                        <Box className="w-5 h-5" />
                        <span>View in Your Room (AR)</span>
                    </Link>
                )}
            </div>

            <div className="border-t border-gray-100 pt-8">
                <h3 className="font-bold text-brand-charcoal mb-4">Specifications</h3>
                <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                    {Object.entries(product.specs).map(([key, value]) => (
                        <div key={key} className="border-b border-gray-50 pb-2">
                            <dt className="text-sm text-gray-500">{key}</dt>
                            <dd className="text-sm font-medium text-brand-charcoal">{value as string}</dd>
                        </div>
                    ))}
                </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
