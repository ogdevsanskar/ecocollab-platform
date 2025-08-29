"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { SimpleWalletConnector } from "@/components/simple-wallet-connector"

interface MainLayoutProps {
  children: React.ReactNode
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [userRole, setUserRole] = useState<string | null>("Researcher")
  const [walletAddress, setWalletAddress] = useState<string | null>(null)

  const handleWalletConnect = (address: string, chainId: number) => {
    setIsWalletConnected(true)
    setWalletAddress(address)
    setUserRole("Environmental Researcher")
  }

  const handleWalletDisconnect = () => {
    setIsWalletConnected(false)
    setWalletAddress(null)
    setUserRole(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B3C5D] via-[#1E5266] to-[#145214]">
      <Navigation 
        isWalletConnected={isWalletConnected}
        userRole={userRole}
        walletAddress={walletAddress}
        WalletComponent={() => (
          <SimpleWalletConnector 
            onConnect={handleWalletConnect}
            onDisconnect={handleWalletDisconnect}
            compact={true}
          />
        )}
      />
      
      <main className="relative">
        {children}
      </main>
    </div>
  )
}
