"use client";
import Image from "next/image";
import { CheckCircle2, TrendingUp, Users, Clock } from "lucide-react";

export default function CaseStudies() {
  const cases = [
    {
      client: "Innovation Hub Lagos",
      title: "Optimizing Productivity for 200+ Developers",
      challenge: "Transforming a warehouse into an ergonomic tech hub.",
      result: "30% increase in workspace efficiency.",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800"
    },
    {
      client: "Private Residence, Ikoyi",
      title: "Maximizing 40sqm with Modular Systems",
      challenge: "Providing full functionality in a compact urban apartment.",
      result: "Created 3 distinct zones in 1 room.",
      img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-20">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-6">Case Studies</h1>
            <p className="text-xl text-gray-500 max-w-3xl">Real-world examples of how 3F and XestCraft AI solve complex space challenges.</p>
        </div>

        <div className="space-y-24">
            {cases.map((cs, idx) => (
                <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                    <div className="lg:w-1/2 relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
                        <Image src={cs.img} alt={cs.title} fill className="object-cover" />
                    </div>
                    <div className="lg:w-1/2">
                        <div className="text-brand-goldenrod font-bold mb-2 uppercase tracking-widest">{cs.client}</div>
                        <h2 className="text-3xl font-bold text-brand-charcoal mb-6">{cs.title}</h2>

                        <div className="space-y-6 mb-10">
                            <div className="p-6 bg-gray-50 rounded-2xl border-l-4 border-brand-charcoal">
                                <h4 className="font-bold mb-2">The Challenge</h4>
                                <p className="text-gray-600">{cs.challenge}</p>
                            </div>
                            <div className="p-6 bg-brand-goldenrod/5 rounded-2xl border-l-4 border-brand-goldenrod">
                                <h4 className="font-bold mb-2">The Result</h4>
                                <p className="text-gray-600">{cs.result}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <TrendingUp className="w-5 h-5 text-green-500" />
                                <span>Performance Optimized</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <Users className="w-5 h-5 text-brand-goldenrod" />
                                <span>Satisfied Occupants</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
