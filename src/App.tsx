/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState, FormEvent } from "react";
import { 
  Sparkles, 
  Award, 
  Eye, 
  Download, 
  ShieldCheck, 
  Printer, 
  BookOpenCheck, 
  PenTool, 
  Layers, 
  Heart, 
  Copy, 
  Check, 
  ChevronDown, 
  Info,
  Star,
  FileCode,
  ShieldAlert
} from "lucide-react";

import { SAMPLE_WORKSHEETS, PARENT_REVIEWS, BUNDLE_FAQS } from "./data";
import WorksheetSandbox from "./components/WorksheetSandbox";
import CheckoutModal from "./components/CheckoutModal";
import SourceCodeModal from "./components/SourceCodeModal";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<"alphabet" | "math" | "motor" | "logic">("alphabet");
  const [faqOpen, setFaqOpen] = useState<Record<string, boolean>>({});
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [sourceModalOpen, setSourceModalOpen] = useState(false);
  const [parentEmail, setParentEmail] = useState("");

  const toggleFaq = (id: string) => {
    setFaqOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openCheckoutWithEmail = (e: FormEvent) => {
    e.preventDefault();
    setCheckoutOpen(true);
  };

  const filteredWorksheets = SAMPLE_WORKSHEETS.filter(
    (ws) => ws.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-brand-cream text-brand-charcoal selection:bg-brand-sage-light selection:text-brand-sage-dark relative">
      
      {/* Premium Top Announcement Bar */}
      <div className="bg-brand-sage text-brand-cream text-xs md:text-sm py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center space-x-2">
        <Sparkles className="w-3.5 h-3.5 text-brand-clay animate-pulse" />
        <span>
          ✨ <span className="underline font-semibold">Special Introductory Promotion</span>: Save 60% on our Best-Selling Home Montessori Collection.
        </span>
      </div>

      {/* Admin Floating Tool for Devs / Users wanting direct HTML */}
      <div className="bg-brand-ocean-light border-y border-brand-ocean/15 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-brand-ocean gap-3">
          <div className="flex items-center space-x-2">
            <Info className="w-4 h-4 text-brand-ocean shrink-0" />
            <span>
              Looking for the exact offline-friendly <b>single HTML5 (Tailwind CDN) File</b> for this landing page?
            </span>
          </div>
          <button
            onClick={() => setSourceModalOpen(true)}
            className="bg-brand-ocean hover:bg-brand-ocean/90 text-white font-bold uppercase tracking-wider py-1.5 px-4 rounded-full transition-all text-[10px] flex items-center gap-1.5"
            id="html-export-trigger"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Inspect/Copy Single HTML</span>
          </button>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 bg-brand-cream/95 backdrop-blur-md border-b border-brand-tan/60 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full bg-brand-sage-light flex items-center justify-center border border-brand-clay/15 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-brand-clay" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-extrabold tracking-widest text-[#3E4E42] uppercase font-sans">
                LITTLE SPROUTS
              </span>
              <span className="block text-[10px] text-brand-clay font-bold tracking-wide uppercase">
                Montessori Printables
              </span>
            </div>
          </a>

          {/* Quick links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-wider text-brand-sage">
            <a href="#why-love" className="hover:text-[#3E4E42] transition-colors">Parent Benefits</a>
            <a href="#whats-included" className="hover:text-[#3E4E42] transition-colors">The Tracks</a>
            <a href="#preview" className="hover:text-[#3E4E42] transition-colors">Previews</a>
            <a href="#outcomes" className="hover:text-[#3E4E42] transition-colors">Learning Stages</a>
            <a href="#faq" className="hover:text-[#3E4E42] transition-colors">FAQ</a>
          </nav>

          {/* Checkout CTA */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                setParentEmail("");
                setCheckoutOpen(true);
              }}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-cream bg-brand-sage hover:bg-[#3E4E42] rounded-full transition-all duration-200 shadow-sm"
              id="header-cta-access"
            >
              Get Access ($19)
            </button>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-12 md:py-24 border-b border-brand-tan bg-gradient-to-b from-brand-cream via-brand-cream to-brand-tan/20">
        
        {/* Soft decorative glow blobs */}
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-brand-sage-light/35 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-brand-ocean-light/35 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center" id="hero-layout">
            
            {/* Left Column: Conversion Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              {/* Parent & Teacher Tag */}
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-sage-light rounded-full text-xs font-semibold text-brand-sage-dark uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-brand-clay" />
                <span>Montessori-Insipired &amp; Certified Educators Core</span>
              </div>

              {/* Core Premium Headline */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2C2C2B] leading-[1.1] font-normal tracking-tight">
                Inspire Screen-Free Learning with{" "}
                <span className="bg-gradient-to-r from-brand-clay via-brand-terracotta to-brand-sage bg-clip-text text-transparent font-semibold">
                  950+ Printable Montessori Worksheets
                </span>
              </h1>

              {/* Reassuring subheadline */}
              <p className="text-base sm:text-lg text-brand-sage leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
                Cultivate pencil control confidence, spelling fluency, core mathematics, and sequential logic patterns for kids ages 3 to 6. Beautifully hand-made educational master sheets to print over and over again.
              </p>

              {/* Trust Pillars / Badges */}
              <div className="grid grid-cols-3 gap-3 pt-2 max-w-md mx-auto lg:mx-0">
                <div className="bg-[#F4EFE6] rounded-2xl p-4 text-center border border-[#E9E4DA]/50">
                  <span className="block text-xl font-extrabold text-brand-sage-dark">950+</span>
                  <span className="block text-[9px] uppercase tracking-wider font-bold text-brand-clay mt-0.5">Worksheets</span>
                </div>
                <div className="bg-brand-sage-light rounded-2xl p-4 text-center border border-[#DEE2DC]/50">
                  <span className="block text-xl font-extrabold text-brand-sage-dark">Instant</span>
                  <span className="block text-[9px] uppercase tracking-wider font-bold text-brand-sage mt-0.5">PDF Access</span>
                </div>
                <div className="bg-brand-ocean-light rounded-2xl p-4 text-center border border-brand-ocean/10">
                  <span className="block text-xl font-extrabold text-brand-sage-dark">Ages 3-6</span>
                  <span className="block text-[9px] uppercase tracking-wider font-bold text-brand-ocean mt-0.5">Preschool-G1</span>
                </div>
              </div>

              {/* CTA Action Block */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest text-[#FDFBF7] bg-brand-sage hover:bg-brand-sage-dark transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 cursor-pointer"
                  id="hero-cta-checkout"
                >
                  <Download className="w-4 h-4 mr-2" /> Get Instant Access ($19)
                </button>
                <a
                  href="#preview"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest text-brand-sage bg-brand-sage-light hover:bg-[#DEE2DC] transition-all duration-300 font-semibold"
                >
                  <Eye className="w-4 h-4 mr-2" /> See What's Included
                </a>
              </div>

              {/* Trust indicators immediate */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-brand-sage/80 pt-2">
                <span className="flex items-center">
                  <ShieldCheck className="w-4 h-4 text-brand-clay mr-1.5 shrink-0" /> One-time purchase
                </span>
                <span className="flex items-center">
                  <Printer className="w-4 h-4 text-brand-clay mr-1.5 shrink-0" /> Reprint unlimited forever
                </span>
                <span className="flex items-center py-1">
                  <span className="flex text-amber-500 mr-2">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                  </span>
                  <span>12,450+ Happy Households</span>
                </span>
              </div>
            </div>

            {/* Right Column: Beautiful Interactive Sensory Playground Box */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <WorksheetSandbox />
            </div>

          </div>
        </div>
      </section>

      {/* 2. WHY PARENTS LOVE THIS BUNDLE */}
      <section id="why-love" class="py-16 md:py-24 bg-[#FDFBF7] border-b border-brand-tan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-clay">Ideal for early-age home focus</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2B] font-normal leading-tight">
              Tactile, beautifully sequenced play designed to prevent digital fatigue.
            </h2>
            <div className="w-12 h-1 bg-brand-terracotta mx-auto rounded-full mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1: Screen-Free */}
            <div className="bg-[#F4EFE6]/50 hover:bg-[#F4EFE6] border border-[#E9E4DA]/40 hover:border-[#E9E4DA] rounded-3xl p-8 space-y-4 transition-all duration-300 group hover:-translate-y-1 text-left">
              <div className="w-12 h-12 rounded-2xl bg-brand-sage-light flex items-center justify-center text-brand-sage group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-brand-sage-dark font-serif">100% Screen-Free Study</h3>
              <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                Save your kids from exhausting screen glare. Handing physical, quiet sheets to children helps cultivate real spatial focus, thumb motor grip, and sequential visual retention.
              </p>
            </div>

            {/* Feature 2: Montessori PROGRESSION */}
            <div className="bg-[#F4EFE6]/50 hover:bg-[#F4EFE6] border border-[#E9E4DA]/40 hover:border-[#E9E4DA] rounded-3xl p-8 space-y-4 transition-all duration-300 group hover:-translate-y-1 text-left">
              <div className="w-12 h-12 rounded-2xl bg-brand-ocean-light flex items-center justify-center text-brand-ocean group-hover:scale-110 transition-transform">
                <BookOpenCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-brand-sage-dark font-serif">True Montessori Progress</h3>
              <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                Minimal distraction design. No giant flashy colors or commercial mascot characters. Exercises focus entirely on clean, readable academic shapes, numbers, and letter structures.
              </p>
            </div>

            {/* Feature 3: Pen Control */}
            <div className="bg-[#F4EFE6]/50 hover:bg-[#F4EFE6] border border-[#E9E4DA]/40 hover:border-[#E9E4DA] rounded-3xl p-8 space-y-4 transition-all duration-300 group hover:-translate-y-1 text-left">
              <div className="w-12 h-12 rounded-2xl bg-brand-sage-light flex items-center justify-center text-brand-clay group-hover:scale-110 transition-transform">
                <PenTool className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-brand-sage-dark font-serif">Fine Pencil Coordination</h3>
              <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                Our pre-writing line guides train hand-eye coordination sequences. Step-by-step dashed vectors and loops make preparing for high-school writing standard simple.
              </p>
            </div>

            {/* Feature 4: Structured Folders */}
            <div className="bg-[#F4EFE6]/50 hover:bg-[#F4EFE6] border border-[#E9E4DA]/40 hover:border-[#E9E4DA] rounded-3xl p-8 space-y-4 transition-all duration-300 group hover:-translate-y-1 text-left">
              <div className="w-12 h-12 rounded-2xl bg-brand-ocean-light flex items-center justify-center text-brand-terracotta group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-brand-sage-dark font-serif">12 Structured Subject Files</h3>
              <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                No messy unorganized PDF list filenames. The complete collection is indexed logically inside clean topic files (e.g., Mathematics, Trace paths, Shadow Pairs) to select easily.
              </p>
            </div>

            {/* Feature 5: Teacher Approved */}
            <div className="bg-[#F4EFE6]/50 hover:bg-[#F4EFE6] border border-[#E9E4DA]/40 hover:border-[#E9E4DA] rounded-3xl p-8 space-y-4 transition-all duration-300 group hover:-translate-y-1 text-left">
              <div className="w-12 h-12 rounded-2xl bg-brand-sage-light flex items-center justify-center text-brand-sage group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-brand-sage-dark font-serif">Teacher Formulated</h3>
              <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                Formulated by experienced preschool and Montessori educators to reinforce critical core competencies demanded in primary early-grades classrooms.
              </p>
            </div>

            {/* Feature 6: Reprints */}
            <div className="bg-[#F4EFE6]/50 hover:bg-[#F4EFE6] border border-[#E9E4DA]/40 hover:border-[#E9E4DA] rounded-3xl p-8 space-y-4 transition-all duration-300 group hover:-translate-y-1 text-left">
              <div className="w-12 h-12 rounded-2xl bg-brand-ocean-light flex items-center justify-center text-brand-ocean group-hover:scale-110 transition-transform">
                <Printer className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-brand-sage-dark font-serif">Reprint Anytime Families</h3>
              <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                Did your child rip their paper or make a giant crayon mistake? No worries! Tap print on the master PDF file again. Ideal for teaching multiple sibling children as they mature.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WHAT'S INCLUDED: CATEGORIZED TAB SWITCHER */}
      <section id="whats-included" className="py-16 md:py-24 bg-brand-tan/30 border-b border-brand-tan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-sage">Interactive Syllabus Explorer</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2B] font-normal leading-tight">
              950+ Master Sheets Meticulously Structured Into Key Learning Tracks
            </h2>
            <p className="text-xs md:text-sm text-brand-sage">
              Explore our core subjects and featured sheets preview by switching tabs below.
            </p>
            <div class="w-12 h-1 bg-brand-clay mx-auto rounded-full mt-2"></div>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {/* Tab Headers */}
            <div className="flex flex-wrap justify-center gap-2 bg-[#EBECE7] p-2 rounded-2xl" id="category-tab-headers">
              <button
                onClick={() => setActiveCategory("alphabet")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wide text-center transition-all ${
                  activeCategory === "alphabet"
                    ? "bg-brand-cream text-brand-sage-dark shadow-xs"
                    : "text-brand-sage hover:text-brand-sage-dark font-semibold"
                }`}
              >
                🔤 Letters &amp; Phonics
              </button>
              <button
                onClick={() => setActiveCategory("math")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wide text-center transition-all ${
                  activeCategory === "math"
                    ? "bg-brand-cream text-brand-sage-dark shadow-xs"
                    : "text-brand-sage hover:text-brand-sage-dark font-semibold"
                }`}
              >
                🔢 Mathematics Track
              </button>
              <button
                onClick={() => setActiveCategory("motor")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wide text-center transition-all ${
                  activeCategory === "motor"
                    ? "bg-brand-cream text-brand-sage-dark shadow-xs"
                    : "text-brand-sage hover:text-brand-sage-dark font-semibold"
                }`}
              >
                ✍️ Motor Pen Control
              </button>
              <button
                onClick={() => setActiveCategory("logic")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wide text-center transition-all ${
                  activeCategory === "logic"
                    ? "bg-brand-cream text-brand-sage-dark shadow-xs"
                    : "text-brand-sage hover:text-brand-sage-dark font-semibold"
                }`}
              >
                🧩 Logic &amp; Sorting
              </button>
            </div>

            {/* Active Content Grid */}
            <div className="bg-brand-cream rounded-3xl p-6 md:p-10 border border-brand-tan shadow-md" id="active-category-grid">
              {activeCategory === "alphabet" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
                  <div className="space-y-6">
                    <span className="inline-block px-3 py-1 bg-brand-ocean-light text-brand-ocean text-[10px] font-bold uppercase rounded-md">
                      240 Worksheets Pack
                    </span>
                    <h3 className="font-serif text-2xl text-brand-sage-dark leading-tight">
                      Foundation: Letter Sounds, Shapes &amp; CVC Sight Words
                    </h3>
                    <p className="text-xs md:text-sm text-brand-sage leading-relaxed">
                      Designed to transition visual children from simply singing alphabet tunes into tracing letter coordinates, separating syllable sounds, and writing early sight statements.
                    </p>
                    <ul className="space-y-2.5 text-xs md:text-sm text-brand-sage-dark">
                      {filteredWorksheets.slice(0, 3).map((ws) => (
                        <li key={ws.id} className="flex items-start">
                          <Check className="w-4 h-4 text-brand-clay mr-2 shrink-0 mt-0.5" />
                          <span><b>{ws.name}</b> {ws.description} ({ws.pagesCount} sheets)</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-brand-tan/50 rounded-2xl p-6 border border-brand-tan/80 text-center space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-[#AA7C11] font-bold block">
                      Featured Lesson Card:
                    </span>
                    <div className="bg-white rounded-xl py-10 px-4 border border-dashed border-[#DEE2DC] flex flex-col justify-center items-center">
                      <span className="text-6xl font-extrabold text-brand-sage font-mono tracking-wider">A a</span>
                      <div className="w-14 h-1 bg-brand-tan my-4"></div>
                      <span className="text-xs text-brand-sage/80 lowercase font-serif italic">
                        apple &bull; ant &bull; alphabet
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeCategory === "math" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
                  <div className="space-y-6">
                    <span className="inline-block px-3 py-1 bg-brand-sage-light text-brand-sage-dark text-[10px] font-bold uppercase rounded-md">
                      190 Worksheets Pack
                    </span>
                    <h3 className="font-serif text-2xl text-brand-sage-dark leading-tight">
                      Mathematical Logic: Quantity, Geometry Forms &amp; Ten-Frames
                    </h3>
                    <p className="text-xs md:text-sm text-brand-sage leading-relaxed">
                      Removes cold calculation abstracts. Replaces them with clear visual blocks, counting maps, and association patterns. Kids touch and color to learn.
                    </p>
                    <ul className="space-y-2.5 text-xs md:text-sm text-brand-sage-dark">
                      {filteredWorksheets.slice(0, 3).map((ws) => (
                        <li key={ws.id} className="flex items-start">
                          <Check className="w-4 h-4 text-brand-clay mr-2 shrink-0 mt-0.5" />
                          <span><b>{ws.name}</b> {ws.description} ({ws.pagesCount} sheets)</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-brand-tan/50 rounded-2xl p-6 border border-brand-tan/80 text-center space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-[#AA7C11] font-bold block">
                      Featured Lesson Card:
                    </span>
                    <div className="bg-white rounded-xl py-8 px-4 border border-dashed border-[#DEE2DC] space-y-4 text-center">
                      <div class="flex justify-center space-x-2 text-amber-400">
                        <Star className="w-6 h-6 fill-amber-300" />
                        <Star className="w-6 h-6 fill-amber-300" />
                        <Star className="w-6 h-6 fill-amber-300" />
                        <Star className="w-6 h-6 fill-amber-300" />
                      </div>
                      <span className="text-xs text-[#7F817B] block font-mono">
                        Count stars in the sky = [ 4 ]
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeCategory === "motor" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
                  <div className="space-y-6">
                    <span className="inline-block px-3 py-1 bg-brand-ocean-light text-brand-ocean text-[10px] font-bold uppercase rounded-md">
                      210 Worksheets Pack
                    </span>
                    <h3 className="font-serif text-2xl text-brand-sage-dark leading-tight">
                      Pencil Control grip, wavy tracks &amp; hand coordination
                    </h3>
                    <p className="text-xs md:text-sm text-brand-sage leading-relaxed">
                      Essential coordination tracks designed for learners who get tired holding pencil crayons. Progression routes help build forearm muscle tone.
                    </p>
                    <ul className="space-y-2.5 text-xs md:text-sm text-brand-sage-dark">
                      {filteredWorksheets.slice(0, 3).map((ws) => (
                        <li key={ws.id} className="flex items-start">
                          <Check className="w-4 h-4 text-brand-clay mr-2 shrink-0 mt-0.5" />
                          <span><b>{ws.name}</b> {ws.description} ({ws.pagesCount} sheets)</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-brand-tan/50 rounded-2xl p-6 border border-brand-tan/80 text-center space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-[#AA7C11] font-bold block">
                      Featured Lesson Card:
                    </span>
                    <div className="bg-white rounded-xl py-12 px-4 border border-dashed border-[#DEE2DC] flex justify-center items-center">
                      <svg width="140" height="40" stroke="#5F7464" strokeWidth="2" strokeLinecap="round" fill="none">
                        <path d="M 0 20 L 25 5 L 50 35 L 75 5 L 100 35 L 125 20" strokeDasharray="3 3"/>
                        <circle cx="125" cy="20" r="4" fill="#D37556"/>
                      </svg>
                    </div>
                  </div>
                </div>
              )}

              {activeCategory === "logic" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
                  <div className="space-y-6">
                    <span className="inline-block px-3 py-1 bg-brand-sage-light text-brand-sage-dark text-[10px] font-bold uppercase rounded-md">
                      310 Worksheets Pack
                    </span>
                    <h3 className="font-serif text-2xl text-brand-sage-dark leading-tight">
                      Classification logic, shadow silhouettes &amp; matching pairs
                    </h3>
                    <p className="text-xs md:text-sm text-brand-sage leading-relaxed">
                      Harness categorization and pattern recognition! Fosters healthy brain logical pathways by teaching small vs big visual ratios and grouping same-type shapes.
                    </p>
                    <ul className="space-y-2.5 text-xs md:text-sm text-brand-sage-dark">
                      {filteredWorksheets.slice(0, 3).map((ws) => (
                        <li key={ws.id} className="flex items-start">
                          <Check className="w-4 h-4 text-brand-clay mr-2 shrink-0 mt-0.5" />
                          <span><b>{ws.name}</b> {ws.description} ({ws.pagesCount} sheets)</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-brand-tan/50 rounded-2xl p-6 border border-brand-tan/80 text-center space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-[#AA7C11] font-bold block">
                      Featured Lesson Card:
                    </span>
                    <div className="bg-white rounded-xl py-8 px-4 border border-dashed border-[#DEE2DC] space-y-3">
                      <div className="flex justify-around items-center">
                        <div className="w-7 h-7 bg-brand-clay/15 rounded-md flex items-center justify-center text-brand-clay text-xs font-bold leading-none">▲</div>
                        <span className="text-xs text-brand-sage/60">➔</span>
                        <div className="w-7 h-7 bg-brand-clay/20 rounded-md flex items-center justify-center text-brand-clay text-xs font-bold leading-none">▲</div>
                      </div>
                      <span className="text-[10px] text-brand-sage block font-mono">
                        [ Correct Match Silhouettes ]
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SHEET PREVIEWS SECTION (GRID) */}
      <section id="preview" className="py-16 md:py-24 bg-brand-cream border-b border-brand-tan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-clay">Curated minimal architecture</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2B] font-normal leading-tight">
              Calm layout focused only on developmental guidelines
            </h2>
            <p className="text-xs md:text-sm text-brand-sage">
              Take a closer look at the worksheet standards of print included inside your bundle.
            </p>
            <div className="w-12 h-1 bg-brand-terracotta mx-auto rounded-full mt-2"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Preview Sheet Card A */}
            <div className="bg-brand-cream border border-brand-tan rounded-3xl p-5 hover:shadow-lg transition-all duration-300 text-left space-y-4 flex flex-col justify-between" id="preview-item-1">
              <div className="w-full h-56 bg-brand-tan/10 rounded-2xl flex items-center justify-center p-3 border border-dashed border-brand-tan/80">
                <div className="bg-white border border-[#E9E4DA] rounded-xl p-3 w-full h-full flex flex-col justify-between">
                  <span className="text-[8px] bg-brand-sage-light px-2 py-0.5 rounded-full text-brand-sage-dark max-w-max uppercase font-bold text-[8px]">
                    Trace Standard
                  </span>
                  <div className="text-center py-2">
                    <span className="text-3xl font-extrabold text-brand-sage-dark font-mono tracking-widest">B b</span>
                    <span className="block text-[10px] font-serif text-brand-clay mt-1 italic">b is for bear</span>
                  </div>
                  <div className="w-full h-1 bg-[#EBECE7] rounded-full"></div>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-brand-clay uppercase tracking-wider block">Letters Track</span>
                <h4 className="font-bold text-sm text-brand-sage-dark mt-1">Uppercase Letter 'B' Trace</h4>
                <div class="flex items-center justify-between text-[11px] text-[#7F817B] mt-2.5">
                  <span>Ages 3-4</span>
                  <span className="bg-[#EBECE7] px-2 py-0.5 rounded text-[10px]">PDF standard</span>
                </div>
              </div>
            </div>

            {/* Preview Sheet Card B */}
            <div className="bg-brand-cream border border-brand-tan rounded-3xl p-5 hover:shadow-lg transition-all duration-300 text-left space-y-4 flex flex-col justify-between" id="preview-item-2">
              <div className="w-full h-56 bg-brand-tan/10 rounded-2xl flex items-center justify-center p-3 border border-dashed border-brand-tan/80">
                <div className="bg-white border border-[#E9E4DA] rounded-xl p-3 w-full h-full flex flex-col justify-between">
                  <span className="text-[8px] bg-brand-ocean-light px-2 py-0.5 rounded-full text-brand-ocean max-w-max uppercase font-bold text-[8px]">
                    Adding Math
                  </span>
                  <div className="text-center py-4 space-y-2">
                    <div class="flex justify-center space-x-1 text-brand-terracotta">
                      <span className="text-xs">🍎</span>
                      <span className="text-xs">🍎</span>
                      <span className="text-xs">🍎</span>
                    </div>
                    <span className="text-xs font-bold text-brand-ocean font-mono block">3 + 1 = [ ? ]</span>
                  </div>
                  <div className="w-full h-1 bg-[#EBECE7] rounded-full"></div>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-brand-clay uppercase tracking-wider block">Quantity Track</span>
                <h4 className="font-bold text-sm text-brand-sage-dark mt-1">Visual Arithmetic Addition</h4>
                <div class="flex items-center justify-between text-[11px] text-[#7F817B] mt-2.5">
                  <span>Ages 5-6</span>
                  <span className="bg-[#EBECE7] px-2 py-0.5 rounded text-[10px]">PDF standard</span>
                </div>
              </div>
            </div>

            {/* Preview Sheet Card C */}
            <div className="bg-brand-cream border border-brand-tan rounded-3xl p-5 hover:shadow-lg transition-all duration-300 text-left space-y-4 flex flex-col justify-between" id="preview-item-3">
              <div className="w-full h-56 bg-brand-tan/10 rounded-2xl flex items-center justify-center p-3 border border-dashed border-brand-tan/80">
                <div className="bg-white border border-[#E9E4DA] rounded-xl p-3 w-full h-full flex flex-col justify-between">
                  <span className="text-[8px] bg-[#EBECE7] px-2 py-0.5 rounded-full text-brand-sage max-w-max uppercase font-bold text-[8px]">
                    Pre-Writing
                  </span>
                  <div className="text-center py-4 space-y-3">
                    <span className="text-[10px] text-[#7F817B] block font-mono">Trace coordinates wave:</span>
                    <svg width="100" height="20" stroke="#D37556" strokeWidth="2.5" strokeLinecap="round" fill="none" className="mx-auto block">
                      <path d="M 0 10 Q 25 2, 50 10 T 100 10" strokeDasharray="3 3" />
                    </svg>
                  </div>
                  <div className="w-full h-1 bg-[#EBECE7] rounded-full"></div>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-brand-clay uppercase tracking-wider block">Fine Motor Track</span>
                <h4 className="font-bold text-sm text-brand-sage-dark mt-1">Sinusoidal Pen Coordination</h4>
                <div class="flex items-center justify-between text-[11px] text-[#7F817B] mt-2.5">
                  <span>Ages 3-4</span>
                  <span className="bg-[#EBECE7] px-2 py-0.5 rounded text-[10px]">PDF standard</span>
                </div>
              </div>
            </div>

            {/* Preview Sheet Card D */}
            <div className="bg-brand-cream border border-brand-tan rounded-3xl p-5 hover:shadow-lg transition-all duration-300 text-left space-y-4 flex flex-col justify-between" id="preview-item-4">
              <div className="w-full h-56 bg-brand-tan/10 rounded-2xl flex items-center justify-center p-3 border border-dashed border-brand-tan/80">
                <div className="bg-white border border-[#E9E4DA] rounded-xl p-3 w-full h-full flex flex-col justify-between">
                  <span className="text-[8px] bg-[#E8EDF0] px-2 py-0.5 rounded-full text-brand-ocean max-w-max uppercase font-bold text-[8px]">
                    Logic Pack
                  </span>
                  <div className="text-center py-4 space-y-1">
                    <span className="text-[9px] text-[#7F817B] block uppercase font-mono">Match Shadows:</span>
                    <div className="flex justify-around items-center pt-2">
                      <span className="text-lg">☀️</span>
                      <span className="text-xs text-[#DEE2DC]">&bull;&bull;&bull;</span>
                      <span className="text-lg opacity-25 grayscale">☀️</span>
                    </div>
                  </div>
                  <div className="w-full h-1 bg-[#EBECE7] rounded-full"></div>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-brand-clay uppercase tracking-wider block">Visual Logic Track</span>
                <h4 className="font-bold text-sm text-brand-sage-dark mt-1">Silhouette Matching Card</h4>
                <div class="flex items-center justify-between text-[11px] text-[#7F817B] mt-2.5">
                  <span>Ages 4-5</span>
                  <span className="bg-[#EBECE7] px-2 py-0.5 rounded text-[10px]">PDF standard</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. BENEFITS & STAGED LEARNING OUTCOMES */}
      <section id="outcomes" className="py-16 md:py-24 bg-brand-tan/20 border-b border-brand-tan relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center" id="learning-progress">
            
            {/* Left Content: Developmental Step Sequence */}
            <div className="lg:col-span-6 space-y-8 text-left">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#5F7464]">Natural growth roadmap</span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2B] font-normal leading-tight">
                  A Gentle, Progressive Journey Tailored to Childhood Milestones
                </h2>
                <div className="w-12 h-1 bg-brand-terracotta rounded-full mt-2"></div>
              </div>

              {/* Progress Timeline columns */}
              <div className="relative pl-6 border-l-2 border-[#E9E4DA] space-y-8">
                
                {/* Step 1 */}
                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 w-4 h-4 bg-brand-sage border-2 border-brand-cream rounded-full"></span>
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 bg-[#EBECE7] text-brand-sage-dark text-[10px] font-bold uppercase rounded font-mono">
                      Stage 1 (Ages 3-4)
                    </span>
                    <h4 className="text-base font-bold text-brand-sage-dark">Muscle Memory &amp; Visual Grids</h4>
                    <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                      Children explore pen pathways, complete coordinates, and learn to hold standard crayon sizes without fatigue.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 w-4 h-4 bg-brand-terracotta border-2 border-brand-cream rounded-full"></span>
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 bg-[#FDFBF7] text-brand-terracotta text-[10px] font-bold uppercase rounded font-mono border border-[#DEE2DC]">
                      Stage 2 (Ages 4-5)
                    </span>
                    <h4 className="text-base font-bold text-brand-sage-dark">Phonics Auditory &amp; Single Quantities</h4>
                    <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                      Matches symbols to standard letter sounds. Helps kids connect items visually as standard mathematical sets.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 w-4 h-4 bg-brand-clay border-2 border-brand-cream rounded-full"></span>
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 bg-[#E8EDF0] text-[#4B6E7E] text-[10px] font-bold uppercase rounded font-mono">
                      Stage 3 (Ages 5-6)
                    </span>
                    <h4 className="text-base font-bold text-brand-sage-dark">Tactile Mathematics &amp; Reading Phrases</h4>
                    <p className="text-xs md:text-sm text-brand-sage/90 leading-relaxed">
                      Builds early sight statement flow and double-digit addition logic. Perfect prep for standard primary classrooms.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Content: Staged details of developmental skills */}
            <div className="lg:col-span-6 text-left">
              <div className="bg-brand-cream border border-brand-tan rounded-3xl p-8 md:p-10 space-y-6 shadow-md">
                <h3 className="font-serif text-2xl text-brand-sage-dark font-normal">What developmental goals are met?</h3>
                <div className="w-12 h-px bg-brand-tan"></div>
                
                <div className="space-y-6 text-xs md:text-sm text-brand-sage/90">
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-[#EBECE7] flex items-center justify-center mr-4 text-brand-sage shrink-0">
                      ✏️
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2C2C2B]">Proprioception coordination</h4>
                      <p className="text-xs leading-normal mt-1">Strengthens finger-pad grip alignment. Reduces physical finger strain when writing long phrases in primary grade books.</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-brand-ocean-light flex items-center justify-center mr-4 text-brand-ocean shrink-0">
                      🧠
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2C2C2B]">Cognitive Symbolic Transition</h4>
                      <p className="text-xs leading-normal mt-1">Translates physical pen trails into spatial alphabetic definitions. Sharpens layout structure retention.</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-[#F4EFE6] flex items-center justify-center mr-4 text-brand-clay shrink-0">
                      🌸
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2C2C2B]">Prolonged Attention Span</h4>
                      <p className="text-xs leading-normal mt-1">Completing paper sheets safely allows kids to develop mental resilience, patient focus, and screen-independent solitude.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. TRUST & TESTIMONIALS SECTION */}
      <section className="py-16 md:py-24 bg-brand-cream border-b border-brand-tan" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-clay">True Household Experiences</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2B] font-normal leading-tight">
              Beloved by thousands of home educators and class providers
            </h2>
            <div className="w-12 h-1 bg-brand-terracotta mx-auto rounded-full mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PARENT_REVIEWS.map((review) => (
              <div 
                key={review.id} 
                className="bg-brand-tan/30 hover:bg-[#F4EFE6] border border-brand-tan/45 rounded-3xl p-6 md:p-8 space-y-6 flex flex-col justify-between text-left transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex text-amber-500">
                    {Array.from({ length: review.rating }).map((_, rIdx) => (
                      <Star key={rIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs md:text-sm text-brand-sage-dark italic leading-relaxed">
                    "{review.content}"
                  </p>
                </div>
                <div className="flex items-center space-x-4 border-t border-brand-tan/60 pt-4">
                  <div className={`w-10 h-10 rounded-full ${review.avatarColor} text-brand-cream flex items-center justify-center font-bold text-sm shrink-0`}>
                    {review.author.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-brand-sage-dark">{review.author}</span>
                    <span className="block text-[10px] text-brand-sage font-medium">
                      {review.role} &bull; {review.childAge}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DETAILED BUNDLE BUY BOX & INSTANT CONVERSION CARD */}
      <section id="bundle-pricing" className="py-16 md:py-24 bg-brand-tan/15 border-b border-brand-tan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5F7464]">Ready in Two Minutes</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2B] font-normal leading-tight">
              Instant access to the complete 950+ Printable Activities library today.
            </h2>
            <div className="w-12 h-1 bg-brand-clay mx-auto rounded-full mt-2"></div>
          </div>

          <div className="max-w-4xl mx-auto bg-brand-cream rounded-3xl border border-brand-tan shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 text-left" id="pricing-card">
            
            {/* Left Column Details */}
            <div className="p-8 md:p-12 md:col-span-7 space-y-6">
              <span className="inline-block px-3 py-1 bg-brand-sage-light rounded-md text-[10px] font-bold uppercase tracking-wider text-brand-sage-dark">
                🌟 Master Bundle Pack
              </span>
              <h3 className="font-serif text-3xl font-normal text-brand-sage-dark">
                The All-Inclusive Golden Learning Bundle
              </h3>
              <p className="text-xs md:text-sm text-brand-sage leading-relaxed">
                Skip repetitive subscription service cycles and expensive box shipping fees. Buy once, download the organized master directories, and print standard pages on-demand at home.
              </p>

              <div className="w-full h-px bg-brand-tan"></div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-brand-sage-dark">
                <div className="flex items-center">
                  <ShieldCheck className="w-4 h-4 text-brand-clay mr-2 shrink-0" />
                  <span>950+ unique printable pages</span>
                </div>
                <div className="flex items-center">
                  <ShieldCheck className="w-4 h-4 text-brand-clay mr-2 shrink-0" />
                  <span>Includes standard A4 &amp; US Letter</span>
                </div>
                <div className="flex items-center">
                  <ShieldCheck className="w-4 h-4 text-brand-clay mr-2 shrink-0" />
                  <span>Monochrome-optimized file designs</span>
                </div>
                <div className="flex items-center">
                  <ShieldCheck className="w-4 h-4 text-brand-clay mr-2 shrink-0" />
                  <span>unlimited replacement reprints</span>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Input Box */}
            <div className="p-8 md:p-12 md:col-span-5 bg-[#F4EFE6] border-l border-brand-tan flex flex-col justify-between space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-brand-sage tracking-widest line-through block">
                  Original Price $49.00
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="font-serif text-5xl font-extrabold text-brand-sage-dark">$19</span>
                  <span className="text-xs font-bold text-brand-clay uppercase">.00 USD</span>
                </div>
                <span className="inline-block bg-brand-terracotta text-brand-cream text-[9px] font-bold uppercase py-0.5 px-2 rounded tracking-wide">
                  Save 60% Promotional offer
                </span>
              </div>

              {/* Conversion Input Form */}
              <form onSubmit={openCheckoutWithEmail} className="space-y-3">
                <label className="block text-[11px] font-bold text-brand-sage-dark" htmlFor="hero-pricing-email">
                  Parent's Email Address:
                </label>
                <input
                  type="email"
                  required
                  id="hero-pricing-email"
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  placeholder="e.g. mama@happyhome.com"
                  className="w-full bg-brand-cream text-sm text-brand-sage-dark py-2.5 px-3.5 rounded-xl border border-brand-tan focus:outline-none focus:border-brand-sage transition-all"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-4 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-cream bg-brand-sage hover:bg-[#3E4E42] transition-colors shadow-xs cursor-pointer"
                  id="pricing-cta-access"
                >
                  Get Instant Access
                </button>
              </form>

              <div className="border-t border-brand-tan/80 pt-3">
                <span className="text-[10px] text-brand-sage/80 flex items-center justify-center md:justify-start">
                  🔐 One-time processing under absolute SSL encryption.
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION SECTION */}
      <section id="faq" className="py-16 md:py-24 bg-brand-cream border-b border-brand-tan">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#AA7C11]">Reassurance Checklist</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2B] font-normal leading-tight">
              Frequently Asked Questions
            </h2>
            <div className="w-12 h-1 bg-brand-clay mx-auto rounded-full mt-2"></div>
          </div>

          <div className="space-y-4" id="faq-list">
            {BUNDLE_FAQS.map((faq) => {
              const isOpen = !!faqOpen[faq.id];
              return (
                <div key={faq.id} className="border border-brand-tan rounded-2xl bg-brand-cream overflow-hidden">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left font-semibold text-xs md:text-sm text-brand-sage-dark hover:bg-[#F4EFE6]/30 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-brand-sage shrink-0 transition-transform duration-200 ${
                        isOpen ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-5 border-t border-brand-tan/40 text-xs md:text-sm text-brand-sage leading-relaxed text-left bg-brand-tan/10">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. FINAL CTA CALLING SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-brand-cream to-[#F4EFE6] border-b border-brand-tan text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <span className="text-xs font-extrabold tracking-widest text-brand-clay uppercase block">
            Cultivate Childhood Development
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2C2C2B] leading-tight font-normal">
            Give Your Child the Perfect Foundation of Screen-Free Sensory Play.
          </h2>
          <p className="text-xs md:text-sm text-brand-sage max-w-2xl mx-auto leading-relaxed">
            Enhance pre-writing grips, reading sounds, and critical numeracy ratios away from continuously flashing pixels. Instant downloads of 950+ unique printable files.
          </p>
          <div className="pt-4">
            <button
              onClick={() => {
                setParentEmail("");
                setCheckoutOpen(true);
              }}
              className="inline-flex items-center justify-center px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest text-[#FDFBF7] bg-brand-sage hover:bg-brand-sage-dark transition-all duration-300 shadow-md shadow-brand-sage/10 hover:-translate-y-0.5 transform cursor-pointer"
              id="final-cta-btn"
            >
              <Download className="w-4 h-5 mr-2" />
              <span>Purchase the Complete Bundle Now ($19)</span>
            </button>
          </div>
        </div>
      </section>

      {/* 10. CLEAN MINIMALIST FOOTER */}
      <footer className="bg-[#FDFBF7] py-12 border-t border-brand-tan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-xs text-brand-sage/80 space-y-6 md:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-[#3E4E42]">LITTLE SPROUTS PRINTABLES CORP</span>
            <span>&bull; © 2026. All rights reserved.</span>
          </div>
          <div className="flex space-x-6 font-semibold">
            <a href="#" className="hover:text-[#3E4E42] transition-colors">Safety Standards</a>
            <a href="#" className="hover:text-[#3E4E42] transition-colors">Teaching Licenses</a>
            <a href="#" className="hover:text-[#3E4E42] transition-colors">Client Support</a>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        initialEmail={parentEmail}
      />
      <SourceCodeModal
        isOpen={sourceModalOpen}
        onClose={() => setSourceModalOpen(false)}
      />

    </div>
  );
}
