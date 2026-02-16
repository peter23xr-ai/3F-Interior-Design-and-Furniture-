"use client";
import { useState } from "react";
import Link from "next/link";
import { CreditCard, Truck, ShieldCheck, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function Checkout() {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNext = () => setStep(step + 1);

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(4);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/cart" className="inline-flex items-center text-gray-500 hover:text-brand-goldenrod mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Cart
        </Link>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s ? "bg-brand-goldenrod text-brand-charcoal" : "bg-gray-200 text-gray-400"}`}>
                {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
              </div>
              {s < 3 && <div className={`w-20 h-1 ${step > s ? "bg-brand-goldenrod" : "bg-gray-200"}`}></div>}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-brand-charcoal mb-6 flex items-center">
              <Truck className="w-6 h-6 mr-2 text-brand-goldenrod" />
              Shipping Information
            </h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" />
                <input type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" />
              <input type="text" placeholder="Delivery Address" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" />
                <input type="text" placeholder="State" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" />
              </div>
              <button type="button" onClick={handleNext} className="w-full btn-primary py-4 mt-6">Continue to Payment</button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-brand-charcoal mb-6 flex items-center">
              <CreditCard className="w-6 h-6 mr-2 text-brand-goldenrod" />
              Payment Method
            </h2>
            <div className="space-y-4">
              <label className="flex items-center p-4 border rounded-md cursor-pointer hover:border-brand-goldenrod transition-colors">
                <input type="radio" name="payment" className="w-4 h-4 text-brand-goldenrod focus:ring-brand-goldenrod" defaultChecked />
                <span className="ml-4 font-medium">Bank Transfer (XestCraft AI Verified)</span>
              </label>
              <label className="flex items-center p-4 border rounded-md cursor-pointer hover:border-brand-goldenrod transition-colors">
                <input type="radio" name="payment" className="w-4 h-4 text-brand-goldenrod focus:ring-brand-goldenrod" />
                <span className="ml-4 font-medium">Credit / Debit Card</span>
              </label>
              <button type="button" onClick={handleNext} className="w-full btn-primary py-4 mt-6">Review Order</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-brand-charcoal mb-6 flex items-center">
              <ShieldCheck className="w-6 h-6 mr-2 text-brand-goldenrod" />
              Review & Place Order
            </h2>
            <div className="bg-gray-50 p-4 rounded-md mb-6 space-y-2">
              <div className="flex justify-between font-medium">
                <span>Items Subtotal</span>
                <span>₦1,620,000</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Delivery Fee</span>
                <span>₦25,000</span>
              </div>
              <div className="flex justify-between text-xl font-bold border-t pt-2 mt-2">
                <span>Total Amount</span>
                <span>₦1,645,000</span>
              </div>
            </div>
            <button
              type="button"
              disabled={isProcessing}
              onClick={handlePlaceOrder}
              className="w-full btn-primary py-4 disabled:opacity-50"
            >
              {isProcessing ? "Processing..." : "Place Order Now"}
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="bg-white p-12 rounded-xl shadow-sm text-center">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold text-brand-charcoal mb-4">Order Successful!</h2>
            <p className="text-gray-500 mb-8">Your order #3F-89241 has been placed and is being processed by our manufacturing team.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/order-tracking" className="btn-primary">Track My Order</Link>
              <Link href="/shop" className="btn-outline">Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
