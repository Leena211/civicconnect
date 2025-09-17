"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Camera, Mic, Upload, MapPin, CheckCircle, FileText, Video } from "lucide-react"

interface ReportIssueScreenProps {
  onBack: () => void
}

export function ReportIssueScreen({ onBack }: ReportIssueScreenProps) {
  const [submitted, setSubmitted] = useState(false)
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [location, setLocation] = useState("123 Main Street, Downtown")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      onBack()
    }, 3000)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-8">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Issue Reported Successfully!</h2>
            <p className="text-muted-foreground mb-4">
              Your report has been submitted and assigned ID #2024-0156. You'll receive updates via notifications.
            </p>
            <div className="bg-muted/50 rounded-lg p-4 mb-4">
              <div className="text-sm text-muted-foreground">Estimated Response Time</div>
              <div className="text-lg font-semibold text-primary">2-3 business days</div>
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
              <h1 className="text-2xl font-bold">Report an Issue</h1>
              <p className="text-muted-foreground">Help improve your community</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Issue Category */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Issue Details</span>
              </CardTitle>
              <CardDescription>Select the category that best describes your issue</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select issue category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="road">🛣️ Road Maintenance</SelectItem>
                    <SelectItem value="water">💧 Water & Sewage</SelectItem>
                    <SelectItem value="electricity">⚡ Electrical Issues</SelectItem>
                    <SelectItem value="waste">🗑️ Waste Management</SelectItem>
                    <SelectItem value="lighting">💡 Street Lighting</SelectItem>
                    <SelectItem value="parks">🌳 Parks & Recreation</SelectItem>
                    <SelectItem value="safety">🚨 Public Safety</SelectItem>
                    <SelectItem value="other">📋 Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Please describe the issue in detail..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[100px]"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Location */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>Location</span>
              </CardTitle>
              <CardDescription>Your location has been automatically detected</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="font-medium">Current Location</span>
                    <Badge variant="secondary" className="text-xs">
                      GPS Verified
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{location}</p>
                </div>

                {/* Mock Google Maps */}
                <div className="bg-muted rounded-lg h-48 flex items-center justify-center border">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Interactive Map View</p>
                    <p className="text-xs text-muted-foreground">Powered by Google Maps</p>
                  </div>
                </div>

                <Input
                  placeholder="Or enter address manually..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Media Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="w-5 h-5" />
                <span>Add Media</span>
              </CardTitle>
              <CardDescription>Photos, videos, or voice recordings help us understand the issue better</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-24 flex-col space-y-2 bg-transparent">
                  <Camera className="w-6 h-6" />
                  <span className="text-sm">Take Photo</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col space-y-2 bg-transparent">
                  <Video className="w-6 h-6" />
                  <span className="text-sm">Record Video</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col space-y-2 bg-transparent">
                  <Mic className="w-6 h-6" />
                  <span className="text-sm">Voice Note</span>
                </Button>
              </div>

              <div className="mt-4 p-4 border-2 border-dashed border-border rounded-lg text-center">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Drag and drop files here, or click to browse</p>
                <p className="text-xs text-muted-foreground mt-1">Supports JPG, PNG, MP4, MP3 (Max 10MB)</p>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex space-x-4">
            <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Submit Report
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
