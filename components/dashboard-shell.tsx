"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { BrandLogo } from "@/components/brand-logo"
import { 
  LayoutDashboard, 
  Users, 
  Car, 
  BarChart3, 
  Receipt, 
  Settings, 
  Search, 
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  ShieldCheck,
  Zap,
  Clock,
  Activity,
  Globe
} from "@/components/icons"

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function DashboardShell({ 
  children, 
  title, 
  subtitle 
}: { 
  children: React.ReactNode, 
  title: string, 
  subtitle?: string 
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navGroups = [
    {
      title: "Main",
      items: [
        { href: "/demo/company-portal", label: "Dashboard", icon: LayoutDashboard },
        { href: "/demo/intelligence-layer", label: "Intelligence Layer", icon: Zap },
        { href: "/demo/billing-transparency", label: "Billing & Audit", icon: Receipt },
      ]
    },
    {
      title: "Operations",
      items: [
        { href: "#", label: "Vendor Management", icon: Users },
        { href: "#", label: "Fleet Telemetry", icon: Car },
        { href: "#", label: "Route Roster", icon: Globe },
      ]
    },
    {
      title: "Administration",
      items: [
        { href: "#", label: "System Settings", icon: Settings },
      ]
    }
  ];

  const SidebarContent = ({ isMobile = false }) => (
    <>
      <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
        <div className={cx("flex flex-col gap-6 transition-all duration-300", (collapsed && !isMobile) ? "items-center py-8 px-2" : "items-center px-6 py-10")}>
          <Link href="/" className="relative h-12 w-full flex items-center justify-center">
            {/* Full Logo */}
            <div className={cx(
              "absolute inset-0 flex items-center justify-center transition-all duration-300",
              (collapsed && !isMobile) ? "opacity-0 scale-50 pointer-events-none" : "opacity-100 scale-100"
            )}>
              <BrandLogo alt="Traflinq" className="h-8" />
            </div>
            
            {/* Collapsed Icon */}
            <div className={cx(
              "absolute inset-0 flex items-center justify-center transition-all duration-300",
              (collapsed && !isMobile) ? "opacity-100 scale-100" : "opacity-0 scale-50 pointer-events-none"
            )}>
              <div className="h-10 w-10 relative">
                <Image 
                  src="/favicon.png" 
                  alt="Icon" 
                  fill 
                  sizes="40px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </Link>
        </div>

        <nav className="px-3 mt-2 space-y-6">
          {navGroups.map((group, groupIndex) => (
            <div key={groupIndex}>
              {group.title && (
                <div className={cx(
                  "px-3 mb-2 text-[11px] font-medium text-muted-foreground transition-all duration-300 overflow-hidden whitespace-nowrap",
                  (collapsed && !isMobile) ? "opacity-0 max-h-0 mb-0" : "opacity-100 max-h-5"
                )}>
                  {group.title}
                </div>
              )}
              <div className="space-y-1.5">
                {group.items.map((item, itemIndex) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      title={(collapsed && !isMobile) ? item.label : undefined}
                      onClick={() => isMobile && setIsMobileMenuOpen(false)}
                      className={cx(
                        "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 relative overflow-hidden",
                        active
                          ? "bg-brand/10 text-brand-ink shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-subtle"
                      )}
                    >
                      {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 rounded-r-full bg-primary" />}

                      <Icon size={20} strokeWidth={active ? 2.5 : 1.5} className={cx("shrink-0 transition-transform duration-200", active ? "text-brand-ink" : "group-hover:text-brand-ink")} />

                      <span className={cx(
                        "whitespace-nowrap transition-all duration-300 ease-in-out overflow-hidden",
                        (collapsed && !isMobile) ? "opacity-0 max-w-0" : "opacity-100 max-w-[200px]"
                      )}>
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-border p-3 mt-auto bg-card">
        <div className={cx("flex items-center gap-3 rounded-xl p-2 transition-all duration-300", (collapsed && !isMobile) ? "justify-center" : "justify-between hover:bg-subtle")}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-9 w-9 rounded-xl bg-brand/20 border border-brand/30 flex items-center justify-center font-bold text-brand-ink shrink-0">
              AT
            </div>
            <div className={cx(
              "flex flex-col overflow-hidden transition-all duration-300 ease-in-out whitespace-nowrap",
              (collapsed && !isMobile) ? "max-w-0 opacity-0" : "max-w-[150px] opacity-100"
            )}>
              <span className="truncate text-xs font-bold text-foreground">Aqeel Tarani</span>
              <span className="text-[11px] text-muted-foreground font-medium">Administrator</span>
            </div>
          </div>
          <button className={cx("shrink-0 rounded-lg p-2 text-muted-foreground hover:text-brand-ink hover:bg-brand/10 transition-all", (collapsed && !isMobile) ? "hidden" : "block")}>
             <LogOut size={16} />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-brand/30 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="sticky top-0 left-0 right-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 md:hidden">
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="rounded-xl p-2 text-fg-secondary hover:bg-subtle transition-all"
        >
          <Menu size={24} />
        </button>
        <BrandLogo alt="Traflinq" className="h-7" />
        <div className="w-10" />
      </header>

      {/* Desktop Sidebar - Floating style */}
      <aside
        className={cx(
          "sticky top-4 h-[calc(100vh-2rem)] hidden shrink-0 border border-border bg-card md:flex md:flex-col transition-all duration-300 ease-in-out relative z-20 ml-4 my-4 rounded-2xl shadow-[var(--shadow-card)]",
          collapsed ? "w-20" : "w-72"
        )}
      >
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-10 z-50 flex h-6 w-6 items-center justify-center rounded-full bg-card border border-border text-muted-foreground shadow-[var(--shadow-card)] hover:text-foreground hover:scale-110 transition-all focus:outline-none"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/80" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="relative flex w-full max-w-xs flex-1 flex-col bg-card border-r border-border">
            <div className="absolute right-4 top-4">
              <button onClick={() => setIsMobileMenuOpen(false)} className="h-10 w-10 flex items-center justify-center rounded-full bg-subtle text-muted-foreground">
                <ChevronLeft size={24} />
              </button>
            </div>
            <SidebarContent isMobile />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Header bar */}
        <header className="sticky top-0 h-20 border-b border-border bg-background/50 flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tight">{title}</h1>
            {subtitle && (
              <span className="text-xs text-muted-foreground font-medium mt-1">{subtitle}</span>
            )}
          </div>

          <div className="flex items-center gap-4">
             <div className="relative group hidden lg:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-ink transition-colors" size={16} />
                <input 
                  type="text" 
                  placeholder="Search telemetry..." 
                  className="bg-subtle border border-border rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand/50 focus:border-brand/50 w-64 transition-all"
                />
             </div>
             <button className="relative h-10 w-10 flex items-center justify-center rounded-xl hover:bg-subtle border border-border transition-colors">
                <Bell size={18} className="text-fg-secondary" />
                <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-primary rounded-full border-2 border-background" />
             </button>
          </div>
        </header>

        {/* Viewport */}
        <main className="flex-1 p-8 relative">
           <div className="max-w-[1600px] mx-auto animate-fade-slide-up">
              {children}
           </div>
        </main>
      </div>

      <style jsx global>{`
        @keyframes fade-slide-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide-up {
          animation: fade-slide-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
