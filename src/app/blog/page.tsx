"use client";
import Image from "next/image";
import Link from "next/link";
import { Clock, User, ChevronRight } from "lucide-react";

export default function Blog() {
  const posts = [
    { title: "The Future of Smart Furniture in Urban Spaces", author: "Dr. Aisha Bello", date: "Feb 10, 2026", img: "https://images.unsplash.com/photo-1558882224-cca162730a9a?auto=format&fit=crop&q=80&w=800" },
    { title: "Maximizing Small Apartments: A Guide", author: "Chinelo Obi", date: "Feb 05, 2026", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800" },
    { title: "Sustainable Materials for African Homes", author: "Engr. Tayo Adenuga", date: "Jan 28, 2026", img: "https://images.unsplash.com/photo-1542601906970-22197f29819a?auto=format&fit=crop&q=80&w=800" },
    { title: "Ergonomics in the Remote Work Era", author: "Grace Ene", date: "Jan 15, 2026", img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-charcoal py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Design Journal</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">Insights, trends, and stories from the intersection of technology and interior design.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {posts.map((post, idx) => (
                <article key={idx} className="group cursor-pointer">
                    <div className="relative h-80 rounded-3xl overflow-hidden mb-6">
                        <Image src={post.img} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                        <span className="flex items-center"><User className="w-4 h-4 mr-1 text-brand-goldenrod" /> {post.author}</span>
                        <span className="flex items-center"><Clock className="w-4 h-4 mr-1 text-brand-goldenrod" /> {post.date}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-brand-charcoal mb-4 group-hover:text-brand-goldenrod transition-colors">{post.title}</h2>
                    <p className="text-gray-500 mb-6 line-clamp-2">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                    </p>
                    <Link href="#" className="flex items-center text-brand-charcoal font-bold group/link">
                        Read Story <ChevronRight className="ml-1 w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                </article>
            ))}
        </div>

        <div className="mt-20 pt-16 border-t border-gray-100 text-center">
            <button className="btn-outline">Load More Articles</button>
        </div>
      </div>
    </div>
  );
}
