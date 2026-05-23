"use client";

import { useState, useEffect, useMemo } from "react";
import { ProductCard } from "@/components/shared/ProductCard";
import { FAQ } from "@/components/FAQ";
import { 
  ArrowRight, Sparkles, Zap, ShieldCheck, Download, Users, 
  Star, CheckCircle, Heart, Eye, Search, Store, Briefcase, Globe,
  Shield, MessageSquare, Flame, Clock, Award, Compass
} from "lucide-react";
import Link from "next/link";

interface Product {
  id: string;
  title: string;
  author: string;
  price: number;
  rating: number;
  sales: number;
  category: string;
  imageUrl: string;
}

const CATEGORIES = [
  { name: "UI Kits", label: "UI kits", count: 1240, icon: "🎨" },
  { name: "Templates", label: "Templates", count: 3400, icon: "📄" },
  { name: "Source Code", label: "Source code", count: 850, icon: "💻" },
  { name: "AI Prompts", label: "AI prompts", count: 2100, icon: "🤖" },
  { name: "Icons", label: "Icons", count: 5600, icon: "🎯" },
  { name: "Courses", label: "Courses", count: 150, icon: "🎓" }
];

const CURATED_PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Able Pro Admin Template - Next.js Full Stack",
    author: "Phoenix Coded",
    price: 49.00,
    rating: 4.9,
    sales: 3400,
    category: "Templates",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p2",
    title: "SaaS Starter Kit with Authentication & Billing",
    author: "UI Forge",
    price: 79.00,
    rating: 4.8,
    sales: 1250,
    category: "Source Code",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p3",
    title: "E-Commerce Dashboard UI Kit - Figma & React",
    author: "Design Studio",
    price: 39.00,
    rating: 4.7,
    sales: 890,
    category: "UI Kits",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p4",
    title: "Mastering Next.js 15: The Complete Guide",
    author: "DevAcademy",
    price: 99.00,
    rating: 5.0,
    sales: 4200,
    category: "Courses",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p5",
    title: "Premium Line Icon Set - 2000+ Icons",
    author: "Iconix",
    price: 24.00,
    rating: 4.6,
    sales: 560,
    category: "Icons",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p6",
    title: "AI Midjourney Prompt Library for Marketers",
    author: "Prompt Base",
    price: 19.00,
    rating: 4.9,
    sales: 8200,
    category: "AI Prompts",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p7",
    title: "NextJS 15 E-Commerce boilerplate code",
    author: "UI Forge",
    price: 89.00,
    rating: 4.9,
    sales: 2100,
    category: "Source Code",
    imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p8",
    title: "Modern Portfolio React Template",
    author: "Design Studio",
    price: 29.00,
    rating: 4.8,
    sales: 1100,
    category: "Templates",
    imageUrl: "https://images.unsplash.com/photo-1547119957-637f8679db1e?q=80&w=800&auto=format&fit=crop"
  }
];

const TOP_SELLERS = [
  { name: "Phoenix Coded", sales: "15k+", products: 42, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop" },
  { name: "Design Studio", sales: "8k+", products: 156, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" },
  { name: "UI Forge", sales: "5k+", products: 24, avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop" },
  { name: "DevAcademy", sales: "12k+", products: 8, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" }
];

export default function Home() {
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [activeCategoryTab, setActiveCategoryTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

  // Fetch live products from backend database if available
  const fetchLiveProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products?status=active`);
      const res = await response.json();
      if (response.ok && res.success && res.data?.length > 0) {
        // Map database products to UI interface
        const mapped: Product[] = res.data.map((p: any) => ({
          id: p.id,
          title: p.title,
          author: p.seller?.store_name || "Platform Creator",
          price: Number(p.price) || 0.00,
          rating: Number(p.average_rating) || 5.0,
          sales: p.total_sales || 0,
          category: p.category?.name || "Templates",
          imageUrl: p.thumbnail || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
        }));
        setDbProducts(mapped);
      }
    } catch (err) {
      console.warn("API Server products endpoint offline. Curated catalog fallbacks active.", err);
    }
  };

  useEffect(() => {
    fetchLiveProducts();
  }, []);

  // Merge database products with fallback curated products (deduplicating)
  const allMergedProducts = useMemo(() => {
    const productsMap = new Map<string, Product>();
    
    // Add curated fallbacks first
    CURATED_PRODUCTS.forEach(p => productsMap.set(p.id, p));
    
    // Overwrite/Append live database products if available
    dbProducts.forEach(p => productsMap.set(p.id, p));
    
    return Array.from(productsMap.values());
  }, [dbProducts]);

  // Filters
  const filteredCategoryProducts = useMemo(() => {
    let result = allMergedProducts;
    
    if (activeCategoryTab !== "All") {
      result = result.filter(p => p.category.toLowerCase().includes(activeCategoryTab.toLowerCase()) || activeCategoryTab.toLowerCase().includes(p.category.toLowerCase()));
    }

    if (searchQuery.trim()) {
      result = result.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    return result;
  }, [allMergedProducts, activeCategoryTab, searchQuery]);

  const trendingProducts = useMemo(() => {
    return allMergedProducts.filter(p => p.rating >= 4.8).slice(0, 6);
  }, [allMergedProducts]);

  const newlyLaunched = useMemo(() => {
    // Return latest products
    return allMergedProducts.slice(0, 4);
  }, [allMergedProducts]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSuccess(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSuccess(false), 5000);
    }
  };

  return (
    <div className="w-full flex flex-col min-h-screen relative overflow-hidden bg-background">
      
      {/* 🔮 Premium SaaS Grid Background & Radial Spotlights */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10"></div>
      
      {/* Vibrant Radial Lights */}
      <div className="absolute top-[-5%] left-[15%] w-[450px] h-[450px] rounded-full bg-primary/15 blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-[10%] right-[10%] w-[450px] h-[450px] rounded-full bg-secondary/15 blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-[-10%] left-[45%] w-[350px] h-[250px] rounded-full bg-pink-500/10 blur-[100px] pointer-events-none -z-10"></div>

      {/* 🚀 Center Aligned Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 w-full border-b border-border/40 relative">
        
        {/* Left Floating Card - Live Earnings (Only visible on XL desktop) */}
        <div className="absolute left-[3%] top-[25%] w-60 bg-background/80 backdrop-blur-xl border border-border rounded-3xl p-5 shadow-2xl shadow-primary/10 hidden xl:flex flex-col animate-bounce" style={{ animationDuration: '6s' }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-black uppercase text-muted tracking-wider">Gross Revenue</span>
            <span className="text-[10px] font-black uppercase text-success bg-success/15 px-2 py-0.5 rounded-full">+18.2%</span>
          </div>
          <span className="text-2xl font-black text-foreground tracking-tighter">$12,450.00</span>
          <div className="w-full bg-border rounded-lg h-2 mt-4 overflow-hidden">
            <div className="bg-primary h-full rounded-lg" style={{ width: '75%' }}></div>
          </div>
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border/40">
            <div className="w-2.5 h-2.5 rounded-full bg-success animate-pulse"></div>
            <span className="text-[9px] font-bold text-muted uppercase">Syncing live database</span>
          </div>
        </div>

        {/* Right Floating Card - Sales Alert (Only visible on XL desktop) */}
        <div className="absolute right-[3%] top-[30%] w-64 bg-background/80 backdrop-blur-xl border border-border rounded-3xl p-5 shadow-2xl shadow-secondary/10 hidden xl:flex flex-col animate-bounce" style={{ animationDuration: '8s', animationDelay: '1s' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary text-lg">🚀</div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-black uppercase text-muted tracking-wider block">Recent Sale</span>
              <span className="text-xs font-black text-foreground truncate block">Able Pro Admin Template</span>
            </div>
          </div>
          <div className="flex justify-between items-center mt-3 pt-3 border-t border-border/40">
            <span className="text-[10px] font-bold text-muted">Seller Payout</span>
            <span className="text-xs font-black text-foreground">$49.00</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-8 relative">
          
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-background/80 backdrop-blur-sm border border-border text-foreground font-black text-xs uppercase tracking-wider shadow-sm transition-transform hover:scale-105 duration-300">
            <ShieldCheck className="w-4 h-4 text-success" />
            <span>Trusted by 25,000+ Vetted Digital Creators</span>
          </div>

          {/* Marketing Centered Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground tracking-tighter leading-none">
            High-Converting <span className="bg-gradient-to-r from-violet-600 via-primary to-secondary bg-clip-text text-transparent">Digital Assets</span> <br />
            To Build Products in Seconds
          </h1>

          {/* Marketing Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed font-semibold">
            Explore audited premium UI Kits, responsive website templates, secure source-code bundles, ebooks, and AI prompt libraries from top global vetted sellers.
          </p>

          {/* Twin Action Buttons (Center Aligned) */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <Link 
              href="/login" 
              className="w-full sm:w-auto h-14 px-8 inline-flex items-center justify-center rounded-xl bg-primary text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-primary/20 hover:bg-primary/95 hover:shadow-xl hover:shadow-primary/30 transition-all transform active:scale-95 duration-200"
            >
              <Zap className="w-4 h-4 mr-2" /> Login & Enter Store
            </Link>
            <a 
              href="http://localhost:3002/login" 
              target="_blank"
              className="w-full sm:w-auto h-14 px-8 inline-flex items-center justify-center rounded-xl bg-background text-foreground font-black text-sm uppercase tracking-wider border border-border hover:bg-light-bg hover:border-primary/50 transition-all transform active:scale-95 duration-200"
            >
              <Store className="w-4 h-4 mr-2 text-secondary" /> Become a Seller
            </a>
          </div>

          {/* Search Bar inside Hero */}
          <div className="max-w-xl mx-auto relative pt-4">
            <div className="relative flex items-center bg-background border-2 border-border focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 rounded-2xl overflow-hidden shadow-lg px-4 py-2.5 transition-all">
              <Search className="w-5 h-5 text-muted shrink-0 mr-2.5" />
              <input 
                type="text" 
                placeholder="Search templates, source code, UI kits..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-foreground text-sm font-semibold placeholder-muted"
              />
            </div>
            
            {/* Quick search categories */}
            <div className="flex flex-wrap justify-center gap-2 mt-3.5">
              {["NextJS", "Figma", "SaaS Starter", "Dashboard", "Admin Template"].map(tag => (
                <button 
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="px-2.5 py-1 bg-light-bg hover:bg-border border border-border rounded-lg text-[10px] uppercase font-black text-muted transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {/* Social Proof metrics */}
          <div className="flex items-center justify-center gap-12 pt-10 flex-wrap max-w-xl mx-auto border-t border-border/50">
            <div className="text-center">
              <div className="text-2xl font-black text-foreground">50k+</div>
              <span className="text-[10px] text-muted uppercase font-black tracking-wider">Premium Downloads</span>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-foreground">1,240+</div>
              <span className="text-[10px] text-muted uppercase font-black tracking-wider">Vetted Creators</span>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-foreground">99.9%</div>
              <span className="text-[10px] text-muted uppercase font-black tracking-wider">Download Uptime</span>
            </div>
          </div>

        </div>
      </section>

      {/* 🎨 Interactive Categories Tab Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-light-bg/20">
        <div className="max-w-[1440px] mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary/15 text-secondary text-[10px] font-black uppercase tracking-wider mb-2">
                <Compass className="w-3.5 h-3.5" /> Discovery Hub
              </span>
              <h2 className="text-3xl font-black text-foreground tracking-tight">Explore curated products</h2>
              <p className="text-sm text-muted font-bold mt-1">Select a category below to instantly filter our verified commercial catalog.</p>
            </div>
            
            <div className="flex gap-2 shrink-0 overflow-x-auto pb-2">
              {["All", "Templates", "UI Kits", "Source Code", "AI Prompts", "Icons"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCategoryTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
                    activeCategoryTab === tab
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/25"
                      : "bg-background border-border text-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {filteredCategoryProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCategoryProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="p-20 text-center border border-dashed border-border rounded-3xl bg-background">
              <Search className="w-10 h-10 text-muted/50 mx-auto mb-3" />
              <h3 className="text-base font-black text-foreground">No matching products found</h3>
              <p className="text-xs text-muted mt-1">Try resetting your search query or choosing another category tab.</p>
              <button 
                onClick={() => { setSearchQuery(""); setActiveCategoryTab("All"); }}
                className="mt-4 px-4 py-2 rounded-xl bg-light-bg border border-border text-xs font-black uppercase tracking-wider hover:bg-border transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* 🔥 Trending & Highly Vetted Products (Focus Area 2) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-[1440px] mx-auto space-y-12">
          
          <div className="flex justify-between items-end">
            <div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success/15 text-success text-[10px] font-black uppercase tracking-wider mb-2">
                <Flame className="w-3.5 h-3.5" /> High Performance
              </span>
              <h2 className="text-3xl font-black text-foreground tracking-tight">Best Rated Products</h2>
              <p className="text-sm text-muted font-bold mt-1">Our absolute highest rated digital items trusted by professional designers.</p>
            </div>
            
            <Link href="/explore" className="text-xs font-black text-primary hover:underline uppercase tracking-widest flex items-center gap-1">
              Browse Vetted Assets <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

        </div>
      </section>

      {/* ⏰ Newly Launched Grid Section (Focus Area 3) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-light-bg/10">
        <div className="max-w-[1440px] mx-auto space-y-12">
          
          <div className="flex justify-between items-end">
            <div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-black uppercase tracking-wider mb-2">
                <Clock className="w-3.5 h-3.5" /> Fresh Release
              </span>
              <h2 className="text-3xl font-black text-foreground tracking-tight">Newly Launched</h2>
              <p className="text-sm text-muted font-bold mt-1">The absolute latest resources uploaded directly into the catalog.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newlyLaunched.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

        </div>
      </section>

      {/* 👤 Top Verified Creators (Sellers section) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-[1440px] mx-auto space-y-12">
          
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary/15 text-secondary text-[10px] font-black uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" /> Premium Curators
            </span>
            <h2 className="text-3xl font-black text-foreground tracking-tight">Top Sellers</h2>
            <p className="text-sm text-muted font-bold max-w-xl mx-auto">Manually vetted creators producing state-of-the-art SaaS templates, UI toolkits, and codebases.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOP_SELLERS.map((seller, i) => (
              <div key={i} className="bg-background border border-border rounded-2xl p-6 text-center flex flex-col items-center hover:border-primary/30 transition-all hover:shadow-md group">
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-border shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
                  <img src={seller.avatar} alt={seller.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-bold text-foreground text-base flex items-center gap-1 justify-center mb-1">
                  {seller.name} <CheckCircle className="w-4 h-4 text-primary" />
                </h3>
                <div className="flex items-center gap-3 text-xs text-muted mb-6 font-semibold">
                  <span>{seller.sales} sales</span>
                  <span>•</span>
                  <span>{seller.products} products</span>
                </div>
                <Link 
                  href={`/explore`}
                  className="w-full py-2.5 rounded-xl bg-light-bg text-foreground font-black text-xs border border-border hover:bg-border transition-colors uppercase tracking-widest"
                >
                  View Catalog
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 🚀 SEO Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-light-bg/25">
        <div className="max-w-[1440px] mx-auto space-y-16">
          
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-foreground tracking-tight">High-Performance Marketplace Features</h2>
            <p className="text-sm text-muted font-bold max-w-xl mx-auto">We curate premium digital assets and enforce a rigorous vetting framework so you build with confidence.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-background p-6 rounded-2xl border border-border/60 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Download className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-black text-foreground">Instant Downloads</h3>
              <p className="text-xs text-muted font-semibold leading-relaxed">Files are ready to download immediately in your portal post purchase confirmation. Zero delays.</p>
            </div>

            <div className="bg-background p-6 rounded-2xl border border-border/60 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center">
                <Users className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-black text-foreground">Vetted Creators</h3>
              <p className="text-xs text-muted font-semibold leading-relaxed">We manually vet every single developer profile before granting publishing privileges, keeping quality top tier.</p>
            </div>

            <div className="bg-background p-6 rounded-2xl border border-border/60 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-warning/10 text-warning flex items-center justify-center">
                <ShieldCheck className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-black text-foreground">Encrypted Checkout</h3>
              <p className="text-xs text-muted font-semibold leading-relaxed">Transactions are processed using bank-grade secure integrations via Stripe, protecting your billing records.</p>
            </div>

            <div className="bg-background p-6 rounded-2xl border border-border/60 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Briefcase className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-black text-foreground">Simple Licensing</h3>
              <p className="text-xs text-muted font-semibold leading-relaxed">Simple commercial and personal licenses. No confusing legal templates. Build commercial SaaS projects safely.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 🚀 FAQ Accordion (Focus Area 5) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-foreground tracking-tight">Frequently Asked Questions</h2>
            <p className="text-sm text-muted font-bold">Have questions about the commercial licensing, templates, or payouts? Read support cases.</p>
          </div>
          <FAQ />
        </div>
      </section>

      {/* 📬 Modern Glassmorphic Newsletter Sign-Up Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <div className="bg-foreground text-background rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-transparent pointer-events-none"></div>
          
          <div className="space-y-4 text-left max-w-lg z-10">
            <span className="text-[10px] uppercase font-black tracking-widest text-primary bg-primary/20 px-3 py-1 rounded-full border border-primary/20">Newsletter</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Get weekly premium assets delivered to your inbox</h2>
            <p className="text-sm text-muted-foreground font-semibold leading-relaxed">Subscribe to receive exclusive SaaS starter codes, Midjourney prompt guidelines, templates, and creator discount alerts.</p>
          </div>

          <div className="w-full md:w-auto z-10 shrink-0">
            {newsletterSuccess ? (
              <div className="p-4 bg-success/20 border border-success/30 rounded-2xl text-success text-center">
                <p className="text-sm font-bold flex items-center justify-center gap-1.5"><CheckCircle className="w-4 h-4" /> Subscription Successful! Check your email.</p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md w-full">
                <input 
                  type="email" 
                  placeholder="Enter your professional email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="w-full sm:w-64 px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm font-semibold focus:outline-none focus:border-primary placeholder-muted"
                />
                <button type="submit" className="h-12 px-6 rounded-xl bg-primary text-white font-black text-sm hover:bg-primary/95 transition-all shadow-md active:scale-95 uppercase tracking-wider shrink-0">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
