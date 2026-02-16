"use client";
import { Building2, Users, Briefcase, Globe, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function B2BSolutions() {
  const solutions = [
    { title: "Corporate Offices", desc: "Ergonomic workstations and collaborative spaces for modern enterprises.", icon: <Building2 /> },
    { title: "Real Estate Development", desc: "Turnkey interior solutions for apartment blocks and gated communities.", icon: <Globe /> },
    { title: "Co-working Spaces", desc: "Flexible, modular furniture systems that adapt to growing startups.", icon: <Users /> },
    { title: "Hospitality & Retail", desc: "Bespoke designs for hotels, restaurants, and retail showrooms.", icon: <Briefcase /> },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-brand-charcoal py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-brand-goldenrod">B2B Design Solutions</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Empowering businesses with intelligent, ergonomic, and sustainable workspace designs.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {solutions.map((sol) => (
              <div key={sol.title} className="p-8 border border-gray-100 rounded-2xl hover:border-brand-goldenrod/50 transition-all shadow-sm">
                <div className="w-12 h-12 bg-brand-goldenrod/10 text-brand-goldenrod rounded-lg flex items-center justify-center mb-6">
                  {sol.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{sol.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{sol.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-3xl p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-6">Volume Discounts & Dedicated Support</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                    We offer specialized pricing for large-scale projects and corporate partners.
                    Get a dedicated account manager and priority manufacturing for your business needs.
                </p>
                <ul className="space-y-4 mb-10">
                    {[
                        "Custom branding integration",
                        "Project management & site inspection",
                        "Maintenance & furniture lifecycle plans",
                        "Tax-compliant corporate invoicing"
                    ].map((item) => (
                        <li key={item} className="flex items-center space-x-3 text-gray-700 font-medium">
                            <CheckCircle2 className="text-brand-goldenrod w-5 h-5" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
                <button className="btn-primary">Apply for B2B Account</button>
            </div>
            <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg" alt="Office 1" />
                <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=400" className="mt-8 rounded-2xl shadow-lg" alt="Office 2" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
