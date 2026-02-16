"use client";
import Link from "next/link";
import { User, Mail, Lock, Phone, ArrowRight, ShieldCheck } from "lucide-react";

export default function Register() {
  return (
    <div className="bg-white min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-brand-charcoal mb-2">Join 3F Community</h1>
          <p className="text-gray-500">Start your smart interior journey today.</p>
        </div>

        <form className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="text" placeholder="Full Name" className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" required />
          </div>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="email" placeholder="Email Address" className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" required />
          </div>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="tel" placeholder="Phone Number" className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" required />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="password" placeholder="Create Password" className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" required />
          </div>
          <p className="text-xs text-gray-400 flex items-center">
            <ShieldCheck className="w-4 h-4 mr-1" />
            By registering, you agree to our Terms and NDPR Privacy Policy.
          </p>
          <button type="submit" className="w-full btn-primary py-4 mt-4 flex items-center justify-center space-x-2">
            <span>Create Account</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <p className="mt-10 text-center text-gray-500">
            Already have an account? <Link href="/login" className="text-brand-goldenrod font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
