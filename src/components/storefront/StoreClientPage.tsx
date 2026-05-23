"use client";

import { StoreHero } from "@/components/storefront/StoreHero";
import { StoreNav } from "@/components/storefront/StoreNav";
import { StoreProductGrid } from "@/components/storefront/StoreProductGrid";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { useState } from "react";
import Link from "next/link";

interface StoreClientPageProps {
  store: any;
  products: any[];
}

export function StoreClientPage({ store, products }: StoreClientPageProps) {
  // Create UI-friendly mapping format from DB response
  const storeData = {
    name: store.store_name,
    slug: store.store_slug,
    logo: store.profile_image || "https://images.unsplash.com/photo-1635332396679-419df763f43b?q=80&w=200&auto=format&fit=crop",
    banner: store.banner_image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    verified: true,
    category: store.business_type || "Premium Templates & Assets",
    description: store.description || "Crafting modern, scalable, and high-conversion digital experiences.",
    rating: 5.0,
    reviewCount: 24,
    followers: 180,
    productCount: products.length || 2,
    joinedDate: store.created_at || "2026-05-17",
    status: "OPEN" as const,
    socials: Object.entries(store.social_links || {}).map(([platform, url]) => ({
      platform,
      url: url as string
    }))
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

  // Apply custom theme colors if present in the store configurations
  const primaryColor = store.custom_theme?.primary_color || "#4F46E5";

  return (
    <div 
      className="min-h-screen bg-background"
      style={{ "--primary-color": primaryColor } as React.CSSProperties}
    >
      <StoreHero store={storeData} />
      <StoreNav />
      
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-20">
          
          {/* Featured Section */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-foreground tracking-tight">Featured Collections</h2>
              <Link href="#" className="text-sm font-bold text-primary hover:underline">View all collections</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-xl">
                <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800" alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-black text-white mb-2">Next.js 15 Masterclass</h3>
                  <p className="text-white/80 text-sm font-medium">Premium templates for high-performance apps.</p>
                </div>
              </div>
              <div className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-xl">
                <img src="https://images.unsplash.com/photo-1613909209432-7b48873e0142?q=80&w=800" alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-black text-white mb-2">Figma Design System</h3>
                  <p className="text-white/80 text-sm font-medium">Atomic design kits for agile teams.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Product Grid */}
          <section id="products">
            <StoreProductGrid products={productsData} />
          </section>

          {/* About Section */}
          <section className="bg-light-bg rounded-[40px] p-8 md:p-16 border border-border">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-black text-foreground mb-6 tracking-tight">About {storeData.name}</h2>
                <div className="space-y-4 text-muted font-medium leading-relaxed">
                  <p>{storeData.description}</p>
                  <p>Every product in our store is meticulously crafted by our team of senior designers and engineers, ensuring you get the best possible foundation for your next project.</p>
                </div>
                <div className="grid grid-cols-2 gap-6 mt-10">
                  <div>
                    <h4 className="text-2xl font-black text-foreground">100%</h4>
                    <p className="text-xs font-bold text-muted uppercase tracking-widest">Original Work</p>
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-foreground">24/7</h4>
                    <p className="text-xs font-bold text-muted uppercase tracking-widest">Expert Support</p>
                  </div>
                </div>
              </div>
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800" alt="" className="w-full h-full object-cover" />
              </div>
            </div>
          </section>

        </div>
      </main>

      <StoreFooter storeName={storeData.name} />
    </div>
  );
}
