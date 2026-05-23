"use client";

import { useState } from "react";
import { Download, Search, RefreshCw, CheckCircle, ExternalLink, ShieldCheck, Loader2 } from "lucide-react";

interface DownloadItem {
  id: number;
  title: string;
  category: string;
  version: string;
  fileSize: string;
  purchaseDate: string;
  image: string;
  licenseKey: string;
  status: "Latest" | "Update Available" | "Expired";
}

export default function CustomerDownloadsPage() {
  const [search, setSearch] = useState("");
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const downloads: DownloadItem[] = [
    {
      id: 1,
      title: "Able Pro Admin Template",
      category: "Admin Dashboards",
      version: "v2.4.0",
      fileSize: "34.2 MB",
      purchaseDate: "Oct 12, 2025",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=150&auto=format&fit=crop",
      licenseKey: "99C-ABLE-PRO-A23B-987X",
      status: "Latest",
    },
    {
      id: 2,
      title: "SaaS Landing Page Kit",
      category: "UI Kits & Templates",
      version: "v1.2.0",
      fileSize: "18.5 MB",
      purchaseDate: "Nov 02, 2025",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=150&auto=format&fit=crop",
      licenseKey: "99C-SAAS-LAND-983C-442P",
      status: "Update Available",
    },
    {
      id: 3,
      title: "Premium Fintech Icon Set",
      category: "Icons & Graphics",
      version: "v3.0.0",
      fileSize: "8.1 MB",
      purchaseDate: "Jan 18, 2026",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=150&auto=format&fit=crop",
      licenseKey: "99C-FIN-ICNS-119D-562Y",
      status: "Latest",
    },
  ];

  const handleDownload = async (id: number) => {
    setDownloadingId(id);
    setDownloadProgress(0);
    
    // Simulate real-time progress bar filling
    for (let p = 10; p <= 100; p += 15) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      setDownloadProgress(Math.min(p, 100));
    }
    
    // Download completion success toast/animation trigger
    await new Promise((resolve) => setTimeout(resolve, 300));
    setDownloadingId(null);
    alert("File download started successfully!");
  };

  const copyLicense = (key: string, id: number) => {
    navigator.clipboard.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = downloads.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">Downloads</h1>
          <p className="text-muted text-sm">Access and download your purchased digital products and license keys.</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md w-full">
        <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search downloaded products..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:border-primary text-sm transition-colors"
        />
      </div>

      {/* Downloads List */}
      <div className="space-y-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-background border border-border rounded-2xl p-5 sm:p-6 transition-all hover:border-muted-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            {/* Left: Product Meta */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-16 h-16 rounded-xl bg-light-bg border border-border overflow-hidden shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-foreground text-base truncate">{item.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    item.status === "Latest" 
                      ? "bg-success/10 border border-success/20 text-success" 
                      : "bg-warning/10 border border-warning/20 text-warning"
                  }`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-muted font-medium mb-2">
                  {item.category} • Version {item.version} • {item.fileSize}
                </p>
                <div className="flex items-center gap-2 text-[11px] font-mono bg-light-bg px-2.5 py-1 rounded-lg border border-border w-fit text-muted">
                  <span>Key: {item.licenseKey}</span>
                  <button 
                    onClick={() => copyLicense(item.licenseKey, item.id)}
                    className="text-primary hover:underline font-bold"
                  >
                    {copiedId === item.id ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="text-left sm:text-right shrink-0">
                <span className="text-[10px] text-muted font-bold block">PURCHASED ON</span>
                <span className="text-xs font-bold text-foreground">{item.purchaseDate}</span>
              </div>

              {downloadingId === item.id ? (
                <div className="w-full sm:w-40 bg-light-bg border border-border h-11 rounded-xl flex items-center justify-center relative overflow-hidden">
                  <div 
                    className="absolute left-0 top-0 h-full bg-primary/10 transition-all duration-300"
                    style={{ width: `${downloadProgress}%` }}
                  />
                  <span className="text-xs font-bold text-primary relative z-10 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> {downloadProgress}%
                  </span>
                </div>
              ) : (
                <button
                  onClick={() => handleDownload(item.id)}
                  className="h-11 px-6 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 shadow-lg shadow-primary/15 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download File
                </button>
              )}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="p-12 text-center border border-dashed border-border rounded-2xl bg-light-bg">
            <p className="text-muted text-sm font-medium">No downloaded products match your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
