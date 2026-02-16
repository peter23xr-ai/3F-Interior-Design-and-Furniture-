"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, User, ShoppingCart, Sparkles } from "lucide-react";
import { BRAND } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [aiDropdownOpen, setAiDropdownOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Shop", href: "/shop" },
  ];

  const aiLinks = [
    { name: "AI Room Planner", href: "/xestcraft-ai/room-planner" },
    { name: "AR Viewer", href: "/xestcraft-ai/ar-viewer" },
    { name: "Virtual Showroom", href: "/xestcraft-ai/virtual-showroom" },
    { name: "Design Dashboard", href: "/xestcraft-ai/design-dashboard" },
    { name: "Pricing & Plans", href: "/xestcraft-ai/pricing" },
  ];

  const otherLinks = [
    { name: "Portfolio", href: "/portfolio" },
    { name: "B2B", href: "/b2b-solutions" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-brand-charcoal text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center space-x-2">
              <span className="text-2xl font-bold text-brand-goldenrod">3F</span>
              <span className="hidden md:block font-medium tracking-tight">Interior Design</span>
            </Link>
          </div>

          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-goldenrod transition-colors">
                  {link.name}
                </Link>
              ))}

              <div className="relative inline-block text-left">
                <button
                  onClick={() => setAiDropdownOpen(!aiDropdownOpen)}
                  className="flex items-center px-3 py-2 rounded-md text-sm font-medium bg-brand-goldenrod/10 text-brand-goldenrod hover:bg-brand-goldenrod/20 transition-all"
                >
                  <Sparkles className="w-4 h-4 mr-1" />
                  XestCraft AI
                  <ChevronDown className="w-4 h-4 ml-1" />
                </button>
                {aiDropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-brand-charcoal ring-1 ring-white/10 ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                      {aiLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="block px-4 py-2 text-sm text-white hover:bg-brand-goldenrod hover:text-brand-charcoal" onClick={() => setAiDropdownOpen(false)}>
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {otherLinks.map((link) => (
                <Link key={link.name} href={link.href} className="px-3 py-2 rounded-md text-sm font-medium hover:text-brand-goldenrod transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/cart" className="p-2 hover:text-brand-goldenrod transition-colors">
              <ShoppingCart className="w-6 h-6" />
            </Link>
            <Link href="/login" className="flex items-center space-x-1 border border-brand-goldenrod px-4 py-2 rounded-md text-sm font-medium text-brand-goldenrod hover:bg-brand-goldenrod hover:text-brand-charcoal transition-all">
              <User className="w-4 h-4" />
              <span>Login</span>
            </Link>
          </div>

          <div className="-mr-2 flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-brand-charcoal border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[...navLinks, ...otherLinks].map((link) => (
              <Link key={link.name} href={link.href} className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-brand-goldenrod">
                {link.name}
              </Link>
            ))}
            <div className="text-brand-goldenrod font-bold px-3 py-2">XestCraft AI</div>
            {aiLinks.map((link) => (
              <Link key={link.name} href={link.href} className="block px-6 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-brand-goldenrod">
                {link.name}
              </Link>
            ))}
            <div className="border-t border-white/10 my-2 pt-2 px-3 flex justify-between">
                <Link href="/cart" className="text-white">Cart</Link>
                <Link href="/login" className="text-brand-goldenrod">Login</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
