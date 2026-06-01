/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ARCHIVE_ENTRIES } from '../data';
import { ArchiveEntry } from '../types';
import { 
  Grid, 
  Layers, 
  SlidersHorizontal, 
  Eye, 
  ArrowUpRight, 
  X, 
  Check, 
  Expand, 
  Activity, 
  Cpu
} from 'lucide-react';

interface ArchiveViewProps {
  onSelectFeed: (url: string) => void;
}

export default function ArchiveView({ onSelectFeed }: ArchiveViewProps) {
  const [selectedGarment, setSelectedGarment] = useState<ArchiveEntry | null>(null);
  
  // Interactive Symmetry Tool State
  const [activeSymmetryImage, setActiveSymmetryImage] = useState<string>(ARCHIVE_ENTRIES[0].image);
  const [symmetryMode, setSymmetryMode] = useState<'none' | 'vertical' | 'horizontal' | 'quad'>('none');
  const [gridOverlay, setGridOverlay] = useState<boolean>(true);
  const [offsetValue, setOffsetValue] = useState<number>(50); // percentage

  const getSymmetryClass = () => {
    switch(symmetryMode) {
      case 'vertical': return 'scale-x-[-1]';
      case 'horizontal': return 'scale-y-[-1]';
      case 'quad': return 'scale-[-1]';
      default: return '';
    }
  };

  return (
    <div className="space-y-16">
      {/* Editorial Title Block */}
      <div className="border-b border-[#E0E0DE] pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#D4A373] block mb-2 uppercase font-semibold">
              ISSUE_01 // THE SYSTEMIC GRACE
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold text-[#1A1A1A] tracking-tight leading-none uppercase">
              The Archive
            </h2>
          </div>
          <div className="text-[11px] font-mono text-neutral-500 uppercase max-w-sm leading-relaxed border-l border-[#E0E0DE] pl-4 md:text-right md:border-l-0 md:border-r md:pr-4 md:pl-0">
            A systemic curation exploring tectonic structure, high tensile resistance, and delicate fluid drapes. 2024–2026.
          </div>
        </div>
      </div>

      {/* Grid Portfolio Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ARCHIVE_ENTRIES.map((garment, idx) => (
          <motion.div
            key={garment.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="group flex flex-col border border-[#E0E0DE] overflow-hidden bg-white hover:bg-[#F9F9F7] transition-all duration-300"
            id={`garment-card-${garment.id}`}
          >
            {/* Design Image Area */}
            <div className="relative pt-[125%] bg-neutral-100 overflow-hidden border-b border-[#E0E0DE]">
              <img
                src={garment.image}
                alt={garment.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-3 left-3 bg-white text-[#1A1A1A] text-[9px] font-mono tracking-widest px-2 py-0.5 border border-[#E0E0DE] uppercase font-bold">
                {garment.code}
              </div>
              <button
                onClick={() => setSelectedGarment(garment)}
                className="absolute bottom-3 right-3 bg-[#1A1A1A] hover:bg-[#D4A373] text-white p-2 border border-[#E0E0DE] transition-all hover:scale-105 flex items-center justify-center cursor-pointer"
                aria-label="Inspect garment specifications"
              >
                <Expand className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bottom Content Card */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display font-bold text-lg text-[#1A1A1A] group-hover:text-[#D4A373] transition-colors uppercase tracking-tight">
                    {garment.title}
                  </h3>
                  <span className="font-mono text-xs text-neutral-400">/{garment.year}</span>
                </div>
                <p className="text-xs text-neutral-600 font-serif mb-4 leading-relaxed">
                  {garment.subtitle}
                </p>
              </div>

              <div className="border-t border-[#E0E0DE] pt-4">
                <button
                  onClick={() => setSelectedGarment(garment)}
                  className="w-full text-left flex justify-between items-center text-[11px] font-mono tracking-wider text-[#1A1A1A] uppercase font-bold group-hover:text-[#D4A373] transition-colors cursor-pointer"
                >
                  <span>SPECIFICATIONS & METRICS</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Dynamic Mirror/Symmetry Sandbox Workspace */}
      <div className="border border-[#E0E0DE] bg-[#F9F9F7] p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Workspace Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <SlidersHorizontal className="w-4 h-4 text-[#D4A373]" />
                <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[#1A1A1A]">
                  DISRUPTIVE SYMMETRY LAB
                </h3>
              </div>
              <p className="text-xs text-neutral-600 font-serif mb-6 leading-relaxed">
                Manually alter and shatter high-fashion photography lines in real time. Choose coordinates/axes to inspect how deconstructed templates look under mechanical symmetry grids.
              </p>

              {/* Source Visual Selector */}
              <div className="space-y-3 mb-6">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block border-b border-[#E0E0DE] pb-1">
                  01. TARGET GARMENT
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {ARCHIVE_ENTRIES.map((entry) => (
                    <button
                      key={entry.id}
                      onClick={() => setActiveSymmetryImage(entry.image)}
                      className={`relative aspect-[3/4] border overflow-hidden transition-all ${
                        activeSymmetryImage === entry.image
                          ? 'border-[#D4A373] ring-1 ring-[#D4A373]'
                          : 'border-[#E0E0DE] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={entry.image} alt="Selector preview" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Symmetry Axis Multipliers */}
              <div className="space-y-3 mb-6">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block border-b border-[#E0E0DE] pb-1">
                  02. REFLECTION MATRIX
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'none', label: 'Off (Clean)' },
                    { id: 'vertical', label: 'X_AXIS (Mirror Vertical)' },
                    { id: 'horizontal', label: 'Y_AXIS (Mirror Horizontal)' },
                    { id: 'quad', label: 'XY_AXIS (Four Quad)' }
                  ].map((modeOption) => (
                    <button
                      key={modeOption.id}
                      onClick={() => setSymmetryMode(modeOption.id as any)}
                      className={`py-2 px-3 text-[10px] font-mono text-left border transition-all ${
                        symmetryMode === modeOption.id
                          ? 'bg-[#1A1A1A] text-[#D4A373] border-[#1A1A1A] font-semibold'
                          : 'bg-white hover:bg-[#F9F9F7] text-neutral-700 border-[#E0E0DE]'
                      }`}
                    >
                      {symmetryMode === modeOption.id && <Check className="w-3 h-3 inline mr-1 text-[#D4A373]" />}
                      {modeOption.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid Toggle and Offsets */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block border-b border-[#E0E0DE] pb-1">
                  03. SCAN ALIGNMENT
                </span>
                
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-mono text-neutral-600 uppercase">Draw Mechanical Grids</label>
                  <button
                    onClick={() => setGridOverlay(!gridOverlay)}
                    className={`w-9 h-5 border rounded-full transition-colors relative flex items-center p-0.5 ${
                      gridOverlay ? 'bg-[#1A1A1A] border-[#1A1A1A]' : 'bg-neutral-200 border-[#E0E0DE]'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                      gridOverlay ? 'translate-x-4' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-mono mb-1">
                    <span className="text-neutral-500">GRID FOCUS ANGLE</span>
                    <span className="text-[#1A1A1A] font-semibold">{offsetValue}°</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={offsetValue}
                    onChange={(e) => setOffsetValue(Number(e.target.value))}
                    className="w-full accent-[#D4A373] h-1 bg-[#E0E0DE] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Live Data Feed Action */}
            <div className="pt-4 border-t border-[#E0E0DE]">
              <button
                onClick={() => onSelectFeed(activeSymmetryImage)}
                className="w-full py-2.5 bg-transparent border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#D4A373] transition-all text-center text-xs font-mono uppercase tracking-wider font-bold cursor-pointer"
              >
                DEPLOY LAB FRAME TO RAW FEED
              </button>
            </div>
          </div>

          {/* Interactive Rendering Canvas Panel */}
          <div className="lg:col-span-7 flex flex-col justify-between border border-[#E0E0DE] bg-white relative overflow-hidden p-6 min-h-[380px] md:min-h-[480px]">
            {/* Top Stats Label */}
            <div className="flex justify-between items-center text-[9px] font-mono text-neutral-400 mb-4 z-10 select-none">
              <div className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-[#D4A373]" />
                <span>RENDER_ENGINE: ACTIVE</span>
              </div>
              <span>COORDS: X={offsetValue} // S_MODE={symmetryMode.toUpperCase()}</span>
            </div>

            {/* Split viewport canvas area */}
            <div className="relative flex-1 bg-neutral-900 border border-neutral-200 overflow-hidden flex items-center justify-center">
              
              {/* Outer grid alignment markers */}
              <div className="absolute inset-0 pointer-events-none z-10 grid grid-cols-4 grid-rows-4 opacity-[0.15]">
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-b border-dashed border-white"></div>
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-b border-dashed border-white"></div>
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-r border-b border-dashed border-white"></div>
                <div className="border-b border-dashed border-white"></div>
                <div className="border-r border-white"></div>
                <div className="border-r border-white"></div>
                <div className="border-r border-white"></div>
                <div></div>
              </div>

              {/* Dynamic canvas viewport split reflection rendering */}
              <div className="relative w-[300px] aspect-[3/4] overflow-hidden bg-neutral-900">
                {/* Visual rendering panel Left (Standard or Mirrored Based) */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={activeSymmetryImage}
                    alt="Left render"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-95"
                  />
                </div>

                {/* Visual rendering panel Right (Reflected Layer based on symmetryMode) */}
                {symmetryMode !== 'none' && (
                  <div 
                    className="absolute inset-y-0 right-0 overflow-hidden border-l border-white/50 shadow-2xl transition-all"
                    style={{ width: `${offsetValue}%` }}
                  >
                    <div className="absolute top-0 right-0 w-[300px] h-full">
                      <img
                        src={activeSymmetryImage}
                        alt="Mirror reflected render"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover grayscale brightness-95 transition-all ${getSymmetryClass()}`}
                      />
                    </div>
                  </div>
                )}

                {/* Laser scanline alignment marker */}
                {gridOverlay && (
                  <>
                    {/* Laser line moving across horizontal axes */}
                    <div 
                      className="absolute top-0 bottom-0 w-0.5 bg-[#D4A373] shadow-[0_0_8px_rgba(212,163,115,0.8)] z-10 transition-all pointer-events-none"
                      style={{ left: `${offsetValue}%` }}
                    />
                    
                    {/* Angle lines indicator overlay */}
                    <div 
                      className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center opacity-30"
                      style={{ transform: `rotate(${offsetValue}deg)` }}
                    >
                      <div className="w-full h-[1px] bg-[#D4A373]" />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Bottom metrics info bar */}
            <div className="mt-4 flex flex-col md:flex-row justify-between items-start md:items-center text-[10px] font-mono text-neutral-500">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-neutral-700" />
                SYSTEMIC MATRIX MODULATOR V_03 // READY
              </span>
              <span className="text-[9px] uppercase tracking-wider text-[#1A1A1A] bg-neutral-100 px-1.5 py-0.5 border border-[#E0E0DE]">
                AESTHETIC CRITIQUE: HIGHLY STABLE
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Full SPECS detailed Lightbox Modal overlay info */}
      <AnimatePresence>
        {selectedGarment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGarment(null)}
            className="fixed inset-0 bg-black/95 flex items-center justify-center p-4 z-50 overflow-y-auto"
            id="garment-spec-lightbox-overlay"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-black max-w-4xl w-full border border-black overflow-hidden grid grid-cols-1 md:grid-cols-2 relative"
            >
              {/* Image Inspect Panel */}
              <div className="relative aspect-square md:aspect-auto md:h-full bg-neutral-900 min-h-[400px]">
                <img
                  src={selectedGarment.image}
                  alt={selectedGarment.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover grayscale brightness-90 contrast-105"
                />
                
                {/* Visual diagnostic indicators */}
                <div className="absolute top-4 left-4 text-[9px] font-mono bg-black text-white px-3 py-1 uppercase tracking-widest border border-white/20">
                  {selectedGarment.code} // CALIBRATION_CHECK
                </div>

                <div className="absolute bottom-4 left-4 text-[9px] font-mono text-white/60">
                  REF_ID: {selectedGarment.id.toUpperCase()}_M09_24
                </div>
              </div>

              {/* Metadata Details Inspect panel (Brutalist print sheet mockup) */}
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start border-b border-[#E0E0DE] pb-4 mb-6">
                    <div>
                      <h4 className="font-display font-extrabold text-2xl uppercase tracking-tight text-[#1A1A1A]">
                        {selectedGarment.title}
                      </h4>
                      <p className="text-[10px] font-mono text-[#D4A373] mt-1 uppercase font-semibold">
                        Spec Sheet & Fabrication Log
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedGarment(null)}
                      className="p-1 hover:bg-[#F9F9F7] border border-transparent hover:border-[#E0E0DE] hover:text-[#D4A373] transition-all cursor-pointer"
                      aria-label="Close modal overlay"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Core Narrative / Manifesto of Piece */}
                  <div className="space-y-4 mb-8">
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                        01 / THEORETICAL FRAMEWORK
                      </span>
                      <p className="text-xs text-neutral-700 leading-relaxed font-serif">
                        {selectedGarment.description}
                      </p>
                    </div>

                    {/* Architectural Material Composition */}
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400 block mb-2">
                        02 / FABRICATION RECIPE (CONSTITUENT ELEMENTS)
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedGarment.materials.map((mat, i) => (
                          <span
                            key={i}
                            className="text-[9px] font-mono bg-[#F9F9F7] text-neutral-800 border border-[#E0E0DE] px-2 py-0.5 uppercase"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Camera Calibration specifications metrics */}
                    <div className="pt-2">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400 block mb-2">
                        03 / RECORDING ENVIRONMENT
                      </span>
                      <div className="grid grid-cols-3 gap-2 border-t border-b border-[#E0E0DE] py-3 mt-1 text-[10px] font-mono font-semibold">
                        <div>
                          <span className="text-neutral-400 block mb-0.5 font-normal">CAMERA</span>
                          <span className="text-[#1A1A1A] uppercase">{selectedGarment.specs.photographer.split(' ')[0]} G3</span>
                        </div>
                        <div>
                          <span className="text-neutral-400 block mb-0.5 font-normal">LOCATION</span>
                          <span className="text-[#1A1A1A] uppercase">{selectedGarment.specs.location}</span>
                        </div>
                        <div>
                          <span className="text-neutral-400 block mb-0.5 font-normal">SUBJECT</span>
                          <span className="text-[#1A1A1A] uppercase">{selectedGarment.specs.model}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action items inside print spec sheet */}
                <div className="space-y-2">
                  <div className="text-[9px] font-mono text-neutral-400 uppercase text-center">
                    ARCHIVE REPLICA SYSTEM V.01 // STRICTLY FOR EDITORIAL RECORD
                  </div>
                  <button
                    onClick={() => {
                      onSelectFeed(selectedGarment.image);
                      setSelectedGarment(null);
                    }}
                    className="w-full py-3 bg-[#1A1A1A] hover:bg-[#D4A373] hover:text-[#1A1A1A] text-white text-[11px] font-mono uppercase tracking-widest font-bold cursor-pointer transition-all"
                  >
                    DEPLOY METRICS MATRIX FRAME
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
