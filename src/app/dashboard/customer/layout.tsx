"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  LayoutDashboard, Download, ShoppingBag, Heart, Settings, User, LogOut 
} from "lucide-react";
import { useState, useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { logout } = useAuth();
  const [userName, setUserName] = useState("John Doe");
  const [userEmail, setUserEmail] = useState("john@example.com");

  // Read actual details from user local session if available
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.name) setUserName(parsed.name);
        if (parsed.email) setUserEmail(parsed.email);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const sidebarLinks = [
    { name: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    { name: "Downloads", href: "/dashboard/customer/downloads", icon: Download },
    { name: "Orders", href: "/dashboard/customer/orders", icon: ShoppingBag },
    { name: "Wishlist", href: "/dashboard/customer/wishlist", icon: Heart },
    { name: "Profile", href: "/dashboard/customer/profile", icon: User },
    { name: "Settings", href: "/dashboard/customer/settings", icon: Settings },
  ];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-background rounded-2xl border border-border p-4 sticky top-24 shadow-sm">
          <div className="flex items-center gap-3 mb-6 p-2 border-b border-border pb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-foreground text-sm truncate">{userName}</h3>
              <p className="text-xs text-muted truncate">{userEmail}</p>
            </div>
          </div>
          
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active 
                      ? "bg-primary/10 text-primary font-bold" 
                      : "text-muted hover:text-foreground hover:bg-light-bg"
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Log Out button inside sidebar bottom */}
          <div className="mt-6 pt-4 border-t border-border">
            <button 
              onClick={logout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-error hover:bg-error/5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
