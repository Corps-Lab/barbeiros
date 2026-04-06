import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";
import { Card, CardContent } from "./Card";

interface KpiCardProps {
  label: string;
  value: string | number;
  delta?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon?: LucideIcon;
  tone?: 'accent' | 'default';
}

export function KpiCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = 'default'
}: KpiCardProps) {
  const isPositive = delta && delta > 0;

  return (
    <Card variant={tone === 'accent' ? 'analytics' : 'default'} className="group">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-text-muted">{label}</span>
          {Icon && (
            <div className={cn(
              "p-2 rounded-md transition-colors",
              tone === 'accent' ? "bg-accent-soft text-accent-primary" : "bg-bg-card-hover text-text-muted group-hover:text-accent-primary"
            )}>
              <Icon size={18} />
            </div>
          )}
        </div>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <h3 className="text-2xl font-bold text-text-primary tracking-tight">
              {value}
            </h3>

            {delta !== undefined && (
              <div className={cn(
                "mt-1 flex items-center text-xs font-semibold",
                isPositive ? "text-success" : "text-danger"
              )}>
                {isPositive ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
                <span>{Math.abs(delta)}%</span>
                <span className="ml-1 text-text-muted font-normal">vs mês anterior</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
