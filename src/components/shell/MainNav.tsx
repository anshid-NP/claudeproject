"use client";

import {
  LayoutDashboard,
  Users,
  Library,
  Bookmark,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
  Menu,
} from "lucide-react";
import Link from "next/link";

export interface NavigationItem {
  label: string;
  href: string;
  icon: string;
  isActive?: boolean;
}

interface MainNavProps {
  items: NavigationItem[];
  collapsed: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  "tracked-accounts": Users,
  content: Library,
  watchlist: Bookmark,
  profile: User,
  settings: Settings,
};

export function MainNav({
  items,
  collapsed,
  onToggleCollapse,
  onCloseMobile,
}: MainNavProps) {
  return (
    <>
      {/* Logo area */}
      <div
        className={`flex items-center h-16 border-b border-slate-200 dark:border-slate-800 ${
          collapsed ? "justify-center px-2" : "px-4"
        }`}
      >
        <div
          className={`flex items-center ${
            collapsed ? "" : "gap-2 flex-1 min-w-0"
          }`}
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm font-heading">
              CR
            </span>
          </div>
          {!collapsed && (
            <span className="font-bold text-slate-900 dark:text-white text-sm truncate font-heading">
              ContentRadar
            </span>
          )}
        </div>

        {/* Close button (mobile only) */}
        {!collapsed && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1 rounded-md text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation items */}
      <nav className="flex-1 py-3 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {items.map((item) => {
            const IconComponent = iconMap[item.icon] || LayoutDashboard;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onCloseMobile}
                  title={collapsed ? item.label : undefined}
                  className={`
                    w-full flex items-center gap-3 rounded-lg transition-colors duration-150 font-heading
                    ${collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5"}
                    ${
                      item.isActive
                        ? "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200"
                    }
                  `}
                >
                  <IconComponent
                    className={`w-5 h-5 flex-shrink-0 ${
                      item.isActive
                        ? "text-indigo-600 dark:text-indigo-400"
                        : ""
                    }`}
                  />
                  {!collapsed && (
                    <span className="text-sm font-medium truncate">
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Collapse toggle (desktop only) */}
      <div className="hidden md:flex border-t border-slate-200 dark:border-slate-800 p-2">
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-xs font-medium font-body">Collapse</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="md:hidden fixed top-3 left-3 z-30 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
    >
      <Menu className="w-5 h-5" />
    </button>
  );
}
