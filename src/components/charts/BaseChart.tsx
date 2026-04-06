import { type ResponsiveContainerProps } from "recharts";

export interface ChartProps extends Partial<ResponsiveContainerProps> {
  data: unknown[];
  loading?: boolean;
}

interface TooltipPayload {
  color: string;
  name: string;
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
  prefix?: string;
}

export const CustomTooltip = ({ active, payload, label, prefix = "" }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-card border border-border-primary p-3 rounded-lg shadow-modal backdrop-blur-md">
        <p className="text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">{label}</p>
        <div className="space-y-1.5">
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-sm font-semibold text-text-primary">
                {entry.name}: {prefix}{entry.value.toLocaleString('pt-BR')}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};
