"use client"

import { useState, useEffect, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import {
  Send,
  Volume2,
  VolumeX,
  Bot,
  User,
  Globe,
  Activity,
  MessageSquare,
  Target,
  Bell,
  Minimize2,
  X,
  AlertTriangle,
  TrendingUp,
  Thermometer,
  Wind,
  Droplets,
  TreePine,
  Waves,
  Info,
  Sparkles,
} from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  actions?: Array<{
    label: string
    action: string
    data?: any
  }>
}

interface AIAssistantProps {
  className?: string
  compact?: boolean
}

export default function AIAssistantSimple({ className, compact = false }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: '🌍 Welcome to EcoChain AI! I\'m your environmental intelligence assistant. I can help with climate data analysis, conservation project tracking, emergency response coordination, and environmental insights. Try asking me about "hotspots", "projects", "air quality", or "emergency response".',
      timestamp: new Date(),
      actions: [
        { label: 'Show Environmental Data', action: 'show_dashboard' },
        { label: 'Critical Alerts', action: 'show_alerts' },
        { label: 'Voice Commands Help', action: 'voice_help' },
      ]
    }
  ])

  const [inputMessage, setInputMessage] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(true)
  const [notifications, setNotifications] = useState(3)
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true)
  const [isProcessing, setIsProcessing] = useState(false)
  const [activeTab, setActiveTab] = useState('chat')

  // Environmental data simulation
  const [environmentalData] = useState({
    temperature: 24.5,
    humidity: 67,
    airQuality: 156,
    carbonLevel: 415,
    biodiversityIndex: 73
  })

  // Project statuses
  const projectStatuses = [
    {
      id: 'amazon-reforestation',
      name: 'Amazon Reforestation',
      progress: 67,
      funded: 2400000,
      target: 3600000,
      impact: '15,000 trees planted, 8,200 tons CO₂ sequestered',
      location: 'Amazon Basin, Brazil',
      urgency: 'high'
    },
    {
      id: 'coral-restoration',
      name: 'Great Barrier Reef Restoration',
      progress: 34,
      funded: 890000,
      target: 2500000,
      impact: '120 hectares restored, 45% coral recovery',
      location: 'Queensland, Australia',
      urgency: 'critical'
    }
  ]

  const recognitionRef = useRef<any>(null)
  const synthesisRef = useRef<any>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Initialize speech recognition and synthesis
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Speech Recognition
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = 'en-US'

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript
          setInputMessage(transcript)
          // Send message after transcript is set
          setTimeout(() => {
            if (transcript.trim()) {
              // Use the function directly to avoid dependency issues
              const messageText = transcript.trim()
              const userMessage: Message = {
                id: Date.now().toString(),
                type: 'user', 
                content: messageText,
                timestamp: new Date(),
              }
              setMessages(prev => [...prev, userMessage])
              setInputMessage('')
            }
          }, 100)
        }

        recognitionRef.current.onend = () => {
          setIsListening(false)
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setIsListening(false)
        }
      }

      // Speech Synthesis
      if ('speechSynthesis' in window) {
        synthesisRef.current = window.speechSynthesis
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (synthesisRef.current) {
        synthesisRef.current.cancel()
      }
    }
  }, [])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true)
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const speak = (text: string) => {
    if (synthesisRef.current && isVoiceEnabled) {
      synthesisRef.current.cancel()
      
      const cleanText = text.replace(/[🌍🌱📊💰🗺️👥🎯🌡️🌳🌊🤖🚨]/g, '').trim()
      const utterance = new SpeechSynthesisUtterance(cleanText)
      utterance.rate = 0.8
      utterance.pitch = 1
      utterance.volume = 0.7
      
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)
      
      synthesisRef.current.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if (synthesisRef.current) {
      synthesisRef.current.cancel()
      setIsSpeaking(false)
    }
  }

  const handleSendMessage = useCallback(async (text?: string) => {
    const messageText = text || inputMessage.trim()
    if (!messageText) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsProcessing(true)

    try {
      const response = await processAICommand(messageText)
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response.content,
        timestamp: new Date(),
        actions: response.actions,
      }

      setMessages(prev => [...prev, assistantMessage])
      
      if (isVoiceEnabled) {
        speak(response.content)
      }
    } catch (error) {
      console.error('AI processing error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: 'I apologize for the technical difficulty. My environmental monitoring systems are still active. Please try rephrasing your question or use voice commands.',
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsProcessing(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputMessage])

  const processAICommand = async (command: string) => {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const lowerCommand = command.toLowerCase()

    // Critical Environmental Alerts
    if (lowerCommand.includes('critical') || lowerCommand.includes('emergency') || lowerCommand.includes('urgent')) {
      return {
        content: '🚨 CRITICAL ENVIRONMENTAL ALERT: 3 high-priority incidents detected!\n\n• Amazon deforestation rate increased 340% (45 hectares in 24h)\n• Great Barrier Reef coral bleaching spreading (+12% affected area)\n• Pacific plastic concentration at critical threshold\n\nEmergency response teams have been notified. Satellite monitoring intensified.',
        actions: [
          { label: 'Emergency Protocol', action: 'emergency_protocol' },
          { label: 'Alert All NGOs', action: 'alert_all_ngos' },
          { label: 'Deploy Satellites', action: 'deploy_satellites' },
        ]
      }
    }

    // Environmental Data Analysis
    if (lowerCommand.includes('data') || lowerCommand.includes('analyze') || lowerCommand.includes('metrics')) {
      return {
        content: `📊 ENVIRONMENTAL ANALYSIS REPORT:\n\n🌡️ Current Conditions:\n• Temperature: ${environmentalData.temperature}°C (+2.3°C above baseline)\n• Air Quality Index: ${environmentalData.airQuality} (Unhealthy)\n• Carbon Level: ${environmentalData.carbonLevel}ppm\n• Biodiversity Index: ${environmentalData.biodiversityIndex}%\n\nTrend: Declining air quality in urban zones, rising ocean temperatures affecting coral ecosystems.`,
        actions: [
          { label: 'Detailed Analytics', action: 'show_analytics' },
          { label: 'Download Report', action: 'download_report' },
          { label: 'Predictive Model', action: 'predictive_model' },
        ]
      }
    }

    // Hotspots and Geographic Analysis
    if (lowerCommand.includes('hotspot') || lowerCommand.includes('location') || lowerCommand.includes('map')) {
      return {
        content: '🗺️ ENVIRONMENTAL HOTSPOTS DETECTED:\n\n🔴 Critical Zones (7 within 100km):\n1. Amazon Basin - Deforestation risk (HIGH)\n2. Coral Triangle - Bleaching active (CRITICAL)\n3. Urban Industrial Zone - Air pollution (HIGH)\n\n🛰️ Real-time monitoring: 47 satellites tracking, satellite imagery updated hourly.',
        actions: [
          { label: 'View 3D Hotspot Map', action: 'show_3d_map' },
          { label: 'Get Directions', action: 'get_directions' },
          { label: 'Deploy Field Team', action: 'deploy_team' },
        ]
      }
    }

    // NGO and Organization Coordination
    if (lowerCommand.includes('ngo') || lowerCommand.includes('organization') || lowerCommand.includes('team')) {
      return {
        content: '👥 NGO COORDINATION NETWORK:\n\n🌐 Active Organizations: 47 in your region\n\n📍 Nearest Response Teams:\n• GreenEarth Foundation (2.3km) - Forest conservation\n• Ocean Guardians (5.1km) - Marine conservation\n• ClimateAction Corps (3.7km) - Emergency response\n\nCombined capacity: 156 field workers, 23 rapid response units ready for deployment.',
        actions: [
          { label: 'Coordinate Response', action: 'coordinate_ngos' },
          { label: 'Emergency Dispatch', action: 'emergency_dispatch' },
          { label: 'Resource Sharing', action: 'share_resources' },
        ]
      }
    }

    // Project Tracking and Funding
    if (lowerCommand.includes('project') || lowerCommand.includes('fund') || lowerCommand.includes('progress')) {
      const relevantProject = projectStatuses[0]
      return {
        content: `🌱 PROJECT STATUS UPDATE:\n\n${relevantProject.name}:\n• Progress: ${relevantProject.progress}% complete\n• Funding: $${(relevantProject.funded/1000000).toFixed(1)}M of $${(relevantProject.target/1000000).toFixed(1)}M target\n• Impact: ${relevantProject.impact}\n• Location: ${relevantProject.location}\n• Priority: ${relevantProject.urgency.toUpperCase()}\n\n✅ Blockchain verification: All transactions transparent and verified.`,
        actions: [
          { label: 'Fund This Project', action: 'fund_project', data: { projectId: relevantProject.id } },
          { label: 'Impact Metrics', action: 'impact_metrics' },
          { label: 'Visit Site (AR)', action: 'ar_visit' },
        ]
      }
    }

    // Air Quality and Pollution
    if (lowerCommand.includes('air') || lowerCommand.includes('pollution') || lowerCommand.includes('aqi')) {
      return {
        content: `💨 AIR QUALITY ALERT:\n\n🔴 Current Status: AQI ${environmentalData.airQuality} (Unhealthy for Sensitive Groups)\n• PM2.5: 65 μg/m³ (WHO limit: 15 μg/m³)\n• Main sources: Industrial (45%), Vehicles (30%), Wildfires (25%)\n\n⚕️ Health Advisory: Limit outdoor activities, use N95 masks, air purifiers recommended.`,
        actions: [
          { label: 'Real-time AQI Map', action: 'aqi_map' },
          { label: 'Health Protection Guide', action: 'health_advisory' },
          { label: 'Report Pollution Source', action: 'report_pollution' },
        ]
      }
    }

    // Voice Commands Help
    if (lowerCommand.includes('help') || lowerCommand.includes('command') || lowerCommand.includes('what can you')) {
      return {
        content: '🤖 AVAILABLE VOICE COMMANDS:\n\n🎤 Environmental Intelligence:\n• "Show critical alerts" - Emergency environmental incidents\n• "Analyze climate data" - Real-time environmental metrics\n• "Find conservation projects" - Active funding opportunities\n• "Coordinate emergency response" - NGO dispatch system\n• "Check air quality" - Pollution monitoring\n• "Show environmental hotspots" - Critical zones map\n\nI understand natural language, so speak naturally!',
        actions: [
          { label: 'Voice Training', action: 'voice_training' },
          { label: 'AI Capabilities Demo', action: 'ai_demo' },
          { label: 'Environmental Dashboard', action: 'show_dashboard' },
        ]
      }
    }

    // Default enhanced response
    return {
      content: `🌍 ENVIRONMENTAL AI READY\n\nYour query: "${command}"\n\nI provide intelligence on:\n• 🛰️ Real-time satellite monitoring\n• 📊 Climate data analysis\n• 🚨 Emergency response coordination\n• 💰 Conservation project funding\n• 🌿 Biodiversity assessment\n• 🌊 Marine ecosystem health\n\nWhat environmental challenge can I help you address today?`,
      actions: [
        { label: 'Climate Intelligence', action: 'climate_intel' },
        { label: 'Emergency Protocols', action: 'emergency_protocols' },
        { label: 'Project Funding', action: 'project_funding' },
      ]
    }
  }

  const executeAction = (action: string, data?: any) => {
    switch (action) {
      case 'show_dashboard':
        setActiveTab('dashboard')
        break
      case 'show_alerts':
        setActiveTab('alerts')
        break
      case 'emergency_protocol':
        alert('🚨 Emergency Response Protocol Activated\n\n✅ All field teams notified\n✅ Satellite monitoring intensified\n✅ Government agencies alerted\n✅ Media advisory prepared\n\nEstimated Response Time: 15 minutes')
        break
      case 'voice_training':
        speak('Voice training mode activated. I can understand natural language commands about environmental monitoring, project funding, emergency response, and data analysis. Try saying: Show me critical environmental hotspots in my region.')
        break
      default:
        console.log(`Action "${action}" executed with data:`, data)
        alert(`Action "${action}" has been executed. Check the console for details.`)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return 'text-green-400'
    if (aqi <= 100) return 'text-yellow-400'
    if (aqi <= 150) return 'text-orange-400'
    return 'text-red-400'
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'border-red-500 bg-red-500/10'
      case 'high': return 'border-orange-500 bg-orange-500/10'
      default: return 'border-yellow-500 bg-yellow-500/10'
    }
  }

  if (compact && isMinimized) {
    return (
      <div className={`fixed bottom-6 right-6 z-[9999] ${className}`}>
        <Button
          onClick={() => setIsMinimized(false)}
          className="bg-gradient-to-r from-[#328CC1] to-[#145214] hover:scale-110 text-white rounded-full w-16 h-16 shadow-xl shadow-[#328CC1]/30 relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#328CC1]/40"
        >
          <Bot className="w-7 h-7" />
          <Sparkles className="w-3 h-3 absolute top-1 left-1 animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#328CC1]/20 to-[#145214]/20 animate-pulse rounded-full" />
        </Button>
      </div>
    )
  }

  if (compact && isCollapsed) {
    return (
      <div className={`fixed bottom-6 right-6 z-[9999] ${className}`}>
        <div className="relative">
          {/* Floating AI Button */}
          <Button
            onClick={() => setIsCollapsed(false)}
            className="bg-gradient-to-r from-[#328CC1] to-[#145214] hover:scale-110 text-white rounded-full w-16 h-16 shadow-xl shadow-[#328CC1]/30 relative overflow-hidden transition-all duration-300 mb-2 hover:shadow-2xl hover:shadow-[#328CC1]/40"
          >
            <Bot className="w-7 h-7" />
            <Sparkles className="w-3 h-3 absolute top-1 left-1 animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#328CC1]/20 to-[#145214]/20 animate-pulse rounded-full" />
          </Button>
          
          {/* Quick Actions */}
          <div className="space-y-2">
            {/* Removed microphone and analytics buttons */}
          </div>
        </div>
      </div>
    )
  }

  return (
    <Card className={`${className} ${compact ? 'w-96 h-[600px] shadow-2xl shadow-black/50 fixed bottom-6 right-6 z-[9999]' : 'w-full h-full'} bg-black/90 backdrop-blur-md border-[#328CC1]/30`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-[#F6F6F6]">
            <div className="relative">
              <Bot className="w-5 h-5 text-[#328CC1]" />
              <Sparkles className="w-3 h-3 text-[#145214] absolute -top-1 -right-1 animate-pulse" />
              {isProcessing && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#328CC1] rounded-full animate-pulse" />
              )}
            </div>
            EcoChain AI Intelligence
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
              className="text-[#F6F6F6] hover:bg-[#328CC1]/20"
            >
              {isVoiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </Button>
            {compact && (
              <>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsCollapsed(true)}
                  className="text-[#F6F6F6] hover:bg-[#328CC1]/20"
                  title="Collapse to floating button"
                >
                  <Minimize2 className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsMinimized(true)}
                  className="text-[#F6F6F6] hover:bg-[#328CC1]/20"
                  title="Minimize completely"
                >
                  <X className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-2 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-xs flex items-center gap-1">
            <Activity className="w-3 h-3" />
            AI Active
          </div>
          <div className="px-2 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400 text-xs flex items-center gap-1">
            <Globe className="w-3 h-3" />
            Global Monitoring
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col h-full p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="grid w-full grid-cols-3 bg-black/20 border-[#328CC1]/30">
            <TabsTrigger value="chat" className="text-[#F6F6F6] data-[state=active]:bg-[#328CC1]/20">
              <MessageSquare className="w-4 h-4 mr-1" />
              Chat
            </TabsTrigger>
            <TabsTrigger value="projects" className="text-[#F6F6F6] data-[state=active]:bg-[#328CC1]/20">
              <Target className="w-4 h-4 mr-1" />
              Projects
            </TabsTrigger>
            <TabsTrigger value="alerts" className="text-[#F6F6F6] data-[state=active]:bg-[#328CC1]/20">
              <Bell className="w-4 h-4 mr-1" />
              Alerts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="flex-1 flex flex-col mt-4">
            <ScrollArea className="flex-1 mb-4 pr-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start gap-2 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${message.type === 'user' ? 'bg-[#328CC1]' : 'bg-[#145214]'}`}>
                        {message.type === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                      </div>
                      <div className={`rounded-lg p-3 ${message.type === 'user' ? 'bg-[#328CC1] text-white' : 'bg-[#145214]/20 text-[#F6F6F6] border border-[#145214]/30'}`}>
                        <p className="text-sm whitespace-pre-line">{message.content}</p>
                        <p className="text-xs opacity-60 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                        
                        {message.type === 'assistant' && message.actions && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {message.actions.map((action, index) => (
                              <Button
                                key={index}
                                size="sm"
                                variant="outline"
                                onClick={() => executeAction(action.action, action.data)}
                                className="text-xs border-[#328CC1]/50 text-[#328CC1] hover:bg-[#328CC1]/10"
                              >
                                {action.label}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {isProcessing && (
                  <div className="flex justify-start">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#145214]">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-[#145214]/20 text-[#F6F6F6] border border-[#145214]/30 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce animation-delay-100" />
                          <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce animation-delay-200" />
                          <span className="text-sm ml-2">Analyzing environmental data...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about climate data, hotspots, projects..."
                  className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                />
              </div>
              <Button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isProcessing}
                className="bg-[#328CC1] hover:bg-[#328CC1]/80 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
              {isSpeaking && (
                <Button
                  onClick={stopSpeaking}
                  variant="outline"
                  className="border-red-500 text-red-500 hover:bg-red-500/10"
                >
                  <VolumeX className="w-4 h-4" />
                </Button>
              )}
            </div>
          </TabsContent>

          <TabsContent value="projects" className="flex-1 mt-4">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#F6F6F6] flex items-center gap-2">
                <Target className="w-5 h-5 text-[#328CC1]" />
                Active Conservation Projects
              </h3>
              
              {projectStatuses.map((project) => (
                <div key={project.id} className={`bg-black/20 rounded-lg p-4 border ${getUrgencyColor(project.urgency)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-[#F6F6F6]">{project.name}</h4>
                    <div className={`px-2 py-1 border rounded-full text-xs ${
                      project.urgency === 'critical' ? 'border-red-400 text-red-400' :
                      project.urgency === 'high' ? 'border-orange-400 text-orange-400' :
                      'border-yellow-400 text-yellow-400'
                    }`}>
                      {project.urgency.toUpperCase()} PRIORITY
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm text-[#F6F6F6]/70 mb-1">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-[#F6F6F6]/70">Funded</p>
                      <p className="text-sm font-medium text-green-400">
                        ${(project.funded / 1000000).toFixed(1)}M
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#F6F6F6]/70">Target</p>
                      <p className="text-sm font-medium text-[#F6F6F6]">
                        ${(project.target / 1000000).toFixed(1)}M
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-xs text-[#F6F6F6]/80 mb-2">{project.impact}</p>
                  <p className="text-xs text-[#328CC1]">{project.location}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="flex-1 mt-4">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#F6F6F6] flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#328CC1]" />
                Environmental Alerts
              </h3>
              
              <div className="space-y-3">
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span className="text-sm font-medium text-red-400">CRITICAL</span>
                    <span className="text-xs text-[#F6F6F6]/70">2 minutes ago</span>
                  </div>
                  <p className="text-sm text-[#F6F6F6]">Amazon deforestation rate increased 340% in last 24h. Immediate intervention required.</p>
                </div>
                
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Waves className="w-4 h-4 text-orange-400" />
                    <span className="text-sm font-medium text-orange-400">HIGH</span>
                    <span className="text-xs text-[#F6F6F6]/70">15 minutes ago</span>
                  </div>
                  <p className="text-sm text-[#F6F6F6]">Coral bleaching event detected in Great Barrier Reef sector G7. Temperature spike: +3.2°C</p>
                </div>
                
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Wind className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-medium text-yellow-400">MEDIUM</span>
                    <span className="text-xs text-[#F6F6F6]/70">1 hour ago</span>
                  </div>
                  <p className="text-sm text-[#F6F6F6]">Air quality degraded to Unhealthy levels in Metro Manila. AQI: 165</p>
                </div>
                
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Info className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-medium text-blue-400">INFO</span>
                    <span className="text-xs text-[#F6F6F6]/70">3 hours ago</span>
                  </div>
                  <p className="text-sm text-[#F6F6F6]">Ocean cleanup project Phase 2 completed successfully. 125 tons plastic removed.</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
