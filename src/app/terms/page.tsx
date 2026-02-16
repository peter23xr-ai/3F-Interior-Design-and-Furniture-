"use client";

export default function TermsOfService() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-charcoal mb-4">Terms of Service</h1>
        <p className="text-gray-500 mb-10">Last Updated: February 7, 2026</p>

        <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">1. Introduction & Agreement to Terms</h2>
            <p>By accessing our website, placing an order, or engaging our design services, you acknowledge that you have read, understood, and agree to be bound by these Terms and all applicable laws of the Federal Republic of Nigeria.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">2. Service Description</h2>
            <p>3F Interior Design & Furniture specializes in custom furniture manufacturing, interior design consultations, and AI-assisted planning tools (XestCraft AI).</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">3. Payment Methods</h2>
            <p>Direct Bank Transfer is our primary and preferred payment method. All digital store products require full payment upfront before delivery. Custom orders typically require a 50% deposit.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">4. Manufacturing & Delivery</h2>
            <p>Standard delivery timeline is 4-7 days after payment confirmation for digital store items. Custom furniture production takes 1-4 weeks.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">5. Returns & Refunds</h2>
            <p>Custom furniture made to your specifications is generally NOT returnable or refundable. Standard catalog items may be returned within 14 days if unused and in original condition.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-charcoal mb-4">6. Intellectual Property</h2>
            <p>3F retains ownership of all design concepts, sketches, and renderings created for you. You own the physical furniture delivered to you.</p>
          </section>

          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 mt-12">
            <h3 className="font-bold text-brand-charcoal mb-2">Legal Inquiries</h3>
            <p className="text-sm">Email: legal.3finterior@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
