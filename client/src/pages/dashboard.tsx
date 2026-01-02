import Layout from "@/components/layout";
import PortfolioChart from "@/components/portfolio-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, TrendingUp, Users, Shield } from "lucide-react";
import heroImage from "@assets/generated_images/abstract_3d_glass_shield_with_golden_data_streams.png";

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/10 p-8">
          <div className="absolute top-0 right-0 h-full w-1/3 opacity-20 pointer-events-none">
             <img src={heroImage} alt="Abstract Shield" className="h-full w-full object-cover mix-blend-screen" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-bold font-display text-white mb-2">Welcome back, Traveler.</h2>
            <p className="text-muted-foreground text-lg mb-6">Your decentralized pension is compounding. The future looks bright.</p>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                  <TrendingUp className="h-4 w-4" />
                  <span>APY: 12.4%</span>
               </div>
               <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground text-sm font-medium">
                  <Shield className="h-4 w-4" />
                  <span>Audited by CertiK</span>
               </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Staked</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display text-white">$45,231.89</div>
              <p className="text-xs text-primary mt-1">+20.1% from last month</p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Projected (2030)</CardTitle>
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display text-white">$142,300.00</div>
              <p className="text-xs text-muted-foreground mt-1">Based on current APY</p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Governance Power</CardTitle>
              <Users className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display text-white">450 veAURA</div>
              <p className="text-xs text-muted-foreground mt-1">Top 5% of holders</p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Next Payout</CardTitle>
              <Shield className="h-4 w-4 text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display text-white">12 Days</div>
              <p className="text-xs text-muted-foreground mt-1">Auto-compounding enabled</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Chart Section */}
        <div className="grid gap-4 md:grid-cols-7">
          <PortfolioChart />
          
          <Card className="col-span-3 bg-card/50 backdrop-blur border-white/5">
            <CardHeader>
              <CardTitle className="text-lg font-medium text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { label: "Staking Reward", date: "Today, 9:41 AM", amount: "+$12.50", type: "success" },
                  { label: "Deposit ETH", date: "Yesterday, 2:00 PM", amount: "+$500.00", type: "neutral" },
                  { label: "Governance Vote", date: "Feb 20, 2024", amount: "Voted", type: "info" },
                  { label: "Compound Interest", date: "Feb 15, 2024", amount: "+$45.20", type: "success" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`h-2 w-2 rounded-full ${item.type === 'success' ? 'bg-emerald-500' : item.type === 'info' ? 'bg-blue-500' : 'bg-white/50'}`} />
                      <div>
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                    <div className={`text-sm font-mono font-medium ${item.type === 'success' ? 'text-emerald-400' : 'text-white'}`}>
                      {item.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}