"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Layout, Box, Eye, MessageSquare, ArrowRight, Zap, ShieldCheck } from "lucide-react";

export default function AIHub() {
  const features = [
    {
      title: "AI Room Planner",
      desc: "Automatically analyzes room dimensions and layouts to generate optimized furniture arrangements.",
      icon: <Layout className="w-12 h-12 text-brand-goldenrod" />,
      href: "/xestcraft-ai/room-planner",
      status: "Ready"
    },
    {
      title: "AR Furniture Viewer",
      desc: "Place furniture in your real-world space via mobile camera with accurate scaling.",
      icon: <Box className="w-12 h-12 text-brand-goldenrod" />,
      href: "/xestcraft-ai/ar-viewer",
      status: "Ready"
    },
    {
      title: "Virtual Showroom",
      desc: "Explore multiple layout options interactively in a photorealistic 3D VR walkthrough.",
      icon: <Eye className="w-12 h-12 text-brand-goldenrod" />,
      href: "/xestcraft-ai/virtual-showroom",
      status: "BETA"
    },
    {
      title: "AI Design Dashboard",
      desc: "Real-time collaboration between AI and design professionals to track your project history.",
      icon: <MessageSquare className="w-12 h-12 text-brand-goldenrod" />,
      href: "/xestcraft-ai/design-dashboard",
      status: "Ready"
    },
  ];

  return (
    <div className="bg-brand-charcoal text-white min-h-screen">
      {/* Hero */}
      <section className="py-24 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-goldenrod/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-goldenrod/20 text-brand-goldenrod text-sm font-bold mb-8">
              <Sparkles className="w-5 h-5 mr-2" />
              THE FUTURE OF INTERIOR DESIGN
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Intelligence Meets <span className="text-brand-goldenrod">Elegance</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              XestCraft AI is an advanced platform designed to enhance your interior design experience.
              From automated space optimization to immersive AR visualization, we bring futuristic solutions to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/xestcraft-ai/room-planner" className="btn-primary">Get Started</Link>
              <Link href="/xestcraft-ai/pricing" className="px-6 py-3 rounded-md font-semibold border border-white/20 hover:bg-white/5 transition-colors text-center">View AI Plans</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {features.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 border border-white/10 p-10 rounded-3xl group hover:border-brand-goldenrod/50 transition-all"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="p-4 bg-brand-goldenrod/10 rounded-2xl group-hover:bg-brand-goldenrod/20 transition-colors">
                    {feature.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${feature.status === 'Ready' ? 'bg-green-500/20 text-green-400' : 'bg-brand-amber/20 text-brand-amber'}`}>
                    {feature.status}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {feature.desc}
                </p>
                <Link href={feature.href} className="inline-flex items-center text-brand-goldenrod font-bold hover:underline">
                  Launch Tool <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Capabilities */}
      <section className="py-24 bg-white text-brand-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Advanced AI Capabilities</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">XestCraft AI goes beyond simple layouts. It understands ergonomics, style, and sustainability.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
             {[
               { title: "Material Matching", icon: <Zap />, desc: "AI recommends finishes and textures to match your brand aesthetics." },
               { title: "Cost Optimization", icon: <ShieldCheck />, desc: "Suggests combinations that maximize functionality within your budget." },
               { title: "Automated Briefing", icon: <Sparkles />, desc: "Analyzes photos and dimensions to generate suggested layouts instantly." }
             ].map((item, idx) => (
               <div key={idx} className="p-8 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors text-center">
                  <div className="inline-flex p-3 bg-brand-goldenrod/10 text-brand-goldenrod rounded-full mb-6">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
