"use client";
import { Calendar, Clock, Video, MapPin, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function BookConsultation() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {!submitted ? (
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            {/* Left Info Column */}
            <div className="md:w-1/3 bg-brand-charcoal text-white p-8 md:p-12">
              <h1 className="text-3xl font-bold mb-8 text-brand-goldenrod">Book a Consultation</h1>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <Video className="w-6 h-6 text-brand-goldenrod flex-shrink-0" />
                  <div>
                    <h3 className="font-bold">Virtual Discovery</h3>
                    <p className="text-sm text-gray-400">30-min Zoom session to discuss your vision.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-brand-goldenrod flex-shrink-0" />
                  <div>
                    <h3 className="font-bold">Site Visit</h3>
                    <p className="text-sm text-gray-400">In-person measurement and analysis.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle2 className="w-6 h-6 text-brand-goldenrod flex-shrink-0" />
                  <div>
                    <h3 className="font-bold">AI Preliminary Layout</h3>
                    <p className="text-sm text-gray-400">Receive a basic AI plan after the session.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="md:w-2/3 p-8 md:p-12">
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Consultation Type</label>
                  <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none transition-all">
                    <option>Virtual Consultation (Free)</option>
                    <option>Residential Site Visit (₦25,000)</option>
                    <option>Commercial Site Visit (₦50,000)</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Date</label>
                    <input type="date" className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Time</label>
                    <input type="time" className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Tell us about your space</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none transition-all"></textarea>
                </div>
                <button type="submit" className="w-full btn-primary py-4 rounded-xl shadow-lg shadow-brand-goldenrod/20 transition-all active:scale-95">
                  Confirm Booking
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="bg-white p-16 rounded-3xl shadow-xl text-center">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold text-brand-charcoal mb-4">Consultation Requested!</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Our design coordinator will contact you within 24 hours to confirm your appointment and provide the meeting link.
            </p>
            <button onClick={() => setSubmitted(false)} className="btn-outline">Back to Home</button>
          </div>
        )}
      </div>
    </div>
  );
}
