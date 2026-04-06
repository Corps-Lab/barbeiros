import React from "react";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Scissors,
  Briefcase,
  CreditCard,
  Package,
  BarChart3,
  BrainCircuit,
  Settings,
  Menu,
  ChevronLeft,
  Wallet,
  Coffee,
  Palette,
  Megaphone,
  LogOut,
  ChevronRight
} from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  badge?: string;
}

const SidebarItem = ({ icon: Icon, label, active, collapsed, badge }: SidebarItemProps) => (
  <a
    href="#"
    className={cn(
      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 group relative overflow-hidden",
      active
        ? "bg-gradient-to-r from-accent-soft to-transparent text-accent-primary font-bold border-l-[3px] border-accent-primary"
        : "text-text-secondary hover:bg-bg-card-hover hover:text-text-primary"
    )}
  >
    <Icon size={20} className={cn(
      "shrink-0 transition-transform duration-300 group-hover:scale-110",
      active ? "text-accent-primary" : "text-text-muted group-hover:text-accent-primary"
    )} />
    {!collapsed && (
        <div className="flex items-center justify-between flex-1 min-w-0">
            <span className="text-sm truncate tracking-tight">{label}</span>
            {badge && (
                <span className="text-[10px] bg-accent-primary text-text-inverse px-1.5 py-0.5 rounded-full font-bold">
                    {badge}
                </span>
            )}
        </div>
    )}
    {!active && !collapsed && (
        <ChevronRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-accent-primary" />
    )}
    {collapsed && (
        <div className="absolute left-16 bg-graphite-black text-white px-3 py-2 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-xl border border-border-primary">
            {label}
        </div>
    )}
  </a>
);

interface SidebarSectionProps {
  title?: string;
  children: React.ReactNode;
  collapsed?: boolean;
}

const SidebarSection = ({ title, children, collapsed }: SidebarSectionProps) => (
  <div className="mb-8">
    {title && !collapsed && (
      <h4 className="px-4 mb-3 text-[10px] uppercase tracking-[0.2em] font-extrabold text-text-muted opacity-70">
        {title}
      </h4>
    )}
    <div className="space-y-1 px-2">
      {children}
    </div>
  </div>
);

export function AppSidebar() {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <aside className={cn(
      "fixed left-0 top-0 h-screen bg-bg-sidebar border-r border-border-primary transition-all duration-500 z-50 flex flex-col overflow-hidden shadow-2xl",
      collapsed ? "w-[80px]" : "w-[280px]"
    )}>
      {/* Sidebar Header */}
      <div className="h-[72px] flex items-center justify-between px-5 border-b border-border-soft shrink-0 bg-bg-sidebar/50 backdrop-blur-md">
        <div className={cn("flex items-center gap-3 overflow-hidden transition-all duration-500", collapsed && "w-0 opacity-0")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center shrink-0 shadow-lg shadow-accent-primary/20 rotate-3">
                <Scissors className="text-text-inverse" size={22} />
            </div>
            {!collapsed && (
                <div className="flex flex-col leading-none">
                    <span className="font-extrabold text-lg tracking-tighter text-text-primary">BARBER<span className="text-accent-primary">ERP</span></span>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Premium v1.0</span>
                </div>
            )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="p-0 h-9 w-9 hover:bg-accent-soft text-text-muted hover:text-accent-primary transition-all duration-300"
        >
          {collapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
        </Button>
      </div>

      {/* Sidebar Content */}
      <div className="flex-1 overflow-y-auto py-8 scrollbar-none hover:scrollbar-thin scrollbar-thumb-border-soft">
        <SidebarSection collapsed={collapsed}>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active collapsed={collapsed} />
          <SidebarItem icon={Calendar} label="Agenda" collapsed={collapsed} badge="12" />
        </SidebarSection>

        <SidebarSection title="Operação" collapsed={collapsed}>
          <SidebarItem icon={Users} label="Clientes" collapsed={collapsed} />
          <SidebarItem icon={Briefcase} label="Barbeiros" collapsed={collapsed} />
          <SidebarItem icon={Scissors} label="Serviços" collapsed={collapsed} />
          <SidebarItem icon={CreditCard} label="Planos VIP" collapsed={collapsed} />
        </SidebarSection>

        <SidebarSection title="Gestão" collapsed={collapsed}>
          <SidebarItem icon={Wallet} label="Financeiro" collapsed={collapsed} />
          <SidebarItem icon={Package} label="Estoque" collapsed={collapsed} badge="!" />
          <SidebarItem icon={Coffee} label="Bar/Cozinha" collapsed={collapsed} />
        </SidebarSection>

        <SidebarSection title="Crescimento" collapsed={collapsed}>
          <SidebarItem icon={Megaphone} label="Marketing" collapsed={collapsed} />
          <SidebarItem icon={BarChart3} label="Relatórios" collapsed={collapsed} />
          <SidebarItem icon={BrainCircuit} label="Inteligência AI" collapsed={collapsed} />
        </SidebarSection>
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-border-soft shrink-0 bg-gradient-to-b from-transparent to-bg-card-hover/30">
        <div className="space-y-1 mb-4">
            <SidebarItem icon={Palette} label="Personalização" collapsed={collapsed} />
            <SidebarItem icon={Settings} label="Configurações" collapsed={collapsed} />
        </div>
        <div className={cn(
            "flex items-center gap-3 p-2 rounded-xl bg-danger/5 hover:bg-danger/10 transition-colors cursor-pointer group",
            collapsed && "justify-center"
        )}>
            <div className="w-8 h-8 rounded-lg bg-danger/10 flex items-center justify-center text-danger shrink-0 group-hover:scale-110 transition-transform">
                <LogOut size={16} />
            </div>
            {!collapsed && <span className="text-xs font-bold text-danger">Encerrar Sessão</span>}
        </div>
      </div>
    </aside>
  );
}
