import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, MapPin, Clock, DollarSign, Bookmark } from "lucide-react"
import type { Job } from "@/lib/types"

interface JobCardProps {
  job: Job
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4 flex-1">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted shrink-0">
            <Building2 className="h-6 w-6 text-muted-foreground" />
          </div>

          <div className="flex-1 space-y-3">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1 hover:text-primary cursor-pointer">
                {job.title}
              </h3>
              <p className="text-sm text-muted-foreground">{job.company}</p>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {job.location}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {job.type}
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                {job.salary}
              </div>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>

            <div className="flex flex-wrap gap-2">
              {job.skills.slice(0, 5).map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
              {job.skills.length > 5 && <Badge variant="outline">+{job.skills.length - 5} more</Badge>}
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>Posted {job.postedAt}</span>
              {job.matchScore && (
                <>
                  <span>•</span>
                  <span className="text-primary font-medium">{job.matchScore}% match</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          <Button size="sm">Apply Now</Button>
          <Button size="sm" variant="outline">
            <Bookmark className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
