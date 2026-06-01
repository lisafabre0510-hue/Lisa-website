/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COLLECTION_ITEMS } from '../data';
import { CollectionItem, RawFeedPhoto } from '../types';
import { 
  Camera, 
  Upload, 
  Play, 
  Trash2, 
  Sparkles, 
  Grid, 
  Layers, 
  ChevronRight, 
  HelpCircle,
  Clock,
  Heart,
  Plus
} from 'lucide-react';
import AudioEngine from './AudioEngine';

interface CollectionsViewProps {
  rawFeedPhotos: RawFeedPhoto[];
  onAddPhoto: (photo: RawFeedPhoto) => void;
  onRemovePhoto: (id: string) => void;
  onPlaySonic: () => void;
}

export default function CollectionsView({ 
  rawFeedPhotos, 
  onAddPhoto, 
  onRemovePhoto,
  onPlaySonic
}: CollectionsViewProps) {
  
  const [activeSonicOpen, setActiveSonicOpen] = useState(false);
  
  // Local states for custom feed submission
  const [customTitle, setCustomTitle] = useState('');
  const [customAuthor, setCustomAuthor] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [likedPhotoIds, setLikedPhotoIds] = useState<string[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // File picker handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const localUrl = URL.createObjectURL(file);
      setUploadedUrl(localUrl);
    }
  };

  // Pre-curated avant-garde mock submission templates (to let users instantly test the high-fashion visual feed!)
  const PRESET_MOCK_PHOTOS = [
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHlCC1Q6YqeTR4NdEIuKTFftN4BGa0hM31b0NowREwpA00NdKYne8Tc-HWQ_WSVvt3KvqyrgRkz76p3QN7Ee7QLltF0oyMpOQfIdhHylBTDRHEAp2Da9aCSBP_93Ea8FPJpZJO5lpYvVojJoH-Fkn5v7w3R0ZzpUCDbiKV5NB-hfOkNWtKt5gCRFUKlCOJHSkopFDHs_IkjoSRw6rGkX5kslR_H1iY66Gq9ePbBdEeYMofNJCT9DGA9PPX97pzrfPtU7dNt4ca6fA',
      title: 'TACTILE SILK WAVE',
      author: 'Backstage Paris'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK-CbL8SkvIkArpJzdDbFSuhWXEcwMrepIpm2qqGrbelKk5kqgZNMS4VBQ9ZZkchUcBD2MEJgjPZBa_N87Hyk5xAX74CHVm17Uzl9VyMSgp079VO4GUl9UhWMIq8v44o7kaDIY8w04Xnn1xw0YnXzbRCQxYxpP46eQuYIMCn2uxinBSOrg4wmAWMREfqakAORsDytD8J2yf7iLx4Cig_zaRh6DlxYWHgo3OnCU4eunJcGRiJnvVNZcxtJQSfJv_cnR-OkNBtqkBOw',
      title: 'SHATTERED EPOULET',
      author: 'Milano Runway'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida/ADBb0ujYtFku9dE10C_vyO_4N6lXbGnnfYq07WpR2sqbg7aUjHM_2UG7NmJLF7qg0PAn1_XbAzCU0ejBXZRq_LRv5GunzIuOwfSpCmVzWa1blLxVevTfulhmwXQPAyNuHocD_LZbS4NImys0KqcD_RGgVYq4fcDbR4N8H3pa1MEDKFnv1wCjO0heBMFj3Ig8Vcbp1bzjXkWK8hVfH4TB7JmzcrL_pJ8JF2dYrgB2iraCM_dqiQGZ0UcGqXje-68JCgQm6FDisYr7_Se9BA',
      title: 'NEON TEAR GLOW',
      author: 'Tokyo Underground'
    }
  ];

  const triggerPreset = (preset: typeof PRESET_MOCK_PHOTOS[0]) => {
    setUploadedUrl(preset.url);
    if (!customTitle) setCustomTitle(preset.title);
    if (!customAuthor) setCustomAuthor(preset.author);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedUrl) return;

    const date = new Date();
    const formattedDate = `${date.toLocaleString('en-US', { month: 'short' }).toUpperCase()} ${date.getFullYear()} // ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;

    const newPhoto: RawFeedPhoto = {
      id: `user_photo_${Date.now()}`,
      url: uploadedUrl,
      title: (customTitle || 'UNTITLED SCRAPBOOK').toUpperCase(),
      author: customAuthor || 'Avant-Garde Anonymous',
      timestamp: formattedDate,
      isUserAdded: true
    };

    onAddPhoto(newPhoto);
    
    // Reset submission state
    setCustomTitle('');
    setCustomAuthor('');
    setUploadedUrl(null);
    setIsSubmitOpen(false);
  };

  const toggleLike = (id: string) => {
    if (likedPhotoIds.includes(id)) {
      setLikedPhotoIds(likedPhotoIds.filter(pId => pId !== id));
    } else {
      setLikedPhotoIds([...likedPhotoIds, id]);
    }
  };

  return (
    <div className="space-y-16">
      
      {/* Editorial Title Block */}
      <div className="border-b border-[#E0E0DE] pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#D4A373] block mb-2 uppercase font-semibold">
              GRID EXCAVATION // VOL. 02
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold text-[#1A1A1A] tracking-tight leading-none uppercase">
              Visual Chaos
            </h2>
          </div>
          <div className="text-[11px] font-mono text-neutral-500 uppercase max-w-sm leading-relaxed border-l border-[#E0E0DE] pl-4 md:text-right md:border-l-0 md:border-r md:pr-4 md:pl-0">
            A brutalist juxtaposition of high-frequency noise, deconstruction, ceremony, and spontaneous live feed captures.
          </div>
        </div>
      </div>

      {/* Narrative Editorial Columns matching Screenshot 2 layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left curated editorial items List (Col span 7) */}
        <div className="lg:col-span-7 space-y-8">
          {COLLECTION_ITEMS.map((item) => (
            <div 
              key={item.id}
              className={`p-6 border border-[#E0E0DE] bg-white flex flex-col md:flex-row gap-6 relative transition-all hover:bg-[#F9F9F7] duration-300`}
              id={`collection-feature-${item.id}`}
            >
              {/* Material photo area with specific multi-blending properties if provided */}
              <div className="w-full md:w-2/5 aspect-[4/3] bg-neutral-100 overflow-hidden border border-[#E0E0DE] relative">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover grayscale brightness-95 ${
                    item.id === 'sonic' ? 'blend-multiply contrast-125' : ''
                  }`}
                />
                
                {/* Visual grid border overlays for brutalist aesthetic */}
                {item.hasOverlayBorder && (
                  <div className="absolute inset-2 border border-[#E0E0DE]/60 pointer-events-none" />
                )}
              </div>

              {/* Text Description and action */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#D4A373] tracking-wider block mb-1 font-semibold">
                    {item.category}
                  </span>
                  <h3 className="font-display font-extrabold text-xl text-[#1A1A1A] uppercase tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-600 font-serif leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {item.id === 'sonic' ? (
                    <button
                      onClick={() => {
                        setActiveSonicOpen(!activeSonicOpen);
                        onPlaySonic();
                      }}
                      className="py-1.5 px-3 bg-[#1A1A1A] hover:bg-[#D4A373] hover:text-[#1A1A1A] text-white text-[10px] font-mono uppercase tracking-widest border border-transparent flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{activeSonicOpen ? 'MODULATE SIGNAL' : 'ACTIVATE SOUND'}</span>
                    </button>
                  ) : (
                    <div className="text-[10px] font-mono text-[#1A1A1A] hover:text-[#D4A373] uppercase border-b border-[#E0E0DE] hover:border-[#D4A373] font-bold tracking-widest pb-0.5 transition-colors cursor-pointer">
                      {item.linkText} ↗
                    </div>
                  )}
                  <span className="text-[10px] font-mono text-neutral-400">{item.numberCode}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Interactive Synthesizer integration drawer/box if user tapped Play waveform */}
          <AnimatePresence>
            {activeSonicOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-2">
                  <AudioEngine />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right side static editorial items & raw submission panel (Col span 5) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Submission trigger box */}
          <div className="border border-[#E0E0DE] bg-[#1A1A1A] text-white p-6 relative">
            <div className="absolute top-3 right-3 text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              Live Feed
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <Camera className="w-5 h-5 text-[#D4A373]" />
              <h3 className="font-mono text-xs uppercase tracking-widest font-bold">
                Raw Feed: Live Mood Board
              </h3>
            </div>

            <p className="text-xs text-neutral-300 font-serif mb-6 leading-relaxed">
              We curate a live, high-contrast street visual feed. Submit a local design reference, fabric snapshot, or raw architectural geometry to join the live catalog.
            </p>

            <button
              onClick={() => setIsSubmitOpen(!isSubmitOpen)}
              className="w-full py-3 bg-white text-[#1A1A1A] hover:bg-[#D4A373] hover:text-[#1A1A1A] text-center text-xs font-mono uppercase tracking-widest font-bold border border-transparent transition-colors cursor-pointer"
            >
              {isSubmitOpen ? 'DISMISS LOADER [-]' : 'SUBMIT DIRECT FRAME [+]'}
            </button>

            {/* Submission Input Form drawer */}
            <AnimatePresence>
              {isSubmitOpen && (
                <motion.form
                  onSubmit={handlePublish}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 border-t border-neutral-800 pt-6 space-y-4 overflow-hidden"
                >
                  {/* File Uploader / Drop box */}
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border border-dashed border-neutral-700 bg-neutral-900 hover:bg-neutral-800 transition-colors p-5 text-center cursor-pointer flex flex-col items-center justify-center gap-2 relative min-h-[140px]"
                  >
                    {uploadedUrl ? (
                      <div className="absolute inset-0">
                        <img src={uploadedUrl} alt="Upload preview" className="w-full h-full object-cover grayscale opacity-40" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="bg-black/80 px-2 py-1 text-[9px] font-mono uppercase border border-neutral-700">Change Photo Frame</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-5 h-5 text-neutral-500" />
                        <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                          DRAGGABLE FIELD / CHOOSE LOCAL FILE
                        </div>
                        <span className="text-[8px] font-mono text-neutral-600 block">PNG, JPG, WEBP (SVG APPROVED)</span>
                      </>
                    )}
                    
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>

                  {/* Preloaded Preset Quick Triggers to easily test */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-neutral-500 uppercase block">OR CHOOSE AN AVANT-GARDE SCRAP:</span>
                    <div className="grid grid-cols-3 gap-1">
                      {PRESET_MOCK_PHOTOS.map((preset, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => triggerPreset(preset)}
                          className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-[9px] font-mono py-1.5 px-2 uppercase truncate"
                        >
                          PRESET_0{i+1}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Title metadata fields */}
                  <div>
                    <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block mb-1">IMAGE SCENE LABELLING</label>
                    <input
                      type="text"
                      placeholder="e.g., BRUTALIST RAW PLEATS"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      className="w-full bg-neutral-900 text-white border border-neutral-800 px-3 py-2 text-xs font-mono placeholder-neutral-600 focus:outline-none focus:border-neutral-500 uppercase"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block mb-1">AUTHOR CALIBRATION CREDITS</label>
                    <input
                      type="text"
                      placeholder="e.g., ARCHITECTURAL CAPTURES"
                      value={customAuthor}
                      onChange={(e) => setCustomAuthor(e.target.value)}
                      className="w-full bg-neutral-900 text-white border border-neutral-800 px-3 py-2 text-xs font-mono placeholder-neutral-600 focus:outline-none focus:border-neutral-500"
                    />
                  </div>

                  {/* Submit Action button inside form */}
                  <button
                    disabled={!uploadedUrl}
                    type="submit"
                    className="w-full py-2.5 bg-white text-black hover:bg-[#D4A373] hover:text-[#1A1A1A] transition-all text-xs font-mono uppercase tracking-widest font-semibold disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-black cursor-pointer"
                  >
                    INJECT TO MOOD CATALOGUE
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Core Brand Manifesto Block snippet */}
          <div className="border border-[#E0E0DE] p-6 bg-white space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest font-bold border-b border-[#E0E0DE] pb-2 text-[#1A1A1A]">
              MANIFESTO FOR THE RADICALS
            </h4>
            <blockquote className="font-serif italic text-sm text-neutral-700 leading-relaxed pl-3 border-l text-left border-[#D4A373]">
              "We believe details are not excess; they are the architectural anchors that hold the garments together. To decorate is to cover imperfection. We refuse the cover. We expose the structural grain."
            </blockquote>
          </div>
        </div>

      </div>

      {/* Grid Raw Feed Dynamic Scrapbook view */}
      <div className="space-y-6 pt-6">
        <div className="flex justify-between items-center border-b border-[#E0E0DE] pb-2">
          <div className="flex items-center gap-2">
            <Grid className="w-4 h-4 text-[#1A1A1A]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#1A1A1A] font-semibold">
              Live Feed Scraps ({rawFeedPhotos.length})
            </span>
          </div>
          <span className="text-[9px] font-mono text-neutral-400">UPDATED REALTIME IN-STATE_V.01</span>
        </div>

        {/* Dynamic masonry list layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence initial={false}>
            {rawFeedPhotos.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ duration: 0.4 }}
                className="border border-[#E0E0DE] bg-white flex flex-col relative group overflow-hidden hover:bg-[#F9F9F7] transition-all duration-300"
              >
                {/* Image panel */}
                <div className="aspect-square bg-neutral-100 overflow-hidden relative border-b border-[#E0E0DE]">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-95 group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                  {/* Subtle paper filter or borders */}
                  <div className="absolute inset-0 bg-black/5 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Liked overlay heart badge */}
                  <div className="absolute top-2 right-2 flex gap-1 z-10">
                    <button
                      onClick={() => toggleLike(photo.id)}
                      className={`p-1.5 border transition-all cursor-pointer ${
                        likedPhotoIds.includes(photo.id)
                          ? 'bg-[#D4A373] text-white border-[#D4A373] scale-110 font-bold'
                          : 'bg-white text-black border-[#E0E0DE] hover:bg-[#F9F9F7]'
                      }`}
                      aria-label="Like photo"
                    >
                      <Heart className={`w-3.5 h-3.5 ${likedPhotoIds.includes(photo.id) ? 'fill-current' : ''}`} />
                    </button>

                    {/* Delete action indicator for user generated elements */}
                    {photo.isUserAdded && (
                      <button
                        onClick={() => onRemovePhoto(photo.id)}
                        className="p-1.5 bg-white hover:bg-neutral-100 text-[#D4A373] border border-[#E0E0DE] hover:scale-105 transition-transform cursor-pointer"
                        title="Delete custom frame addition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Subtext info panel */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h4 className="font-display font-bold text-sm uppercase tracking-tight text-[#1A1A1A] line-clamp-1 group-hover:text-[#D4A373] transition-colors">
                        {photo.title}
                      </h4>
                    </div>
                    <div className="text-[10px] font-mono text-neutral-500 uppercase flex items-center gap-1">
                      <Clock className="w-3 h-3 text-neutral-400" />
                      <span>{photo.timestamp}</span>
                    </div>
                  </div>

                  <div className="border-t border-[#E0E0DE] pt-3 mt-4 flex justify-between items-center text-[10px] font-mono text-neutral-600">
                    <span className="truncate">BY: {photo.author.toUpperCase()}</span>
                    {likedPhotoIds.includes(photo.id) && (
                      <span className="text-[#D4A373] font-bold">★ LIKED</span>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}
