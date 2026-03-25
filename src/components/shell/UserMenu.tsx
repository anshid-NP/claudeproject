"use client";

import { useState, useRef, useEffect } from "react";
import { LogOut, ChevronUp } from "lucide-react";

interface UserMenuProps {
  user: { name: string; avatarUrl?: string };
  collapsed: boolean;
  onLogout: () => void;
}

export function UserMenu({ user, collapsed, onLogout }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      ref={menuRef}
      className="relative border-t border-slate-200 dark:border-slate-800 p-2"
    >
      <button
        onClick={() => setOpen(!open)}
        className={`
          w-full flex items-center gap-3 rounded-lg px-2 py-2 transition-colors
          hover:bg-slate-100 dark:hover:bg-slate-800
          ${collapsed ? "justify-center" : ""}
        `}
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              {initials}
            </span>
          </div>
        )}
        {!collapsed && (
          <>
            <span className="flex-1 text-left text-sm font-medium text-slate-700 dark:text-slate-300 truncate font-body">
              {user.name}
            </span>
            <ChevronUp
              className={`w-4 h-4 text-slate-400 transition-transform ${
                open ? "" : "rotate-180"
              }`}
            />
          </>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className={`
            absolute bottom-full mb-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700
            rounded-lg shadow-lg py-1 z-50
            ${
              collapsed
                ? "left-full ml-2 bottom-0 mb-0 w-40"
                : "left-2 right-2"
            }
          `}
        >
          <button
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-red-600 dark:hover:text-red-400 transition-colors font-body"
          >
            <LogOut className="w-4 h-4" />
            <span>Log out</span>
          </button>
        </div>
      )}
    </div>
  );
}
