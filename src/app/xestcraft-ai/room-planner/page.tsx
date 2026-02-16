"use client";
import { useState } from "react";
import { Layout, Plus, Trash2, Save, Play, Info, Box } from "lucide-react";

export default function RoomPlanner() {
  const [roomType, setRoomType] = useState("Living Room");
  const [dimensions, setDimensions] = useState({ width: 5, height: 4 });

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <h1 className="text-xl font-bold text-brand-charcoal">AI Room Planner</h1>
          <div className="h-6 w-px bg-gray-200"></div>
          <div className="flex items-center space-x-4 text-sm font-medium text-gray-500">
            <span>Project: Modern Living</span>
            <span className="text-gray-300">/</span>
            <span>Last saved 2 mins ago</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors">
            <Save className="w-4 h-4" />
            <span>Save Design</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-brand-goldenrod text-brand-charcoal rounded-md font-bold hover:bg-brand-amber transition-colors">
            <Play className="w-4 h-4" />
            <span>Generate Layout</span>
          </button>
        </div>
      </div>

      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar Controls */}
        <aside className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
          <section className="mb-8">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Room Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Room Type</label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:ring-2 focus:ring-brand-goldenrod"
                >
                  <option>Living Room</option>
                  <option>Bedroom</option>
                  <option>Office</option>
                  <option>Kitchen</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Width (m)</label>
                  <input type="number" value={dimensions.width} onChange={(e) => setDimensions({...dimensions, width: Number(e.target.value)})} className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:ring-2 focus:ring-brand-goldenrod" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Length (m)</label>
                  <input type="number" value={dimensions.height} onChange={(e) => setDimensions({...dimensions, height: Number(e.target.value)})} className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:ring-2 focus:ring-brand-goldenrod" />
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Furniture Library</h3>
            <div className="grid grid-cols-2 gap-3">
              {["Sofa", "Chair", "Table", "Rug", "Plant", "Cabinet"].map((item) => (
                <button key={item} className="p-4 border border-gray-100 rounded-xl hover:border-brand-goldenrod hover:bg-brand-goldenrod/5 transition-all text-center group">
                  <div className="w-10 h-10 bg-gray-50 rounded-lg mx-auto mb-2 flex items-center justify-center group-hover:bg-brand-goldenrod/20 transition-colors">
                    <Plus className="w-6 h-6 text-gray-400 group-hover:text-brand-goldenrod" />
                  </div>
                  <span className="text-sm font-medium text-gray-600">{item}</span>
                </button>
              ))}
            </div>
          </section>

          <div className="bg-brand-charcoal text-white p-6 rounded-2xl relative overflow-hidden">
             <div className="relative z-10">
                <h4 className="font-bold mb-2 flex items-center">
                    <Info className="w-4 h-4 mr-2" />
                    AI Tip
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                    Based on your room dimensions, we recommend a modular sofa layout for optimal traffic flow.
                </p>
             </div>
             <div className="absolute top-0 right-0 opacity-20 transform translate-x-4 -translate-y-4">
                <Layout className="w-24 h-24" />
             </div>
          </div>
        </aside>

        {/* Canvas Area */}
        <main className="flex-grow bg-gray-200 relative overflow-hidden flex items-center justify-center p-12">
           {/* Grid Pattern */}
           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#121212 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

           {/* Room Representation */}
           <div
            className="bg-white shadow-2xl rounded-sm relative transition-all duration-500"
            style={{ width: `${dimensions.width * 80}px`, height: `${dimensions.height * 80}px` }}
           >
              <div className="absolute inset-0 border-[20px] border-brand-charcoal/5 pointer-events-none"></div>
              <div className="absolute top-4 left-4 text-xs font-bold text-gray-300">CANVAS VIEW (TOP-DOWN)</div>

              {/* Mock Furniture Piece */}
              <div className="absolute top-1/4 left-1/4 w-32 h-16 bg-brand-goldenrod/20 border-2 border-brand-goldenrod rounded flex items-center justify-center text-brand-goldenrod font-bold text-xs cursor-move hover:bg-brand-goldenrod/30 transition-colors">
                MODULAR SOFA
              </div>
           </div>

           {/* Perspective Controls */}
           <div className="absolute bottom-8 right-8 flex space-y-2 flex-col">
              <button className="p-3 bg-white shadow-lg rounded-full hover:bg-gray-50 transition-colors">
                <Layout className="w-5 h-5" />
              </button>
              <button className="p-3 bg-white shadow-lg rounded-full hover:bg-gray-50 transition-colors">
                <Box className="w-5 h-5" />
              </button>
           </div>
        </main>
      </div>
    </div>
  );
}
