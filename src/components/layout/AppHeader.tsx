import { useTheme } from "../../providers/theme-provider";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { cn } from "../../lib/utils";
import {
  Search,
  Bell,
  Moon,
  Sun,
  ChevronDown,
  MapPin,
  User
} from "lucide-react";

export function AppHeader() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="h-[72px] bg-bg-surface/80 backdrop-blur-md border-b border-border-primary sticky top-0 z-40 px-6 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-6 flex-1 max-w-2xl">
        <div className="relative flex-1 group">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-primary transition-colors" />
          <Input
            placeholder="Busca global (clientes, serviços, barbeiros...)"
            className="pl-10 h-10 bg-bg-card-hover border-transparent focus:bg-bg-surface focus:border-accent-primary w-full max-w-md transition-all shadow-none"
          />
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-card-hover border border-border-soft hover:bg-bg-surface hover:border-accent-primary transition-all cursor-pointer group">
          <MapPin size={16} className="text-accent-primary" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-tighter">Unidade</span>
            <span className="text-sm font-semibold text-text-primary group-hover:text-accent-primary transition-colors">Downtown Loft</span>
          </div>
          <ChevronDown size={14} className="ml-2 text-text-muted" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 bg-bg-card-hover p-1 rounded-lg border border-border-soft">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme("light")}
            className={cn(
              "h-8 w-8 p-0 rounded-md transition-all",
              theme === "light" ? "bg-bg-surface text-accent-primary shadow-sm" : "text-text-muted hover:text-text-primary"
            )}
          >
            <Sun size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme("dark")}
            className={cn(
              "h-8 w-8 p-0 rounded-md transition-all",
              theme === "dark" ? "bg-bg-surface text-accent-primary shadow-sm" : "text-text-muted hover:text-text-primary"
            )}
          >
            <Moon size={16} />
          </Button>
        </div>

        <div className="relative">
          <Button variant="ghost" size="sm" className="h-10 w-10 p-0 relative hover:bg-bg-card-hover rounded-full">
            <Bell size={20} className="text-text-secondary" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-bg-surface shadow-sm"></span>
          </Button>
        </div>

        <div className="h-8 w-[1px] bg-border-soft mx-1" />

        <div className="flex items-center gap-3 pl-2 group cursor-pointer">
          <div className="flex flex-col items-end leading-none">
            <span className="text-sm font-bold text-text-primary group-hover:text-accent-primary transition-colors">Alexandre Torres</span>
            <span className="text-[10px] text-text-muted font-medium mt-0.5">Proprietário</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center border-2 border-border-soft shadow-md group-hover:scale-105 transition-all">
            <User className="text-text-inverse" size={20} />
          </div>
        </div>
      </div>
    </header>
  );
}
