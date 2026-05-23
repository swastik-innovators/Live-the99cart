"use client";

import { ShieldCheck, Lock, CreditCard, Loader2, CheckCircle, AlertCircle, ShoppingBag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState, useMemo } from "react";
import { formatPrice, calculateTax, validateCoupon } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const ITEMS = [
  { id: "1", title: "Able Pro Admin Template", price: 49, license: "Personal" },
  { id: "2", title: "Premium Line Icon Set", price: 24, license: "Commercial" }
];

export default function CheckoutPage() {
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [discount, setDiscount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<"IDLE" | "SUCCESS" | "FAILED">("IDLE");

  const subtotal = useMemo(() => ITEMS.reduce((acc, item) => acc + item.price, 0), []);
  const tax = useMemo(() => calculateTax(subtotal), [subtotal]);
  const total = useMemo(() => (subtotal + tax) - (subtotal * discount), [subtotal, tax, discount]);

  const handleApplyCoupon = () => {
    setCouponError("");
    const result = validateCoupon(couponCode, subtotal);
    if (result.valid) {
      setDiscount(result.discount);
    } else {
      setCouponError("Invalid or expired coupon code.");
      setDiscount(0);
    }
  };

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentStatus("SUCCESS");
    }, 3000);
  };

  if (paymentStatus === "SUCCESS") {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 bg-background animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-success/20">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-extrabold text-foreground mb-4">Payment Successful!</h1>
        <p className="text-muted text-center max-w-md mb-10 leading-relaxed">
          Thank you for your purchase. An email with your receipt and download links has been sent to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
          <Link href="/dashboard/customer/customer/downloads" className="flex-1 px-8 py-4 bg-primary text-white text-center rounded-xl font-bold hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all">
            Go to Downloads
          </Link>
          <Link href="/explore" className="flex-1 px-8 py-4 bg-light-bg border border-border text-foreground text-center rounded-xl font-bold hover:bg-background transition-all">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" className="p-2 rounded-full hover:bg-light-bg text-muted transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="text-3xl font-extrabold text-foreground">Checkout</h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left - Billing & Payment */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-background border border-border rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="font-bold text-xl text-foreground mb-6 pb-4 border-b border-border flex items-center gap-3">
                <span className="w-7 h-7 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-xs">1</span>
                Billing Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm" placeholder="Doe" />
                </div>
              </div>
              <div className="mt-6 space-y-2">
                <label className="text-sm font-bold text-foreground">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm" placeholder="john@example.com" />
              </div>
            </div>

            <div className="bg-background border border-border rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="font-bold text-xl text-foreground mb-6 pb-4 border-b border-border flex items-center gap-3">
                <span className="w-7 h-7 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-xs">2</span>
                Payment Method
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <label className="relative p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer block">
                  <input type="radio" name="payment" className="hidden" defaultChecked />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-4 border-primary bg-white"></div>
                      <span className="font-bold text-foreground text-sm">Card</span>
                    </div>
                    <CreditCard className="w-5 h-5 text-primary" />
                  </div>
                </label>
                
                <label className="relative p-4 rounded-xl border border-border bg-background hover:bg-light-bg cursor-pointer block transition-all group">
                  <input type="radio" name="payment" className="hidden" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-border bg-white group-hover:border-primary"></div>
                      <span className="font-bold text-foreground text-sm">PayPal</span>
                    </div>
                    <span className="text-xs font-black text-primary italic">PayPal</span>
                  </div>
                </label>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Cardholder Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm" placeholder="JOHN DOE" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Card Number</label>
                  <div className="relative">
                    <input type="text" className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm" placeholder="0000 0000 0000 0000" />
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Expiry</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm" placeholder="MM/YY" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">CVC</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm" placeholder="123" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Order Summary */}
          <div className="flex flex-col gap-6">
            <div className="bg-light-bg border border-border rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="font-bold text-xl text-foreground mb-6 pb-4 border-b border-border">Order Summary</h2>
              
              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                {ITEMS.map(item => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex-1">
                      <span className="font-bold text-foreground text-sm block mb-0.5">{item.title}</span>
                      <span className="text-[10px] uppercase font-bold text-muted bg-background px-1.5 py-0.5 rounded border border-border inline-block">{item.license} License</span>
                    </div>
                    <span className="font-bold text-foreground text-sm">{formatPrice(item.price)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2">
                  <input 
                    type="text" 
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon code" 
                    className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary" 
                  />
                  <button onClick={handleApplyCoupon} className="px-4 py-2 bg-foreground text-background rounded-lg text-xs font-bold hover:bg-foreground/90 transition-colors">Apply</button>
                </div>
                {couponError && <p className="text-xs text-error font-medium">{couponError}</p>}
                {discount > 0 && <p className="text-xs text-success font-bold flex items-center gap-1.5"><CheckCircle className="w-3 h-3" /> Coupon applied: {(discount * 100)}% off</p>}
              </div>
              
              <div className="space-y-3 text-sm mb-6 pb-6 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-muted font-medium">Subtotal</span>
                  <span className="font-bold text-foreground">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted font-medium">Tax</span>
                  <span className="font-bold text-foreground">{formatPrice(tax)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-success">
                    <span className="font-medium">Discount</span>
                    <span className="font-bold">-{formatPrice(subtotal * discount)}</span>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-center mb-8">
                <span className="text-lg font-bold text-foreground">Total</span>
                <span className="text-3xl font-black text-foreground tracking-tight">{formatPrice(total)}</span>
              </div>
              
              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full h-14 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {isProcessing ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>
                    <Lock className="w-5 h-5" /> 
                    Pay {formatPrice(total)}
                  </>
                )}
              </button>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-background group hover:border-success/50 transition-colors">
                <ShieldCheck className="w-6 h-6 text-success shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-foreground">Secure Checkout</h4>
                  <p className="text-xs text-muted mt-0.5">Industry-standard 256-bit SSL encryption.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
