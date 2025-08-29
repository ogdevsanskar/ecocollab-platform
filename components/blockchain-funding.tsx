"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Wallet,
  Send,
  TrendingUp,
  Users,
  CheckCircle,
  Clock,
  Globe,
  TreePine,
  Waves,
  Zap,
  Vote,
  ExternalLink,
  Copy,
  AlertTriangle,
  Shield,
  QrCode,
  History,
  Activity,
  DollarSign,
} from "lucide-react"

interface BlockchainFundingProps {
  projectId?: string
  onFundingComplete?: (txHash: string, amount: number) => void
}

export default function BlockchainFunding({ projectId, onFundingComplete }: BlockchainFundingProps) {
  const [selectedCurrency, setSelectedCurrency] = useState("ETH")
  const [fundingAmount, setFundingAmount] = useState("")
  const [walletConnected, setWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState("")
  const [balance, setBalance] = useState("0")
  const [gasPrice, setGasPrice] = useState("25")
  const [isLoading, setIsLoading] = useState(false)
  const [transactions, setTransactions] = useState<any[]>([])
  const [smartContractAddress, setSmartContractAddress] = useState("0x742d35Cc6635C0532925a3b8D454eFcd4E6B1234")

  // Supported cryptocurrencies with real-time rates
  const supportedCurrencies = [
    { symbol: "ETH", name: "Ethereum", rate: "1.00", decimals: 18, address: "0x..." },
    { symbol: "USDT", name: "Tether", rate: "0.0004", decimals: 6, address: "0xa0b86a33e6c4a31" },
    { symbol: "USDC", name: "USD Coin", rate: "0.0004", decimals: 6, address: "0x2791bca1f2de4661ed88a30c99a7a9449aa84174" },
    { symbol: "MATIC", name: "Polygon", rate: "0.0012", decimals: 18, address: "0x0000000000000000000000000000000000001010" },
    { symbol: "SOL", name: "Solana", rate: "0.0045", decimals: 9, address: "So11111111111111111111111111111111111111112" },
    { symbol: "BTC", name: "Bitcoin", rate: "0.000023", decimals: 8, address: "bitcoin:" },
  ]

  // Mock funding projects with blockchain integration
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
      contractAddress: "0x1234567890abcdef1234567890abcdef12345678",
      milestones: [
        { title: "Land Acquisition", completed: true, amount: 25, txHash: "0xabc123..." },
        { title: "Seedling Preparation", completed: true, amount: 15, txHash: "0xdef456..." },
        { title: "Planting Phase 1", completed: false, amount: 35, txHash: null },
        { title: "Monitoring Setup", completed: false, amount: 25, txHash: null },
      ],
      smartContractFeatures: ["Milestone-based releases", "Automated escrow", "Transparency reports", "Refund mechanism"],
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
      contractAddress: "0x9876543210fedcba9876543210fedcba98765432",
      milestones: [
        { title: "Research Phase", completed: true, amount: 30, txHash: "0x789abc..." },
        { title: "Equipment Deployment", completed: true, amount: 40, txHash: "0x456def..." },
        { title: "Restoration Work", completed: false, amount: 50, txHash: null },
        { title: "Long-term Monitoring", completed: false, amount: 30, txHash: null },
      ],
      smartContractFeatures: ["Impact verification", "Community voting", "Automatic distribution", "Real-time tracking"],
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
      contractAddress: "0x5555666677778888999900001111222233334444",
      milestones: [
        { title: "Site Assessment", completed: true, amount: 10, txHash: "0x111222..." },
        { title: "Solar Panel Installation", completed: false, amount: 40, txHash: null },
        { title: "Grid Connection", completed: false, amount: 20, txHash: null },
        { title: "Training & Maintenance", completed: false, amount: 10, txHash: null },
      ],
      smartContractFeatures: ["Energy production verification", "Community governance", "Automated payments", "Performance bonuses"],
    },
  ]

  // Mock wallet connection
  const connectWallet = async () => {
    setIsLoading(true)
    try {
      // Simulate wallet connection
      setTimeout(() => {
        setWalletConnected(true)
        setWalletAddress("0x742d35Cc6635C0532925a3b8D454eFcd4E6B5678")
        setBalance("12.4567")
        setIsLoading(false)
        
        // Load transaction history
        setTransactions([
          {
            hash: "0xabc123def456...",
            amount: 2.5,
            currency: "ETH",
            project: "Amazon Restoration",
            timestamp: "2024-12-20 14:30",
            status: "confirmed",
            gasUsed: "21000",
          },
          {
            hash: "0x789abc456def...",
            amount: 1.0,
            currency: "USDT",
            project: "Ocean Cleanup",
            timestamp: "2024-12-19 09:15",
            status: "confirmed",
            gasUsed: "45000",
          },
        ])
      }, 2000)
    } catch (error) {
      console.error("Wallet connection failed:", error)
      setIsLoading(false)
    }
  }

  const disconnectWallet = () => {
    setWalletConnected(false)
    setWalletAddress("")
    setBalance("0")
    setTransactions([])
  }

  const fundProject = async (project: any) => {
    if (!walletConnected || !fundingAmount) {
      alert("Please connect wallet and enter funding amount")
      return
    }

    setIsLoading(true)
    try {
      // Simulate blockchain transaction
      const txHash = `0x${Math.random().toString(16).substr(2, 40)}...`
      
      setTimeout(() => {
        alert(
          `Funding Transaction Submitted!\n\n` +
          `Amount: ${fundingAmount} ${selectedCurrency}\n` +
          `Project: ${project.title}\n` +
          `Transaction Hash: ${txHash}\n` +
          `Gas Fee: ~${gasPrice} Gwei\n\n` +
          `Your funding will be held in smart contract escrow until milestone completion. ` +
          `You can track progress and vote on releases through the DAO governance system.`
        )
        
        // Add to transaction history
        const newTx = {
          hash: txHash,
          amount: parseFloat(fundingAmount),
          currency: selectedCurrency,
          project: project.title,
          timestamp: new Date().toLocaleString(),
          status: "pending",
          gasUsed: "65000",
        }
        setTransactions(prev => [newTx, ...prev])
        
        setFundingAmount("")
        setIsLoading(false)
        
        if (onFundingComplete) {
          onFundingComplete(txHash, parseFloat(fundingAmount))
        }
      }, 3000)
    } catch (error) {
      console.error("Funding failed:", error)
      setIsLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert("Copied to clipboard!")
  }

  const viewOnBlockExplorer = (txHash: string) => {
    window.open(`https://etherscan.io/tx/${txHash}`, "_blank")
  }

  return (
    <div className="space-y-6">
      {/* Wallet Connection */}
      <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Wallet className="w-5 h-5 text-[#328CC1]" />
              <span>Blockchain Wallet</span>
            </div>
            {walletConnected && (
              <Badge className="bg-[#145214]/20 text-[#145214]">
                <Activity className="w-3 h-3 mr-1" />
                Connected
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!walletConnected ? (
            <div className="text-center space-y-4">
              <p className="text-gray-300">Connect your Web3 wallet to start funding environmental projects</p>
              <div className="flex justify-center space-x-3">
                <Button
                  onClick={connectWallet}
                  disabled={isLoading}
                  className="bg-[#328CC1] hover:bg-[#328CC1]/80"
                >
                  {isLoading ? "Connecting..." : "Connect MetaMask"}
                </Button>
                <Button variant="outline" className="border-[#145214]/40 text-[#145214] bg-transparent">
                  Connect WalletConnect
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Wallet Address</p>
                  <div className="flex items-center space-x-2">
                    <p className="font-mono text-[#F6F6F6]">{walletAddress}</p>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(walletAddress)}
                      className="h-8 w-8 p-0"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={disconnectWallet}
                  className="border-red-500/40 text-red-400 bg-transparent"
                >
                  Disconnect
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400">Balance</p>
                  <p className="text-xl font-bold text-[#328CC1]">{balance} ETH</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Gas Price</p>
                  <p className="text-lg font-semibold text-[#F6F6F6]">{gasPrice} Gwei</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Funding Interface */}
      <Tabs defaultValue="projects" className="space-y-6">
        <TabsList className="bg-black/40 border-[#328CC1]/30">
          <TabsTrigger value="projects">Fund Projects</TabsTrigger>
          <TabsTrigger value="history">Transaction History</TabsTrigger>
          <TabsTrigger value="contracts">Smart Contracts</TabsTrigger>
        </TabsList>

        <TabsContent value="projects">
          {/* Currency Selection */}
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-[#328CC1]" />
                Select Cryptocurrency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {supportedCurrencies.map((currency) => (
                  <div
                    key={currency.symbol}
                    className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                      selectedCurrency === currency.symbol
                        ? "border-[#328CC1] bg-[#328CC1]/10"
                        : "border-gray-600 hover:border-[#328CC1]/50"
                    }`}
                    onClick={() => setSelectedCurrency(currency.symbol)}
                  >
                    <div className="text-center">
                      <p className="font-bold text-lg">{currency.symbol}</p>
                      <p className="text-sm text-gray-300">{currency.name}</p>
                      <p className="text-xs text-[#328CC1] mt-1">Rate: {currency.rate} ETH</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Projects */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {fundingProjects.map((project) => {
              const IconComponent = project.icon
              const completedMilestones = project.milestones.filter((m) => m.completed).length

              return (
                <Card
                  key={project.id}
                  className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm hover:bg-black/60 transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                        project.color === "#145214" ? "bg-[#145214]/20" :
                        project.color === "#328CC1" ? "bg-[#328CC1]/20" :
                        "bg-[#0B3C5D]/20"
                      }`}>
                        <IconComponent className={`w-6 h-6 ${
                          project.color === "#145214" ? "text-[#145214]" :
                          project.color === "#328CC1" ? "text-[#328CC1]" :
                          "text-[#0B3C5D]"
                        }`} />
                      </div>
                      <Badge variant="outline" className="border-[#328CC1]/40 text-[#328CC1]">
                        {project.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <p className="text-gray-300 text-sm">{project.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progress</span>
                          <span>{project.raised} ETH / {project.goal} ETH</span>
                        </div>
                        <Progress value={(project.raised / project.goal) * 100} className="h-2" />
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {project.backers} backers
                        </span>
                        <span className="flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1 text-[#145214]" />
                          {completedMilestones}/{project.milestones.length} milestones
                        </span>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold">Smart Contract Features:</p>
                        <div className="flex flex-wrap gap-1">
                          {project.smartContractFeatures.slice(0, 2).map((feature, index) => (
                            <Badge key={index} variant="secondary" className="text-xs bg-[#328CC1]/10 text-[#328CC1]">
                              <Shield className="w-3 h-3 mr-1" />
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-2 pt-4">
                        <Input
                          placeholder="Amount"
                          value={fundingAmount}
                          onChange={(e) => setFundingAmount(e.target.value)}
                          className="flex-1 bg-black/20 border-[#328CC1]/20"
                        />
                        <Button
                          onClick={() => fundProject(project)}
                          disabled={!walletConnected || !fundingAmount || isLoading}
                          className="bg-[#328CC1] hover:bg-[#328CC1]/80"
                        >
                          {isLoading ? "Funding..." : "Fund"}
                        </Button>
                      </div>

                      <div className="pt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(project.contractAddress)}
                          className="w-full border-[#145214]/40 text-[#145214] bg-transparent text-xs"
                        >
                          <Copy className="w-3 h-3 mr-2" />
                          Contract: {project.contractAddress.slice(0, 10)}...
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="history">
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <History className="w-5 h-5 mr-2 text-[#328CC1]" />
                Transaction History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {transactions.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-400">No transactions yet. Connect wallet to view history.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {transactions.map((tx, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-[#328CC1]/20 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          tx.status === "confirmed" ? "bg-[#145214]/20" : "bg-orange-500/20"
                        }`}>
                          {tx.status === "confirmed" ? (
                            <CheckCircle className="w-5 h-5 text-[#145214]" />
                          ) : (
                            <Clock className="w-5 h-5 text-orange-500" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-[#F6F6F6]">{tx.amount} {tx.currency}</p>
                          <p className="text-sm text-gray-400">{tx.project}</p>
                          <p className="text-xs text-gray-500">{tx.timestamp}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={
                          tx.status === "confirmed" ? "bg-[#145214]/20 text-[#145214]" : "bg-orange-500/20 text-orange-500"
                        }>
                          {tx.status}
                        </Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => viewOnBlockExplorer(tx.hash)}
                          className="h-8 w-8 p-0"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-[#145214]" />
                  Smart Contract Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-400">Main Contract</p>
                  <div className="flex items-center space-x-2">
                    <p className="font-mono text-[#F6F6F6]">{smartContractAddress}</p>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(smartContractAddress)}
                      className="h-8 w-8 p-0"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-[#F6F6F6]">Features:</p>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Milestone-based fund release</li>
                    <li>• Community voting mechanism</li>
                    <li>• Automatic refunds for failed projects</li>
                    <li>• Transparent fund tracking</li>
                    <li>• Gas optimization</li>
                  </ul>
                </div>

                <Button className="w-full bg-[#328CC1] hover:bg-[#328CC1]/80">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View on Etherscan
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <QrCode className="w-5 h-5 mr-2 text-[#328CC1]" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full border-[#145214]/40 text-[#145214] bg-transparent">
                  <Vote className="w-4 h-4 mr-2" />
                  Vote on Proposals
                </Button>
                <Button variant="outline" className="w-full border-[#328CC1]/40 text-[#328CC1] bg-transparent">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Performance
                </Button>
                <Button variant="outline" className="w-full border-[#0B3C5D]/40 text-[#0B3C5D] bg-transparent">
                  <Shield className="w-4 h-4 mr-2" />
                  Audit Reports
                </Button>
                <Button variant="outline" className="w-full border-[#145214]/40 text-[#145214] bg-transparent">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Report Issues
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
