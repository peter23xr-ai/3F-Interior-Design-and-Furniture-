"use client";
import { Search, ChevronDown, MessageCircle, Phone, Mail, BookOpen } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function HelpCenter() {
  const faqs = [
    { q: "How long does manufacturing take?", a: "Standard furniture takes 4-7 days. Custom pieces usually take 1-4 weeks depending on complexity." },
    { q: "Do you offer international shipping?", a: "Yes, we ship across West Africa. For other regions, please contact our B2B team." },
    { q: "How does the AI room planner work?", a: "Simply enter your room dimensions or upload a photo. Our XestCraft AI analyzes the space and generates optimal furniture layouts." },
    { q: "Can I return a custom-made item?", a: "Custom items are made to your specifications and are generally non-returnable unless there's a manufacturing defect." },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-brand-charcoal py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold mb-6">How can we help you?</h1>
            <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search for articles, guides, or FAQs..."
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-brand-charcoal focus:ring-4 focus:ring-brand-goldenrod/20 outline-none"
                />
            </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
                { title: "Ordering", icon: <BookOpen />, desc: "Guides on how to use the store." },
                { title: "Manufacturing", icon: <MessageCircle />, desc: "Process and timelines." },
                { title: "Returns", icon: <Phone />, desc: "Policy and procedures." },
            ].map((cat) => (
                <div key={cat.title} className="p-8 border border-gray-100 rounded-3xl hover:border-brand-goldenrod/50 transition-all text-center group cursor-pointer shadow-sm">
                    <div className="w-12 h-12 bg-brand-goldenrod/10 text-brand-goldenrod rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        {cat.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{cat.title}</h3>
                    <p className="text-gray-500 text-sm">{cat.desc}</p>
                </div>
            ))}
        </div>

        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-brand-charcoal mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
                {faqs.map((faq, i) => (
                    <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden">
                        <button
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
                        >
                            <span className="font-bold text-brand-charcoal">{faq.q}</span>
                            <ChevronDown className={`w-5 h-5 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
                        </button>
                        {openIndex === i && (
                            <div className="px-6 py-4 bg-gray-50 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                                {faq.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>

        <div className="mt-20 p-12 bg-gray-50 rounded-3xl text-center">
            <h3 className="text-2xl font-bold mb-4">Still need help?</h3>
            <p className="text-gray-500 mb-8">Our support team is available Monday to Saturday, 9am - 6pm.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/contact" className="btn-primary">Contact Support</Link>
                <Link href="/contact#chat" className="btn-outline">Live Chat</Link>
            </div>
        </div>
      </div>
    </div>
  );
}
