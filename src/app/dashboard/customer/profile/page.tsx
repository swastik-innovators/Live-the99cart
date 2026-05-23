"use client";

import { useState, useEffect } from "react";
import { User, Mail, Globe, Briefcase, Lock, CheckCircle2, Loader2, Camera } from "lucide-react";

export default function CustomerProfilePage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    website: "https://johndoe.design",
    jobTitle: "Senior Product Designer",
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  // Sync actual user details from session if available
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setProfile((prev) => ({
          ...prev,
          name: parsed.name || prev.name,
          email: parsed.email || prev.email,
        }));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    // Simulate database submit latency
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Save updated name to local storage user context
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        parsed.name = profile.name;
        parsed.email = profile.email;
        localStorage.setItem("user", JSON.stringify(parsed));
      } catch (err) {
        console.error(err);
      }
    }

    setLoading(false);
    setSuccess(true);

    // Auto clear success notice
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-foreground mb-1">My Profile</h1>
        <p className="text-muted text-sm">Manage your personal identities, creator bio, and password preferences.</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-success text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Profile configuration updated successfully!</span>
        </div>
      )}

      {/* Avatar Section */}
      <div className="bg-background border border-border rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
        <div className="relative group cursor-pointer shrink-0">
          <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-2xl border-2 border-border overflow-hidden">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="text-center sm:text-left">
          <h3 className="font-extrabold text-foreground text-base">Profile Image</h3>
          <p className="text-muted text-xs mt-1">PNG, JPG or GIF. Max size 2MB.</p>
          <div className="flex gap-2 mt-3 justify-center sm:justify-start">
            <button className="px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-light-bg text-xs font-bold text-foreground transition-all">
              Change Photo
            </button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold text-muted hover:text-error transition-all">
              Remove
            </button>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleProfileSubmit} className="space-y-6">
        <div className="bg-background border border-border rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="text-lg font-extrabold text-foreground tracking-tight border-b border-border pb-3">Personal Details</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground">Website / Portfolio URL</label>
              <div className="relative">
                <Globe className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="url"
                  value={profile.website}
                  onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground">Specialty / Job Title</label>
              <div className="relative">
                <Briefcase className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  value={profile.jobTitle}
                  onChange={(e) => setProfile({ ...profile, jobTitle: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Change Password Block */}
        <div className="bg-background border border-border rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="text-lg font-extrabold text-foreground tracking-tight border-b border-border pb-3">Change Password</h2>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground">Current Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="password"
                  value={password.current}
                  onChange={(e) => setPassword({ ...password, current: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-foreground">New Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="password"
                    value={password.new}
                    onChange={(e) => setPassword({ ...password, new: e.target.value })}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-foreground">Confirm New Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="password"
                    value={password.confirm}
                    onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex justify-end gap-3">
          <button 
            type="submit"
            disabled={loading}
            className="h-11 px-6 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 shadow-lg shadow-primary/15 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Profile Details"}
          </button>
        </div>
      </form>
    </div>
  );
}
