"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Send, X, Bot, Sparkles } from "lucide-react";

export default function AIVoiceAssistant() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [conversationHistory, setConversationHistory] = useState<
    Array<{ role: string; content: string }>
  >([]);

  const handleTextMessage = async (message: string) => {
    if (!message.trim()) return;

    setTranscript(message);
    setTextInput("");
    setIsProcessing(true);

    try {
      // Try the improved backend API with better error handling
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message,
          history: conversationHistory.slice(-4), // Keep last 4 exchanges for context
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      let aiResponse = data.response;

      // Check if this was a fallback response
      if (data.fallback) {
        console.log("Using backend fallback response");
      }

      setResponse(aiResponse);

      // Update conversation history
      setConversationHistory((prev) => [
        ...prev.slice(-4), // Keep last 4 exchanges for context
        { role: "user", content: message },
        { role: "assistant", content: aiResponse },
      ]);
    } catch (error) {
      console.error("AI API Error:", error);

      // Enhanced fallback system with more contextual responses
      let aiResponse = "";
      const lowerCommand = message.toLowerCase();

      if (
        lowerCommand.includes("dashboard") ||
        lowerCommand.includes("main") ||
        lowerCommand.includes("home")
      ) {
        aiResponse =
          "🌍 Your dashboard shows real-time climate metrics with 3 active alerts. Current global temperature is 1.2°C above baseline with improving air quality trends in monitored regions.";
      } else if (
        lowerCommand.includes("project") ||
        lowerCommand.includes("initiative")
      ) {
        aiResponse =
          "🌱 Found 12 active climate projects: Coral reef restoration ($125K funded), Amazon reforestation ($89K funded), Ocean cleanup initiative needs $75K more. Which interests you?";
      } else if (
        lowerCommand.includes("data") ||
        lowerCommand.includes("analytics") ||
        lowerCommand.includes("metrics")
      ) {
        aiResponse =
          "📊 Environmental insights: Deforestation decreased 15% this month, ocean pH stable at 8.1, air quality improved in 8 cities. Check the Data Hub for satellite imagery and IoT readings.";
      } else if (
        lowerCommand.includes("funding") ||
        lowerCommand.includes("blockchain") ||
        lowerCommand.includes("money") ||
        lowerCommand.includes("invest")
      ) {
        aiResponse =
          "💰 Funding pool: $12.4M across 32 projects. Smart contracts ensure milestone-based transparency. Connect your wallet to participate in funding decisions and earn rewards.";
      } else if (
        lowerCommand.includes("map") ||
        lowerCommand.includes("satellite") ||
        lowerCommand.includes("location")
      ) {
        aiResponse =
          "🗺️ Satellite monitoring shows 3 deforestation hotspots requiring attention. Marine pollution detected in 2 coastal zones. Real-time monitoring active across 15 global regions.";
      } else if (
        lowerCommand.includes("community") ||
        lowerCommand.includes("collaborate") ||
        lowerCommand.includes("people")
      ) {
        aiResponse =
          "👥 Community: 2,847 active participants. Trending discussions: Marine conservation (45 posts), renewable energy (32 posts). Join challenges to earn sustainability badges!";
      } else if (
        lowerCommand.includes("sustainability") ||
        lowerCommand.includes("sdg") ||
        lowerCommand.includes("goals")
      ) {
        aiResponse =
          "🎯 SDG Progress: Climate Action 78% complete, Ocean Health 65%, Forest Conservation 82%. Regional performance varies - check sustainability scorecards for detailed insights.";
      } else if (
        lowerCommand.includes("weather") ||
        lowerCommand.includes("temperature") ||
        lowerCommand.includes("climate")
      ) {
        aiResponse =
          "🌡️ Global temperature anomaly: +1.2°C above pre-industrial levels. Extreme weather events increased 23% this year. Monitor real-time impacts on funded projects.";
      } else if (
        lowerCommand.includes("forest") ||
        lowerCommand.includes("deforestation") ||
        lowerCommand.includes("trees")
      ) {
        aiResponse =
          "🌳 Forest monitoring: 3 active deforestation alerts detected. Amazon region needs attention with 2.3 hectares lost this week. Reforestation projects showing positive results.";
      } else if (
        lowerCommand.includes("ocean") ||
        lowerCommand.includes("marine") ||
        lowerCommand.includes("sea")
      ) {
        aiResponse =
          "🌊 Ocean health: pH levels at 8.1, plastic waste concentrations require cleanup in 5 monitored zones. Coral restoration projects showing 15% improvement.";
      } else if (
        lowerCommand.includes("help") ||
        lowerCommand.includes("assist") ||
        lowerCommand.includes("support")
      ) {
        aiResponse =
          "🤖 I'm your EcoChain AI assistant! I can help with: climate data analysis, project funding guidance, environmental monitoring, platform navigation, and sustainability insights. What would you like to explore?";
      } else {
        aiResponse = `I understand you're asking about: "${message}". I can provide insights on climate data, project funding, environmental monitoring, or platform features. Try asking about "dashboard overview", "active projects", or "funding opportunities".`;
      }

      setResponse(aiResponse);
    }

    setIsProcessing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleTextMessage(textInput);
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
    if (!isExpanded) {
      setTranscript("");
      setResponse("");
      setTextInput("");
      setConversationHistory([]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded && (
        <Card className="mb-4 w-80 p-4 bg-black/80 backdrop-blur-md border-[#328CC1]/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Bot className="w-5 h-5 text-[#328CC1]" />
                <Sparkles className="w-3 h-3 text-[#145214] absolute -top-1 -right-1 animate-pulse" />
              </div>
              <span className="text-sm font-medium text-[#F6F6F6]">
                EcoChain AI Assistant
              </span>
              <div className="px-2 py-1 bg-gradient-to-r from-[#328CC1]/20 to-[#145214]/20 rounded-full">
                <span className="text-xs text-[#328CC1]">AI-Powered</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={toggleExpanded}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="mb-3">
            <div className="flex space-x-2">
              <Input
                placeholder="Type your message..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 bg-[#0B3C5D]/30 border-[#328CC1]/30 text-[#F6F6F6] placeholder-[#F6F6F6]/50"
                disabled={isProcessing}
              />
              <Button
                onClick={() => handleTextMessage(textInput)}
                size="sm"
                className="bg-[#328CC1] hover:bg-[#328CC1]/80 text-white"
                disabled={isProcessing || !textInput.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {transcript && (
            <div className="mb-3 p-2 bg-[#0B3C5D]/30 rounded-lg">
              <p className="text-xs text-[#328CC1] mb-1">You said:</p>
              <p className="text-sm text-[#F6F6F6]">{transcript}</p>
            </div>
          )}

          {isProcessing && (
            <div className="mb-3 p-2 bg-[#145214]/30 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce [animation-delay:0.1s]"></div>
                <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <span className="text-xs text-[#F6F6F6]">Processing...</span>
              </div>
            </div>
          )}

          {response && (
            <div className="mb-3 p-2 bg-[#145214]/30 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-[#145214]">AI Response:</p>
              </div>
              <p className="text-sm text-[#F6F6F6]">{response}</p>
            </div>
          )}

          <p className="text-xs text-[#F6F6F6]/60 mt-2 text-center">
            Ask about climate data, projects, funding, or type &quot;Show me the
            dashboard&quot;
          </p>
        </Card>
      )}

      <Button
        onClick={toggleExpanded}
        className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
          isExpanded
            ? "bg-[#0B3C5D] hover:bg-[#0B3C5D]/80"
            : "bg-gradient-to-r from-[#328CC1] to-[#145214] hover:scale-110 shadow-[#328CC1]/25"
        } text-white relative overflow-hidden`}
      >
        {isExpanded ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <Bot className="w-6 h-6" />
            <Sparkles className="w-3 h-3 absolute -top-1 -right-1 animate-pulse" />
          </div>
        )}
        {!isExpanded && (
          <div className="absolute inset-0 bg-gradient-to-r from-[#328CC1]/20 to-[#145214]/20 animate-pulse rounded-full" />
        )}
      </Button>
    </div>
  );
}
