"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Plus, X, FileText, LayoutDashboard, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

const QUICK_ACTIONS = [
  {
    label: "New Application",
    href: "/applications?new=true",
    icon: Plus,
    color: "bg-primary text-primary-foreground",
  },
  {
    label: "View Applications",
    href: "/applications",
    icon: FileText,
    color: "bg-blue-500 text-white",
  },
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    color: "bg-violet-500 text-white",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings2,
    color: "bg-gray-600 text-white",
  },
];

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleAction = (href: string) => {
    setIsOpen(false);
    router.push(href);
  };

  return (
    <div className="hidden lg:block fixed bottom-8 right-8 z-50">
      {/* Quick Action Items */}
      <div
        className={cn(
          "absolute bottom-16 right-0 flex flex-col gap-2 transition-all duration-300",
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        {QUICK_ACTIONS.map((action, i) => (
          <button
            key={action.label}
            onClick={() => handleAction(action.href)}
            className={cn(
              "flex items-center gap-3 pl-4 pr-5 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 whitespace-nowrap cursor-pointer",
              "hover:scale-105 active:scale-95",
              action.color
            )}
            style={{
              transitionDelay: isOpen ? `${i * 50}ms` : "0ms",
            }}
          >
            <action.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Main FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 cursor-pointer",
          "hover:scale-110 active:scale-95",
          isOpen
            ? "bg-muted text-muted-foreground rotate-45"
            : "bg-primary text-primary-foreground"
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
