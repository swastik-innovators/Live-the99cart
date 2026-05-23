"use client";

import { useState } from "react";
import { Heart, ShoppingCart, Star, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";

interface WishlistItem {
  id: number;
  title: string;
  creator: string;
  rating: number;
  reviewsCount: number;
  price: number;
  image: string;
}

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([
    {
      id: 1,
      title: "Able Pro Admin Template",
      creator: "Phoenix Coded",
      rating: 4.9,
      reviewsCount: 142,
      price: 49.00,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=300&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "SaaS Starter Kit v2",
      creator: "Apex Creators",
      rating: 4.8,
      reviewsCount: 88,
      price: 79.00,
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=300&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Premium Fintech Icon Set",
      creator: "Pixel Perfect",
      rating: 4.7,
      reviewsCount: 32,
      price: 19.00,
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop",
    },
  ]);

  const [cartSuccessId, setCartSuccessId] = useState<number | null>(null);

  const removeItem = (id: number) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  const addToCart = (id: number) => {
    setCartSuccessId(id);
    setTimeout(() => setCartSuccessId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-foreground mb-1">My Wishlist</h1>
        <p className="text-muted text-sm">Products you bookmarked for later consideration.</p>
      </div>

      {/* Wishlist Grid */}
      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div 
              key={item.id}
              className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Product Cover image */}
              <div className="w-full h-44 bg-light-bg overflow-hidden relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform hover:scale-105" />
                <button
                  onClick={() => removeItem(item.id)}
                  title="Remove from Wishlist"
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/90 text-error flex items-center justify-center hover:bg-error hover:text-white transition-all shadow-sm"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Product Content Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">BY {item.creator}</span>
                    <span className="text-sm font-extrabold text-primary">${item.price.toFixed(2)}</span>
                  </div>
                  <h3 className="font-extrabold text-foreground text-sm line-clamp-2 leading-tight">
                    {item.title}
                  </h3>
                </div>

                {/* Rating Info */}
                <div className="flex items-center gap-1.5 text-xs">
                  <div className="flex items-center gap-0.5 text-warning shrink-0">
                    <Star className="w-3.5 h-3.5 fill-warning text-warning" />
                  </div>
                  <span className="font-bold text-foreground">{item.rating}</span>
                  <span className="text-muted">({item.reviewsCount} reviews)</span>
                </div>

                {/* Action Buttons */}
                <div className="pt-2">
                  {cartSuccessId === item.id ? (
                    <div className="w-full h-10 rounded-xl bg-success text-white font-bold text-xs flex items-center justify-center gap-1.5 animate-in fade-in duration-200">
                      Added to Cart!
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(item.id)}
                      className="w-full h-10 rounded-xl bg-primary/10 hover:bg-primary hover:text-white text-primary font-bold text-xs transition-all flex items-center justify-center gap-1.5"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center border border-dashed border-border rounded-2xl bg-light-bg space-y-4">
          <Heart className="w-12 h-12 text-muted/40 mx-auto" />
          <div>
            <h3 className="font-bold text-foreground text-base">Your wishlist is empty</h3>
            <p className="text-muted text-xs mt-1">Explore creators' premium products and save them for later.</p>
          </div>
          <Link 
            href="/explore"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary/90 transition-all shadow-md shadow-primary/15"
          >
            Explore Templates <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
