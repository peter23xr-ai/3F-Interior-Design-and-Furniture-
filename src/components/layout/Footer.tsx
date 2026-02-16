import Link from "next/link";
import { BRAND } from "@/lib/constants";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const sections = [
    {
      title: "Core Pages",
      links: [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Digital Store", href: "/shop" },
        { name: "XestCraft AI", href: "/xestcraft-ai" },
      ],
    },
    {
      title: "XestCraft AI Suite",
      links: [
        { name: "AI Room Planner", href: "/xestcraft-ai/room-planner" },
        { name: "AR Furniture Viewer", href: "/xestcraft-ai/ar-viewer" },
        { name: "Virtual Showroom", href: "/xestcraft-ai/virtual-showroom" },
        { name: "AI Design Dashboard", href: "/xestcraft-ai/design-dashboard" },
        { name: "Pricing & Plans", href: "/xestcraft-ai/pricing" },
      ],
    },
    {
      title: "Business & Client",
      links: [
        { name: "Portfolio", href: "/portfolio" },
        { name: "Book Consultation", href: "/book-consultation" },
        { name: "B2B Solutions", href: "/b2b-solutions" },
        { name: "Subscription Plans", href: "/subscription-plans" },
        { name: "Custom Furniture", href: "/custom-furniture-request" },
      ],
    },
    {
      title: "Support & Account",
      links: [
        { name: "Login / Register", href: "/login" },
        { name: "User Dashboard", href: "/account/dashboard" },
        { name: "Help Center / FAQ", href: "/help-center" },
        { name: "Contact Us", href: "/contact" },
        { name: "Live Chat", href: "/contact#chat" },
      ],
    },
    {
        title: "Content & Marketing",
        links: [
          { name: "Design Journal", href: "/blog" },
          { name: "Case Studies", href: "/case-studies" },
          { name: "Testimonials", href: "/testimonials" },
          { name: "Events / Webinars", href: "/events" },
          { name: "Smart Furniture App", href: "/smart-furniture-app" },
        ],
      },
    {
      title: "Legal",
      links: [
        { name: "Terms of Service", href: "/terms" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Cookies Policy", href: "/cookies" },
        { name: "Refund Policy", href: "/refund" },
        { name: "Security", href: "/security" },
      ],
    },
  ];

  return (
    <footer className="bg-brand-charcoal text-gray-300 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-bold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm hover:text-brand-goldenrod transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold text-brand-goldenrod mb-2">{BRAND.name}</h2>
            <p className="text-sm max-w-xs">{BRAND.tagline}. {BRAND.mission}</p>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-4">
            <div className="flex space-x-6">
              <Link href="#" className="hover:text-brand-goldenrod"><Facebook className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-brand-goldenrod"><Instagram className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-brand-goldenrod"><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-brand-goldenrod"><Linkedin className="w-5 h-5" /></Link>
            </div>
            <div className="text-sm flex flex-col items-center md:items-end space-y-1">
              <span className="flex items-center"><Phone className="w-4 h-4 mr-2" /> {BRAND.contact.phone}</span>
              <span className="flex items-center"><Mail className="w-4 h-4 mr-2" /> {BRAND.contact.email}</span>
              <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> {BRAND.contact.address}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved. Member of Nigerian Interior Design Association.</p>
        </div>
      </div>
    </footer>
  );
}
