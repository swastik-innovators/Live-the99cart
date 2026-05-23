"use client";

import { 
  ShieldCheck, Users, Zap, Heart, Award, CheckCircle, 
  ArrowRight, Landmark, FileText, Sparkles
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col min-h-screen relative overflow-hidden bg-background">
      
      {/* Background Blurs */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none -z-10"></div>

      {/* Hero Header */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 w-full border-b border-border/40 text-center space-y-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Our Platform Vision
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground tracking-tight leading-none max-w-4xl mx-auto">
          Empowering Vetted <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">Digital Creators</span> <br />
          To Build Commercial SaaS Faster
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed font-semibold">
          99cart is the premier global digital assets marketplace built to connect verified developers and designers with high-growth businesses. We curate templates, source codes, and prompt bundles.
        </p>
      </section>

      {/* Platforms stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-light-bg/20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <p className="text-4xl font-black text-foreground">25,000+</p>
            <p className="text-[10px] text-muted uppercase font-black tracking-wider">Happy Customers</p>
          </div>
          <div className="space-y-1">
            <p className="text-4xl font-black text-foreground">1,240+</p>
            <p className="text-[10px] text-muted uppercase font-black tracking-wider">Verified Creators</p>
          </div>
          <div className="space-y-1">
            <p className="text-4xl font-black text-foreground">84,000+</p>
            <p className="text-[10px] text-muted uppercase font-black tracking-wider">Platform Members</p>
          </div>
          <div className="space-y-1">
            <p className="text-4xl font-black text-foreground">$2.4M+</p>
            <p className="text-[10px] text-muted uppercase font-black tracking-wider">Transaction Volume</p>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto space-y-16">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-foreground tracking-tight">Our Core Vetting Framework</h2>
          <p className="text-sm text-muted font-bold max-w-xl mx-auto">We operate on a set of core parameters designed to protect buyers and maximize creator earnings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-background border border-border p-6 rounded-2xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Award className="w-5.5 h-5.5" />
            </div>
            <h3 className="text-lg font-black text-foreground">Quality Curation</h3>
            <p className="text-xs text-muted font-semibold leading-relaxed">
              Every codebase, design template, and prompt file submitted to 99cart undergoes a rigorous vetting audit. We test for security flaws, configuration bugs, and responsiveness so you get stable digital assets.
            </p>
          </div>

          <div className="bg-background border border-border p-6 rounded-2xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center">
              <Landmark className="w-5.5 h-5.5" />
            </div>
            <h3 className="text-lg font-black text-foreground">Creator Autonomy</h3>
            <p className="text-xs text-muted font-semibold leading-relaxed">
              We charge a flat 15% platform operational fee. Creators keep 85% of their gross earnings, allowing developers to build sustainable SaaS brands under their customized subdomains.
            </p>
          </div>

          <div className="bg-background border border-border p-6 rounded-2xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-warning/10 text-warning flex items-center justify-center">
              <ShieldCheck className="w-5.5 h-5.5" />
            </div>
            <h3 className="text-lg font-black text-foreground">Secure Governance</h3>
            <p className="text-xs text-muted font-semibold leading-relaxed">
              Our isolated dashboard architecture ensures complete transaction security. Buyers receive instantly synced direct download tokens, preventing licensing delays or unauthorized leaks.
            </p>
          </div>

          <div className="bg-background border border-border p-6 rounded-2xl shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
              <FileText className="w-5.5 h-5.5" />
            </div>
            <h3 className="text-lg font-black text-foreground">Clear Licensing</h3>
            <p className="text-xs text-muted font-semibold leading-relaxed">
              Straightforward commercial terms. Buyers obtain unlimited development runtime rights for building their final products. We completely eliminate complex legal paperwork.
            </p>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto border-t border-border/40">
        <div className="bg-light-bg/40 border border-border rounded-3xl p-8 sm:p-12 md:p-16 text-center space-y-6 max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-foreground tracking-tight">Ready to leverage premium vetted assets?</h2>
          <p className="text-sm text-muted font-semibold max-w-xl mx-auto leading-relaxed">
            Join thousands of developers, indie hackers, and SaaS creators who use 99cart daily to accelerate their design and development velocity.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-2">
            <Link 
              href="/login" 
              className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center rounded-xl bg-primary text-white font-black text-xs uppercase tracking-wider hover:bg-primary/95 transition-all shadow-md active:scale-95"
            >
              Explore Products <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
            <a 
              href="http://localhost:3002/login" 
              target="_blank"
              className="w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center rounded-xl bg-background text-foreground font-black text-xs border border-border hover:bg-light-bg transition-all uppercase tracking-wider"
            >
              Join as a Seller
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
