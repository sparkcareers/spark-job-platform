"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { FileText, CheckCircle2, XCircle, AlertCircle, Loader2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockCVs } from "@/lib/mock-data"

export function ATSAnalyzer() {
  const [selectedCV, setSelectedCV] = useState<string>("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [score, setScore] = useState(0)

  const handleAnalyze = async () => {
    if (!selectedCV) return

    setIsAnalyzing(true)
    setAnalysisComplete(false)

    // Simulate analysis
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setScore(87)
    setIsAnalyzing(false)
    setAnalysisComplete(true)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 dark:text-green-400"
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400"
    return "text-red-600 dark:text-red-400"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    return "Needs Improvement"
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Select CV to Analyze</h2>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Choose a CV</label>
            <Select value={selectedCV} onValueChange={setSelectedCV}>
              <SelectTrigger>
                <SelectValue placeholder="Select a CV from your library" />
              </SelectTrigger>
              <SelectContent>
                {mockCVs.map((cv) => (
                  <SelectItem key={cv.id} value={cv.id}>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      {cv.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleAnalyze} disabled={!selectedCV || isAnalyzing} className="w-full">
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Analyze CV"
            )}
          </Button>
        </div>
      </Card>

      {isAnalyzing && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <span className="text-sm font-medium text-foreground">Analyzing your CV...</span>
            </div>
            <Progress value={66} className="h-2" />
            <p className="text-xs text-muted-foreground">
              Checking formatting, keywords, structure, and ATS compatibility
            </p>
          </div>
        </Card>
      )}

      {analysisComplete && (
        <>
          <Card className="p-6">
            <div className="text-center space-y-4">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <span className={`text-3xl font-bold ${getScoreColor(score)}`}>{score}</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-1">ATS Score: {getScoreLabel(score)}</h3>
                <p className="text-muted-foreground">Your CV is well-optimized for ATS systems</p>
              </div>
              <Progress value={score} className="h-3" />
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Detailed Analysis</h3>
            <div className="space-y-4">
              <AnalysisItem
                icon={<CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />}
                title="Formatting"
                description="Clean structure with proper headings and sections"
                status="pass"
              />
              <AnalysisItem
                icon={<CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />}
                title="Keywords"
                description="Good use of industry-relevant keywords"
                status="pass"
              />
              <AnalysisItem
                icon={<AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />}
                title="Contact Information"
                description="Consider adding LinkedIn profile URL"
                status="warning"
              />
              <AnalysisItem
                icon={<CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />}
                title="File Format"
                description="PDF format is ATS-friendly"
                status="pass"
              />
              <AnalysisItem
                icon={<XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />}
                title="Section Headers"
                description="Use standard section names like 'Work Experience' instead of 'My Journey'"
                status="fail"
              />
            </div>
          </Card>
        </>
      )}
    </div>
  )
}

interface AnalysisItemProps {
  icon: React.ReactNode
  title: string
  description: string
  status: "pass" | "warning" | "fail"
}

function AnalysisItem({ icon, title, description, status }: AnalysisItemProps) {
  return (
    <div className="flex gap-3 p-4 rounded-lg border border-border bg-muted/30">
      <div className="shrink-0 mt-0.5">{icon}</div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-semibold text-foreground">{title}</h4>
          <Badge variant={status === "pass" ? "default" : status === "warning" ? "secondary" : "destructive"}>
            {status === "pass" ? "Pass" : status === "warning" ? "Warning" : "Needs Fix"}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
