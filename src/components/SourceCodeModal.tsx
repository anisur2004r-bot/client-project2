/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Copy, Check, X, FileCode } from "lucide-react";

interface SourceCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SourceCodeModal({ isOpen, onClose }: SourceCodeModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Raw HTML description for copying
  const rawHtmlSuggestion = `<!-- 
  =========================================
  KIDS LEARNING PRINTABLE BUNDLE LANDING PAGE
  =========================================
  Fully responsive single HTML landing page.
  Prepared for you at: /worksheets-landing-page.html
  =========================================
-->`;

  const handleCopyPath = () => {
    navigator.clipboard.writeText("/worksheets-landing-page.html");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-sage-dark/60 backdrop-blur-xs">
      <div className="bg-brand-cream rounded-3xl max-w-lg w-full p-6 md:p-8 border border-brand-tan shadow-xl space-y-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-charcoal/60 hover:text-brand-charcoal transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-brand-sage-light flex items-center justify-center text-brand-sage mx-auto">
            <FileCode className="w-6 h-6" />
          </div>
          <h3 className="serif-title text-2xl text-brand-sage-dark font-normal">Single HTML Landing Page</h3>
          <p className="text-xs text-brand-charcoal/70 max-w-sm mx-auto leading-relaxed">
            As requested, I have generated a pristine, single-file HTML version containing the full theme, Tailwind CDN, and interactive segments inside your workspace:
          </p>
        </div>

        {/* Path highlight area */}
        <div className="bg-brand-tan/45 rounded-2xl p-4 border border-brand-tan flex items-center justify-between">
          <div className="space-y-0.5 text-left">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-sage">File Path in Project:</span>
            <code className="text-xs font-mono text-brand-sage-dark font-semibold">/worksheets-landing-page.html</code>
          </div>
          <button
            onClick={handleCopyPath}
            className="bg-white hover:bg-brand-sage-light border border-brand-tan/80 text-brand-sage-dark text-xs font-semibold py-1.5 px-3.5 rounded-lg flex items-center space-x-1 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-600" />
                <span className="text-green-600">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-brand-sage" />
                <span>Copy Path</span>
              </>
            )}
          </button>
        </div>

        <div className="text-xs text-brand-charcoal/80 space-y-2 text-left bg-white p-4 rounded-xl border border-brand-tan/30">
          <p className="font-semibold text-brand-sage-dark">How to use this landing page in production:</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Open the file explorer inside your AI Studio code panel.</li>
            <li>Locate <code className="font-mono bg-brand-sage-light px-1 text-brand-sage-dark">worksheets-landing-page.html</code>.</li>
            <li>Click Settings or Export options to download it. It is fully ready to deploy instantly to netlify, vercel, or any public static hosting!</li>
          </ul>
        </div>

        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full bg-brand-sage hover:bg-brand-sage-dark text-white text-xs font-bold uppercase tracking-widest py-3 rounded-full transition-colors"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
}
