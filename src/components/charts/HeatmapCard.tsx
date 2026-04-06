import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/Card";
import { cn } from "../../lib/utils";

interface HeatmapCardProps {
  title: string;
  subtitle?: string;
  xLabels: string[];
  yLabels: string[];
  matrix: number[][]; // y x x
  maxVal?: number;
}

export function HeatmapCard({
  title,
  subtitle,
  xLabels,
  yLabels,
  matrix,
  maxVal = 10
}: HeatmapCardProps) {
  const getColor = (val: number) => {
    if (val === 0) return "bg-bg-card-hover";
    if (val < maxVal * 0.3) return "bg-success/20 text-success";
    if (val < maxVal * 0.7) return "bg-warning/40 text-warning";
    return "bg-danger/60 text-white";
  };

  return (
    <Card variant="analytics">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-bold">{title}</CardTitle>
        {subtitle && <CardDescription>{subtitle}</CardDescription>}
      </CardHeader>
      <CardContent className="overflow-x-auto p-6 pt-2">
        <div className="min-w-[600px]">
          <div className="flex">
            <div className="w-20 shrink-0" />
            <div className="flex-1 flex justify-between px-2 mb-4">
              {xLabels.map((label, i) => (
                <div key={i} className="text-[10px] font-bold text-text-muted uppercase tracking-tighter w-full text-center">
                  {label}
                </div>
              ))}
            </div>
          </div>

          {yLabels.map((yLabel, yIdx) => (
            <div key={yIdx} className="flex items-center mb-1">
              <div className="w-20 shrink-0 text-[10px] font-bold text-text-muted uppercase tracking-tighter pr-4 text-right">
                {yLabel}
              </div>
              <div className="flex-1 flex gap-1">
                {matrix[yIdx].map((val, xIdx) => (
                  <div
                    key={xIdx}
                    className={cn(
                      "flex-1 h-8 rounded-sm transition-all hover:scale-105 hover:z-10 cursor-default flex items-center justify-center text-[10px] font-bold",
                      getColor(val)
                    )}
                    title={`${yLabel}, ${xLabels[xIdx]}: ${val} atendimentos`}
                  >
                    {val > 0 && val}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-8 flex items-center justify-end gap-4">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Intensidade:</span>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-bg-card-hover border border-border-soft" />
                <span className="text-[10px] text-text-muted">Baixa</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-success/20" />
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-warning/40" />
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-danger/60" />
                <span className="text-[10px] text-text-muted">Alta</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
