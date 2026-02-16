import React from 'react';
import { Sofa, Layout, Ruler, Palette, Truck, Settings } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: <Sofa className="w-10 h-10 text-goldenrod" />,
      title: "Custom Furniture Manufacturing",
      desc: "Modular, ergonomic, and space-saving furniture tailored to your specific measurements and lifestyle."
    },
    {
      icon: <Layout className="w-10 h-10 text-goldenrod" />,
      title: "Interior Design Consultancy",
      desc: "Comprehensive interior planning and visualization services for homes, offices, and co-working spaces."
    },
    {
      icon: <Ruler className="w-10 h-10 text-goldenrod" />,
      title: "Space Optimization",
      desc: "Leveraging XestCraft AI to analyze and optimize layouts for maximum functionality and traffic flow."
    },
    {
      icon: <Palette className="w-10 h-10 text-goldenrod" />,
      title: "Material & Color Selection",
      desc: "Expert guidance on choosing eco-friendly materials and color palettes that match your brand or personality."
    },
    {
      icon: <Truck className="w-10 h-10 text-goldenrod" />,
      title: "Turnkey Installation",
      desc: "Stress-free delivery and professional assembly of all furniture pieces by our expert craftsmen."
    },
    {
      icon: <Settings className="w-10 h-10 text-goldenrod" />,
      title: "Subscription Maintenance",
      desc: "Annual design check-ins, furniture upgrades, and modular expansion options for evolving spaces."
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-goldenrod">Our Services</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Blending technology and craftsmanship to deliver premium interior solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="p-8 bg-gray-900 rounded-2xl border border-gray-800 hover:border-goldenrod/50 transition-colors group">
              <div className="mb-6 transform group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-goldenrod rounded-3xl text-charcoal">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Ready to transform your space?</h2>
              <p className="text-lg opacity-90 mb-6">
                Book a consultation with our design experts and experience the 3F difference.
              </p>
              <button className="px-8 py-3 bg-charcoal text-white rounded-lg font-bold hover:bg-gray-800 transition-colors">
                Book Now
              </button>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"
                alt="Consultation"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
