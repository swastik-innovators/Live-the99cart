import { StoreClientPage } from "@/components/storefront/StoreClientPage";
import { AlertTriangle, Sparkles, Percent, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { headers } from "next/headers";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// ── Dynamic SEO & Favicon Metadata Generation ─────────────────────────────
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
  
  try {
    const res = await fetch(`${API_URL}/store/${slug}`, { next: { revalidate: 60 } });
    const storeRes = await res.json();
    
    if (storeRes.success && storeRes.data) {
      const store = storeRes.data;
      return {
        title: `${store.store_name} | The99Cart`,
        description: store.description || `Explore premium assets at ${store.store_name} on The99Cart.`,
        icons: {
          icon: store.logo_url || store.profile_image || "/favicon.ico",
        }
      };
    }
  } catch (error) {
    console.error("Failed to generate metadata for storefront:", error);
  }

  return {
    title: "Storefront | The99Cart",
  };
}

// ── Server Component page entry ───────────────────────────────────────────
export default async function StorePage({ params }: PageProps) {
  const { slug } = await params;
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

  // Dynamic host-based URLs for dev/prod
  const headersList = await headers();
  const host = headersList.get("host") || "localhost:3001";
  
  let mainStorefrontUrl = "https://the99cart.com";
  let creatorDashboardUrl = "https://creator.the99cart.com";
  let currentDomain = `${slug}.the99cart.com`;
  
  if (host.includes("localhost") || host.includes("lvh.me")) {
    mainStorefrontUrl = `http://localhost:3001`;
    creatorDashboardUrl = `http://localhost:3000`;
    currentDomain = `${slug}.lvh.me:3001`;
  }

  let store = null;
  let products = [];
  let errorStatus: string | null = null;

  try {
    // 1. Fetch Store Profile by slug
    const storeResponse = await fetch(`${API_URL}/store/${slug}`, { next: { revalidate: 30 } });
    const storeRes = await storeResponse.json();

    if (!storeResponse.ok || !storeRes.success) {
      errorStatus = "NOT_FOUND";
    } else {
      store = storeRes.data;
      
      // 2. Fetch Store Products
      const productsResponse = await fetch(`${API_URL}/store/${slug}/products`, { next: { revalidate: 30 } });
      const productsRes = await productsResponse.json();
      products = productsRes.success ? productsRes.data : [];
    }
  } catch (err) {
    console.error("Failed to load storefront data on server", err);
    errorStatus = "NOT_FOUND";
  }

  if (errorStatus === "NOT_FOUND" || !store) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between relative overflow-hidden font-sans">
        {/* Soft background gradient glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#1654a0]/10 via-purple-500/5 to-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

        {/* Header bar */}
        <header className="py-6 px-6 max-w-7xl mx-auto w-full flex items-center justify-between z-10 shrink-0">
          <Link href={mainStorefrontUrl} className="flex items-center gap-2">
            <span className="text-xl font-black tracking-tight bg-gradient-to-r from-[#1654a0] to-slate-900 bg-clip-text text-transparent">
              THE99CART
            </span>
          </Link>
          <a 
            href={creatorDashboardUrl}
            className="text-xs font-bold text-[#64748b] hover:text-slate-950 transition-colors"
          >
            Creator Dashboard
          </a>
        </header>

        {/* Hero Card */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 max-w-5xl mx-auto w-full py-12 z-10">
          <div className="w-full bg-white/70 backdrop-blur-xl border border-slate-200/60 shadow-2xl rounded-3xl p-8 md:p-16 text-center max-w-3xl">
            {/* Alert Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-extrabold mb-6 animate-pulse">
              <AlertTriangle className="w-4 h-4" /> This store does not exist
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
              {slug} is available!
            </h1>
            
            <p className="text-slate-500 text-sm md:text-base max-w-lg mx-auto mb-8 leading-relaxed">
              The domain <span className="font-bold text-slate-800">{currentDomain}</span> is not registered yet. Claim this name and start your storefront today!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={mainStorefrontUrl + "/explore"}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#1654a0] text-white font-black text-sm rounded-xl hover:scale-[1.02] active:scale-95 shadow-md shadow-[#1654a0]/10 transition-all text-center"
              >
                Explore Other Stores
              </a>
              <a 
                href={creatorDashboardUrl + "/register"}
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-slate-800 border border-slate-200 hover:border-slate-300 font-bold text-sm rounded-xl hover:scale-[1.02] active:scale-95 transition-all text-center"
              >
                Claim This Store Name
              </a>
            </div>
          </div>

          {/* Marketing Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full text-left">
            <div className="bg-white/50 backdrop-blur-md border border-slate-200/50 rounded-2xl p-6 transition-all hover:shadow-md">
              <div className="w-10 h-10 rounded-xl bg-[#1654a0]/10 text-[#1654a0] flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 text-base mb-2">Sell your code & designs</h3>
              <p className="text-slate-500 text-xs leading-relaxed mb-4">
                Upload SaaS templates, UI kits, plugins, or design resources and start accepting payments instantly.
              </p>
              <a href={creatorDashboardUrl + "/register"} className="text-xs font-black text-[#1654a0] hover:underline inline-flex items-center gap-1">
                Become a creator <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            <div className="bg-white/50 backdrop-blur-md border border-slate-200/50 rounded-2xl p-6 transition-all hover:shadow-md">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-4">
                <Percent className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 text-base mb-2">Keep 85% of your earnings</h3>
              <p className="text-slate-500 text-xs leading-relaxed mb-4">
                No complex tiers. Enjoy a flat 15% platform operational fee. Creators keep 85% of all gross sales.
              </p>
              <a href={mainStorefrontUrl + "/about"} className="text-xs font-black text-emerald-600 hover:underline inline-flex items-center gap-1">
                View platform pricing <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            <div className="bg-white/50 backdrop-blur-md border border-slate-200/50 rounded-2xl p-6 transition-all hover:shadow-md">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center mb-4">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 text-base mb-2">Setup in under 2 minutes</h3>
              <p className="text-slate-500 text-xs leading-relaxed mb-4">
                Register, add payment info, and list your first digital product with custom branding on your subdomain.
              </p>
              <a href={creatorDashboardUrl + "/register"} className="text-xs font-black text-indigo-600 hover:underline inline-flex items-center gap-1">
                Start your free store <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 border-t border-slate-200/40 text-center z-10 text-[10px] font-bold text-slate-400 shrink-0">
          powered by <span className="text-slate-500 font-extrabold">The99Cart</span>
        </footer>
      </div>
    );
  }

  return <StoreClientPage store={store} products={products} />;
}
