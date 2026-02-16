"use client";
import { Layout, Box, Package, Heart, Settings, Bell, LogOut, Sparkles } from "lucide-react";
import Link from "next/link";

export default function UserDashboard() {
  const stats = [
    { label: "Active Designs", value: "3", icon: <Layout className="text-blue-500" /> },
    { label: "Recent Orders", value: "1", icon: <Package className="text-brand-goldenrod" /> },
    { label: "Wishlist Items", value: "8", icon: <Heart className="text-red-500" /> },
    { label: "AI Tokens", value: "500", icon: <Sparkles className="text-purple-500" /> },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                <div className="p-6 text-center border-b border-gray-50">
                    <div className="w-20 h-20 bg-brand-goldenrod/20 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-brand-charcoal">JD</div>
                    <h2 className="font-bold text-brand-charcoal">John Doe</h2>
                    <p className="text-sm text-gray-500">Premium Member</p>
                </div>
                <nav className="p-4 space-y-1">
                    {[
                        { name: "Dashboard", icon: <Layout className="w-5 h-5" />, active: true },
                        { name: "My Designs", icon: <Box className="w-5 h-5" /> },
                        { name: "Orders", icon: <Package className="w-5 h-5" /> },
                        { name: "Wishlist", icon: <Heart className="w-5 h-5" /> },
                        { name: "Settings", icon: <Settings className="w-5 h-5" /> },
                    ].map((item) => (
                        <button key={item.name} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${item.active ? "bg-brand-goldenrod text-brand-charcoal font-bold" : "text-gray-400 hover:bg-gray-50 hover:text-brand-charcoal"}`}>
                            {item.icon}
                            <span>{item.name}</span>
                        </button>
                    ))}
                    <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-50 transition-all mt-4">
                        <LogOut className="w-5 h-5" />
                        <span>Log Out</span>
                    </button>
                </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-grow">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-gray-50 rounded-lg">{stat.icon}</div>
                            <span className="text-xs text-green-500 font-bold">+20%</span>
                        </div>
                        <div className="text-2xl font-bold text-brand-charcoal">{stat.value}</div>
                        <div className="text-sm text-gray-500">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Recent Design */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-brand-charcoal">Recent AI Design</h3>
                        <Link href="/xestcraft-ai/design-dashboard" className="text-brand-goldenrod text-sm font-bold hover:underline">View All</Link>
                    </div>
                    <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Design" />
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute bottom-4 left-4">
                            <span className="px-3 py-1 bg-brand-goldenrod text-brand-charcoal text-xs font-bold rounded-full">LIVING ROOM</span>
                        </div>
                    </div>
                    <h4 className="font-bold mb-1">Modern Minimalist Hub</h4>
                    <p className="text-sm text-gray-400">Created 2 days ago • Lagos, Nigeria</p>
                </div>

                {/* Notifications */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-brand-charcoal">Notifications</h3>
                        <button className="text-gray-400"><Bell className="w-5 h-5" /></button>
                    </div>
                    <div className="space-y-6">
                        {[
                            { title: "Order Shipped", desc: "Your 'ErgoPro Chair' is on the way.", time: "1h ago" },
                            { title: "AI Plan Ready", desc: "New layout suggestions for your bedroom.", time: "3h ago" },
                            { title: "Promotion", desc: "Get 20% off on all modular units this weekend.", time: "1d ago" },
                        ].map((n, i) => (
                            <div key={i} className="flex gap-4 pb-4 border-b border-gray-50 last:border-0">
                                <div className="w-2 h-2 mt-2 rounded-full bg-brand-goldenrod flex-shrink-0"></div>
                                <div>
                                    <p className="text-sm font-bold text-brand-charcoal">{n.title}</p>
                                    <p className="text-xs text-gray-500">{n.desc}</p>
                                    <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold">{n.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
