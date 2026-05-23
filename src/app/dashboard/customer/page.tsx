"use client";

import { ShoppingBag, Download, Heart, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function DashboardOverviewPage() {
  const [userName, setUserName] = useState("John Doe");
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  // Sync with actual user details
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.name) setUserName(parsed.name);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleDownload = async (id: number) => {
    setDownloadingId(id);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setDownloadingId(null);
    alert("File download started successfully!");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      <div>
        <h1 className="text-3xl font-extrabold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted">Welcome back, {userName}! Here is an overview of your account.</p>
      </div>

      {/* Stats Cards (Converted to Premium Clickable Links) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link 
          href="/dashboard/customer/orders" 
          className="bg-background border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-muted">Total Orders</p>
              <p className="text-2xl font-extrabold text-foreground">12</p>
            </div>
          </div>
        </Link>

        <Link 
          href="/dashboard/customer/downloads" 
          className="bg-background border border-border rounded-2xl p-6 hover:border-success/40 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 text-success flex items-center justify-center group-hover:bg-success group-hover:text-white transition-all">
              <Download className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-muted">Downloads</p>
              <p className="text-2xl font-extrabold text-foreground">48</p>
            </div>
          </div>
        </Link>

        <Link 
          href="/dashboard/customer/wishlist" 
          className="bg-background border border-border rounded-2xl p-6 hover:border-error/40 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-error/10 text-error flex items-center justify-center group-hover:bg-error group-hover:text-white transition-all">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-muted">Wishlist</p>
              <p className="text-2xl font-extrabold text-foreground">5</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Purchases */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Recent Purchases</h2>
          <Link href="/dashboard/customer/orders" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="divide-y divide-border">
            {[1, 2, 3].map((item) => (
              <div key={item} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-light-bg border border-border overflow-hidden shrink-0">
                    <img src={`https://images.unsplash.com/photo-${1460925895917 + item * 100}-afdab827c52f?q=80&w=200&auto=format&fit=crop`} alt="Product" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-sm mb-1">
                      {item === 1 ? "Able Pro Admin Template" : item === 2 ? "SaaS Landing Page Kit" : "Premium Fintech Icon Set"}
                    </h3>
                    <p className="text-xs text-muted font-medium">Order #ORD-8492{item} • Oct 12, 2025</p>
                  </div>
                </div>
                {downloadingId === item ? (
                  <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-light-bg text-sm font-bold text-primary cursor-default">
                    <Loader2 className="w-4 h-4 animate-spin" /> Preparing...
                  </button>
                ) : (
                  <button 
                    onClick={() => handleDownload(item)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-bg border border-border text-sm font-bold hover:bg-border transition-colors text-foreground"
                  >
                    <Download className="w-4 h-4" /> Download
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
