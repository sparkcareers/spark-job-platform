import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-muted/50 to-background">
      <div className="container py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
            Find Your Perfect Job Match with AI
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty">
            Optimize your CV, pass ATS systems, and land your dream job with AI-powered insights and personalized
            recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2">
              <Search className="h-5 w-5" />
              Browse Jobs
            </Button>
            <Button size="lg" variant="outline">
              Upload Your CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
