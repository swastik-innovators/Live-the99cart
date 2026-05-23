"use client";

import { useState } from "react";
import { Bell, Shield, Moon, Sun, Monitor, CheckCircle2, Loader2, AlertTriangle } from "lucide-react";

export default function CustomerSettingsPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  
  const [notifications, setNotifications] = useState({
    productUpdates: true,
    weeklyNewsletter: false,
    discounts: true,
    billingInvoices: true,
  });

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    // Simulate saving latency
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setLoading(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-foreground mb-1">Account Settings</h1>
        <p className="text-muted text-sm">Configure email notification preferences, billing settings, and visual themes.</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-success text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Settings preferences updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Toggles: Notification Alerts */}
        <div className="bg-background border border-border rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-extrabold text-foreground tracking-tight">Notification Alerts</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { 
                key: "productUpdates", 
                title: "Product Version Updates", 
                desc: "Get notified when creators upload patches or upgrade files of your purchased items." 
              },
              { 
                key: "weeklyNewsletter", 
                title: "Weekly Curated Showcase", 
                desc: "A summary email of top performing digital items, template trends, and code assets." 
              },
              { 
                key: "discounts", 
                title: "Promotions & Discounts", 
                desc: "Exclusive discount alerts, seasonal campaign notices, and author promo offers." 
              },
              { 
                key: "billingInvoices", 
                title: "Invoices & Purchases", 
                desc: "Send standard PDF invoice transaction receipts to my billing email on every order." 
              },
            ].map((pref) => {
              const active = notifications[pref.key as keyof typeof notifications];
              return (
                <div key={pref.key} className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-bold text-foreground text-sm leading-tight">{pref.title}</p>
                    <p className="text-xs text-muted leading-tight mt-1">{pref.desc}</p>
                  </div>
                  
                  {/* Interactive Toggle Switch */}
                  <button
                    type="button"
                    onClick={() => setNotifications({ ...notifications, [pref.key]: !active })}
                    className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                      active ? "bg-primary justify-end" : "bg-border justify-start"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-background shadow-md" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Theme Preferences */}
        <div className="bg-background border border-border rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Moon className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-extrabold text-foreground tracking-tight">Appearance Theme</h2>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: "light", label: "Light Mode", icon: Sun },
              { id: "dark", label: "Dark Mode", icon: Moon },
              { id: "system", label: "System Default", icon: Monitor },
            ].map((item) => {
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id as "light" | "dark" | "system")}
                  className={`p-4 rounded-xl border text-center flex flex-col items-center gap-2 transition-all ${
                    active 
                      ? "border-primary bg-primary/5 text-primary font-bold" 
                      : "border-border hover:bg-light-bg text-muted"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-xs font-bold">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-background border border-error/20 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <AlertTriangle className="w-5 h-5 text-error" />
            <h2 className="text-lg font-extrabold text-foreground tracking-tight">Danger Zone</h2>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="font-bold text-foreground text-sm leading-tight">Deactivate Account</p>
              <p className="text-xs text-muted leading-tight mt-1">Permanently delete your profile and revoke access to all downloaded assets.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (confirm("Are you absolutely sure you want to deactivate your account? This action is permanent and cannot be undone.")) {
                  alert("Account deletion request submitted.");
                }
              }}
              className="px-4 py-2 border border-error/25 text-error font-bold text-xs rounded-xl hover:bg-error/5 transition-all shrink-0"
            >
              Delete Account
            </button>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex justify-end">
          <button 
            type="submit"
            disabled={loading}
            className="h-11 px-6 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 shadow-lg shadow-primary/15 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Preferences"}
          </button>
        </div>
      </form>
    </div>
  );
}
