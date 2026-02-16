"use client";

export default function RefundPolicy() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-brand-charcoal mb-4">Refund Policy</h1>
        <div className="prose text-gray-600 space-y-6">
            <p>Standard catalog items: 100% refund (minus shipping) within 14 days if unused.</p>
            <p>Custom furniture: Non-refundable once production begins.</p>
            <p>Design services: Non-refundable once rendered.</p>
        </div>
      </div>
    </div>
  );
}
