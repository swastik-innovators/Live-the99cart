"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Star, Download, Heart, CheckCircle, Share2, FileCode, Loader2, AlertCircle, ShoppingCart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Tabs } from "@/components/Tabs";
import { FAQ } from "@/components/FAQ";
import { formatPrice } from "@/lib/utils";

interface ProductDetail {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  product_type: "digital" | "physical";
  price: number;
  sale_price?: number;
  currency: string;
  sku?: string;
  stock: number;
  thumbnail: string;
  preview_images: string[];
  category_id: string;
  subcategory_id?: string;
  tags: string[];
  status: string;
  brand?: string;
  average_rating: number;
  total_reviews: number;
  total_sales: number;
  views: number;
  created_at: string;
  sellers?: {
    store_name: string;
    store_slug: string;
    profile_image?: string;
    description?: string;
  };
  product_files?: {
    file_name: string;
    file_url: string;
    file_type?: string;
    file_size?: number;
  }[];
}

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
        const response = await fetch(`${API_URL}/products/${id}`);
        const res = await response.json();

        if (response.ok && res.success) {
          setProduct(res.data);
          setSelectedImage(res.data.thumbnail);
        } else {
          setError(res.message || "Failed to load product details.");
        }
      } catch (err) {
        console.error("Failed to fetch product details", err);
        setError("Failed to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProductDetails();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-sm font-black uppercase tracking-widest text-muted">Fetching product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
        <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mb-6">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-black text-foreground mb-3 tracking-tight">Product Not Found</h1>
        <p className="text-muted text-sm mb-8">{error || "The product you are trying to view does not exist or has been removed."}</p>
        <Link href="/explore" className="px-8 py-3.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all">
          Browse marketplace
        </Link>
      </div>
    );
  }

  const galleryImages = [product.thumbnail, ...(product.preview_images || [])].filter(Boolean);

  return (
    <div className="w-full py-12 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-bold text-muted uppercase tracking-wider mb-8">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link href="/explore" className="hover:text-primary transition-colors">Explore</Link>
        <span>/</span>
        <span className="text-foreground">{product.category_id || "Digital Assets"}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
        {/* Left Column - Gallery */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative aspect-video bg-light-bg rounded-3xl overflow-hidden border border-border shadow-xl">
            {selectedImage ? (
              <Image 
                src={selectedImage} 
                alt={product.title} 
                fill 
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted font-bold">No Preview Image</div>
            )}
          </div>
          
          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {galleryImages.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setSelectedImage(img)}
                  className={`relative aspect-video rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedImage === img ? 'border-primary shadow-md scale-95' : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column - Details */}
        <div className="flex flex-col">
          <span className="inline-block px-3 py-1 rounded-md bg-primary/10 text-primary text-xs font-black uppercase tracking-widest w-fit mb-4">
            {product.category_id || "Digital Assets"}
          </span>

          <h1 className="text-3xl font-extrabold text-foreground mb-4 leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center justify-between pb-6 border-b border-border mb-6">
            {product.sellers && (
              <Link href={`/store/${product.sellers.store_slug}`} className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-border relative">
                  <Image 
                    src={product.sellers.profile_image || "https://i.pravatar.cc/150"} 
                    alt={product.sellers.store_name} 
                    fill 
                    className="object-cover" 
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                      {product.sellers.store_name}
                    </span>
                    <CheckCircle className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-xs text-muted">Verified Creator</span>
                </div>
              </Link>
            )}

            <div className="flex items-center gap-4 text-xs font-bold text-muted uppercase">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="text-foreground">{product.average_rating > 0 ? product.average_rating.toFixed(1) : "5.0"}</span>
                <span>({product.total_reviews || 0})</span>
              </div>
              <div className="flex items-center gap-1">
                <Download className="w-4 h-4" />
                <span>{product.total_sales || 0} sales</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <span className="text-4xl font-extrabold text-foreground">{formatPrice(product.price)}</span>
            {product.sale_price && (
              <span className="text-sm font-bold text-muted line-through ml-3">{formatPrice(product.sale_price)}</span>
            )}
            <span className="text-xs font-bold text-muted block mt-1 uppercase tracking-wider">Instant Digital Download</span>
          </div>

          <div className="flex flex-col gap-3 mb-8">
            <button className="w-full h-14 rounded-2xl bg-primary text-white font-black text-sm uppercase tracking-widest hover:bg-primary/90 shadow-xl shadow-primary/10 transition-all flex items-center justify-center gap-2 transform active:scale-95">
              <ShoppingCart className="w-4 h-4" /> Add to cart
            </button>
            <div className="flex gap-3">
              <button className="flex-1 h-12 rounded-2xl bg-background text-foreground font-black text-xs uppercase tracking-wider border border-border hover:bg-light-bg transition-all transform active:scale-95">
                Buy now
              </button>
              <button className="h-12 w-12 rounded-2xl bg-background text-muted border border-border hover:text-error hover:bg-light-bg transition-colors flex items-center justify-center">
                <Heart className="w-4 h-4" />
              </button>
              <button className="h-12 w-12 rounded-2xl bg-background text-muted border border-border hover:text-primary hover:bg-light-bg transition-colors flex items-center justify-center">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {product.short_description && (
            <div className="bg-light-bg p-6 rounded-3xl border border-border space-y-4 mb-6">
              <h3 className="font-black text-xs uppercase tracking-widest text-foreground">Summary</h3>
              <p className="text-sm text-muted leading-relaxed font-medium">{product.short_description}</p>
            </div>
          )}

          <div className="space-y-4 text-xs font-bold uppercase tracking-wide">
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted">Status</span>
              <span className="text-success">{product.status}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted">Published</span>
              <span className="text-foreground">{new Date(product.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted">File format</span>
              <div className="flex items-center gap-1 text-foreground"><FileCode className="w-4 h-4 text-primary" /> ZIP Package</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="w-full max-w-4xl">
        <Tabs 
          tabs={[
            {
              id: "overview",
              label: "Overview",
              content: (
                <div className="prose prose-sm max-w-none text-muted font-medium mt-8 space-y-6 leading-relaxed">
                  <h3 className="text-xl font-black text-foreground tracking-tight mb-4">About this product</h3>
                  <div className="whitespace-pre-line text-sm">{product.description || "No full description provided for this product."}</div>
                </div>
              )
            },
            {
              id: "reviews",
              label: `Reviews (${product.total_reviews || 0})`,
              content: (
                <div className="mt-8 space-y-6">
                  {product.total_reviews > 0 ? (
                    <div className="text-sm text-muted">Real-time product feedback and rating stars.</div>
                  ) : (
                    <div className="py-12 text-center text-muted text-sm font-bold bg-light-bg rounded-3xl border border-dashed border-border">
                      No reviews posted yet for this product. Be the first to buy and write!
                    </div>
                  )}
                </div>
              )
            },
            {
              id: "faq",
              label: "FAQ",
              content: (
                <div className="mt-8">
                  <FAQ />
                </div>
              )
            }
          ]}
        />
      </div>
    </div>
  );
}
