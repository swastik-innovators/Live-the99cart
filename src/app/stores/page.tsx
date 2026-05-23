"use client";

import { StoreCard } from "@/components/storefront/StoreCard";
import { Search, SlidersHorizontal, ArrowRight, TrendingUp, Sparkles, Award } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const MOCK_STORES = [
  {
    name: "StudioX Design Hub",
    slug: "studiox",
    logo: "https://images.unsplash.com/photo-1635332396679-419df763f43b?q=80&w=200",
    banner: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600",
    category: "UI Kits",
    rating: 4.9,
    followers: 8400,
    productCount: 42,
    verified: true,
    description: "Premium Next.js templates and Figma UI kits for startups."
  },
  {
    name: "Pixel Perfect",
    slug: "pixel-perfect",
    logo: "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?q=80&w=200",
    banner: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=600",
    category: "Graphics",
    rating: 4.8,
    followers: 3200,
    productCount: 128,
    verified: true,
    description: "Handcrafted icons and vector illustrations for modern brands."
  },
  {
    name: "Code Forge",
    slug: "code-forge",
    logo: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=200",
    banner: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600",
    category: "Source Code",
    rating: 4.7,
    followers: 15600,
    productCount: 85,
    verified: false,
    description: "Full-stack Boilerplates and API solutions."
  },
  {
    name: "Motion Masters",
    slug: "motion-masters",
    logo: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=200",
    banner: "https://images.unsplash.com/photo-1550745679-33f01f00880e?q=80&w=600",
    category: "Templates",
    rating: 4.9,
    followers: 2400,
    productCount: 15,
    verified: true,
    description: "Premium After Effects and Lottie animations."
  }
];

export default function StoresDirectoryPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent -z-10"></div>
        
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-[10px] font-black uppercase tracking-widest text-primary mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> Discover The Creator Economy
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-foreground tracking-tight mb-6">
            Elite Seller <span className="text-primary">Showcase</span>
          </h1>
          <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed mb-10">
            Meet the world-class creators building the future of digital assets. From UI kits to enterprise templates, explore stores that matter.
          </p>
          
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search stores by name, category, or keyword..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-16 pr-6 py-5 rounded-[24px] border border-border bg-background shadow-2xl shadow-black/5 focus:outline-none focus:border-primary transition-all text-lg font-medium"
            />
            <button className="absolute right-3 top-3 bottom-3 px-6 rounded-[18px] bg-primary text-white font-black text-sm hover:opacity-90 transition-all">
              Search
            </button>
          </div>
        </div>
      </section>

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide mb-16 pb-4">
          {["All Stores", "Trending", "New Arrivals", "UI Kits", "Source Code", "Graphics", "Videos", "Fonts"].map((cat, i) => (
            <button key={i} className={`px-6 py-3 rounded-2xl text-sm font-black whitespace-nowrap transition-all ${
              i === 0 ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-light-bg border border-border text-muted hover:text-foreground"
            }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Sections */}
        <div className="space-y-24">
          
          {/* Trending Stores */}
          <section>
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h2 className="text-3xl font-black text-foreground tracking-tight">Trending Stores</h2>
              </div>
              <button className="text-sm font-bold text-primary hover:underline flex items-center gap-1">View all <ArrowRight className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {MOCK_STORES.map((store, i) => (
                <StoreCard key={i} {...store} />
              ))}
            </div>
          </section>

          {/* Top Rated Section */}
          <section className="bg-light-bg rounded-[48px] p-8 md:p-16 border border-border">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-16">
              <div className="max-w-xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest mb-4">
                  <Award className="w-3.5 h-3.5" /> Top Rated Sellers
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight mb-6">Built on Trust and <span className="text-secondary">Quality</span></h2>
                <p className="text-muted font-medium text-lg leading-relaxed">Our top-rated sellers have maintained a consistent 4.8+ star rating over hundreds of transactions. Shop with absolute confidence.</p>
              </div>
              <Link href="#" className="px-10 py-4 bg-foreground text-background rounded-2xl font-black text-sm hover:opacity-90 transition-all">Explore Top Rated</Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MOCK_STORES.slice(0, 4).map((store, i) => (
                <StoreCard key={i} {...store} />
              ))}
            </div>
          </section>

          {/* All Stores Grid */}
          <section>
            <div className="flex items-center justify-between mb-10 pb-6 border-b border-border">
              <h2 className="text-2xl font-black text-foreground tracking-tight">All Verified Stores</h2>
              <button className="flex items-center gap-2 text-sm font-bold text-muted hover:text-primary">
                <SlidersHorizontal className="w-4 h-4" /> Filter
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {/* Simulation of many stores */}
              {[...MOCK_STORES, ...MOCK_STORES].map((store, i) => (
                <StoreCard key={i} {...store} />
              ))}
            </div>
            <div className="mt-16 flex justify-center">
              <button className="px-10 py-4 rounded-2xl border border-border bg-background font-black text-sm hover:bg-light-bg transition-all">
                Load More Stores
              </button>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
