"use client"

import { useState } from "react"
import { JobCard } from "@/components/job-card"
import { JobFilters } from "@/components/job-filters"
import { mockJobs } from "@/lib/mock-data"

export function JobBoard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState<string>("")
  const [selectedType, setSelectedType] = useState<string>("")
  const [selectedLevel, setSelectedLevel] = useState<string>("")

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch =
      searchQuery === "" ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesLocation = selectedLocation === "" || job.location === selectedLocation
    const matchesType = selectedType === "" || job.type === selectedType
    const matchesLevel = selectedLevel === "" || job.level === selectedLevel

    return matchesSearch && matchesLocation && matchesType && matchesLevel
  })

  return (
    <section className="container py-12">
      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="space-y-6">
          <JobFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            selectedLevel={selectedLevel}
            onLevelChange={setSelectedLevel}
          />
        </aside>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-foreground">
              {filteredJobs.length} {filteredJobs.length === 1 ? "Job" : "Jobs"} Found
            </h2>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No jobs found matching your criteria.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
