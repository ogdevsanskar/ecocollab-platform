'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Wallet, Copy, ExternalLink, AlertTriangle, CheckCircle, X } from 'lucide-react'

interface SimpleWalletConnectorProps {
  onConnect?: (address: string, chainId: number) => void
  onDisconnect?: () => void
  compact?: boolean
}

export function SimpleWalletConnector({ 
  onConnect, 
  onDisconnect, 
  compact = false 
}: SimpleWalletConnectorProps) {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState<string | null>(null)
  const [chainId, setChainId] = useState<number | null>(null)
  const [balance, setBalance] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // Check if MetaMask is available
  const isMetaMaskAvailable = () => {
    return typeof window !== 'undefined' && window.ethereum && window.ethereum.isMetaMask
  }

  // Format address for display
  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  // Format balance for display
  const formatBalance = (bal: string) => {
    const value = parseFloat(bal)
    return value.toFixed(4)
  }

  // Get balance
  const getBalance = async (address: string) => {
    try {
      const balance = await window.ethereum?.request({
        method: 'eth_getBalance',
        params: [address, 'latest']
      })
      // Convert from wei to ETH
      const balanceInEth = parseInt(balance, 16) / Math.pow(10, 18)
      return balanceInEth.toString()
    } catch (error) {
      console.error('Error getting balance:', error)
      return '0'
    }
  }

  // Connect to MetaMask
  const connectWallet = async () => {
    if (!isMetaMaskAvailable()) {
      setError('MetaMask is not installed. Please install MetaMask to continue.')
      return
    }

    setIsConnecting(true)
    setError(null)

    try {
      // Request account access
      const accounts = await window.ethereum?.request({
        method: 'eth_requestAccounts'
      })

      if (accounts && accounts.length > 0) {
        const account = accounts[0]
        setAddress(account)
        setIsConnected(true)

        // Get chain ID
        const chainId = await window.ethereum?.request({
          method: 'eth_chainId'
        })
        const chainIdNumber = parseInt(chainId, 16)
        setChainId(chainIdNumber)

        // Get balance
        const balance = await getBalance(account)
        setBalance(balance)

        // Call onConnect callback
        if (onConnect) {
          onConnect(account, chainIdNumber)
        }

        setIsOpen(false)
      }
    } catch (error: any) {
      console.error('Error connecting wallet:', error)
      setError(error.message || 'Failed to connect wallet')
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    setIsConnected(false)
    setAddress(null)
    setChainId(null)
    setBalance(null)
    setError(null)
    if (onDisconnect) {
      onDisconnect()
    }
  }, [onDisconnect])

  // Copy address to clipboard
  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet()
        } else if (accounts[0] !== address) {
          setAddress(accounts[0])
          if (onConnect) {
            onConnect(accounts[0], chainId || 1)
          }
        }
      }

      const handleChainChanged = (chainId: string) => {
        const chainIdNumber = parseInt(chainId, 16)
        setChainId(chainIdNumber)
      }

      window.ethereum.on('accountsChanged', handleAccountsChanged)
      window.ethereum.on('chainChanged', handleChainChanged)

      return () => {
        window.ethereum?.removeListener('accountsChanged', handleAccountsChanged)
        window.ethereum?.removeListener('chainChanged', handleChainChanged)
      }
    }
  }, [address, chainId, onConnect, disconnectWallet])

  // Check if already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      if (isMetaMaskAvailable()) {
        try {
          const accounts = await window.ethereum?.request({
            method: 'eth_accounts'
          })
          if (accounts && accounts.length > 0) {
            const account = accounts[0]
            setAddress(account)
            setIsConnected(true)

            const chainId = await window.ethereum?.request({
              method: 'eth_chainId'
            })
            setChainId(parseInt(chainId, 16))

            const balance = await getBalance(account)
            setBalance(balance)
          }
        } catch (error) {
          console.error('Error checking connection:', error)
        }
      }
    }

    checkConnection()
  }, [])

  if (!isConnected) {
    return (
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button 
            disabled={isConnecting} 
            className={`${compact ? 'px-4 py-2' : 'px-6 py-3'} bg-gradient-to-r from-[#328CC1] to-[#145214] hover:from-[#328CC1]/80 hover:to-[#145214]/80 text-white font-semibold`}
          >
            <Wallet className="w-4 h-4 mr-2" />
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md bg-black/90 border-[#328CC1]/20 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Wallet className="w-5 h-5 mr-2 text-[#328CC1]" />
              Connect Your Wallet
            </DialogTitle>
            <DialogDescription className="text-gray-300">
              Connect your MetaMask wallet to access the EcoChain platform
            </DialogDescription>
          </DialogHeader>
          
          {error && (
            <Alert className="bg-red-500/20 border-red-500/40">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-red-200">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-3">
            {isMetaMaskAvailable() ? (
              <Button
                onClick={connectWallet}
                disabled={isConnecting}
                variant="outline"
                className="w-full justify-start bg-black/60 border-[#328CC1]/40 hover:bg-[#328CC1]/20 text-white"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mr-3">
                    🦊
                  </div>
                  <div className="text-left">
                    <div className="font-medium">MetaMask</div>
                    <div className="text-xs text-gray-400">
                      Connect using your MetaMask wallet
                    </div>
                  </div>
                </div>
              </Button>
            ) : (
              <div className="text-center py-4">
                <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
                <p className="text-sm text-gray-300 mb-3">
                  MetaMask is not detected. Please install MetaMask to continue.
                </p>
                <Button
                  onClick={() => window.open('https://metamask.io/download/', '_blank')}
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                  Install MetaMask
                </Button>
              </div>
            )}
          </div>

          <div className="text-xs text-gray-400 text-center mt-4">
            By connecting a wallet, you agree to our Terms of Service
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (compact) {
    return (
      <div className="flex items-center space-x-2">
        <Badge className="bg-green-500/20 text-green-100 border-green-500/40">
          <CheckCircle className="w-3 h-3 mr-1" />
          Connected
        </Badge>
        <Button
          variant="outline"
          size="sm"
          onClick={copyAddress}
          className="bg-black/60 border-[#328CC1]/40 hover:bg-[#328CC1]/20 text-white"
        >
          {copied ? 'Copied!' : formatAddress(address!)}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={disconnectWallet}
          className="bg-red-500/20 border-red-500/40 hover:bg-red-500/30 text-red-200"
        >
          <X className="w-3 h-3" />
        </Button>
      </div>
    )
  }

  return (
    <Card className="bg-black/60 border-[#328CC1]/20 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
              🦊
            </div>
            <div>
              <CardTitle className="text-lg text-white">MetaMask Connected</CardTitle>
              <CardDescription className="text-gray-300">
                {chainId === 1 ? 'Ethereum Mainnet' : 
                 chainId === 11155111 ? 'Sepolia Testnet' : 
                 `Chain ID: ${chainId}`}
              </CardDescription>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={disconnectWallet}
            className="bg-red-500/20 border-red-500/40 hover:bg-red-500/30 text-red-200"
          >
            Disconnect
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Address */}
        <div className="flex items-center justify-between bg-black/40 rounded-lg p-3">
          <div>
            <div className="text-xs text-gray-400 uppercase tracking-wide">Address</div>
            <div className="text-white font-mono">{formatAddress(address!)}</div>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={copyAddress}
              className="text-gray-400 hover:text-white"
            >
              <Copy className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(`https://etherscan.io/address/${address}`, '_blank')}
              className="text-gray-400 hover:text-white"
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Balance */}
        {balance && (
          <div className="bg-black/40 rounded-lg p-3">
            <div className="text-xs text-gray-400 uppercase tracking-wide">Balance</div>
            <div className="text-white text-lg font-semibold">
              {formatBalance(balance)} ETH
            </div>
            <div className="text-xs text-gray-400">
              ≈ ${(parseFloat(balance) * 2000).toFixed(2)} USD
            </div>
          </div>
        )}

        {copied && (
          <Alert className="bg-green-500/20 border-green-500/40">
            <CheckCircle className="h-4 w-4" />
            <AlertDescription className="text-green-200">
              Address copied to clipboard!
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
