"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Search } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"

interface JobFiltersProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  selectedLocation: string
  onLocationChange: (value: string) => void
  selectedType: string
  onTypeChange: (value: string) => void
  selectedLevel: string
  onLevelChange: (value: string) => void
}

export function JobFilters({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  selectedType,
  onTypeChange,
  selectedLevel,
  onLevelChange,
}: JobFiltersProps) {
  return (
    <Card className="p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Filters</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="search">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Job title, company..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Select value={selectedLocation} onValueChange={onLocationChange}>
          <SelectTrigger id="location">
            <SelectValue placeholder="All locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All locations</SelectItem>
            <SelectItem value="remote">Remote</SelectItem>
            <SelectItem value="san-francisco-ca">San Francisco, CA</SelectItem>
            <SelectItem value="new-york-ny">New York, NY</SelectItem>
            <SelectItem value="london-uk">London, UK</SelectItem>
            <SelectItem value="berlin-germany">Berlin, Germany</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Job Type</Label>
        <Select value={selectedType} onValueChange={onTypeChange}>
          <SelectTrigger id="type">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="full-time">Full-time</SelectItem>
            <SelectItem value="part-time">Part-time</SelectItem>
            <SelectItem value="contract">Contract</SelectItem>
            <SelectItem value="internship">Internship</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="level">Experience Level</Label>
        <Select value={selectedLevel} onValueChange={onLevelChange}>
          <SelectTrigger id="level">
            <SelectValue placeholder="All levels" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All levels</SelectItem>
            <SelectItem value="entry">Entry Level</SelectItem>
            <SelectItem value="mid">Mid Level</SelectItem>
            <SelectItem value="senior">Senior Level</SelectItem>
            <SelectItem value="lead">Lead</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Card>
  )
}
