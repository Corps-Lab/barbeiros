import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/Card";
import { CustomTooltip } from "./BaseChart";
import { chartColors } from "../../lib/constants";

interface BarChartCardProps {
  title: string;
  description?: string;
  data: Array<Record<string, string | number>>;
  categories: string[];
  height?: number;
  prefix?: string;
  horizontal?: boolean;
}

export function BarChartCard({
  title,
  description,
  data,
  categories,
  height = 300,
  prefix = "R$ ",
  horizontal = false
}: BarChartCardProps) {
  return (
    <Card variant="analytics">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-bold">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div style={{ width: '100%', height }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout={horizontal ? 'vertical' : 'horizontal'}
              margin={{ top: 10, right: 10, left: horizontal ? 40 : -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={horizontal} horizontal={!horizontal} stroke="var(--border-soft)" />
              {horizontal ? (
                <>
                  <XAxis
                    type="number"
                    hide
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                  />
                </>
              ) : (
                <>
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                  />
                </>
              )}
              <Tooltip content={<CustomTooltip prefix={prefix} />} cursor={{ fill: 'var(--bg-card-hover)' }} />
              <Legend verticalAlign="top" height={36} iconType="rect" wrapperStyle={{ fontSize: 12, paddingBottom: 20 }} />
              {categories.map((category, index) => (
                <Bar
                  key={category}
                  dataKey={category}
                  fill={chartColors[index % chartColors.length]}
                  radius={horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
                  barSize={32}
                  animationDuration={1500}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
