"use client";

import { StoreHero } from "@/components/storefront/StoreHero";
import { StoreNav } from "@/components/storefront/StoreNav";
import { StoreProductGrid } from "@/components/storefront/StoreProductGrid";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, AlertTriangle, Construction } from "lucide-react";
import Link from "next/link";

const MOCK_STORE = {
  name: "StudioX Design Hub",
  slug: "studiox",
  logo: "https://images.unsplash.com/photo-1635332396679-419df763f43b?q=80&w=200&auto=format&fit=crop",
  banner: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
  verified: true,
  category: "Premium UI Kits & Templates",
  description: "Crafting modern, scalable, and high-conversion digital experiences. Specialized in Next.js templates and Figma UI kits for startups and enterprise teams.",
  rating: 4.9,
  reviewCount: 1240,
  followers: 8400,
  productCount: 42,
  joinedDate: "2023-01-12",
  status: "OPEN" as const,
  socials: [
    { platform: "twitter", url: "#" },
    { platform: "instagram", url: "#" },
    { platform: "github", url: "#" },
  ],
};

const MOCK_PRODUCTS = Array(12).fill(null).map((_, i) => ({
  id: `sp-${i}`,
  title: i % 2 === 0 ? `StudioX ${i} SaaS Dashboard` : `Ultra Minimal UI Kit v${i}`,
  author: "StudioX Design Hub",
  price: 29 + (i * 10),
  rating: 4.8,
  sales: 120 + (i * 10),
  category: i % 3 === 0 ? "UI Kits" : "Templates",
  imageUrl: `https://images.unsplash.com/photo-${1551288049 + i}-bebda4e38f71?q=80&w=800&auto=format&fit=crop`
}));

export default function StorePage() {
  const { slug } = useParams();
  const [store, setStore] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStorefrontData = async () => {
      try {
        setLoading(true);
        setError(null);

        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
        
        // 1. Fetch Store Profile by slug
        const storeResponse = await fetch(`${API_URL}/store/${slug}`);
        const storeRes = await storeResponse.json();

        if (!storeResponse.ok || !storeRes.success) {
          setError("NOT_FOUND");
          return;
        }

        // 2. Fetch Store Products
        const productsResponse = await fetch(`${API_URL}/store/${slug}/products`);
        const productsRes = await productsResponse.json();

        setStore(storeRes.data);
        setProducts(productsRes.success ? productsRes.data : []);
      } catch (err) {
        console.error("Failed to load storefront", err);
        setError("NOT_FOUND");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchStorefrontData();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-sm font-black uppercase tracking-widest text-muted">Loading Storefront...</p>
      </div>
    );
  }

  if (error === "NOT_FOUND" || !store) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-error/10 text-error rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-black text-foreground mb-4 tracking-tight">Store Not Found</h1>
        <p className="text-muted max-w-md mb-8">The store you are looking for doesn't exist or has moved. Please check the URL and try again.</p>
        <Link href="/stores" className="px-8 py-3 bg-primary text-white rounded-xl font-bold">Browse All Stores</Link>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-background">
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
