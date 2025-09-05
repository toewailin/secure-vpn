"use client"

import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Zap, TrendingUp, Users } from "lucide-react"

interface LiveNotificationProps {
  message: string
  type: "bet" | "win" | "join"
  onClose: () => void
}

export function LiveNotification({ message, type, onClose }: LiveNotificationProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const getIcon = () => {
    switch (type) {
      case "bet":
        return <Zap className="h-4 w-4" />
      case "win":
        return <TrendingUp className="h-4 w-4" />
      case "join":
        return <Users className="h-4 w-4" />
    }
  }

  const getColor = () => {
    switch (type) {
      case "bet":
        return "bg-primary/10 border-primary/20 text-primary"
      case "win":
        return "bg-accent/10 border-accent/20 text-accent"
      case "join":
        return "bg-secondary/10 border-secondary/20 text-secondary"
    }
  }

  return (
    <Card className={`fixed top-20 right-4 z-50 animate-in slide-in-from-right ${getColor()}`}>
      <CardContent className="p-3">
        <div className="flex items-center space-x-2">
          {getIcon()}
          <span className="text-sm font-medium">{message}</span>
        </div>
      </CardContent>
    </Card>
  )
}
