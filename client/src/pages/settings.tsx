import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Shield, Wallet, User, Globe, Moon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
      duration: 3000,
    });
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold font-display text-white">Settings</h2>
          <p className="text-muted-foreground">Manage your account preferences and security.</p>
        </div>

        <div className="grid gap-6">
          {/* Profile & Display */}
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader>
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                <CardTitle>Profile & Display</CardTitle>
              </div>
              <CardDescription>Customize how you view the platform.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Display Name</Label>
                  <Input placeholder="Enter a display name" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Email (Optional)</Label>
                  <Input type="email" placeholder="For notifications only" className="bg-white/5 border-white/10" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Currency</Label>
                  <Select defaultValue="usd">
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">USD ($)</SelectItem>
                      <SelectItem value="eur">EUR (€)</SelectItem>
                      <SelectItem value="gbp">GBP (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                <CardTitle>Notifications</CardTitle>
              </div>
              <CardDescription>Choose what alerts you want to receive.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base text-white">Yield Updates</Label>
                  <p className="text-sm text-muted-foreground">Get notified when APY changes significantly.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-white/5" />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base text-white">Governance Proposals</Label>
                  <p className="text-sm text-muted-foreground">Alerts for new voting opportunities.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-white/5" />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base text-white">Security Alerts</Label>
                  <p className="text-sm text-muted-foreground">Critical warnings about your account or the protocol.</p>
                </div>
                <Switch defaultChecked disabled />
              </div>
            </CardContent>
          </Card>

          {/* Security */}
          <Card className="bg-card/50 backdrop-blur border-white/5">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <CardTitle>Security</CardTitle>
              </div>
              <CardDescription>Manage your connected wallet and permissions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="flex items-center justify-between p-4 border border-white/10 rounded-lg bg-white/5">
                 <div className="flex items-center gap-3">
                   <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-emerald-300 flex items-center justify-center text-black font-bold">
                     0x
                   </div>
                   <div>
                     <p className="font-mono text-sm text-white">0x71C...3A94</p>
                     <p className="text-xs text-emerald-400">Connected</p>
                   </div>
                 </div>
                 <Button variant="outline" size="sm" className="border-destructive/20 text-destructive hover:bg-destructive/10">Disconnect</Button>
               </div>

               <div className="space-y-4">
                 <Label>Token Allowances</Label>
                 <div className="space-y-2">
                   {["USDC", "WETH", "WBTC"].map((token) => (
                     <div key={token} className="flex items-center justify-between text-sm p-2 hover:bg-white/5 rounded transition-colors">
                       <span className="text-white">{token} Spend Limit</span>
                       <div className="flex items-center gap-4">
                         <span className="font-mono text-muted-foreground">Unlimited</span>
                         <Button variant="link" className="text-xs h-auto p-0 text-primary">Revoke</Button>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
            </CardContent>
            <CardFooter className="border-t border-white/5 pt-6 flex justify-end">
              <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">Save Changes</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </Layout>
  );
}