/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TabId } from '../types';
import { 
  Grid, 
  Layers, 
  Menu, 
  Info, 
  X, 
  HelpCircle,
  Activity,
  Sliders,
  Award
} from 'lucide-react';

interface NavigationProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  grainIntensity: 'none' | 'low' | 'medium' | 'high';
  setGrainIntensity: (intensity: 'none' | 'low' | 'medium' | 'high') => void;
  showBlueprintGrid: boolean;
  setShowBlueprintGrid: (show: boolean) => void;
}

export default function Navigation({
  activeTab,
  setActiveTab,
  grainIntensity,
  setGrainIntensity,
  showBlueprintGrid,
  setShowBlueprintGrid
}: NavigationProps) {

  return (
    <header className="border-b border-[#E0E0DE] bg-white sticky top-0 z-40 select-none">
      
      {/* Top micro-ticker bar (Simulating Screenshot 2 ticker lines) */}
      <div className="bg-[#1A1A1A] text-[#F4F4F2] h-7 overflow-hidden flex items-center relative select-none">
        <div className="flex animate-[marquee_40s_linear_infinite] whitespace-nowrap text-[9px] font-mono tracking-widest uppercase">
          {Array(8).fill(null).map((_, i) => (
            <span key={i} className="mx-6">
              MODE_BRUT Avant-Garde Curation // SYSTEMIC GRACE ISSUE_01 // GEOMETRIC BALANCE & LAYOUT // SILENT IVORY BACKDROP // RAW CONCRETE & WIRE TENSION // COORDS: 48.8566° N, 2.3522° E
            </span>
          ))}
        </div>
      </div>

      {/* Main Structural Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Brand identity logo */}
        <div 
          onClick={() => setActiveTab('archive')}
          className="cursor-pointer group flex flex-col items-center md:items-start select-none"
        >
          <div className="flex items-baseline gap-1">
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#1A1A1A] tracking-tighter uppercase leading-none group-hover:text-[#D4A373] transition-colors">
              MODE_BRUT
            </h1>
            <span className="text-[10px] font-mono text-[#D4A373] font-bold">AVANT_G.01</span>
          </div>
          <span className="text-[8px] font-mono tracking-widest text-neutral-400 uppercase mt-0.5">
            Architectural Fashion & Material Research Collective
          </span>
        </div>

        {/* Navigation Tabs switching - beautifully custom-styled */}
        <nav className="flex items-center flex-wrap gap-1 md:gap-2">
          {([
            { id: 'archive', label: 'THE ARCHIVE' },
            { id: 'collections', label: 'VISUAL CHAOS' },
            { id: 'editorial', label: 'THE NEW MINIMAL' }
          ] as { id: TabId; label: string }[]).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-3 md:px-5 text-[11px] font-mono uppercase tracking-[0.2em] font-medium transition-all relative cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#1A1A1A] text-[#D4A373] font-bold border border-[#1A1A1A] shadow-sm'
                  : 'bg-transparent text-neutral-500 hover:text-[#1A1A1A] hover:bg-[#F9F9F7] border border-transparent'
              }`}
            >
              {tab.label}
              
              {/* Highlight underline */}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 inset-x-2 h-0.5 bg-[#D4A373]" />
              )}
            </button>
          ))}
        </nav>

        {/* Global Blueprint guidelines and noise controllers */}
        <div className="flex items-center gap-3 bg-[#F9F9F7] p-1.5 border border-[#E0E0DE]">
          
          {/* Blueprint gridlines checkbox */}
          <button
            onClick={() => setShowBlueprintGrid(!showBlueprintGrid)}
            title="Toggle Draft Architect Gridlines"
            className={`p-1.5 border font-mono text-[9px] uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
              showBlueprintGrid 
                ? 'bg-[#1A1A1A] text-[#D4A373] border-[#1A1A1A] font-semibold' 
                : 'bg-white hover:bg-[#F9F9F7] text-neutral-700 border-[#E0E0DE]'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GRID</span>
          </button>

          {/* Paper noise settings */}
          <div className="flex items-center gap-1 md:gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-[8px] font-mono text-neutral-400 uppercase mr-1 hidden sm:inline">GRAIN:</span>
            {(['none', 'low', 'high'] as typeof grainIntensity[]).map((intensity) => (
              <button
                key={intensity}
                onClick={() => setGrainIntensity(intensity)}
                className={`px-1.5 py-0.5 text-[8px] font-mono uppercase border transition-all cursor-pointer ${
                  grainIntensity === intensity
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-white hover:bg-[#F9F9F7] text-[#1A1A1A] border-[#E0E0DE]'
                }`}
              >
                {intensity}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Styled animation helper css injected into site */}
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
    </header>
  );
}
