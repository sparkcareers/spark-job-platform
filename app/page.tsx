import { Suspense } from "react"
import { JobBoard } from "@/components/job-board"
import { HeroSection } from "@/components/hero-section"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <Suspense fallback={<div className="container py-12">Loading jobs...</div>}>
          <JobBoard />
        </Suspense>
      </main>
    </div>
  )
}
