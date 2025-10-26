import { Header } from "@/components/header"
import { ATSAnalyzer } from "@/components/ats/ats-analyzer"
import { ATSInsights } from "@/components/ats/ats-insights"

export default function ATSReviewPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">ATS Review</h1>
            <p className="text-muted-foreground">
              Analyze your CV for ATS compatibility and get actionable recommendations to improve your score.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1fr_400px] gap-8">
            <ATSAnalyzer />
            <ATSInsights />
          </div>
        </div>
      </main>
    </div>
  )
}
