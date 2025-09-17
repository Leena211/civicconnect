"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Star,
  MessageSquare,
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle,
  Users,
  ThumbsUp,
} from "lucide-react"

interface FeedbackScreenProps {
  onBack: () => void
}

export function FeedbackScreen({ onBack }: FeedbackScreenProps) {
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setRating(0)
      setFeedback("")
    }, 3000)
  }

  const StarRating = ({ value, onChange }: { value: number; onChange: (rating: number) => void }) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className={`w-8 h-8 ${
              star <= value ? "text-yellow-400" : "text-muted-foreground"
            } hover:text-yellow-400 transition-colors`}
          >
            <Star className="w-full h-full fill-current" />
          </button>
        ))}
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-8">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
            <p className="text-muted-foreground mb-4">
              Your feedback has been submitted and will help us improve our services.
            </p>
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="text-sm text-muted-foreground">Your Rating</div>
              <div className="flex justify-center mt-2">
                <StarRating value={rating} onChange={() => {}} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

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
              <h1 className="text-2xl font-bold">Community Feedback</h1>
              <p className="text-muted-foreground">Rate services and view satisfaction metrics</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Tabs defaultValue="submit" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="submit">Submit Feedback</TabsTrigger>
            <TabsTrigger value="analytics">Satisfaction Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="submit" className="space-y-6">
            {/* Feedback Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5" />
                  <span>Rate Your Experience</span>
                </CardTitle>
                <CardDescription>Help us improve our civic services by sharing your feedback</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitFeedback} className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-3 block">How would you rate our overall service?</label>
                    <StarRating value={rating} onChange={setRating} />
                    <p className="text-sm text-muted-foreground mt-2">
                      {rating === 0 && "Please select a rating"}
                      {rating === 1 && "Poor - Needs significant improvement"}
                      {rating === 2 && "Fair - Below expectations"}
                      {rating === 3 && "Good - Meets expectations"}
                      {rating === 4 && "Very Good - Exceeds expectations"}
                      {rating === 5 && "Excellent - Outstanding service"}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="feedback" className="text-sm font-medium mb-3 block">
                      Additional Comments (Optional)
                    </label>
                    <Textarea
                      id="feedback"
                      placeholder="Tell us more about your experience..."
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      className="min-h-[120px]"
                    />
                  </div>

                  <Button type="submit" disabled={rating === 0} className="w-full">
                    Submit Feedback
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Recent Feedback */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Community Feedback</CardTitle>
                <CardDescription>See what other citizens are saying</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <StarRating value={5} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">2 days ago</span>
                      </div>
                      <Badge className="bg-accent/10 text-accent border-accent/20">Road Maintenance</Badge>
                    </div>
                    <p className="text-sm">
                      "The pothole on Main Street was fixed incredibly quickly. Great response time!"
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">- Anonymous Citizen</p>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <StarRating value={4} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">5 days ago</span>
                      </div>
                      <Badge className="bg-primary/10 text-primary border-primary/20">Lighting</Badge>
                    </div>
                    <p className="text-sm">
                      "Streetlight repair was handled professionally. Good communication throughout the process."
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">- Anonymous Citizen</p>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <StarRating value={3} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">1 week ago</span>
                      </div>
                      <Badge variant="secondary">Waste Management</Badge>
                    </div>
                    <p className="text-sm">
                      "Issue was resolved but took longer than expected. Could improve response time."
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">- Anonymous Citizen</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Overall Satisfaction */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Star className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-3xl font-bold text-accent">4.7</div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                  <div className="flex justify-center mt-2">
                    <StarRating value={5} onChange={() => {}} />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold">1,847</div>
                  <div className="text-sm text-muted-foreground">Total Reviews</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-chart-2" />
                  </div>
                  <div className="text-3xl font-bold">94%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                </CardContent>
              </Card>
            </div>

            {/* Rating Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Rating Distribution</CardTitle>
                <CardDescription>Breakdown of citizen satisfaction ratings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 w-20">
                      <span className="text-sm">5 stars</span>
                    </div>
                    <Progress value={68} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-12">68%</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 w-20">
                      <span className="text-sm">4 stars</span>
                    </div>
                    <Progress value={22} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-12">22%</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 w-20">
                      <span className="text-sm">3 stars</span>
                    </div>
                    <Progress value={7} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-12">7%</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 w-20">
                      <span className="text-sm">2 stars</span>
                    </div>
                    <Progress value={2} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-12">2%</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 w-20">
                      <span className="text-sm">1 star</span>
                    </div>
                    <Progress value={1} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-12">1%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Department Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>Satisfaction ratings by service category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Road Maintenance</span>
                      <div className="flex items-center space-x-2">
                        <StarRating value={5} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">4.8</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Street Lighting</span>
                      <div className="flex items-center space-x-2">
                        <StarRating value={5} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">4.6</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Waste Management</span>
                      <div className="flex items-center space-x-2">
                        <StarRating value={4} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">4.3</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Parks & Recreation</span>
                      <div className="flex items-center space-x-2">
                        <StarRating value={5} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">4.9</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Public Safety</span>
                      <div className="flex items-center space-x-2">
                        <StarRating value={5} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">4.7</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Water & Sewage</span>
                      <div className="flex items-center space-x-2">
                        <StarRating value={4} onChange={() => {}} />
                        <span className="text-sm text-muted-foreground">4.4</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Response Time Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span>Response Time Trends</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Average Response Time</span>
                      <span className="font-bold text-primary">2.3 days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Fastest Response</span>
                      <span className="font-bold text-accent">4 hours</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Target Response Time</span>
                      <span className="font-bold">3 days</span>
                    </div>
                    <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <ThumbsUp className="w-4 h-4 text-accent" />
                        <span className="text-sm font-medium text-accent">23% faster than target</span>
                      </div>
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
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Issues Resolved</span>
                      <span className="font-bold text-accent">94%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>First-Time Resolution</span>
                      <span className="font-bold text-primary">87%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Citizen Satisfaction</span>
                      <span className="font-bold text-chart-2">4.7/5.0</span>
                    </div>
                    <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">+12% improvement this month</span>
                      </div>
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
