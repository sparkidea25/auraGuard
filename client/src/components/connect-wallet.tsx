import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Wallet, ChevronDown, LogOut, Copy } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ConnectWallet() {
  const [isConnected, setIsConnected] = useState(false);

  if (!isConnected) {
    return (
      <Button 
        onClick={() => setIsConnected(true)}
        className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium font-mono tracking-tight shadow-[0_0_15px_-3px_rgba(16,185,129,0.4)] transition-all hover:scale-105 active:scale-95"
      >
        <Wallet className="mr-2 h-4 w-4" />
        Connect Wallet
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="pl-2 pr-4 h-10 border-primary/20 bg-primary/5 hover:bg-primary/10 hover:border-primary/40 text-primary-foreground">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-primary to-emerald-300 flex items-center justify-center">
              <span className="text-[10px] font-bold text-black">0x</span>
            </div>
            <span className="font-mono text-xs">0x71...3A94</span>
            <ChevronDown className="h-3 w-3 opacity-50" />
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-card border-white/10 text-card-foreground backdrop-blur-xl">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-white/10" />
        <DropdownMenuItem className="cursor-pointer focus:bg-white/5">
          <Copy className="mr-2 h-4 w-4" />
          <span>Copy Address</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer focus:bg-white/5 text-destructive focus:text-destructive" onClick={() => setIsConnected(false)}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Disconnect</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}