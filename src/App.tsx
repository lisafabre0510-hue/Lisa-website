/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TabId, RawFeedPhoto } from './types';
import { INITIAL_RAW_FEED } from './data';
import Navigation from './components/Navigation';
import ArchiveView from './components/ArchiveView';
import CollectionsView from './components/CollectionsView';
import EditorialView from './components/EditorialView';
import { 
  Heart, 
  MapPin, 
  Copyright, 
  RotateCcw, 
  Check, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('archive');
  const [grainIntensity, setGrainIntensity] = useState<'none' | 'low' | 'medium' | 'high'>('low');
  const [showBlueprintGrid, setShowBlueprintGrid] = useState<boolean>(true);
  
  // High-fidelity Raw Feed photos array state
  const [rawFeedPhotos, setRawFeedPhotos] = useState<RawFeedPhoto[]>(INITIAL_RAW_FEED);
  
  // Custom interactive notification overlay
  const [notification, setNotification] = useState<string | null>(null);

  // Trigger sound feedback visually
  const triggerAudioAcknowledge = () => {
    showNotification('SONIC_DRIVER: INJECTING CARRIER DETUNE OSCILLATORS');
  };

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleAddPhoto = (newPhoto: RawFeedPhoto) => {
    setRawFeedPhotos([newPhoto, ...rawFeedPhotos]);
    showNotification(`FEED_INJECT: "${newPhoto.title}" COMMITTED SUCCESSFULLY`);
  };

  const handleRemovePhoto = (id: string) => {
    setRawFeedPhotos(rawFeedPhotos.filter(photo => photo.id !== id));
    showNotification(`SYSTEM_SHIELD: DELETED SCRAP FRAME ${id.substring(0, 10).toUpperCase()}`);
  };

  // Cross-page picture linking flow (Creates dynamic HTML linkage to images!)
  const handleDeployToFeed = (imageUrl: string) => {
    const date = new Date();
    const mockTimestamp = `${date.toLocaleString('en-US', { month: 'short' }).toUpperCase()} ${date.getFullYear()} // ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;

    const sourceLabel = imageUrl.includes('AHlCC1Q') ? 'V_01 FRAME' : imageUrl.includes('XqTDDN0') ? 'V_02 FRAME' : imageUrl.includes('ADBb0uj') ? 'KÁII COVER' : 'SPEC_SHEET_CAPTURE';
    
    const linkedPhoto: RawFeedPhoto = {
      id: `deployed_cross_${Date.now()}`,
      url: imageUrl,
      title: `${sourceLabel} DYNAMIC LINK`,
      author: 'SYSTEM MATRIX INTEGRATOR',
      timestamp: mockTimestamp,
      isUserAdded: true
    };

    setRawFeedPhotos([linkedPhoto, ...rawFeedPhotos]);
    showNotification(`DEPLOY: Dynamic image link successfully routed to VISUAL CHAOS feed`);
    
    // Smooth transition route to collections tab
    setActiveTab('collections');
  };

  return (
    <div className="min-h-screen bg-[#F4F4F2] text-[#1A1A1A] font-sans relative flex flex-col justify-between border-8 border-white box-border">
      
      {/* Dynamic Guideline Blueprint Draft Grid - replicates Screenshot 1 lines overlay */}
      {showBlueprintGrid && (
        <div className="fixed inset-0 pointer-events-none z-30 select-none opacity-[0.08] grid grid-cols-6 md:grid-cols-12 h-screen w-screen">
          {Array(12).fill(null).map((_, i) => (
            <div key={i} className="border-r border-[#E0E0DE] h-full relative">
              <span className="absolute bottom-2 left-1 text-[8px] font-mono text-[#1A1A1A]/40">COL_0{i+1}</span>
            </div>
          ))}
        </div>
      )}

      {/* Dynamic grain paper noise filter index */}
      {grainIntensity !== 'none' && (
        <div 
          className="fixed inset-0 pointer-events-none z-50 grain-overlay"
          style={{ 
            opacity: grainIntensity === 'low' ? 0.045 : grainIntensity === 'medium' ? 0.08 : 0.12 
          }} 
        />
      )}

      {/* Main skeletal header navigation */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        grainIntensity={grainIntensity}
        setGrainIntensity={setGrainIntensity}
        showBlueprintGrid={showBlueprintGrid}
        setShowBlueprintGrid={setShowBlueprintGrid}
      />

      {/* Prime Body Content Area Wrapper */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex-grow w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'archive' && (
              <ArchiveView onSelectFeed={handleDeployToFeed} />
            )}

            {activeTab === 'collections' && (
              <CollectionsView
                rawFeedPhotos={rawFeedPhotos}
                onAddPhoto={handleAddPhoto}
                onRemovePhoto={handleRemovePhoto}
                onPlaySonic={triggerAudioAcknowledge}
              />
            )}

            {activeTab === 'editorial' && (
              <EditorialView onSelectFeed={handleDeployToFeed} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Floating System Notification System */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 30, x: '-50%' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1A1A1A] text-white px-5 py-3 border border-[#E0E0DE]/20 z-50 text-[10px] font-mono tracking-wider uppercase flex items-center gap-3 shadow-2xl min-w-[280px]"
          >
            <div className="w-2 h-2 bg-[#D4A373] rounded-full animate-ping" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Absolute Professional Minimal Footer */}
      <footer className="border-t border-[#E0E0DE] bg-white py-12 mt-16 z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand col */}
          <div className="space-y-3">
            <div className="font-display font-light text-xl uppercase tracking-tighter">
              MODE_BRUT<span className="font-extrabold text-[#D4A373]">.</span>
            </div>
            <p className="text-[11px] text-neutral-500 font-mono leading-relaxed">
              AN EXPERIMENTAL FABRICATION AND CONCRETE RESEARCH CATALOGUE. PRESERVING PHYSICAL TEXTURES IN A SILENT WORLD.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
              <MapPin className="w-3 h-3 text-[#D4A373]" />
              <span>PARIS / MILAN / TOKYO</span>
            </div>
          </div>

          {/* Grid blueprint coordinates */}
          <div>
            <h5 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-[#E0E0DE] pb-1 mb-3">
              Core Calibration Indices
            </h5>
            <ul className="space-y-1.5 font-mono text-[10px] text-neutral-600">
              <li>STABILITY MATRIX: APPROVED</li>
              <li>TENSION RATIO: 1.618 (FIBONACCI)</li>
              <li>FABRIC SHEAR: RAW SILK OVERLAP</li>
              <li>CORE: SEAM_STITCH_EXPOSED</li>
            </ul>
          </div>

          {/* Collection catalog quicklinks mapping cross references */}
          <div>
            <h5 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-[#E0E0DE] pb-1 mb-3">
              Design Registries
            </h5>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-[#D4A373]/85">
              <div className="space-y-1">
                <button onClick={() => setActiveTab('archive')} className="hover:text-black transition-colors block text-left">V_01 ORIGIN</button>
                <button onClick={() => setActiveTab('archive')} className="hover:text-black transition-colors block text-left">V_02 TENSION</button>
                <button onClick={() => setActiveTab('archive')} className="hover:text-black transition-colors block text-left">DISRUPTIVE [X]</button>
              </div>
              <div className="space-y-1">
                <button onClick={() => setActiveTab('collections')} className="hover:text-black transition-colors block text-left">SONIC DRIFT</button>
                <button onClick={() => setActiveTab('collections')} className="hover:text-black transition-colors block text-left">FILM 35MM</button>
                <button onClick={() => setActiveTab('editorial')} className="hover:text-black transition-colors block text-left">THE MINIMAL</button>
              </div>
            </div>
          </div>

          {/* Copyright block & live layout metrics */}
          <div className="flex flex-col justify-between items-start md:items-end md:text-right">
            <span className="text-[10px] font-mono text-neutral-400 uppercase">
              VERSION R_01.2026 // OPEN CATALOGUE
            </span>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-mono text-neutral-600">
              <Copyright className="w-3.5 h-3.5 text-neutral-400" />
              <span>2024–2026 MODE_BRUT ARCHIVE.</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
