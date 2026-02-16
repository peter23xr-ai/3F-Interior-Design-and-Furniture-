"use client";
import { useState } from "react";
import { Ruler, PencilLine, FileText, CheckCircle2, ArrowRight } from "lucide-react";

export default function CustomFurnitureRequest() {
  const [step, setStep] = useState(1);

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-charcoal py-20 text-white text-center">
        <h1 className="text-4xl font-bold mb-4">Custom Furniture Request</h1>
        <p className="text-gray-400">Have a specific design in mind? Let's build it together.</p>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-24">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
           {/* Steps Indicator */}
           <div className="flex justify-center mb-12">
               <div className="flex items-center space-x-4">
                  {[1, 2, 3].map((s) => (
                      <div key={s} className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= s ? "bg-brand-goldenrod text-brand-charcoal" : "bg-gray-100 text-gray-400"}`}>{s}</div>
                          {s < 3 && <div className={`w-12 h-0.5 ${step > s ? "bg-brand-goldenrod" : "bg-gray-100"}`}></div>}
                      </div>
                  ))}
               </div>
           </div>

           {step === 1 && (
               <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center">
                      <Ruler className="w-12 h-12 text-brand-goldenrod mx-auto mb-4" />
                      <h2 className="text-2xl font-bold">The Basics</h2>
                      <p className="text-gray-500">What type of furniture are we creating?</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {["Wardrobe", "Cabinet", "Bed", "Table", "Sofa", "Desk", "Shelving", "Other"].map((item) => (
                          <button key={item} className="p-4 border-2 border-gray-50 rounded-2xl hover:border-brand-goldenrod hover:bg-brand-goldenrod/5 transition-all font-medium">
                              {item}
                          </button>
                      ))}
                  </div>
                  <div className="pt-8 flex justify-center">
                      <button onClick={() => setStep(2)} className="btn-primary flex items-center">
                        Next Step <ArrowRight className="ml-2 w-5 h-5" />
                      </button>
                  </div>
               </div>
           )}

           {step === 2 && (
               <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center">
                      <PencilLine className="w-12 h-12 text-brand-goldenrod mx-auto mb-4" />
                      <h2 className="text-2xl font-bold">Specifications</h2>
                      <p className="text-gray-500">Provide measurements and material preferences.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <input type="text" placeholder="Approx. Width (cm)" className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none" />
                      <input type="text" placeholder="Approx. Height (cm)" className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none" />
                      <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none">
                          <option>Material: Solid Oak</option>
                          <option>Material: MDF / Lacquer</option>
                          <option>Material: Metal & Glass</option>
                          <option>Not Sure (Let AI decide)</option>
                      </select>
                      <input type="color" className="w-full h-12 p-1 rounded-xl border-2 border-gray-100 cursor-pointer" title="Color Preference" />
                  </div>
                  <textarea rows={4} placeholder="Any other details? (e.g. storage needs, specific style)" className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-goldenrod outline-none"></textarea>
                  <div className="pt-8 flex justify-between">
                      <button onClick={() => setStep(1)} className="text-gray-400 font-bold hover:text-brand-charcoal">Back</button>
                      <button onClick={() => setStep(3)} className="btn-primary flex items-center">
                        Generate Quote <ArrowRight className="ml-2 w-5 h-5" />
                      </button>
                  </div>
               </div>
           )}

           {step === 3 && (
               <div className="text-center space-y-8 animate-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-brand-goldenrod/20 text-brand-goldenrod rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h2 className="text-3xl font-bold">Request Submitted!</h2>
                  <p className="text-gray-600 max-w-md mx-auto">
                    XestCraft AI is now generating your technical drawings and cost estimate. You will receive a notification in your dashboard within 2 hours.
                  </p>
                  <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
                      <button onClick={() => setStep(1)} className="btn-primary">New Request</button>
                      <button className="btn-outline">Go to Dashboard</button>
                  </div>
               </div>
           )}
        </div>
      </div>
    </div>
  );
}
