"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Box, Layout, Play, Eye, Users } from "lucide-react";

export default function VirtualShowroom() {
  return (
    <div className="bg-brand-charcoal min-h-screen text-white">
      {/* Navbar Overlay */}
      <div className="p-8 flex items-center justify-between">
        <Link href="/xestcraft-ai" className="flex items-center text-gray-400 hover:text-brand-goldenrod transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to AI Hub
        </Link>
        <div className="flex space-x-4">
            <span className="px-3 py-1 bg-brand-goldenrod/20 text-brand-goldenrod rounded text-xs font-bold">BETA</span>
            <span className="px-3 py-1 bg-white/5 rounded text-xs font-medium">8 Users Online</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center">
        <div className="text-center max-w-3xl mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Virtual Showroom</h1>
          <p className="text-xl text-gray-400">
            Step into our photorealistic digital showrooms. Experience our collections in 360° before they ever leave the workshop.
          </p>
        </div>

        {/* Experience Selector */}
        <div className="grid md:grid-cols-2 gap-8 w-full">
            {[
                { name: "Urban Penthouse", type: "Residential", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" },
                { name: "Tech Hub Office", type: "Commercial", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" },
            ].map((room) => (
                <div key={room.name} className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer border border-white/5">
                    <img src={room.img} alt={room.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/20 to-transparent"></div>
                    <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                        <div>
                            <p className="text-brand-goldenrod text-sm font-bold mb-1 uppercase tracking-widest">{room.type}</p>
                            <h3 className="text-3xl font-bold">{room.name}</h3>
                        </div>
                        <button className="w-16 h-16 bg-brand-goldenrod text-brand-charcoal rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl">
                            <Play className="w-8 h-8 ml-1" />
                        </button>
                    </div>
                </div>
            ))}
        </div>

        {/* Features HUD teaser */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
            <div className="flex flex-col items-center text-center">
                <Eye className="w-10 h-10 text-brand-goldenrod mb-4" />
                <h4 className="text-xl font-bold mb-2">360° Interaction</h4>
                <p className="text-gray-500">Walk through spaces and interact with any piece of furniture.</p>
            </div>
            <div className="flex flex-col items-center text-center">
                <Users className="w-10 h-10 text-brand-goldenrod mb-4" />
                <h4 className="text-xl font-bold mb-2">Collaborative View</h4>
                <p className="text-gray-500">Invite clients or designers to join you in the virtual space.</p>
            </div>
            <div className="flex flex-col items-center text-center">
                <Layout className="w-10 h-10 text-brand-goldenrod mb-4" />
                <h4 className="text-xl font-bold mb-2">Instant Customization</h4>
                <p className="text-gray-500">Swap colors and materials in real-time within the simulation.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
