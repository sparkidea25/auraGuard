import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { month: "Jan", value: 4000 },
  { month: "Feb", value: 5200 },
  { month: "Mar", value: 4800 },
  { month: "Apr", value: 6100 },
  { month: "May", value: 7800 },
  { month: "Jun", value: 9200 },
  { month: "Jul", value: 8900 },
  { month: "Aug", value: 11400 },
  { month: "Sep", value: 13200 },
  { month: "Oct", value: 15600 },
  { month: "Nov", value: 16800 },
  { month: "Dec", value: 18200 },
];

export default function PortfolioChart() {
  return (
    <Card className="col-span-4 bg-card/50 backdrop-blur-md border-white/5">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-muted-foreground">Portfolio Growth</CardTitle>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold font-display text-white">$18,200.00</span>
          <span className="text-sm font-medium text-primary">+12.5%</span>
        </div>
      </CardHeader>
      <CardContent className="pl-0">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                stroke="#888888" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                dy={10}
              />
              <YAxis 
                stroke="#888888" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `$${value}`} 
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  borderColor: "rgba(255,255,255,0.1)", 
                  borderRadius: "8px",
                  color: "#fff"
                }}
                itemStyle={{ color: "hsl(var(--primary))" }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}