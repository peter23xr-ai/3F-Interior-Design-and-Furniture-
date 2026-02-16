"use client";
import Link from "next/link";
import { User, Lock, ArrowRight, Github, Chrome } from "lucide-react";

export default function Login() {
  return (
    <div className="bg-white min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-brand-charcoal mb-2">Welcome Back</h1>
          <p className="text-gray-500">Sign in to access your designs and orders.</p>
        </div>

        <form className="space-y-6">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="email" placeholder="Email Address" className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" required />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="password" placeholder="Password" className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-goldenrod outline-none" required />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 cursor-pointer text-gray-500">
                <input type="checkbox" className="w-4 h-4 rounded text-brand-goldenrod focus:ring-brand-goldenrod" />
                <span>Remember me</span>
            </label>
            <Link href="#" className="text-brand-goldenrod font-bold hover:underline">Forgot password?</Link>
          </div>
          <button type="submit" className="w-full btn-primary py-4 flex items-center justify-center space-x-2">
            <span>Sign In</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-10">
            <div className="relative flex items-center justify-center mb-8">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
                <span className="relative px-4 bg-white text-gray-400 text-sm">Or continue with</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center space-x-2 py-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-all font-medium">
                    <Chrome className="w-5 h-5" />
                    <span>Google</span>
                </button>
                <button className="flex items-center justify-center space-x-2 py-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-all font-medium">
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                </button>
            </div>
        </div>

        <p className="mt-10 text-center text-gray-500">
            Don't have an account? <Link href="/register" className="text-brand-goldenrod font-bold hover:underline">Register Now</Link>
        </p>
      </div>
    </div>
  );
}
