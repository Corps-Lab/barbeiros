import type { LucideIcon } from "lucide-react";
import { Lightbulb } from "lucide-react";
import { cn } from "../../lib/utils";
import { Card, CardContent } from "./Card";

interface InsightCardProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  tone?: 'success' | 'warning' | 'danger' | 'info';
  action?: React.ReactNode;
}

export function InsightCard({
  icon: Icon = Lightbulb,
  title,
  description,
  tone = 'info',
  action
}: InsightCardProps) {
  const tones = {
    info: "border-info/20 bg-info/5 text-info",
    success: "border-success/20 bg-success/5 text-success",
    warning: "border-warning/20 bg-warning/5 text-warning",
    danger: "border-danger/20 bg-danger/5 text-danger",
  }

  const iconTones = {
    info: "bg-info/10 text-info",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
    danger: "bg-danger/10 text-danger",
  }

  return (
    <Card className={cn("border-l-4 shadow-sm", tones[tone])}>
      <CardContent className="p-4 flex items-start gap-3">
        <div className={cn("p-2 rounded-lg shrink-0", iconTones[tone])}>
          <Icon size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm mb-1 text-text-primary">{title}</h4>
          <p className="text-xs text-text-secondary leading-relaxed">
            {description}
          </p>
          {action && <div className="mt-3">{action}</div>}
        </div>
      </CardContent>
    </Card>
  );
}
