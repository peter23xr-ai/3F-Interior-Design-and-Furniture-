"use client";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Layout, MapPin } from "lucide-react";

export default function Portfolio() {
  const projects = [
    { title: "Lekki Contemporary Villa", category: "Residential", location: "Lagos", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" },
    { title: "Tech Haven Workspace", category: "Commercial", location: "Victoria Island", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" },
    { title: "Maitama Executive Suite", category: "Hospitality", location: "Abuja", img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800" },
    { title: "Minimalist Loft", category: "Residential", location: "Ikoyi", img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=800" },
    { title: "Open Plan Startup Office", category: "Commercial", location: "Yaba", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800" },
    { title: "Luxury Penthouse", category: "Residential", location: "Eko Atlantic", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-6">Our Portfolio</h1>
          <p className="text-xl text-gray-500">
            A showcase of intelligent, functional, and beautiful spaces we've transformed across Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/5]">
              <Image
                src={project.img}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-100"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center text-brand-goldenrod text-xs font-bold uppercase tracking-widest mb-2">
                    <Layout className="w-4 h-4 mr-2" />
                    {project.category}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <div className="flex items-center text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    {project.location}
                </div>
                <button className="mt-6 flex items-center text-white font-bold group/btn">
                    View Project <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <h2 className="text-2xl font-bold text-brand-charcoal mb-8">Want your space featured here?</h2>
            <Link href="/book-consultation" className="btn-primary">Start Your Transformation</Link>
        </div>
      </div>
    </div>
  );
}
