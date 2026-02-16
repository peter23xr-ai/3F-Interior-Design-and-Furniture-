"use client";
import { useState } from "react";
import { Package, Truck, CheckCircle, Clock, MapPin, Search } from "lucide-react";

export default function OrderTracking() {
  const [orderId, setOrderId] = useState("");
  const [trackingData, setTrackingData] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock tracking data
    setTrackingData({
      id: orderId || "3F-89241",
      status: "Manufacturing",
      lastUpdate: "Today, 10:30 AM",
      location: "3F Manufacturing Hub, Lagos",
      steps: [
        { status: "Order Placed", date: "Feb 12, 2026", completed: true },
        { status: "Payment Verified", date: "Feb 13, 2026", completed: true },
        { status: "In Manufacturing", date: "Active", completed: true, active: true },
        { status: "Quality Assurance", date: "Estimated Feb 20", completed: false },
        { status: "Out for Delivery", date: "Estimated Feb 22", completed: false },
      ]
    });
  };

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-charcoal mb-4">Track Your Order</h1>
          <p className="text-gray-500">Enter your order ID to see real-time updates on your furniture journey.</p>
        </div>

        <form onSubmit={handleTrack} className="max-w-md mx-auto mb-16">
          <div className="relative">
            <input
              type="text"
              placeholder="Order ID (e.g. 3F-89241)"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none transition-all shadow-sm"
              required
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <button type="submit" className="absolute right-2 top-2 bottom-2 bg-brand-charcoal text-white px-6 rounded-lg font-bold hover:bg-black transition-colors">
              Track
            </button>
          </div>
        </form>

        {trackingData && (
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 pb-8 border-b">
              <div>
                <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Order ID</p>
                <h2 className="text-2xl font-bold text-brand-charcoal">{trackingData.id}</h2>
              </div>
              <div className="text-right md:text-right w-full md:w-auto">
                <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Status</p>
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-brand-goldenrod/10 text-brand-goldenrod font-bold">
                  <Clock className="w-4 h-4 mr-2" />
                  {trackingData.status}
                </span>
              </div>
            </div>

            <div className="space-y-12 relative">
              <div className="absolute left-6 top-0 bottom-0 w-1 bg-gray-200"></div>
              {trackingData.steps.map((step: any, idx: number) => (
                <div key={idx} className="relative flex items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${step.completed ? "bg-brand-goldenrod text-brand-charcoal" : "bg-white border-4 border-gray-200 text-gray-300"}`}>
                    {step.completed ? <CheckCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                  </div>
                  <div className="ml-8">
                    <h3 className={`text-lg font-bold ${step.active ? "text-brand-goldenrod" : step.completed ? "text-brand-charcoal" : "text-gray-400"}`}>
                      {step.status}
                    </h3>
                    <p className="text-sm text-gray-500">{step.date}</p>
                  </div>
                  {step.active && (
                    <div className="ml-auto hidden md:flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-lg border border-gray-200">
                      <MapPin className="w-4 h-4 mr-2 text-red-500" />
                      {trackingData.location}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
