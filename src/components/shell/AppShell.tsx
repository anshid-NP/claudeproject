"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MainNav, MobileMenuButton } from "./MainNav";
import { UserMenu } from "./UserMenu";
import { createClient } from "@/lib/supabase/client";
import type { NavigationItem } from "./MainNav";

const navigationItems: Omit<NavigationItem, "isActive">[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  {
    label: "Tracked Accounts",
    href: "/tracked-accounts",
    icon: "tracked-accounts",
  },
  { label: "Content", href: "/content", icon: "content" },
  { label: "Watchlist", href: "/watchlist", icon: "watchlist" },
  { label: "Profile", href: "/profile", icon: "profile" },
  { label: "Settings", href: "/settings", icon: "settings" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [autoCollapsed, setAutoCollapsed] = useState(false);
  const [user, setUser] = useState<{ name: string }>({ name: "" });

  // Fetch user profile
  useEffect(() => {
    async function getUser() {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (authUser) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", authUser.id)
          .single();
        setUser({ name: profile?.full_name || authUser.user_metadata?.full_name || "User" });
      }
    }
    getUser();
  }, []);

  // Auto-collapse on medium screens (tablet)
  useEffect(() => {
    function handleResize() {
      const isMedium = window.innerWidth >= 768 && window.innerWidth < 1024;
      setAutoCollapsed(isMedium);
      // Close mobile overlay when resizing to desktop
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isCollapsed = collapsed || autoCollapsed;

  const items: NavigationItem[] = navigationItems.map((item) => ({
    ...item,
    isActive: pathname.startsWith(item.href),
  }));

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Mobile menu button */}
      <MobileMenuButton onClick={() => setMobileOpen(true)} />

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full flex flex-col
          bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800
          transition-all duration-200 ease-in-out
          ${isCollapsed ? "w-16" : "w-60"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <MainNav
          items={items}
          collapsed={isCollapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <UserMenu
          user={user}
          collapsed={isCollapsed}
          onLogout={handleLogout}
        />
      </aside>

      {/* Main content */}
      <main
        className={`
          transition-all duration-200 ease-in-out min-h-screen
          ${isCollapsed ? "md:ml-16" : "md:ml-60"}
        `}
      >
        {children}
      </main>
    </div>
  );
}
