import Layout from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Lock, Wallet } from "lucide-react";
import { useState } from "react";

export default function Deposit() {
  const [amount, setAmount] = useState<string>("0");
  const [lockPeriod, setLockPeriod] = useState([12]);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold font-display text-white">Deposit & Stake</h2>
          <p className="text-muted-foreground">Add assets to your pension fund to start earning yield.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="col-span-2 bg-card/50 backdrop-blur border-white/5">
            <CardHeader>
              <CardTitle>Staking Configuration</CardTitle>
              <CardDescription>Customize your deposit parameters.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs defaultValue="deposit" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-white/5">
                  <TabsTrigger value="deposit">Deposit</TabsTrigger>
                  <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
                </TabsList>
                <TabsContent value="deposit" className="space-y-6 mt-6">
                  <div className="space-y-2">
                    <Label htmlFor="asset">Select Asset</Label>
                    <Select defaultValue="eth">
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder="Select asset" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-white/10 text-white">
                        <SelectItem value="eth">Ethereum (ETH)</SelectItem>
                        <SelectItem value="usdc">USDC</SelectItem>
                        <SelectItem value="wbtc">Wrapped BTC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="amount">Amount</Label>
                      <span className="text-xs text-muted-foreground">Balance: 14.5 ETH</span>
                    </div>
                    <div className="relative">
                      <Input 
                        id="amount" 
                        placeholder="0.00" 
                        className="bg-white/5 border-white/10 text-xl font-mono text-white pl-4 pr-16 py-6"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                      <Button variant="ghost" className="absolute right-2 top-2 h-8 text-xs text-primary hover:text-primary hover:bg-primary/10" onClick={() => setAmount("14.5")}>
                        MAX
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex justify-between items-center">
                      <Label>Lock Period (Months)</Label>
                      <span className="font-mono text-primary font-bold">{lockPeriod[0]} Months</span>
                    </div>
                    <Slider 
                      defaultValue={[12]} 
                      max={60} 
                      min={1} 
                      step={1} 
                      value={lockPeriod}
                      onValueChange={setLockPeriod}
                      className="py-4"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>1 Month</span>
                      <span>5 Years</span>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="withdraw">
                  <div className="py-8 text-center text-muted-foreground">
                    <Lock className="h-12 w-12 mx-auto mb-4 opacity-20" />
                    <p>Your assets are currently locked in the pension pool.</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium h-12 text-base shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)]">
                <Wallet className="mr-2 h-4 w-4" />
                Confirm Deposit
              </Button>
            </CardFooter>
          </Card>

          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-primary/20 to-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Estimated Returns</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Base APY</span>
                  <span className="font-mono text-white">5.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Lock Bonus</span>
                  <span className="font-mono text-emerald-400">+{((lockPeriod[0] / 12) * 1.5).toFixed(1)}%</span>
                </div>
                <div className="h-px bg-white/10 my-2" />
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">Total APY</span>
                  <span className="font-mono text-xl font-bold text-primary">
                    {(5.2 + (lockPeriod[0] / 12) * 1.5).toFixed(1)}%
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/30 border-white/5">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Projected Value</CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="text-3xl font-bold font-display text-white mb-1">
                   ${(parseFloat(amount || "0") * 3200 * (1 + (5.2 + (lockPeriod[0] / 12) * 1.5)/100)).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                 </div>
                 <p className="text-xs text-muted-foreground">At end of lock period (ETH @ $3200)</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}