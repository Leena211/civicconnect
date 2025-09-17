"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Users,
  Bell,
  Heart,
  MessageCircle,
  Share2,
  ChevronRight,
  Navigation,
  Home,
  ArrowLeft,
  Zap,
  Eye,
} from "lucide-react"

interface PersonalizedFeedProps {
  onBack: () => void
}

export function PersonalizedFeed({ onBack }: PersonalizedFeedProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "nearby" | "following" | "urgent">("all")

  const feedItems = [
    {
      id: 1,
      type: "issue",
      title: "Pothole reported on your street",
      description: "Large pothole on Maple Street, 0.2 miles from your location",
      location: "Maple Street, Downtown",
      distance: "0.2 miles",
      time: "2 hours ago",
      status: "in-progress",
      category: "Road Maintenance",
      priority: "high",
      likes: 12,
      comments: 3,
      image: "/street-pothole.png",
    },
    {
      id: 2,
      type: "update",
      title: "Streetlight fixed in your neighborhood",
      description: "The broken streetlight on Oak Avenue has been repaired",
      location: "Oak Avenue, Downtown",
      distance: "0.4 miles",
      time: "4 hours ago",
      status: "resolved",
      category: "Lighting",
      priority: "medium",
      likes: 8,
      comments: 1,
      image: "/fixed-streetlight-at-night.jpg",
    },
    {
      id: 3,
      type: "community",
      title: "Community cleanup event this weekend",
      description: "Join neighbors for a park cleanup at Central Park",
      location: "Central Park, Downtown",
      distance: "0.6 miles",
      time: "6 hours ago",
      status: "upcoming",
      category: "Community Event",
      priority: "low",
      likes: 24,
      comments: 7,
      image: "/community-park-cleanup-volunteers.jpg",
    },
    {
      id: 4,
      type: "alert",
      title: "Water main work scheduled",
      description: "Planned water service interruption on your block next Tuesday",
      location: "Your Block, Downtown",
      distance: "0.1 miles",
      time: "8 hours ago",
      status: "scheduled",
      category: "Utilities",
      priority: "high",
      likes: 5,
      comments: 2,
      image: "/water-main-construction-work.jpg",
    },
    {
      id: 5,
      type: "issue",
      title: "Graffiti removal request",
      description: "Graffiti reported on the bus stop you frequently use",
      location: "Bus Stop, Main & 5th",
      distance: "0.3 miles",
      time: "1 day ago",
      status: "new",
      category: "Cleaning",
      priority: "medium",
      likes: 3,
      comments: 1,
      image: "/bus-stop-with-graffiti.jpg",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "bg-accent text-white"
      case "in-progress":
        return "bg-primary text-white"
      case "new":
        return "bg-chart-2 text-white"
      case "scheduled":
        return "bg-chart-4 text-white"
      case "upcoming":
        return "bg-chart-1 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertCircle className="w-4 h-4 text-destructive" />
      case "medium":
        return <Clock className="w-4 h-4 text-chart-4" />
      case "low":
        return <CheckCircle className="w-4 h-4 text-accent" />
      default:
        return <Clock className="w-4 h-4 text-muted-foreground" />
    }
  }

  const filteredItems = feedItems.filter((item) => {
    switch (activeFilter) {
      case "nearby":
        return Number.parseFloat(item.distance) <= 0.5
      case "following":
        return item.likes > 10
      case "urgent":
        return item.priority === "high"
      default:
        return true
    }
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={onBack} className="hover:bg-muted">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg">
                  <Navigation className="w-5 h-5 text-white" />
                </div>
                Your Local Feed
              </h1>
              <p className="text-muted-foreground mt-1">Personalized updates from your neighborhood</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-primary text-primary-foreground border-primary/20">
            <Bell className="w-3 h-3 mr-1" />
            Live Updates
          </Badge>
        </div>

        {/* Location Banner */}
        <Card className="mb-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Downtown District</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    Maple Street area • 0.8 mile radius
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-foreground">23</div>
                <div className="text-xs text-muted-foreground">Active issues nearby</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-6 overflow-x-auto">
          {[
            { key: "all", label: "All Updates", icon: TrendingUp },
            { key: "nearby", label: "Nearby", icon: MapPin },
            { key: "following", label: "Following", icon: Users },
            { key: "urgent", label: "Urgent", icon: Zap },
          ].map(({ key, label, icon: Icon }) => (
            <Button
              key={key}
              variant={activeFilter === key ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(key as any)}
              className={`flex items-center space-x-2 whitespace-nowrap ${
                activeFilter === key
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-muted border-border/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </Button>
          ))}
        </div>

        {/* Feed Items */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="hover:shadow-lg transition-all duration-300 border-border/50 bg-gradient-to-r from-card to-muted/20 group cursor-pointer"
            >
              <CardContent className="p-0">
                <div className="flex">
                  {/* Image */}
                  <div className="w-32 h-32 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {getPriorityIcon(item.priority)}
                          <Badge variant="secondary" className="text-xs">
                            {item.category}
                          </Badge>
                          <Badge className={`text-xs ${getStatusColor(item.status)}`}>
                            {item.status.replace("-", " ")}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{item.distance}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{item.time}</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>

                    {/* Engagement */}
                    <div className="flex items-center justify-between pt-3 border-t border-border/50">
                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                          <Heart className="w-4 h-4" />
                          <span>{item.likes}</span>
                        </button>
                        <button className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                          <MessageCircle className="w-4 h-4" />
                          <span>{item.comments}</span>
                        </button>
                        <button className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                          <Share2 className="w-4 h-4" />
                          <span>Share</span>
                        </button>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Eye className="w-3 h-3" />
                        <span>View Details</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" className="hover:bg-muted bg-transparent">
            Load More Updates
          </Button>
        </div>
      </div>
    </div>
  )
}
