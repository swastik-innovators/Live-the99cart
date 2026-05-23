"use client";

import { ProductCard } from "@/components/shared/ProductCard";
import { Search, Filter, ChevronDown, Check, Star, RotateCcw, SlidersHorizontal, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";

const CATEGORIES = ['UI Kits', 'Templates', 'Source Code', 'Icons', 'Fonts'];

const ALL_PRODUCTS = Array(24).fill(null).map((_, i) => ({
  id: `p${i}`,
  title: i % 2 === 0 ? `Premium UI Kit for SaaS v${i}` : `E-commerce Template ${i}`,
  author: i % 3 === 0 ? "UI Forge" : "Phoenix Coded",
  price: 20 + (i * 15) % 200,
  rating: 4.0 + (i % 10) / 10,
  sales: 50 + (i * 20),
  category: CATEGORIES[i % CATEGORIES.length],
  imageUrl: `https://images.unsplash.com/photo-${1551288049 + i}-bebda4e38f71?q=80&w=800&auto=format&fit=crop`
}));

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("Latest");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = ALL_PRODUCTS.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      const matchesRating = p.rating >= minRating;
      
      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    // Sorting
    if (sortBy === "Price low to high") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "Price high to low") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "Popular") result.sort((a, b) => b.sales - a.sales);
    else if (sortBy === "Best selling") result.sort((a, b) => b.sales - a.sales);

    return result;
  }, [searchQuery, selectedCategories, priceRange, minRating, sortBy]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setPriceRange([0, 500]);
    setMinRating(0);
    setSortBy("Latest");
  };

  return (
    <div className="w-full flex flex-col py-12 px-4 sm:px-6 lg:px-8 bg-background">
      {/* Top Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-foreground mb-4">Explore Marketplace</h1>
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-light-bg p-4 rounded-2xl border border-border shadow-sm">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, creators, or categories..." 
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <span className="text-sm font-medium text-muted hidden lg:block">
              Showing {filteredProducts.length} results
            </span>
            <div className="relative flex-1 md:flex-none">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:border-primary cursor-pointer"
              >
                <option>Latest</option>
                <option>Popular</option>
                <option>Best selling</option>
                <option>Price low to high</option>
                <option>Price high to low</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
            </div>
          </div>
        </div>
        
        {/* Active Filters */}
        {(selectedCategories.length > 0 || minRating > 0 || searchQuery !== "") && (
          <div className="flex flex-wrap items-center gap-2 mt-4 animate-in fade-in slide-in-from-top-2">
            <span className="text-sm text-muted mr-2">Active filters:</span>
            {selectedCategories.map(cat => (
              <span key={cat} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary">
                {cat} <button onClick={() => toggleCategory(cat)} className="hover:text-error">&times;</button>
              </span>
            ))}
            {minRating > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary">
                {minRating}+ Stars <button onClick={() => setMinRating(0)} className="hover:text-error">&times;</button>
              </span>
            )}
            <button onClick={clearAllFilters} className="text-xs text-primary hover:underline font-bold ml-2 flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Clear all
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="space-y-8 sticky top-24">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-primary" /> Filters
              </h3>
            </div>

            <div>
              <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wider">Categories</h4>
              <div className="space-y-3">
                {CATEGORIES.map((cat) => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <button 
                      onClick={() => toggleCategory(cat)}
                      className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${selectedCategories.includes(cat) ? 'bg-primary border-primary' : 'border-border bg-background group-hover:border-primary'}`}
                    >
                      {selectedCategories.includes(cat) && <Check className="w-3 h-3 text-white" />}
                    </button>
                    <span className={`text-sm ${selectedCategories.includes(cat) ? 'text-foreground font-bold' : 'text-muted group-hover:text-foreground'}`}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wider">Price Range</h4>
              <div className="space-y-4">
                <input 
                  type="range" 
                  min="0" 
                  max="500" 
                  step="10"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-primary h-1.5 bg-border rounded-lg cursor-pointer" 
                />
                <div className="flex items-center justify-between text-xs font-bold text-muted">
                  <span>$0</span>
                  <span className="text-primary">${priceRange[1]}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wider">Minimum Rating</h4>
              <div className="space-y-3">
                {[4.5, 4, 3].map((rating) => (
                  <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                    <button 
                      onClick={() => setMinRating(rating === minRating ? 0 : rating)}
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${minRating === rating ? 'bg-primary border-primary shadow-lg shadow-primary/20' : 'border-border bg-background group-hover:border-primary'}`}
                    >
                      {minRating === rating && <Check className="w-3 h-3 text-white" />}
                    </button>
                    <div className="flex items-center gap-1">
                      {Array(5).fill(0).map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'fill-primary text-primary' : 'text-border'}`} />
                      ))}
                      <span className="text-xs font-bold text-muted ml-1">{rating}+</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-4 text-muted">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
              <p className="font-medium">Finding the best products for you...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
              
              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 border-t border-border pt-12">
                <button className="px-4 py-2 rounded-xl border border-border text-sm font-bold text-muted hover:bg-light-bg transition-colors disabled:opacity-50" disabled>Previous</button>
                <button className="w-10 h-10 rounded-xl bg-primary text-white font-bold flex items-center justify-center shadow-lg shadow-primary/20">1</button>
                <button className="w-10 h-10 rounded-xl border border-border hover:bg-light-bg font-bold flex items-center justify-center transition-colors">2</button>
                <span className="text-muted font-bold">...</span>
                <button className="px-4 py-2 rounded-xl border border-border text-sm font-bold hover:bg-light-bg transition-colors">Next</button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center bg-light-bg/50 rounded-3xl border border-dashed border-border">
              <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mb-6 shadow-sm">
                <Search className="w-10 h-10 text-muted" />
              </div>
              <h3 className="text-2xl font-extrabold text-foreground mb-2">No products found</h3>
              <p className="text-muted max-w-sm mb-8">We couldn't find anything matching your current filters. Try adjusting your search or clearing filters.</p>
              <button 
                onClick={clearAllFilters}
                className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all transform hover:scale-105"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
