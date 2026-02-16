import React from 'react';
import { Calendar, RefreshCcw, ShieldCheck, Heart } from 'lucide-react';

export default function SubscriptionPlansPage() {
  const plans = [
    {
      title: "Design Check-In",
      price: "₦50,000",
      period: "/year",
      icon: <Calendar className="w-8 h-8 text-goldenrod" />,
      features: [
        "Quarterly Design Reviews",
        "Styling Updates",
        "Priority Service",
        "10% Store Discount"
      ]
    },
    {
      title: "Furniture Upgrade",
      price: "₦120,000",
      period: "/year",
      icon: <RefreshCcw className="w-8 h-8 text-goldenrod" />,
      features: [
        "Annual Furniture Swap Options",
        "Professional Refurbishment",
        "Free Delivery",
        "15% Store Discount"
      ]
    },
    {
      title: "Premium Care",
      price: "₦200,000",
      period: "/year",
      icon: <ShieldCheck className="w-8 h-8 text-goldenrod" />,
      features: [
        "All Upgrade Features",
        "Unlimited Consultations",
        "Dedicated Designer",
        "White-Glove Installation"
      ]
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Subscription & Maintenance</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Long-term care for your intelligent spaces. Keep your environment as dynamic as your life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {plans.map((plan, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 p-8 rounded-3xl flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-charcoal rounded-2xl border border-goldenrod/30">
                {plan.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-goldenrod">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8 text-gray-400">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-goldenrod" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-auto w-full py-3 bg-white text-charcoal rounded-xl font-bold hover:bg-goldenrod transition-colors">
                Subscribe Now
              </button>
            </div>
          ))}
        </div>

        <div className="bg-gray-800 rounded-3xl p-12 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-bold mb-6 text-goldenrod">Why Subscribe?</h2>
            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-bold mb-2">Adaptive Living</h4>
                <p className="text-gray-400">Your space should grow with you. Our plans make it easy to swap modular components as your family or business expands.</p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Sustainable Maintenance</h4>
                <p className="text-gray-400">We believe in longevity. Our maintenance plans ensure your premium pieces stay in pristine condition for decades.</p>
              </div>
            </div>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800')] bg-cover opacity-20 hidden md:block"></div>
        </div>
      </div>
    </div>
  );
}
