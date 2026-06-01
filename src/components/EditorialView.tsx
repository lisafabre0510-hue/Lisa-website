/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MANIFESTO_QUOTES } from '../data';
import { ManifestoQuote } from '../types';
import { 
  Sparkles, 
  Send, 
  Check, 
  Quote, 
  Smartphone, 
  ArrowRight, 
  Award,
  Globe,
  Plus,
  Users
} from 'lucide-react';

interface EditorialViewProps {
  onSelectFeed: (url: string) => void;
}

interface Subscriber {
  id: string;
  name: string;
  email: string;
  date: string;
}

export default function EditorialView({ onSelectFeed }: EditorialViewProps) {
  // Quotes system
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  
  // Newsletter subscribers state (in-memory)
  const [subscribers, setSubscribers] = useState<Subscriber[]>([
    { id: '1', name: 'Alix Dubois', email: 'alix.d@avantg.fr', date: 'JAN 2024' },
    { id: '2', name: 'Sebastian Ward', email: 'seby@tectonic.de', date: 'FEB 2024' }
  ]);
  const [newsName, setNewsName] = useState('');
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribedSuccess, setSubscribedSuccess] = useState(false);

  const rotateQuote = () => {
    setActiveQuoteIndex((prev) => (prev + 1) % MANIFESTO_QUOTES.length);
  };

  const currentQuote = MANIFESTO_QUOTES[activeQuoteIndex];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;

    const dateStr = new Date().toLocaleString('en-US', { month: 'short', year: 'numeric' }).toUpperCase();
    
    const newSub: Subscriber = {
      id: String(Date.now()),
      name: newsName || 'Anonymous Collector',
      email: newsEmail,
      date: dateStr
    };

    setSubscribers([newSub, ...subscribers]);
    setNewsName('');
    setNewsEmail('');
    setSubscribedSuccess(true);
    
    setTimeout(() => {
      setSubscribedSuccess(false);
    }, 4000);
  };

  // Image references from Screenshot 3
  const featuredKaiiImage = 'https://lh3.googleusercontent.com/aida/ADBb0ujYtFku9dE10C_vyO_4N6lXbGnnfYq07WpR2sqbg7aUjHM_2UG7NmJLF7qg0PAn1_XbAzCU0ejBXZRq_LRv5GunzIuOwfSpCmVzWa1blLxVevTfulhmwXQPAyNuHocD_LZbS4NImys0KqcD_RGgVYq4fcDbR4N8H3pa1MEDKFnv1wCjO0heBMFj3Ig8Vcbp1bzjXkWK8hVfH4TB7JmzcrL_pJ8JF2dYrgB2iraCM_dqiQGZ0UcGqXje-68JCgQm6FDisYr7_Se9BA';
  const rawMaterialityImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCILb_Xi31l7l9ssJAWCg1F4WLrHEUiyuaUPienn1-q1mWQzsObiMswL9HYmPIpdTNbPpYOKpU5UuRVAOt_3Q0TlN_K2F4Y3hIoQwGwSZgZqrgmq80PMPvwrnkuHgd49nYBQNeWafFEOlyQJ6w2hR7zJc60O2s1CX74hO1eZ3GfiHQc21w6bGivGJG9T09W6EoWgNvYjTt94gV9WFiecRji3DmP8H0K_Y1UuNxTLpxN2iVg4ivGSTGdKRwgzW9Wi6j63tB5oRqKLUU';
  const editorialTalksImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCv1N4JUHIXQ3nssflbx4Y9uxnR3lcL8Z4BRR7k5Cyyl5kck1JOu1VAWIL8_GhSHl9lwHLRJ63pIFD-OMrDsG3XpFtKmQ82U0OqbBA_Pb-nBmmC9CNmPLlub4nFnDGDUdhplvItwoI9SUX1XCPVHidQs8ZFl95UAfBMVKWyXLn5PsqAcETTbpVHwCxk8jeo5i_R17tzMSgzDIjafFzOZfRBUgyiymjHw6enrYaqXoGpelDOAur5kssBPS7VeA78I1RmK7SLRxbUtL8';

  return (
    <div className="space-y-16">
      
      {/* Editorial Title Block */}
      <div className="border-b border-[#E0E0DE] pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#D4A373] block mb-2 uppercase font-semibold">
              EDITORIAL STUDY // 03
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold text-[#1A1A1A] tracking-tight leading-none uppercase">
              The New Minimal
            </h2>
          </div>
          <div className="text-[11px] font-mono text-neutral-500 uppercase max-w-sm leading-relaxed border-l border-[#E0E0DE] pl-4 md:text-right md:border-l-0 md:border-r md:pr-4 md:pl-0">
            Evaluating naked silhouettes, unwashed canvas textures, and heavy material presence. Featured story: Káii Eáston.
          </div>
        </div>
      </div>

      {/* Massive featured layout grid replicating Screenshot 3 layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left main article block with large photo of Káii Easton (span 8) */}
        <div className="md:col-span-8 flex flex-col border border-[#E0E0DE] bg-white hover:bg-[#F9F9F7] transition-all duration-300">
          <div className="relative pt-[115%] bg-neutral-100 overflow-hidden border-b border-[#E0E0DE]">
            <img 
              src={featuredKaiiImage} 
              alt="Káii Eáston Editorial" 
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.93] contrast-105"
              referrerPolicy="no-referrer"
            />
            {/* Corner architectural labels */}
            <div className="absolute top-4 left-4 bg-[#1A1A1A] text-white text-[9px] font-mono tracking-widest px-2.5 py-1 uppercase border border-white/20">
              FEATURED STORY // DESIGN ARCHIVE V_02
            </div>
            
            <button
              onClick={() => onSelectFeed(featuredKaiiImage)}
              className="absolute bottom-4 right-4 bg-[#1A1A1A] hover:bg-[#D4A373] text-[#D4A373] hover:text-[#1A1A1A] transition-all py-1.5 px-3 border border-[#E0E0DE] text-[9px] font-mono uppercase tracking-widest cursor-pointer"
            >
              DEPLOY TO LIVE GRID
            </button>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono text-[#D4A373] uppercase tracking-widest font-semibold">SUBJECT CONSCIOUSNESS / INDEX 09</span>
                <h3 className="font-display text-3xl md:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight mt-1 leading-none">
                  Káii Eáston
                </h3>
              </div>
              <span className="text-right text-[11px] font-mono text-neutral-500 uppercase">
                CO-CONSPIRATOR // PARIS RUNWAY AW_24
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E0E0DE]">
              <div className="space-y-4">
                <p className="text-sm text-neutral-800 leading-relaxed font-serif">
                  "I don't dress to belong. Belonging is a commercial trap," remarks Káii, sitting in a stark concrete cellar in Paris. He wears a single oversized sheet of raw unbleached canvas held together strictly by custom steel clamps.
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  The collection represents a violent but gorgeous refusal of modern mass-production. By leaving seams uncut, hems frayed, and raw materials unbleached, it shifts fashion back to a purely structural conversation.
                </p>
              </div>

              {/* Smaller integrated visual box (Section 01 raw materiality & texture) */}
              <div className="border border-[#E0E0DE] bg-[#F9F9F7] p-4 flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/10] overflow-hidden border border-[#E0E0DE] bg-neutral-200 mb-4">
                    <img 
                      src={rawMaterialityImage} 
                      alt="Raw textures" 
                      className="w-full h-full object-cover grayscale brightness-90"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-[9px] font-mono text-neutral-400 block uppercase">SECTION_01 // TEXTURE SPECS</span>
                  <h4 className="font-mono text-xs uppercase tracking-wider font-bold text-[#1A1A1A] mt-1">
                    Raw Materiality & Tension
                  </h4>
                  <p className="text-[11px] text-neutral-600 font-serif mt-2 leading-relaxed">
                    Analyzing the high-contrast physical drape of unrefined linen structures against organic human coordinates.
                  </p>
                </div>
                
                <div className="text-[9px] font-mono text-right text-[#D4A373] font-bold mt-4">
                  STABILITY RATING: HIGHLY RAW // V_01
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side interactive oracle and newsletter form (span 4) */}
        <div className="md:col-span-4 space-y-8">
          
          {/* Philosophical Quote shuffling card */}
          <div className="border border-[#E0E0DE] p-6 bg-white hover:bg-[#F9F9F7] transition-all duration-300 flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="flex justify-between items-center border-b border-[#E0E0DE] pb-2 mb-6">
                <span className="text-[10px] font-mono text-[#1A1A1A] font-extrabold uppercase tracking-widest flex items-center gap-1">
                  <Quote className="w-3 h-3 text-[#D4A373]" />
                  MANIFESTO ORACLE
                </span>
                <span className="text-[9px] font-mono text-neutral-400">0{activeQuoteIndex + 1}_V_03</span>
              </div>

              {/* Interactive quote displaying element */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuote.id}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 5 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <p className="text-xl md:text-2xl font-serif italic text-black leading-tight text-left">
                    "{currentQuote.text}"
                  </p>
                  <div>
                    <span className="text-xs font-mono font-bold text-[#D4A373] uppercase block">
                      — {currentQuote.author}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400">
                      ORIGIN RECORD: YEAR {currentQuote.year}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={rotateQuote}
              className="mt-8 py-2 px-4 bg-[#1A1A1A] hover:bg-[#D4A373] hover:text-[#1A1A1A] text-white border border-[#1A1A1A] hover:bg-transparent transition-all text-xs font-mono uppercase tracking-widest font-bold cursor-pointer text-center"
            >
              ROTATE PHILOSOPHY [SHUFFLE]
            </button>
          </div>

          {/* Curated Editorial Talks schedule block */}
          <div className="border border-[#E0E0DE] bg-[#1A1A1A] text-white p-6 space-y-4">
            <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider font-semibold">
              TECTONIC DISCUSSION CHANNELS
            </span>
            <div className="aspect-[16/10] overflow-hidden border border-[#E0E0DE]/20">
              <img 
                src={editorialTalksImage} 
                alt="Editorial talks" 
                className="w-full h-full object-cover grayscale brightness-75 contrast-125"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between border-b border-[#E0E0DE]/10 pb-1.5 pt-1">
                <span className="text-neutral-400 font-semibold">01_TALK // DECONSTRUCTION</span>
                <span className="text-[#D4A373] font-bold">14:00 PARIS</span>
              </div>
              <div className="flex justify-between border-b border-[#E0E0DE]/10 pb-1.5">
                <span className="text-neutral-400 font-semibold">02_TALK // THE SILK WAR</span>
                <span className="text-[#D4A373] font-bold">16:30 BERLIN</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* High-Impact Mailing Register form & local subscriber table */}
      <div className="border border-[#E0E0DE] bg-white p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Newsletter Signup Inputs (Col span 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Users className="w-4 h-4 text-[#D4A373]" />
              <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[#1A1A1A] text-left">
                AVANT-GARDE MAILING REGISTER
              </h3>
            </div>
            <p className="text-xs text-neutral-600 font-serif leading-relaxed">
              Strictly non-decorative information. We only dispatch fabric release schedules, live showroom coordinates, and architectural archive additions. No marketing jargon.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="space-y-3">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">COLLECTOR IDENTIFIER / FULL NAME</span>
              <input 
                type="text" 
                required
                placeholder="e.g., BRUNO VALETTI"
                value={newsName}
                onChange={(e) => setNewsName(e.target.value)}
                className="w-full bg-[#F9F9F7] border border-[#E0E0DE] p-2 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#D4A373] focus:border-[#D4A373] uppercase placeholder-neutral-300 text-neutral-800"
              />
            </div>

            <div>
              <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">DIGITAL SECURE INBOX / EMAIL</span>
              <input 
                type="email" 
                required
                placeholder="e.g., BRUNO@TACTILE.IT"
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                className="w-full bg-[#F9F9F7] border border-[#E0E0DE] p-2 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#D4A373] focus:border-[#D4A373] placeholder-neutral-300 text-neutral-800"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#1A1A1A] hover:bg-[#D4A373] hover:text-[#1A1A1A] text-white text-xs font-mono uppercase tracking-widest font-bold border border-transparent transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>COMMIT REGISTRATION</span>
            </button>
          </form>

          {/* Success overlay banner */}
          <AnimatePresence>
            {subscribedSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="border border-[#E0E0DE]/20 bg-[#1A1A1A] text-white p-3 flex items-center gap-2"
              >
                <Check className="w-4 h-4 text-[#D4A373]" />
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold">
                  REGISTRATION COMMITTED SUCCESSFUL // WELCOME
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Ledger table presenting subscribers list in brutalist formatting (Col span 7) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block border-b border-[#E0E0DE] pb-1.5">
              CURRENT CONSPIRATOR REGISTER (002/MODE_BRUT SUBSCRIBERS)
            </span>

            {/* List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border-collapse">
                <thead>
                  <tr className="border-b border-neutral-300 text-neutral-400">
                    <th className="pb-2 font-medium">IDENTIFIER</th>
                    <th className="pb-2 font-medium">DIGITAL HANDSHAKE ADDRESS</th>
                    <th className="pb-2 font-semibold text-right text-[#D4A373]">DATE INJECTED</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.map((sub, i) => (
                    <tr 
                      key={sub.id} 
                      className={`border-b border-neutral-100 ${
                        i === 0 && sub.id !== '1' && sub.id !== '2' ? 'bg-[#F9F9F7] font-bold text-[#D4A373]' : 'text-neutral-700'
                      }`}
                    >
                      <td className="py-2.5 uppercase">{sub.name}</td>
                      <td className="py-2.5 break-all">{sub.email}</td>
                      <td className="py-2.5 text-right">{sub.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-[9px] font-mono text-neutral-400 uppercase mt-6">
            LEDGER ENGINE V_01 // SECURED BY SYSTEMIC SYMMETRY METADATA
          </div>
        </div>

      </div>

    </div>
  );
}
