import React from 'react';
import { Shield, Target, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About 3F Interior</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Form. Function. Freedom. We are redefining modern living through intelligent design and sustainable craftsmanship.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-goldenrod">Our Story</h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              3F Interior Design & Furniture was born from a vision to transform how urban dwellers interact with their spaces.
              In an era of compact living and dynamic lifestyles, we saw the need for furniture that doesn't just fill a room,
              but enhances it.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Founded in Lagos, we blend African craftsmanship with cutting-edge AI technology to create
              multifunctional, ergonomic solutions that prioritize your well-being and productivity.
            </p>
          </div>
          <div className="relative h-96 bg-gray-800 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000"
              alt="Our Workshop"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-24">
          {[
            { icon: <Target className="w-8 h-8 text-goldenrod" />, title: "Innovation", desc: "Pushing the boundaries of design and functionality." },
            { icon: <Shield className="w-8 h-8 text-goldenrod" />, title: "Quality", desc: "Premium craftsmanship using sustainable materials." },
            { icon: <Users className="w-8 h-8 text-goldenrod" />, title: "Human-Centered", desc: "Personalized solutions for modern lifestyles." },
            { icon: <Award className="w-8 h-8 text-goldenrod" />, title: "Excellence", desc: "Committed to the highest standards of interior design." },
          ].map((item, i) => (
            <div key={i} className="p-6 bg-gray-900 rounded-xl border border-gray-800">
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 rounded-3xl p-12 text-center border border-goldenrod/20">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-2xl text-goldenrod italic max-w-4xl mx-auto">
            "To transform spaces into intelligent, beautiful, and functional environments that enhance living, working, and well-being, one innovative furniture piece at a time."
          </p>
        </div>
      </div>
    </div>
  );
}
