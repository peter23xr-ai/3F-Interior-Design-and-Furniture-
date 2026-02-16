"use client";
import { Calendar, MapPin, Video, ArrowRight, Clock } from "lucide-react";

export default function Events() {
  const events = [
    { title: "AI in Interior Design: 2026 Trends", date: "Feb 25, 2026", time: "2:00 PM WAT", type: "Webinar", img: "https://images.unsplash.com/photo-1558882224-cca162730a9a?auto=format&fit=crop&q=80&w=800" },
    { title: "3F Modular Workshop: Lagos Hub", date: "Mar 05, 2026", time: "10:00 AM WAT", type: "In-Person", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" },
    { title: "Smart Home Integration Masterclass", date: "Mar 12, 2026", time: "4:00 PM WAT", type: "Webinar", img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div>
                <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">Events & Webinars</h1>
                <p className="text-gray-500">Join our community and learn from the experts in smart design.</p>
            </div>
            <div className="flex space-x-2">
                <button className="px-6 py-2 rounded-full bg-brand-goldenrod text-brand-charcoal font-bold">Upcoming</button>
                <button className="px-6 py-2 rounded-full bg-gray-100 text-gray-500 font-bold hover:bg-gray-200 transition-colors">Past Events</button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((e, idx) => (
                <div key={idx} className="group bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                    <div className="relative h-48">
                        <img src={e.img} alt={e.title} className="w-full h-full object-cover" />
                        <span className="absolute top-4 left-4 px-3 py-1 bg-brand-charcoal text-white text-xs font-bold rounded-full">
                            {e.type}
                        </span>
                    </div>
                    <div className="p-8">
                        <div className="flex items-center text-brand-goldenrod text-sm font-bold mb-4">
                            <Calendar className="w-4 h-4 mr-2" />
                            {e.date}
                        </div>
                        <h3 className="text-xl font-bold text-brand-charcoal mb-6 group-hover:text-brand-goldenrod transition-colors">{e.title}</h3>
                        <div className="flex items-center text-gray-400 text-sm mb-8">
                            <Clock className="w-4 h-4 mr-2" />
                            {e.time}
                        </div>
                        <button className="w-full py-3 border-2 border-brand-charcoal rounded-xl font-bold flex items-center justify-center space-x-2 group-hover:bg-brand-charcoal group-hover:text-white transition-all">
                            <span>Register Now</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
