import React from 'react';
import { Check, Zap, Crown, Building2 } from 'lucide-react';

export default function AIPricingPage() {
  const plans = [
    {
      name: "Basic",
      icon: <Zap className="w-6 h-6 text-gray-400" />,
      price: "Free",
      desc: "Perfect for exploring design possibilities.",
      features: [
        "AI Room Visualization",
        "Standard Furniture Catalog",
        "1 AI Project Slot",
        "Community Support"
      ]
    },
    {
      name: "Pro",
      icon: <Crown className="w-6 h-6 text-goldenrod" />,
      price: "₦15,000",
      period: "/month",
      popular: true,
      desc: "For homeowners planning a complete transformation.",
      features: [
        "Unlimited AI Projects",
        "Photorealistic 3D Renders",
        "AR Placement Tool",
        "Custom Material Matching",
        "Priority Support"
      ]
    },
    {
      name: "Business",
      icon: <Building2 className="w-6 h-6 text-blue-400" />,
      price: "Custom",
      desc: "Tailored solutions for developers and designers.",
      features: [
        "White-label AI Dashboard",
        "B2B Bulk Pricing",
        "Advanced Analytics",
        "API Access",
        "Dedicated Account Manager"
      ]
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">XestCraft AI Plans</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the right level of intelligence for your design journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`p-8 rounded-3xl border ${plan.popular ? 'border-goldenrod bg-gray-900' : 'border-gray-800 bg-black'} relative`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-goldenrod text-charcoal text-sm font-bold rounded-full">
                  MOST POPULAR
                </span>
              )}
              <div className="mb-6">{plan.icon}</div>
              <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-gray-400">{plan.period}</span>}
              </div>
              <p className="text-gray-400 text-sm mb-8">{plan.desc}</p>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <Check className="w-5 h-5 text-goldenrod" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-colors ${
                plan.popular ? 'bg-goldenrod text-charcoal hover:bg-yellow-500' : 'bg-white text-charcoal hover:bg-gray-200'
              }`}>
                {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
