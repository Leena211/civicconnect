"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  BarChart3,
  MessageSquare,
  MapPin,
  Camera,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Star,
  Leaf,
  Shield,
  Heart,
  Zap,
  Navigation,
  Bell,
} from "lucide-react"
import { ReportIssueScreen } from "@/components/report-issue-screen"
import { AnalyticsScreen } from "@/components/analytics-screen"
import { FeedbackScreen } from "@/components/feedback-screen"
import { PersonalizedFeed } from "@/components/personalized-feed"

type Screen = "home" | "report" | "analytics" | "feedback" | "feed"

export default function CivicEngagementApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")

  const renderScreen = () => {
    switch (currentScreen) {
      case "report":
        return <ReportIssueScreen onBack={() => setCurrentScreen("home")} />
      case "analytics":
        return <AnalyticsScreen onBack={() => setCurrentScreen("home")} />
      case "feedback":
        return <FeedbackScreen onBack={() => setCurrentScreen("home")} />
      case "feed":
        return <PersonalizedFeed onBack={() => setCurrentScreen("home")} />
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">{renderScreen()}</div>
  )
}

function HomeScreen({ onNavigate }: { onNavigate: (screen: Screen) => void }) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-16 relative">
        {/* Hero background image */}
        <div className="absolute inset-0 -z-10 opacity-10">
          <img
            src="/modern-city-skyline-with-green-spaces-and-civic-bu.jpg"
            alt="City background"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

        <div className="relative z-10 bg-background/80 backdrop-blur-sm rounded-2xl p-8 mx-auto max-w-4xl border border-border/50">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mr-4 shadow-lg">
              <Leaf className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold text-foreground mb-1">CivicConnect</h1>
              <p className="text-primary font-medium">Building Better Communities Together</p>
            </div>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Your voice matters. Report issues, track progress, and help build a better community with our easy-to-use
            civic engagement platform.
          </p>

          <div className="flex items-center justify-center gap-8 mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-accent" />
              <span>Fast Response</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-chart-2" />
              <span>Community Driven</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-16">
        <Card
          className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/30 group overflow-hidden bg-gradient-to-br from-card to-primary/5"
          onClick={() => onNavigate("feed")}
        >
          <div className="relative h-32 overflow-hidden">
            <img
              src="/personalized-local-community-feed-with-location-pi.jpg"
              alt="Personalized Feed"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
          </div>
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg">
                <Navigation className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">Your Local Feed</CardTitle>
                <CardDescription className="text-base">Personalized updates from your neighborhood</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Hyper Local</span>
              </div>
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-primary" />
                <span>Live Updates</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/30 group overflow-hidden bg-gradient-to-br from-card to-primary/5"
          onClick={() => onNavigate("report")}
        >
          <div className="relative h-32 overflow-hidden">
            <img
              src="/person-using-smartphone-to-report-street-issue-wit.jpg"
              alt="Report Issue"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
          </div>
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">Report an Issue</CardTitle>
                <CardDescription className="text-base">
                  Submit civic issues with photos and GPS location
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Camera className="w-4 h-4 text-primary" />
                <span>Photo Upload</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>GPS Tagging</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-accent/30 group overflow-hidden bg-gradient-to-br from-card to-accent/5"
          onClick={() => onNavigate("analytics")}
        >
          <div className="relative h-32 overflow-hidden">
            <img
              src="/modern-dashboard-with-charts-and-analytics-showing.jpg"
              alt="Analytics Dashboard"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent"></div>
          </div>
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors">
                  Analytics & Tracking
                </CardTitle>
                <CardDescription className="text-base">View trends and track your submissions</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span>City Trends</span>
              </div>
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-accent" />
                <span>Issue Status</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-chart-2/30 group overflow-hidden bg-gradient-to-br from-card to-chart-2/5"
          onClick={() => onNavigate("feedback")}
        >
          <div className="relative h-32 overflow-hidden">
            <img
              src="/happy-citizens-giving-feedback-and-rating-services.jpg"
              alt="Community Feedback"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-chart-2/20 to-transparent"></div>
          </div>
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-chart-2 to-chart-2/80 rounded-xl flex items-center justify-center shadow-lg">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl group-hover:text-chart-2 transition-colors">Community Feedback</CardTitle>
                <CardDescription className="text-base">Rate services and view satisfaction metrics</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-chart-2" />
                <span>Rate & Review</span>
              </div>
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-chart-2" />
                <span>Analytics</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-gradient-to-r from-card to-muted/30 rounded-2xl p-8 border border-border/50">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            Recent Community Activity
          </h2>
          <Badge variant="secondary" className="bg-primary text-primary-foreground border-primary/20">
            Live Updates
          </Badge>
        </div>

        <div className="space-y-4">
          <Card className="border-l-4 border-l-accent bg-gradient-to-r from-accent/5 to-transparent hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                  <div>
                    <span className="font-semibold text-foreground">Pothole on Main Street</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        Road Maintenance
                      </Badge>
                      <span className="text-xs text-muted-foreground">• 2 hours ago</span>
                    </div>
                  </div>
                </div>
                <Badge className="bg-accent text-white border-0 shadow-sm">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Resolved
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary bg-gradient-to-r from-primary/5 to-transparent hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  <div>
                    <span className="font-semibold text-foreground">Broken streetlight on Oak Ave</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        Lighting
                      </Badge>
                      <span className="text-xs text-muted-foreground">• 5 hours ago</span>
                    </div>
                  </div>
                </div>
                <Badge className="bg-primary text-white border-0 shadow-sm">
                  <Clock className="w-3 h-3 mr-1" />
                  In Progress
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-chart-2 bg-gradient-to-r from-chart-2/5 to-transparent hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-chart-2 rounded-full animate-pulse"></div>
                  <div>
                    <span className="font-semibold text-foreground">Graffiti removal request</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        Cleaning
                      </Badge>
                      <span className="text-xs text-muted-foreground">• 1 day ago</span>
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className="border-chart-2/30 text-chart-2">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  New
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
