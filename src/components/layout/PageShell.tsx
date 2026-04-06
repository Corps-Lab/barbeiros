import React from "react";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";
import { cn } from "../../lib/utils";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export function PageShell({ children, className }: PageShellProps) {
  return (
    <div className="min-h-screen bg-bg-app flex transition-all duration-500 selection:bg-accent-primary selection:text-text-inverse overflow-x-hidden">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0 md:pl-[80px] lg:pl-[280px] transition-all duration-500 ease-in-out">
        <AppHeader />
        <main className={cn(
          "flex-1 p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto w-full transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 zoom-in-95",
          className
        )}>
          {children}
        </main>

        {/* Simple Footer */}
        <footer className="px-8 py-6 border-t border-border-soft flex items-center justify-between text-[10px] font-bold text-text-muted uppercase tracking-widest bg-bg-sidebar/20">
            <div className="flex items-center gap-2">
                <span>© 2024 BARBER ERP PREMIUM</span>
                <span className="w-1 h-1 bg-border-soft rounded-full" />
                <span>MULTITENANT SaaS PLATFORM</span>
            </div>
            <div className="flex items-center gap-4">
                <a href="#" className="hover:text-accent-primary transition-colors">Termos</a>
                <a href="#" className="hover:text-accent-primary transition-colors">Privacidade</a>
                <a href="#" className="hover:text-accent-primary transition-colors">Ajuda</a>
            </div>
        </footer>
      </div>
    </div>
  );
}
