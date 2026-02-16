"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { ArrowLeft, Box, Smartphone, Info } from "lucide-react";
import { Suspense } from "react";

function ARContent() {
  const searchParams = useSearchParams();
  const modelId = searchParams.get("model") || "3f-sofa-001";
  const ModelViewer = "model-viewer" as any;

  return (
    <div className="bg-brand-charcoal min-h-screen text-white flex flex-col">
      <Script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.3.0/model-viewer.min.js" />

      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-white/10 bg-brand-charcoal/80 backdrop-blur-md sticky top-0 z-50">
        <Link href="/xestcraft-ai" className="flex items-center text-gray-400 hover:text-brand-goldenrod transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Exit Viewer
        </Link>
        <div className="text-center">
            <h1 className="text-lg font-bold">AR Furniture Viewer</h1>
            <p className="text-xs text-gray-500">Model: {modelId}</p>
        </div>
        <button className="p-2 bg-brand-goldenrod text-brand-charcoal rounded-full">
            <Smartphone className="w-5 h-5" />
        </button>
      </div>

      {/* Viewer Area */}
      <div className="flex-grow flex items-center justify-center relative bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:40px_40px]">
        <ModelViewer
          src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
          ios-src=""
          poster="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800"
          alt="A 3D model of a sofa"
          shadow-intensity="1"
          camera-controls
          auto-rotate
          ar
          ar-modes="webxr scene-viewer quick-look"
          className="w-full h-[600px] md:h-[80vh] outline-none"
        >
            <button slot="ar-button" className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-brand-goldenrod text-brand-charcoal px-8 py-4 rounded-full font-bold shadow-2xl flex items-center space-x-2 animate-bounce">
                <Box className="w-6 h-6" />
                <span>PLACE IN YOUR ROOM</span>
            </button>
        </ModelViewer>

        {/* Info HUD */}
        <div className="absolute top-24 left-6 max-w-xs space-y-4">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl">
                <h3 className="font-bold mb-2 flex items-center text-brand-goldenrod">
                    <Info className="w-4 h-4 mr-2" />
                    How to use
                </h3>
                <ol className="text-sm text-gray-400 space-y-2 list-decimal ml-4">
                    <li>Grant camera permissions.</li>
                    <li>Scan your floor area.</li>
                    <li>Tap the screen to place the item.</li>
                    <li>Pinch to scale or rotate.</li>
                </ol>
            </div>
        </div>
      </div>

      {/* Footer / Controls */}
      <div className="p-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Change Material", "View Specs", "Add to Cart", "Share Layout"].map((label) => (
              <button key={label} className="py-3 px-4 bg-white/5 border border-white/10 rounded-xl hover:bg-brand-goldenrod/10 hover:border-brand-goldenrod transition-all text-sm font-medium">
                  {label}
              </button>
          ))}
      </div>
    </div>
  );
}

export default function ARViewer() {
    return (
        <Suspense fallback={<div className="bg-brand-charcoal min-h-screen flex items-center justify-center text-white">Loading Viewer...</div>}>
            <ARContent />
        </Suspense>
    )
}
