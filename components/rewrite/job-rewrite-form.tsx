"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Sparkles, Copy, Check } from "lucide-react"
import { mockCVs, mockJobs } from "@/lib/mock-data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function JobRewriteForm() {
  const [selectedCV, setSelectedCV] = useState<string>("")
  const [selectedJob, setSelectedJob] = useState<string>("")
  const [customJobDescription, setCustomJobDescription] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<{
    summary: string
    experience: string
    skills: string
  } | null>(null)
  const [copiedSection, setCopiedSection] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!selectedCV || (!selectedJob && !customJobDescription)) return

    setIsGenerating(true)
    setGeneratedContent(null)

    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setGeneratedContent({
      summary:
        "Results-driven Senior Frontend Engineer with 7+ years of experience building scalable web applications using React, TypeScript, and Next.js. Proven track record of delivering high-performance solutions that improve user engagement by 40% and reduce load times by 60%. Expert in modern frontend architecture, component design systems, and GraphQL integration. Passionate about creating intuitive user experiences and mentoring junior developers.",
      experience:
        "• Led development of enterprise-scale React applications serving 2M+ users, implementing Next.js for improved SEO and performance\n• Architected and maintained design system using TypeScript and Tailwind CSS, reducing development time by 35%\n• Collaborated with backend teams to integrate GraphQL APIs, improving data fetching efficiency by 50%\n• Mentored team of 5 junior developers, conducting code reviews and establishing best practices\n• Optimized application performance through code splitting and lazy loading, achieving 95+ Lighthouse scores",
      skills:
        "Technical Skills: React, TypeScript, Next.js, Tailwind CSS, GraphQL, Redux, Jest, Cypress, Webpack, Git\n\nCore Competencies: Frontend Architecture, Component Design, Performance Optimization, Responsive Design, Agile Development, Code Review, Team Leadership, Cross-functional Collaboration",
    })

    setIsGenerating(false)
  }

  const handleCopy = (section: string, content: string) => {
    navigator.clipboard.writeText(content)
    setCopiedSection(section)
    setTimeout(() => setCopiedSection(null), 2000)
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Input</h2>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cv-select">Select Your CV</Label>
              <Select value={selectedCV} onValueChange={setSelectedCV}>
                <SelectTrigger id="cv-select">
                  <SelectValue placeholder="Choose a CV from your library" />
                </SelectTrigger>
                <SelectContent>
                  {mockCVs.map((cv) => (
                    <SelectItem key={cv.id} value={cv.id}>
                      {cv.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Tabs defaultValue="job-list" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="job-list">From Job Board</TabsTrigger>
                <TabsTrigger value="custom">Custom Job</TabsTrigger>
              </TabsList>

              <TabsContent value="job-list" className="space-y-2 mt-4">
                <Label htmlFor="job-select">Select Job Posting</Label>
                <Select value={selectedJob} onValueChange={setSelectedJob}>
                  <SelectTrigger id="job-select">
                    <SelectValue placeholder="Choose a job from the board" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockJobs.map((job) => (
                      <SelectItem key={job.id} value={job.id}>
                        {job.title} - {job.company}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TabsContent>

              <TabsContent value="custom" className="space-y-2 mt-4">
                <Label htmlFor="job-description">Job Description</Label>
                <Textarea
                  id="job-description"
                  placeholder="Paste the job description here..."
                  value={customJobDescription}
                  onChange={(e) => setCustomJobDescription(e.target.value)}
                  rows={8}
                  className="resize-none"
                />
              </TabsContent>
            </Tabs>

            <Button
              onClick={handleGenerate}
              disabled={!selectedCV || (!selectedJob && !customJobDescription) || isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Optimized Content
                </>
              )}
            </Button>
          </div>
        </Card>

        {selectedJob && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Selected Job</h3>
            {(() => {
              const job = mockJobs.find((j) => j.id === selectedJob)
              if (!job) return null
              return (
                <div className="space-y-2">
                  <div>
                    <p className="font-semibold text-foreground">{job.title}</p>
                    <p className="text-sm text-muted-foreground">{job.company}</p>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3">{job.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {job.skills.slice(0, 5).map((skill) => (
                      <span key={skill} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })()}
          </Card>
        )}
      </div>

      <div className="space-y-6">
        {isGenerating && (
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                <span className="text-sm font-medium text-foreground">Analyzing job requirements...</span>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>✓ Extracting key requirements and skills</p>
                <p>✓ Analyzing your CV content</p>
                <p>✓ Generating optimized content...</p>
              </div>
            </div>
          </Card>
        )}

        {generatedContent && (
          <>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Professional Summary</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy("summary", generatedContent.summary)}
                  className="gap-2"
                >
                  {copiedSection === "summary" ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <p className="text-sm text-foreground leading-relaxed">{generatedContent.summary}</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Work Experience</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy("experience", generatedContent.experience)}
                  className="gap-2"
                >
                  {copiedSection === "experience" ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <pre className="text-sm text-foreground leading-relaxed whitespace-pre-wrap font-sans">
                {generatedContent.experience}
              </pre>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Skills</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy("skills", generatedContent.skills)}
                  className="gap-2"
                >
                  {copiedSection === "skills" ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <pre className="text-sm text-foreground leading-relaxed whitespace-pre-wrap font-sans">
                {generatedContent.skills}
              </pre>
            </Card>

            <Card className="p-6 bg-accent/5 border-accent/20">
              <h3 className="text-sm font-semibold text-foreground mb-2">Next Steps</h3>
              <ul className="space-y-1 text-xs text-muted-foreground">
                <li>• Review and customize the generated content to match your voice</li>
                <li>• Update your CV with the optimized sections</li>
                <li>• Run an ATS review to check compatibility</li>
                <li>• Apply to the job with confidence!</li>
              </ul>
            </Card>
          </>
        )}

        {!isGenerating && !generatedContent && (
          <Card className="p-12 text-center border-dashed">
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Sparkles className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Ready to optimize your CV?</p>
                <p className="text-xs text-muted-foreground">
                  Select your CV and a job posting to generate tailored content
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
