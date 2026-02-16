"use client";

export default function PrivacyPolicy() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-charcoal mb-4">Privacy Policy</h1>
        <p className="text-gray-500 mb-10">Last Updated: February 7, 2026</p>

        <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">1. Introduction</h2>
            <p>3F Interior Design & Furniture ("3F," "we," "us," or "our") is committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy explains how we collect, use, share, and protect your personal information when you interact with our services.</p>
            <p>We comply with the Nigeria Data Protection Regulation (NDPR) 2019 and other applicable data protection laws to safeguard your rights and ensure transparent data practices.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">2. Information We Collect</h2>
            <h3 className="font-bold text-brand-charcoal mt-4 mb-2">Information You Provide to Us:</h3>
            <ul className="list-disc pl-6 space-y-2">
                <li>Account Information: Name, email address, phone number, password, delivery address.</li>
                <li>Order Information: Product selections, customization specifications, measurements.</li>
                <li>Payment Information: Bank account details for transfers (we do not store full credit card details).</li>
                <li>Design Preferences: Photos of your space, style preferences, color choices.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Processing and fulfilling your furniture orders.</li>
                <li>Using XestCraft AI to provide personalized furniture recommendations.</li>
                <li>Generating 3D visualizations of your space.</li>
                <li>Complying with legal obligations under NDPR.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">4. WhatsApp Communications</h2>
            <p>We collect your phone number and message content when you communicate with us via our verified WhatsApp Business account. These messages are subject to end-to-end encryption.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">5. Your Rights Under NDPR</h2>
            <p>As a data subject under the Nigeria Data Protection Regulation, you have the right to access, rectification, erasure, and data portability of your personal information.</p>
          </section>

          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 mt-12">
            <h3 className="font-bold text-brand-charcoal mb-2">Contact Our Data Protection Officer</h3>
            <p className="text-sm">Email: privacy.3finterior@gmail.com</p>
            <p className="text-sm">Address: Shasha Lagos, Lagos, Nigeria</p>
          </div>
        </div>
      </div>
    </div>
  );
}
