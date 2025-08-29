"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import BlockchainFunding from "@/components/blockchain-funding"
import { useStripePayment, DONATION_AMOUNTS, PROJECT_CATEGORIES } from "@/lib/stripe-payment"
import {
  DollarSign,
  Wallet,
  TrendingUp,
  Users,
  CheckCircle,
  Clock,
  Globe,
  TreePine,
  Waves,
  Zap,
  Vote,
  Activity,
  Shield,
  Coins,
  CreditCard,
  Heart,
  Calendar,
} from "lucide-react"

export default function FundingPage() {
  const [selectedCurrency, setSelectedCurrency] = useState("ETH")
  const [fundingAmount, setFundingAmount] = useState("")
  const [donationDialogOpen, setDonationDialogOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [donationForm, setDonationForm] = useState({
    amount: 0,
    donorName: "",
    donorEmail: "",
    isRecurring: false,
    frequency: "monthly" as "monthly" | "yearly"
  })

  const { processEnvironmentalDonation, setupRecurringDonation } = useStripePayment()

  const handleDonation = async () => {
    try {
      if (!selectedProject || !donationForm.amount || !donationForm.donorEmail) {
        alert("Please fill in all required fields")
        return
      }

      if (donationForm.isRecurring) {
        // Handle recurring donation
        const result = await setupRecurringDonation({
          priceId: `price_${donationForm.frequency}_${donationForm.amount}`, // This would be pre-created in Stripe
          customerEmail: donationForm.donorEmail,
          customerName: donationForm.donorName,
          metadata: {
            projectId: selectedProject.id.toString(),
            projectName: selectedProject.title
          }
        })
        console.log("Subscription created:", result)
      } else {
        // Handle one-time donation
        const result = await processEnvironmentalDonation({
          amount: donationForm.amount,
          donorName: donationForm.donorName,
          donorEmail: donationForm.donorEmail,
          projectId: selectedProject.id.toString(),
          projectName: selectedProject.title
        })
        console.log("Payment processed:", result)
      }
      
      alert("Donation initiated successfully!")
      setDonationDialogOpen(false)
    } catch (error) {
      console.error("Donation error:", error)
      alert("Failed to process donation. Please try again.")
    }
  }

  const supportedCurrencies = [
    { symbol: "ETH", name: "Ethereum", rate: "1.00" },
    { symbol: "USDT", name: "Tether", rate: "0.0004" },
    { symbol: "USDC", name: "USD Coin", rate: "0.0004" },
    { symbol: "MATIC", name: "Polygon", rate: "0.0012" },
    { symbol: "SOL", name: "Solana", rate: "0.0045" },
  ]

  const fundingProjects = [
    {
      id: 1,
      title: "Amazon Rainforest Restoration",
      description: "Large-scale reforestation project in Brazil",
      raised: 45.8,
      goal: 100,
      backers: 234,
      category: "Reforestation",
      icon: TreePine,
      color: "#145214",
      milestones: [
        { title: "Land Acquisition", completed: true, amount: 25 },
        { title: "Seedling Preparation", completed: true, amount: 15 },
        { title: "Planting Phase 1", completed: false, amount: 35 },
        { title: "Monitoring Setup", completed: false, amount: 25 },
      ],
    },
    {
      id: 2,
      title: "Coral Reef Protection Initiative",
      description: "Marine conservation in the Great Barrier Reef",
      raised: 78.2,
      goal: 150,
      backers: 456,
      category: "Marine Conservation",
      icon: Waves,
      color: "#328CC1",
      milestones: [
        { title: "Research Phase", completed: true, amount: 30 },
        { title: "Equipment Deployment", completed: true, amount: 40 },
        { title: "Restoration Work", completed: false, amount: 50 },
        { title: "Long-term Monitoring", completed: false, amount: 30 },
      ],
    },
    {
      id: 3,
      title: "Solar Energy for Rural Communities",
      description: "Clean energy access in remote African villages",
      raised: 32.5,
      goal: 80,
      backers: 189,
      category: "Clean Energy",
      icon: Zap,
      color: "#0B3C5D",
      milestones: [
        { title: "Site Assessment", completed: true, amount: 10 },
        { title: "Solar Panel Installation", completed: false, amount: 40 },
        { title: "Grid Connection", completed: false, amount: 20 },
        { title: "Training & Maintenance", completed: false, amount: 10 },
      ],
    },
  ]

  const daoProposals = [
    {
      id: 1,
      title: "Increase funding for ocean cleanup projects",
      description: "Allocate 30% more resources to marine pollution initiatives",
      votes: 1247,
      timeLeft: "5 days",
      status: "active",
      support: 78,
    },
    {
      id: 2,
      title: "New verification system for data contributors",
      description: "Implement AI-powered validation for environmental reports",
      votes: 892,
      timeLeft: "12 days",
      status: "active",
      support: 65,
    },
    {
      id: 3,
      title: "Partnership with indigenous communities",
      description: "Establish formal collaboration framework",
      votes: 2156,
      timeLeft: "Ended",
      status: "passed",
      support: 89,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#0B3C5D] to-[#0A0A0A] text-[#F6F6F6]">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#328CC1] to-[#145214] bg-clip-text text-transparent">
            Blockchain Funding & DAO Governance
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Support environmental projects with cryptocurrency. Transparent, secure, and milestone-based funding with
            DAO governance and community voting.
          </p>
        </div>

        {/* Funding Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <DollarSign className="w-8 h-8 text-[#328CC1] mx-auto mb-3" />
              <p className="text-3xl font-bold text-[#328CC1] mb-1">$2.4M</p>
              <p className="text-sm text-gray-300">Total Funded</p>
            </CardContent>
          </Card>
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-[#145214] mx-auto mb-3" />
              <p className="text-3xl font-bold text-[#145214] mb-1">1,247</p>
              <p className="text-sm text-gray-300">DAO Members</p>
            </CardContent>
          </Card>
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <Globe className="w-8 h-8 text-[#0B3C5D] mx-auto mb-3" />
              <p className="text-3xl font-bold text-[#0B3C5D] mb-1">156</p>
              <p className="text-sm text-gray-300">Active Projects</p>
            </CardContent>
          </Card>
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-[#328CC1] mx-auto mb-3" />
              <p className="text-3xl font-bold text-[#328CC1] mb-1">89%</p>
              <p className="text-sm text-gray-300">Success Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Funding Interface */}
        <Tabs defaultValue="funding" className="space-y-6">
          <TabsList className="bg-black/40 border-[#328CC1]/30">
            <TabsTrigger value="funding">Blockchain Funding</TabsTrigger>
            <TabsTrigger value="dao">DAO Governance</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="funding">
            <BlockchainFunding
              onFundingComplete={(txHash, amount) => {
                console.log(`Funding completed: ${amount} ETH, TX: ${txHash}`)
              }}
            />
          </TabsContent>

          <TabsContent value="dao">
            <div className="space-y-6">
              {/* DAO Governance Header */}
              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Vote className="w-5 h-5 mr-2 text-[#328CC1]" />
                    Decentralized Autonomous Organization (DAO)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <Activity className="w-8 h-8 text-[#145214] mx-auto mb-2" />
                      <p className="text-2xl font-bold text-[#145214]">24</p>
                      <p className="text-sm text-gray-400">Active Proposals</p>
                    </div>
                    <div className="text-center">
                      <Coins className="w-8 h-8 text-[#328CC1] mx-auto mb-2" />
                      <p className="text-2xl font-bold text-[#328CC1]">156K</p>
                      <p className="text-sm text-gray-400">Governance Tokens</p>
                    </div>
                    <div className="text-center">
                      <Shield className="w-8 h-8 text-[#0B3C5D] mx-auto mb-2" />
                      <p className="text-2xl font-bold text-[#0B3C5D]">89%</p>
                      <p className="text-sm text-gray-400">Approval Rate</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* DAO Proposals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {daoProposals.map((proposal) => (
                  <Card key={proposal.id} className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">{proposal.title}</CardTitle>
                        <Badge
                          variant={proposal.status === "passed" ? "default" : "outline"}
                          className={
                            proposal.status === "passed"
                              ? "bg-[#145214] text-white"
                              : proposal.status === "active"
                                ? "border-[#328CC1]/40 text-[#328CC1]"
                                : "border-gray-500 text-gray-400"
                          }
                        >
                          {proposal.status}
                        </Badge>
                      </div>
                      <p className="text-gray-300 text-sm">{proposal.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Support</span>
                            <span>{proposal.support}%</span>
                          </div>
                          <Progress value={proposal.support} className="h-2" />
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-300">
                            <Users className="w-4 h-4 inline mr-1" />
                            {proposal.votes} votes
                          </span>
                          <span className="text-sm text-gray-300 flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {proposal.timeLeft}
                          </span>
                        </div>

                        {proposal.status === "active" && (
                          <div className="flex space-x-2 pt-2">
                            <Button size="sm" className="bg-[#145214] hover:bg-[#145214]/80 flex-1">
                              Vote Yes
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-500/40 text-red-400 hover:bg-red-500/10 flex-1 bg-transparent"
                            >
                              Vote No
                            </Button>
                          </div>
                        )}

                        {proposal.status === "active" && (
                          <div className="pt-3 border-t border-[#328CC1]/20">
                            <div className="space-y-2">
                              <p className="text-xs text-gray-400">Voting Power Required: 1000 tokens minimum</p>
                              <p className="text-xs text-gray-400">Quorum: 25% of total supply (39K tokens needed)</p>
                              <p className="text-xs text-gray-400">Execution: Automatic if passed</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Create Proposal */}
              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Create New Proposal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Proposal Title"
                    className="bg-black/20 border-[#328CC1]/20"
                  />
                  <textarea
                    placeholder="Proposal Description and Implementation Details"
                    className="w-full bg-black/20 border border-[#328CC1]/20 rounded-md p-3 text-[#F6F6F6] min-h-[100px] resize-none"
                  />
                  <div className="flex space-x-4">
                    <Input
                      placeholder="Funding Amount (ETH)"
                      className="flex-1 bg-black/20 border-[#328CC1]/20"
                    />
                    <Input
                      placeholder="Voting Duration (days)"
                      className="flex-1 bg-black/20 border-[#328CC1]/20"
                    />
                  </div>
                  <Button className="w-full bg-[#328CC1] hover:bg-[#328CC1]/80">
                    Submit Proposal (Cost: 500 tokens)
                  </Button>
                  <p className="text-xs text-gray-400 text-center">
                    Proposals require 500 governance tokens to submit. Tokens are refunded if proposal passes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Funding Analytics */}
              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Funding Analytics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-300">Monthly Funding</span>
                      <span className="text-sm font-semibold text-[#328CC1]">+23%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-300">Project Success Rate</span>
                      <span className="text-sm font-semibold text-[#145214]">89%</span>
                    </div>
                    <Progress value={89} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-300">DAO Participation</span>
                      <span className="text-sm font-semibold text-[#0B3C5D]">67%</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Token Economics */}
              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Token Economics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#328CC1]">1M</p>
                      <p className="text-xs text-gray-400">Total Supply</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#145214]">780K</p>
                      <p className="text-xs text-gray-400">Circulating</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#0B3C5D]">156K</p>
                      <p className="text-xs text-gray-400">Staked</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#328CC1]">64K</p>
                      <p className="text-xs text-gray-400">Treasury</p>
                    </div>
                  </div>
                  
                  <div className="pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Token Price</span>
                      <span className="text-[#328CC1]">$0.45</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Market Cap</span>
                      <span className="text-[#328CC1]">$351K</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">24h Volume</span>
                      <span className="text-[#145214]">$12.4K</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
