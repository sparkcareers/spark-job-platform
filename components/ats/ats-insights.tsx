import type React from "react"
import { Card } from "@/components/ui/card"
import { Lightbulb, TrendingUp, Target, Zap } from "lucide-react"

export function ATSInsights() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Tips</h3>
        <div className="space-y-4">
          <InsightItem
            icon={<Lightbulb className="h-5 w-5 text-primary" />}
            title="Use Standard Fonts"
            description="Stick to common fonts like Arial, Calibri, or Times New Roman"
          />
          <InsightItem
            icon={<Target className="h-5 w-5 text-primary" />}
            title="Include Keywords"
            description="Match keywords from the job description in your CV"
          />
          <InsightItem
            icon={<TrendingUp className="h-5 w-5 text-primary" />}
            title="Quantify Achievements"
            description="Use numbers and metrics to demonstrate impact"
          />
          <InsightItem
            icon={<Zap className="h-5 w-5 text-primary" />}
            title="Keep It Simple"
            description="Avoid complex formatting, tables, and graphics"
          />
        </div>
      </Card>

      <Card className="p-6 bg-primary/5 border-primary/20">
        <h3 className="text-lg font-semibold text-foreground mb-2">Pro Tip</h3>
        <p className="text-sm text-muted-foreground">
          Tailor your CV for each job application by incorporating specific keywords from the job description. This can
          significantly improve your ATS score and chances of getting noticed.
        </p>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Common ATS Issues</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex gap-2">
            <span className="text-destructive">•</span>
            <span>Using headers and footers for important information</span>
          </li>
          <li className="flex gap-2">
            <span className="text-destructive">•</span>
            <span>Including images or graphics that can't be parsed</span>
          </li>
          <li className="flex gap-2">
            <span className="text-destructive">•</span>
            <span>Using unconventional section headings</span>
          </li>
          <li className="flex gap-2">
            <span className="text-destructive">•</span>
            <span>Submitting in incompatible file formats</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}

interface InsightItemProps {
  icon: React.ReactNode
  title: string
  description: string
}

function InsightItem({ icon, title, description }: InsightItemProps) {
  return (
    <div className="flex gap-3">
      <div className="shrink-0 mt-0.5">{icon}</div>
      <div className="space-y-1">
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
