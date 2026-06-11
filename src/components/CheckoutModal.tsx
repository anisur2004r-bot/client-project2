/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { X, ShieldCheck, Mail, CreditCard, Lock, Sparkles, Check, Gift } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEmail?: string;
}

export default function CheckoutModal({ isOpen, onClose, initialEmail = "" }: CheckoutModalProps) {
  const [email, setEmail] = useState(initialEmail);
  const [selectedPack, setSelectedPack] = useState<"standard" | "combo">("standard");
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const basePrice = selectedPack === "standard" ? 19.0 : 24.99;
  const discountAmount = couponApplied ? basePrice * 0.15 : 0;
  const finalPrice = Math.max(0, basePrice - discountAmount).toFixed(2);

  const applyCoupon = () => {
    if (couponCode.trim().toUpperCase() === "EARLYBIRD" || couponCode.trim().toUpperCase() === "HELLOSPRING") {
      setCouponApplied(true);
    } else {
      alert("Invalid code! Try code: 'EARLYBIRD' for 15% off!");
    }
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      alert("Please enter a valid parent email address.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCompleted(true);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-sage-dark/60 backdrop-blur-xs">
      <div className="bg-brand-cream rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 border border-brand-tan shadow-xl relative text-left">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-charcoal/60 hover:text-brand-charcoal transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <form onSubmit={handleCheckoutSubmit} className="space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-sage">Secure Payment Gateway</span>
              <h3 className="serif-title text-2xl font-normal text-brand-sage-dark">Checkout Your Learning Bundle</h3>
            </div>

            {/* Selected Package Blocks */}
            <div className="space-y-3">
              <div
                onClick={() => setSelectedPack("standard")}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedPack === "standard"
                    ? "bg-brand-tan border-brand-sage shadow-xs"
                    : "bg-white border-brand-tan/60 hover:border-brand-tan"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="block text-xs font-bold text-brand-sage-dark">Little Sprouts Master Bundle (Standard)</span>
                    <span className="block text-[11px] text-brand-charcoal/70 mt-1">950+ Printable PDF pages for Ages 3-6</span>
                  </div>
                  <span className="font-serif font-bold text-base text-brand-sage-dark">$19.00</span>
                </div>
              </div>

              <div
                onClick={() => setSelectedPack("combo")}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedPack === "combo"
                    ? "bg-brand-tan border-brand-sage shadow-xs"
                    : "bg-white border-brand-tan/60 hover:border-brand-tan"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="block text-xs font-bold text-brand-sage-dark flex items-center gap-1.5">
                      The Ultimate Montessori Grow Pack (Best Value)
                      <span className="bg-brand-sage text-white text-[8px] font-bold uppercase py-0.5 px-1.5 rounded-full">
                        Growth Pack!
                      </span>
                    </span>
                    <span className="block text-[11px] text-brand-charcoal/70 mt-1">
                      950+ sheets PLUS 50 Milestone charts &amp; certificates template.
                    </span>
                  </div>
                  <span className="font-serif font-bold text-base text-brand-sage-dark">$24.99</span>
                </div>
              </div>
            </div>

            {/* Email field */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-brand-sage-dark flex items-center">
                <Mail className="w-3.5 h-3.5 text-brand-sage mr-1.5" />
                <span>Primary Email Address (File delivery):</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. mama@earthkids.org"
                className="w-full bg-white text-sm text-brand-sage-dark py-2.5 px-4 rounded-xl border border-brand-tan focus:outline-none focus:border-brand-sage transition-all"
              />
              <span className="text-[10px] text-brand-charcoal/60 block">This is where your secure PDF file zips will be immediately dispatched.</span>
            </div>

            {/* Billing fields */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-brand-sage-dark flex items-center">
                <CreditCard className="w-3.5 h-3.5 text-brand-sage mr-1.5" />
                <span>Simulated Card Details:</span>
              </label>
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Card Number (e.g. 4000 1234 5678 9010)"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-white text-sm text-brand-sage-dark py-2.5 px-4 rounded-xl border border-brand-tan focus:outline-none focus:border-brand-sage transition-all"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full bg-white text-sm text-brand-sage-dark py-2.5 px-4 rounded-xl border border-brand-tan focus:outline-none focus:border-brand-sage transition-all text-center"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    maxLength={3}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-full bg-white text-sm text-brand-sage-dark py-2.5 px-4 rounded-xl border border-brand-tan focus:outline-none focus:border-brand-sage transition-all text-center"
                  />
                </div>
              </div>
            </div>

            {/* Coupons Block */}
            <div className="space-y-1.5 bg-brand-sage-light/50 p-3 rounded-2xl border border-brand-tan/40">
              <span className="text-[10px] font-bold text-brand-sage uppercase flex items-center">
                <Gift className="w-3 h-3 mr-1" /> Coupon Code
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  placeholder="Type: EARLYBIRD"
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 bg-white text-xs py-1.5 px-3 rounded-lg border border-brand-tan focus:outline-none focus:border-brand-sage"
                />
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="bg-brand-sage text-white text-[11px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg hover:bg-brand-sage-dark transition-all"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <span className="text-[10px] text-green-700 font-semibold block mt-1">
                  ✓ Code Applied! 15% Promotional Discount active.
                </span>
              )}
            </div>

            {/* Summary calculations */}
            <div className="border-t border-brand-tan pt-3 space-y-1.5 text-xs text-brand-sage">
              <div className="flex justify-between">
                <span>Product Base Price:</span>
                <span>${basePrice.toFixed(2)}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-green-700 font-semibold">
                  <span>Promo Discount:</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-brand-sage-dark border-t border-brand-tan/60 pt-2 text-[14px]">
                <span>Payable Total:</span>
                <span>${finalPrice} USD</span>
              </div>
            </div>

            {/* Submit checkout button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-sage hover:bg-brand-sage-dark text-white text-xs font-bold uppercase tracking-widest py-4 rounded-full transition-colors flex items-center justify-center space-x-2 shadow-md cursor-pointer"
            >
              {isSubmitting ? (
                <span>Authorizing Security Keys...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 mr-1.5" />
                  <span>Secure Complete Checkout: ${finalPrice}</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center space-x-2 text-[10px] text-brand-charcoal/60">
              <Lock className="w-3.5 h-3.5 text-brand-sage" />
              <span>SSL Secured &bull; 100% Satisfaction Checked</span>
            </div>
          </form>
        ) : (
          <div className="space-y-6 text-center py-6">
            <div className="w-16 h-16 rounded-full bg-brand-sage-light flex items-center justify-center text-brand-sage mx-auto animate-bounce">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-brand-sage font-bold">Thank You For Your Purchase!</span>
              <h3 className="serif-title text-3xl font-normal text-brand-sage-dark">Order Completed Successfully</h3>
              <p className="text-xs text-brand-charcoal/70 max-w-sm mx-auto leading-relaxed">
                We have generated secure, high-definition download vouchers and sent them straight to <b className="text-brand-sage-dark">{email}</b>.
              </p>
            </div>

            <div className="bg-brand-tan p-5 rounded-3xl border border-brand-tan space-y-3">
              <span className="text-[10px] font-bold text-brand-sage uppercase tracking-wider block">Downloads Ready:</span>
              
              <div className="space-y-2">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Simulated download of 'Little_Sprouts_Worksheets_Pack.zip' started (950 pages).");
                  }}
                  className="w-full bg-brand-sage hover:bg-brand-sage-dark text-[#FDFBF7] text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Download Master 950+ Pack (ZIP)</span>
                </a>

                {selectedPack === "combo" && (
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert("Simulated download of 'Childhood_Milestones_Voucher.zip' started (50 pages).");
                    }}
                    className="w-full bg-brand-sage-light text-brand-sage-dark hover:bg-brand-tan/60 text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-colors"
                  >
                    <span>Download Achievement Checklists (ZIP)</span>
                  </a>
                )}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="w-full text-xs font-bold text-brand-sage uppercase hover:underline"
              >
                Close Window &bull; Continue Browsing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
