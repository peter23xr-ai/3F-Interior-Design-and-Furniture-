"use client";
import { Star, Quote, User } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    { name: "Segun Arinze", role: "Homeowner", text: "The AI room planner was a game changer. I could see exactly how my modular bed would fit before I paid a kobo.", rating: 5 },
    { name: "Fatima Yusuf", role: "Architect", text: "3F's attention to detail and ergonomic standards are world-class. Their B2B solutions helped us finish our office project ahead of schedule.", rating: 5 },
    { name: "Bayo Omoboriowo", role: "Creative Director", text: "As a photographer, I needed a space that inspired me. The custom desk they built is not just furniture, it's art.", rating: 5 },
    { name: "Emeka Okafor", role: "Tech Founder", text: "Modular furniture that actually looks premium. The space-saving features are genius for Lagos urban living.", rating: 4 },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">Real Stories, Real Impact</h1>
            <p className="text-gray-500 max-w-2xl mx-auto">Hear from the people who have transformed their spaces with 3F and XestCraft AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((r, i) => (
                <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col relative overflow-hidden">
                    <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-50 opacity-50" />
                    <div className="flex space-x-1 mb-6">
                        {[...Array(r.rating)].map((_, j) => (
                            <Star key={j} className="w-5 h-5 fill-brand-goldenrod text-brand-goldenrod" />
                        ))}
                    </div>
                    <p className="text-lg text-gray-700 italic mb-8 flex-grow">"{r.text}"</p>
                    <div className="flex items-center space-x-4 pt-6 border-t border-gray-50">
                        <div className="w-12 h-12 bg-brand-goldenrod/20 rounded-full flex items-center justify-center">
                            <User className="text-brand-goldenrod" />
                        </div>
                        <div>
                            <p className="font-bold text-brand-charcoal">{r.name}</p>
                            <p className="text-sm text-gray-400">{r.role}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
