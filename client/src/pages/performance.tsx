import Layout from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar, Legend, LineChart, Line } from "recharts";
import { ArrowUpRight, TrendingUp, PieChart as PieChartIcon, Activity } from "lucide-react";

const performanceData = [
  { month: "Jan", aura: 4.2, sp500: 1.5, btc: -2.1 },
  { month: "Feb", aura: 8.5, sp500: 2.1, btc: 5.4 },
  { month: "Mar", aura: 12.1, sp500: 3.2, btc: 12.8 },
  { month: "Apr", aura: 15.8, sp500: 4.1, btc: 8.5 },
  { month: "May", aura: 19.2, sp500: 4.8, btc: 15.2 },
  { month: "Jun", aura: 24.5, sp500: 5.2, btc: 11.4 },
];

const yieldSourceData = [
  { name: "ETH Staking", value: 45 },
  { name: "Stablecoin Lending", value: 30 },
  { name: "Liquidity Provision", value: 15 },
  { name: "RWA Vaults", value: 10 },
];

export default function Performance() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-display text-white">Fund Performance</h2>
            <p className="text-muted-foreground">Detailed analytics of the Aura Pension Protocol strategy.</p>
          </div>
          
          <div className="flex gap-2">
            <Select defaultValue="ytd">
              <SelectTrigger className="w-[120px] bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1m">1 Month</SelectItem>
                <SelectItem value="6m">6 Months</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="1y">1 Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="usd">
              <SelectTrigger className="w-[120px] bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usd">USD</SelectItem>
                <SelectItem value="eth">ETH</SelectItem>
                <SelectItem value="btc">BTC</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Value Locked</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display text-white">$24.5M</div>
              <div className="flex items-center text-xs text-emerald-400 mt-1">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +12.4% this month
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average APY (30d)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display text-white">8.42%</div>
              <div className="flex items-center text-xs text-emerald-400 mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                Top 5% of DeFi protocols
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Protocol Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display text-white">$1.2M</div>
              <div className="flex items-center text-xs text-emerald-400 mt-1">
                <Activity className="h-3 w-3 mr-1" />
                Distributed to stakers
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <Tabs defaultValue="growth" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/5">
            <TabsTrigger value="growth">Growth Comparison</TabsTrigger>
            <TabsTrigger value="allocation">Asset Allocation</TabsTrigger>
          </TabsList>

          <TabsContent value="growth">
            <Card className="bg-card/50 backdrop-blur border-white/5">
              <CardHeader>
                <CardTitle>Performance vs Market</CardTitle>
                <CardDescription>Aura Pension strategy vs S&P 500 and BTC (YTD %)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <XAxis 
                        dataKey="month" 
                        stroke="#888888" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                      />
                      <YAxis 
                        stroke="#888888" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(value) => `${value}%`} 
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "hsl(var(--card))", 
                          borderColor: "rgba(255,255,255,0.1)", 
                          borderRadius: "8px",
                          color: "#fff"
                        }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="aura" 
                        name="Aura Pension" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3}
                        dot={{ r: 4, fill: "hsl(var(--primary))" }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="sp500" 
                        name="S&P 500" 
                        stroke="#94a3b8" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                       <Line 
                        type="monotone" 
                        dataKey="btc" 
                        name="Bitcoin" 
                        stroke="#f59e0b" 
                        strokeWidth={2}
                        strokeDasharray="3 3"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="allocation">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-card/50 backdrop-blur border-white/5">
                <CardHeader>
                  <CardTitle>Yield Sources</CardTitle>
                  <CardDescription>Where your returns are coming from.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={yieldSourceData} layout="vertical">
                         <XAxis type="number" hide />
                         <YAxis 
                          dataKey="name" 
                          type="category" 
                          width={120}
                          tick={{ fill: '#888888', fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                         />
                         <Tooltip 
                            cursor={{fill: 'transparent'}}
                            contentStyle={{ 
                              backgroundColor: "hsl(var(--card))", 
                              borderColor: "rgba(255,255,255,0.1)", 
                              borderRadius: "8px",
                              color: "#fff"
                            }}
                          />
                         <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} barSize={32} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-4">
                 {yieldSourceData.map((item, index) => (
                   <Card key={index} className="bg-card/30 border-white/5 flex flex-col justify-center p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-white">{item.name}</span>
                        <span className="font-bold text-primary">{item.value}%</span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-1000" 
                          style={{ width: `${item.value}%` }} 
                        />
                      </div>
                   </Card>
                 ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}