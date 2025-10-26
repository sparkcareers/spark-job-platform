export interface Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  level: string
  salary: string
  description: string
  skills: string[]
  postedAt: string
  matchScore?: number
}

export interface CV {
  id: string
  name: string
  uploadedAt: string
  fileSize: string
  atsScore?: number
  status: "active" | "draft"
}
