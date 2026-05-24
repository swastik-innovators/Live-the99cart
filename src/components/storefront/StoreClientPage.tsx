"use client";

import { StoreHero } from "@/components/storefront/StoreHero";
import { StoreNav } from "@/components/storefront/StoreNav";
import { StoreProductGrid } from "@/components/storefront/StoreProductGrid";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { useState } from "react";
import Link from "next/link";
import { 
  MessageSquare, AlertCircle, HelpCircle, Check, X, ShieldAlert, 
  MapPin, Heart, ChevronDown, ChevronUp, Star 
} from "lucide-react";

interface StoreClientPageProps {
  store: any;
  products: any[];
}

export function StoreClientPage({ store, products }: StoreClientPageProps) {
  // Theme settings resolution
  const customTheme = store.custom_theme || {};
  const themeName = customTheme.theme_name || "Modern"; // Minimal, Creator, Modern
  const primaryColor = customTheme.primary_color || "#1654a0";
  const secondaryColor = customTheme.secondary_color || "#4F46E5";
  const fontFamily = customTheme.font_family || "Inter";
  const holidayMode = !!customTheme.holiday_mode;
  
  // Announcement settings
  const announcementEnabled = !!customTheme.announcement?.enabled;
  const announcementText = customTheme.announcement?.text || "";
  const announcementLink = customTheme.announcement?.link || "";

  // WhatsApp settings
  const whatsappEnabled = !!customTheme.whatsapp?.enabled;
  const whatsappNumber = customTheme.whatsapp?.number || "";

  // Sections display settings
  const visibleSections = customTheme.sections || {
    hero: true,
    featured: true,
    testimonials: true,
    faq: true,
    reviews: true,
    about: true
  };

  // FAQs list
  const faqs = customTheme.faqs || [];

  // Policy Modal state
  const [activePolicy, setActivePolicy] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Map socials
  const socialsList = Object.entries(store.social_links || {}).map(([platform, url]) => ({
    platform,
    url: url as string
  })).filter(s => s.url && s.platform !== "contact_email" && s.platform !== "seo_keywords");

  const storeData = {
    name: store.store_name,
    slug: store.store_slug,
    logo: store.profile_image || store.logo_url || "https://images.unsplash.com/photo-1635332396679-419df763f43b?q=80&w=200&auto=format&fit=crop",
    banner: store.banner_image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    verified: true,
    category: store.business_type || "Premium Templates & Assets",
    description: store.description || "Crafting modern, scalable, and high-conversion digital experiences.",
    rating: 5.0,
    reviewCount: 14,
    followers: 128,
    productCount: products.length || 0,
    joinedDate: store.created_at || "2026-05-17",
    status: (holidayMode ? "CLOSED" : "OPEN") as "OPEN" | "CLOSED",
    socials: socialsList
  };

  const productsData = products.map((p: any, i: number) => ({
    id: p.id || `sp-${i}`,
    title: p.title || p.name || `Asset v${i}`,
    author: storeData.name,
    price: Number(p.price) || 49.00,
    rating: Number(p.average_rating || p.rating) || 5.0,
    sales: p.total_sales || p.sales || 0,
    category: p.category_id || p.category || "Digital Assets",
    imageUrl: p.thumbnail || p.image || p.imageUrl || `https://images.unsplash.com/photo-${1551288049 + i}-bebda4e38f71?q=80&w=800&auto=format&fit=crop`
  }));

  // Map font imports
  const fontUrl = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/\s+/g, '+')}:wght@400;500;700;800;900&display=swap`;

  const getPolicyContent = (type: string) => {
    const pols = store.policies || {};
    switch (type) {
      case "terms": return pols.terms || "Standard licensing agreements apply. Purchased digital items can be utilized on single personal or commercial domains.";
      case "refund": return pols.refund || "Due to the digital nature of code templates and graphical files, purchases are non-refundable once download links are distributed.";
      case "shipping": return pols.shipping || "Instant automated download delivery. Software zip files and Figma links are generated immediately after checkout validation.";
      case "privacy": return pols.privacy || "We guard customer email credentials strictly and do not share metadata with third party agencies.";
      default: return "";
    }
  };

  const getPolicyTitle = (type: string) => {
    switch (type) {
      case "terms": return "Terms of Service / License Agreement";
      case "refund": return "Return & Refund Policy";
      case "shipping": return "Shipping & Instant Delivery Details";
      case "privacy": return "Privacy Protection Policy";
      default: return "";
    }
  };

  return (
    <div 
      className={`min-h-screen transition-colors duration-300 ${
        themeName === "Creator" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"
      }`}
      style={{ 
        "--primary-color": primaryColor, 
        "--secondary-color": secondaryColor,
        fontFamily: `'${fontFamily}', sans-serif`
      } as React.CSSProperties}
    >
      {/* Import Dynamic Font Style */}
      <style jsx global>{`
        @import url('${fontUrl}');
      `}</style>

      {/* Announcement Bar */}
      {announcementEnabled && announcementText && (
        <div className="bg-[#1654a0] text-white text-xs font-bold text-center py-2.5 px-4 flex items-center justify-center gap-2" style={{ backgroundColor: primaryColor }}>
          <span>{announcementText}</span>
          {announcementLink && (
            <a href={announcementLink} target="_blank" rel="noopener noreferrer" className="underline hover:text-white/85 text-[11px] font-black">
              Learn More &rarr;
            </a>
          )}
        </div>
      )}

      {/* Holiday Mode Block Banner */}
      {holidayMode && (
        <div className="bg-amber-500/10 border-b border-amber-500/25 p-4 text-center flex items-center justify-center gap-2 text-amber-650 dark:text-amber-400 font-bold text-xs">
          <ShieldAlert className="w-4 h-4 shrink-0 animate-bounce" />
          <span>This store is currently on holiday mode. Checkout and checkout payment systems are temporarily locked.</span>
        </div>
      )}

      {/* Hero section */}
      {visibleSections.hero && <StoreHero store={storeData} />}

      <StoreNav />
      
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-16">
          
          {/* Featured Collections Section */}
          {visibleSections.featured && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight">Featured Collections</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-lg border border-border/20">
                  <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800" alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-lg sm:text-xl font-black text-white mb-1">Premium Code Assets</h3>
                    <p className="text-white/80 text-[11px] font-bold uppercase tracking-wider">Top-tier React & Next Templates</p>
                  </div>
                </div>
                <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-lg border border-border/20">
                  <img src="https://images.unsplash.com/photo-1613909209432-7b48873e0142?q=80&w=800" alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-lg sm:text-xl font-black text-white mb-1">UI & UX Systems</h3>
                    <p className="text-white/80 text-[11px] font-bold uppercase tracking-wider">Atomically Structured Figma Files</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Product Grid */}
          <section id="products">
            <StoreProductGrid products={productsData} />
          </section>

          {/* About Section */}
          {visibleSections.about && (
            <section className={`rounded-3xl p-6 sm:p-12 border ${
              themeName === "Creator" ? "bg-slate-900 border-slate-800" : "bg-slate-100/50 border-slate-200"
            }`}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight">About {storeData.name}</h2>
                  <p className="text-muted text-sm leading-relaxed font-semibold">
                    {storeData.description}
                  </p>
                  <div className="grid grid-cols-2 gap-6 pt-4">
                    <div>
                      <h4 className="text-2xl font-black">100%</h4>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted mt-0.5">Secure Deliveries</p>
                    </div>
                    <div>
                      <h4 className="text-2xl font-black">24/7</h4>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted mt-0.5">Developer Support</p>
                    </div>
                  </div>
                </div>
                <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-xl border border-border/10">
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800" alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            </section>
          )}

          {/* FAQ Accordions Section */}
          {visibleSections.faq && faqs.length > 0 && (
            <section className="space-y-6 max-w-3xl mx-auto w-full">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-center">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {faqs.map((faq: any, idx: number) => (
                  <div 
                    key={idx} 
                    className={`border border-border rounded-2xl overflow-hidden transition-all ${
                      themeName === "Creator" ? "bg-slate-900/60" : "bg-white"
                    }`}
                  >
                    <button 
                      onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base"
                    >
                      <span>{faq.question}</span>
                      {openFaqIndex === idx ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
                    </button>
                    {openFaqIndex === idx && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-muted font-medium border-t border-border/40 pt-3 animate-in fade-in duration-200">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </main>

      {/* Footer policy links */}
      <footer className={`border-t border-border mt-20 ${
        themeName === "Creator" ? "bg-slate-900/40" : "bg-slate-100/50"
      }`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-black tracking-tight">{storeData.name}</h3>
            <p className="text-xs text-muted font-semibold leading-relaxed">
              Explore professional templates, assets, and licensing options customized for high conversion development.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-[10px] font-black text-muted uppercase tracking-widest">Store Policies</h4>
            <div className="flex flex-col gap-2 text-xs font-bold text-muted">
              <button onClick={() => setActivePolicy("terms")} className="hover:text-primary text-left">License Agreement</button>
              <button onClick={() => setActivePolicy("refund")} className="hover:text-primary text-left">Return & Refund Policy</button>
              <button onClick={() => setActivePolicy("shipping")} className="hover:text-primary text-left">Shipping & Delivery</button>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-[10px] font-black text-muted uppercase tracking-widest">Customer Care</h4>
            <div className="flex flex-col gap-2 text-xs font-bold text-muted">
              <button onClick={() => setActivePolicy("privacy")} className="hover:text-primary text-left">Privacy Policy</button>
              {store.social_links?.contact_email && (
                <a href={`mailto:${store.social_links.contact_email}`} className="hover:text-primary text-left">Contact Developer</a>
              )}
            </div>
          </div>
          <div className="p-5 bg-background rounded-2xl border border-border flex flex-col items-center justify-center text-center space-y-3 shadow shadow-black/[0.02]">
            <p className="text-[9px] font-black uppercase text-muted tracking-wider">Powered by</p>
            <span className="text-xs font-black tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">THE99CART</span>
          </div>
        </div>
        
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-border/50 text-center">
          <p className="text-[10px] font-black text-muted uppercase tracking-widest">
            © {new Date().getFullYear()} {storeData.name}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp chat bubble badge */}
      {whatsappEnabled && whatsappNumber && (
        <a 
          href={`https://wa.me/${whatsappNumber.replace(/[^\d+]/g, '')}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
        </a>
      )}

      {/* Policy Reader Modal */}
      {activePolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-background rounded-3xl border border-border p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-4 animate-scale-up text-left">
            <div className="flex justify-between items-start">
              <h3 className="text-base sm:text-lg font-black text-foreground">{getPolicyTitle(activePolicy)}</h3>
              <button 
                onClick={() => setActivePolicy(null)}
                className="text-muted hover:text-foreground p-1 border border-border rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-light-bg/40 border border-border/60 rounded-2xl text-xs sm:text-sm text-muted font-medium leading-relaxed whitespace-pre-line max-h-[60vh] overflow-y-auto">
              {getPolicyContent(activePolicy)}
            </div>
            <div className="pt-2 text-right">
              <button
                onClick={() => setActivePolicy(null)}
                className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/95 transition-all"
              >
                Accept & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
