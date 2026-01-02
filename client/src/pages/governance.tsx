import Layout from "@/components/layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

export default function Governance() {
  const proposals = [
    {
      id: "AIP-42",
      title: "Increase Stablecoin Allocation in Conservative Pool",
      status: "Active",
      description: "Proposal to increase the USDC allocation in the Conservative Pension Strategy from 60% to 70% to reduce volatility exposure.",
      votesFor: 65,
      votesAgainst: 12,
      timeLeft: "2 days left",
      userVoted: false,
    },
    {
      id: "AIP-41",
      title: "Integrate Arbitrum Layer 2",
      status: "Passed",
      description: "Deploy Aura Protocol contracts to Arbitrum One to reduce gas fees for depositors.",
      votesFor: 92,
      votesAgainst: 4,
      timeLeft: "Ended",
      userVoted: true,
    },
    {
      id: "AIP-40",
      title: "Adjust Staking Lock-up Bonus Multiplier",
      status: "Rejected",
      description: "Increase the multiplier for 5-year lockups from 2.5x to 3.0x to encourage long-term retention.",
      votesFor: 34,
      votesAgainst: 51,
      timeLeft: "Ended",
      userVoted: false,
    }
  ];

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-display text-white">Governance</h2>
            <p className="text-muted-foreground">Vote on the future strategies of the Aura Pension Protocol.</p>
          </div>
          <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary/10">
            Create Proposal
          </Button>
        </div>

        <div className="grid gap-6">
          {proposals.map((proposal) => (
            <Card key={proposal.id} className="bg-card/50 backdrop-blur border-white/5 hover:border-white/10 transition-colors">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="border-white/10 text-muted-foreground">{proposal.id}</Badge>
                    {proposal.status === "Active" && <Badge className="bg-primary/20 text-primary border-primary/20">Active</Badge>}
                    {proposal.status === "Passed" && <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/20">Passed</Badge>}
                    {proposal.status === "Rejected" && <Badge className="bg-destructive/20 text-destructive border-destructive/20">Rejected</Badge>}
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {proposal.timeLeft}
                  </div>
                </div>
                <CardTitle className="text-xl font-display text-white">{proposal.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">{proposal.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-400 flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> For ({proposal.votesFor}%)</span>
                    <span className="text-destructive flex items-center gap-1"><XCircle className="h-3 w-3" /> Against ({proposal.votesAgainst}%)</span>
                  </div>
                  <Progress value={proposal.votesFor} className="h-2 bg-white/5" indicatorClassName="bg-emerald-500" />
                </div>
              </CardContent>
              {proposal.status === "Active" && (
                <>
                  <Separator className="bg-white/5" />
                  <CardFooter className="pt-6 flex gap-4">
                    <Button className="flex-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20">Vote For</Button>
                    <Button className="flex-1 bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/20">Vote Against</Button>
                  </CardFooter>
                </>
              )}
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}