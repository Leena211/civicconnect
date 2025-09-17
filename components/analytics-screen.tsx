"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, BarChart3, TrendingUp, MapPin, Clock, CheckCircle, AlertCircle, Bell, Calendar } from "lucide-react"

interface AnalyticsScreenProps {
  onBack: () => void
}

export function AnalyticsScreen({ onBack }: AnalyticsScreenProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Analytics & Notifications</h1>
              <p className="text-muted-foreground">Track issues and community trends</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="trends">City Trends</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Personal Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <AlertCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold">7</div>
                  <div className="text-sm text-muted-foreground">Issues Reported</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-2xl font-bold">5</div>
                  <div className="text-sm text-muted-foreground">Resolved</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-6 h-6 text-chart-2" />
                  </div>
                  <div className="text-2xl font-bold">2</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-chart-4/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Calendar className="w-6 h-6 text-chart-4" />
                  </div>
                  <div className="text-2xl font-bold">2.1</div>
                  <div className="text-sm text-muted-foreground">Avg Days</div>
                </CardContent>
              </Card>
            </div>

            {/* Issue Status Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Your Issue Status</CardTitle>
                <CardDescription>Track the progress of your reported issues</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <div>
                        <p className="font-medium">Pothole on Elm Street</p>
                        <p className="text-sm text-muted-foreground">#2024-0145 • Road Maintenance</p>
                      </div>
                    </div>
                    <Badge className="bg-accent/10 text-accent border-accent/20">Resolved</Badge>
                  </div>
                  <Progress value={100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Reported</span>
                    <span>Assigned</span>
                    <span>In Progress</span>
                    <span>Resolved</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div>
                        <p className="font-medium">Broken streetlight</p>
                        <p className="text-sm text-muted-foreground">#2024-0152 • Lighting</p>
                      </div>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">In Progress</Badge>
                  </div>
                  <Progress value={75} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Reported</span>
                    <span>Assigned</span>
                    <span>In Progress</span>
                    <span>Resolved</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                      <div>
                        <p className="font-medium">Graffiti removal</p>
                        <p className="text-sm text-muted-foreground">#2024-0156 • Cleaning</p>
                      </div>
                    </div>
                    <Badge variant="outline">New</Badge>
                  </div>
                  <Progress value={25} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Reported</span>
                    <span>Assigned</span>
                    <span>In Progress</span>
                    <span>Resolved</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            {/* City-wide Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Most Reported</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Road Maintenance</span>
                      <span className="text-sm font-medium">34%</span>
                    </div>
                    <Progress value={34} className="h-2" />

                    <div className="flex items-center justify-between">
                      <span className="text-sm">Street Lighting</span>
                      <span className="text-sm font-medium">28%</span>
                    </div>
                    <Progress value={28} className="h-2" />

                    <div className="flex items-center justify-between">
                      <span className="text-sm">Waste Management</span>
                      <span className="text-sm font-medium">22%</span>
                    </div>
                    <Progress value={22} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>Hotspot Areas</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Downtown</p>
                        <p className="text-xs text-muted-foreground">156 reports</p>
                      </div>
                      <Badge variant="destructive">High</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Riverside</p>
                        <p className="text-xs text-muted-foreground">89 reports</p>
                      </div>
                      <Badge className="bg-chart-2/10 text-chart-2 border-chart-2/20">Medium</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Suburbs</p>
                        <p className="text-xs text-muted-foreground">34 reports</p>
                      </div>
                      <Badge variant="secondary">Low</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Resolution Rate</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-accent">94%</div>
                    <div className="text-sm text-muted-foreground">This Month</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Resolved</span>
                      <span className="text-accent">1,247</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>In Progress</span>
                      <span className="text-primary">78</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>New</span>
                      <span className="text-chart-2">23</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Heatmap Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>City Issue Heatmap</CardTitle>
                <CardDescription>Visual representation of issue density across the city</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg h-64 flex items-center justify-center border">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                    <p className="text-lg font-medium mb-2">Interactive Heatmap</p>
                    <p className="text-sm text-muted-foreground">Color-coded visualization of issue concentration</p>
                    <div className="flex items-center justify-center space-x-4 mt-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-accent rounded-full"></div>
                        <span className="text-xs">High</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-chart-2 rounded-full"></div>
                        <span className="text-xs">Medium</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        <span className="text-xs">Low</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Recent Updates</span>
                </CardTitle>
                <CardDescription>Stay informed about your reports and community issues</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 p-4 bg-accent/5 rounded-lg border border-accent/20">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium">Issue Resolved: Pothole on Elm Street</p>
                      <p className="text-sm text-muted-foreground">
                        Your reported pothole has been successfully repaired. Thank you for helping improve our
                        community!
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">2 hours ago</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium">Update: Streetlight Repair in Progress</p>
                      <p className="text-sm text-muted-foreground">
                        Our maintenance team has been assigned to fix the broken streetlight on Oak Avenue.
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">1 day ago</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-4 bg-muted/50 rounded-lg">
                    <div className="w-2 h-2 bg-chart-2 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium">New Issue Reported in Your Area</p>
                      <p className="text-sm text-muted-foreground">
                        A water leak has been reported on Pine Street, 2 blocks from your location.
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">3 days ago</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-4 bg-muted/50 rounded-lg">
                    <div className="w-2 h-2 bg-chart-4 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium">Community Meeting Scheduled</p>
                      <p className="text-sm text-muted-foreground">
                        Join us for a community meeting to discuss recent infrastructure improvements.
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">1 week ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
