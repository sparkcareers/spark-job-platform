import { Header } from "@/components/header"
import { CVList } from "@/components/cv/cv-list"
import { CVUpload } from "@/components/cv/cv-upload"

export default function CVManagerPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">CV Manager</h1>
            <p className="text-muted-foreground">
              Upload and manage your CVs. Get AI-powered insights and optimize for ATS systems.
            </p>
          </div>

          <CVUpload />
          <CVList />
        </div>
      </main>
    </div>
  )
}
