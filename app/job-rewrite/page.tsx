import { Header } from "@/components/header"
import { JobRewriteForm } from "@/components/rewrite/job-rewrite-form"

export default function JobRewritePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Job-Matched CV Rewrite</h1>
            <p className="text-muted-foreground">
              Optimize your CV content for specific job postings using AI. Get tailored suggestions that match the job
              requirements.
            </p>
          </div>

          <JobRewriteForm />
        </div>
      </main>
    </div>
  )
}
