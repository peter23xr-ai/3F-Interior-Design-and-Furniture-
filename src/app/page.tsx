"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Zap, Users, Globe, Layout, Palette } from "lucide-react";
import { BRAND } from "@/lib/constants";

export default function Home() {
  const stats = [
    { label: "Interiors Projects", value: "500+" },
    { label: "Design Experts", value: "2000+" },
    { label: "Cities", value: "10" },
    { label: "Countries", value: "2" },
  ];

  const services = [
    {
      title: "Designed Around You",
      desc: "From completed homes to modular kitchens, our top interior designers create spaces that match your vision.",
      icon: <Palette className="w-10 h-10 text-brand-goldenrod" />,
    },
    {
      title: "Executed With Precision",
      desc: "We follow a meticulous planning approach with detail-driven designs for interiors of your homes.",
      icon: <Layout className="w-10 h-10 text-brand-goldenrod" />,
    },
    {
      title: "Managed Till You Move In",
      desc: "Our team spearheads quality assurance by extending support after the execution of home projects.",
      icon: <ShieldCheck className="w-10 h-10 text-brand-goldenrod" />,
    },
  ];

  const furnitureCategories = [
    { name: "Sofas", discount: "Upto 55% Off", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400" },
    { name: "Beds", discount: "Upto 48% Off", image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=400" },
    { name: "Coffee Tables", discount: "Upto 50% Off", image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400" },
    { name: "Chairs", discount: "Upto 45% Off", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-brand-charcoal">
        <div className="absolute inset-0 opacity-40">
           <Image
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1920"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
           />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Interior Design that <span className="text-brand-goldenrod">Speaks of You</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              From foundation to furnishings, we style your home like our own.
              Intelligent, beautiful, and functional environments tailored to your lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/book-consultation" className="btn-primary flex items-center justify-center">
                Book Free Consultation
              </Link>
              <Link href="/shop" className="btn-outline flex items-center justify-center">
                Explore Digital Store
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-brand-charcoal mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-charcoal mb-4">Complete Turnkey Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              With an emphasis on details, extraordinary designs and exceptional customer service, we bring your dreams to life.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Teaser Section */}
      <section className="py-24 bg-brand-charcoal text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-goldenrod/20 text-brand-goldenrod text-sm font-bold mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                INTRODUCING XESTCRAFT AI
              </div>
              <h2 className="text-4xl font-bold mb-6">Design Your Space With AI</h2>
              <p className="text-xl text-gray-400 mb-8">
                Transform your home instantly with our AI-Powered room planner.
                See your dream interior come to life in seconds with photorealistic visualizations.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start">
                  <Zap className="w-6 h-6 text-brand-goldenrod mr-3 mt-1" />
                  <div>
                    <span className="font-bold text-white">Space Optimization Engine:</span>
                    <p className="text-gray-400 text-sm">Automatically analyzes room dimensions for traffic flow.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Zap className="w-6 h-6 text-brand-goldenrod mr-3 mt-1" />
                  <div>
                    <span className="font-bold text-white">AR Furniture Placement:</span>
                    <p className="text-gray-400 text-sm">Place models in your real-world space via mobile camera.</p>
                  </div>
                </li>
              </ul>
              <Link href="/xestcraft-ai" className="btn-primary inline-flex items-center">
                Try XestCraft AI Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="lg:w-1/2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000"
                    alt="AI Design Preview"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal to-transparent opacity-60"></div>
                <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-brand-goldenrod">AI GENERATED LAYOUT</p>
                            <p className="text-lg font-medium">Modern Minimalist Living Room</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-gray-400 uppercase">Efficiency</p>
                            <p className="text-lg font-bold text-green-400">98%</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Highlights Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-brand-charcoal mb-4">Discover Your Dream Home</h2>
              <p className="text-gray-600">Dive into our exclusive collection of decor & furniture.</p>
            </div>
            <Link href="/shop" className="text-brand-goldenrod font-bold flex items-center hover:underline">
              View All Collection <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {furnitureCategories.map((cat) => (
              <Link key={cat.name} href={`/shop/category/${cat.name.toLowerCase().replace(' ', '-')}`} className="group relative h-80 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-brand-goldenrod text-sm font-bold mb-1">{cat.discount}</p>
                  <h3 className="text-white text-xl font-bold">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-brand-goldenrod">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-brand-charcoal mb-4">Ready to Transform Your Space?</h2>
          <p className="text-brand-charcoal/80 mb-8 max-w-xl mx-auto">
            Subscribe to our newsletter for exclusive design tips, trend updates, and special offers on our modular furniture.
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-4 py-3 rounded-md focus:outline-none text-brand-charcoal"
            />
            <button className="bg-brand-charcoal text-white px-6 py-3 rounded-md font-bold hover:bg-black transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
