import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/Card";
import { CustomTooltip } from "./BaseChart";
import { chartColors } from "../../lib/constants";

interface PieChartCardProps {
  title: string;
  description?: string;
  data: { name: string; value: number }[];
  height?: number;
  prefix?: string;
  innerRadius?: number | string;
  outerRadius?: number | string;
}

export function PieChartCard({
  title,
  description,
  data,
  height = 300,
  prefix = "",
  innerRadius = "60%",
  outerRadius = "80%"
}: PieChartCardProps) {
  return (
    <Card variant="analytics">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-bold">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div style={{ width: '100%', height }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                paddingAngle={5}
                dataKey="value"
                stroke="var(--bg-card)"
                strokeWidth={2}
                animationDuration={1500}
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={chartColors[index % chartColors.length]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip prefix={prefix} />} />
              <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 20 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
