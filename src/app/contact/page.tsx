"use client";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-brand-charcoal mb-6">Let's Connect</h1>
            <p className="text-xl text-gray-500 mb-12 leading-relaxed">
              Whether you're starting a new project or have questions about our modular furniture, our team is here to help.
            </p>

            <div className="space-y-8">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-brand-goldenrod/10 text-brand-goldenrod rounded-lg"><Mail /></div>
                    <div>
                        <h4 className="font-bold text-brand-charcoal">Email Us</h4>
                        <p className="text-gray-500">info@3finterior.com</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-brand-goldenrod/10 text-brand-goldenrod rounded-lg"><Phone /></div>
                    <div>
                        <h4 className="font-bold text-brand-charcoal">Call Us</h4>
                        <p className="text-gray-500">+234 800 3F-INTERIOR</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-brand-goldenrod/10 text-brand-goldenrod rounded-lg"><MapPin /></div>
                    <div>
                        <h4 className="font-bold text-brand-charcoal">Showroom</h4>
                        <p className="text-gray-500">Shasha Lagos, Lagos, Nigeria</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-brand-goldenrod/10 text-brand-goldenrod rounded-lg"><Clock /></div>
                    <div>
                        <h4 className="font-bold text-brand-charcoal">Working Hours</h4>
                        <p className="text-gray-500">Mon - Sat: 9:00 AM - 6:00 PM</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-charcoal mb-8">Send us a Message</h2>
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-brand-goldenrod" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-brand-goldenrod" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-brand-goldenrod" />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-brand-goldenrod">
                        <option>General Inquiry</option>
                        <option>Custom Project</option>
                        <option>B2B Collaboration</option>
                        <option>Career Opportunity</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                    <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-brand-goldenrod"></textarea>
                </div>
                <button type="submit" className="w-full btn-primary py-4 flex items-center justify-center gap-2">
                    <span>Send Message</span>
                    <Send className="w-5 h-5" />
                </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="h-96 bg-gray-200 w-full flex items-center justify-center">
          <div className="text-center">
              <MapPin className="w-12 h-12 text-brand-goldenrod mx-auto mb-2" />
              <p className="font-bold text-brand-charcoal uppercase tracking-widest">Interactive Map Placeholder</p>
          </div>
      </div>
    </div>
  );
}
