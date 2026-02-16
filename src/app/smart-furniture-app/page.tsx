"use client";
import { Smartphone, Zap, Home as HomeIcon, ShieldCheck, Download, Sparkles } from "lucide-react";
import Image from "next/image";

export default function SmartFurnitureApp() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-brand-charcoal py-24 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-goldenrod/20 text-brand-goldenrod text-sm font-bold mb-8">
                        <Smartphone className="w-5 h-5 mr-2" />
                        COMING LATE 2026
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                        Your Home in <span className="text-brand-goldenrod">Your Pocket</span>
                    </h1>
                    <p className="text-xl text-gray-400 mb-10">
                        The 3F Smart Furniture App will redefine how you interact with your living space. DIY planning, AR placement, and IoT control, all in one app.
                    </p>
                    <div className="flex gap-4">
                        <button className="bg-white text-brand-charcoal px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:bg-gray-100 transition-colors">
                            <Download className="w-6 h-6" />
                            Pre-register
                        </button>
                    </div>
                </div>
                <div className="lg:w-1/2 relative h-[600px] w-full max-w-sm mx-auto">
                    {/* Mock phone */}
                    <div className="absolute inset-0 bg-gray-800 rounded-[3rem] border-[8px] border-gray-900 shadow-2xl overflow-hidden">
                        <div className="h-full w-full relative">
                            <Image src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600" fill alt="App UI" className="object-cover opacity-50" />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal to-transparent"></div>
                            <div className="absolute bottom-10 left-6 right-6 text-white">
                                <Sparkles className="text-brand-goldenrod mb-4" />
                                <h3 className="text-2xl font-bold mb-2">Smart Layout</h3>
                                <p className="text-sm text-gray-400">Tap to optimize your current room layout with XestCraft AI.</p>
                                <div className="mt-6 h-1 w-full bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full w-2/3 bg-brand-goldenrod"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-12">
                {[
                    { title: "IoT Integration", icon: <Zap />, desc: "Control your height-adjustable desks and modular lighting from the app." },
                    { title: "Live AR Placement", icon: <Smartphone />, desc: "High-precision AR that understands your room's lighting and shadows." },
                    { title: "One-Touch Orders", icon: <HomeIcon />, desc: "Instant ordering of modular expansions discovered via AI analysis." },
                ].map((f) => (
                    <div key={f.title} className="p-8 border border-gray-100 rounded-3xl text-center shadow-sm">
                        <div className="w-12 h-12 bg-brand-goldenrod/10 text-brand-goldenrod rounded-xl flex items-center justify-center mx-auto mb-6">
                            {f.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-4">{f.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
}
