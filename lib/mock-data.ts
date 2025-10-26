import type { Job, CV } from "./types"

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    level: "Senior",
    salary: "$140k - $180k",
    description:
      "We are looking for an experienced frontend engineer to join our team and help build the next generation of our product. You will work with React, TypeScript, and modern web technologies.",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "GraphQL"],
    postedAt: "2 days ago",
    matchScore: 92,
  },
  {
    id: "2",
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    type: "Full-time",
    level: "Mid",
    salary: "$100k - $130k",
    description:
      "Join our fast-growing startup as a full stack developer. Work on exciting projects using modern technologies and help shape the future of our platform.",
    skills: ["Node.js", "React", "PostgreSQL", "AWS", "Docker"],
    postedAt: "1 week ago",
    matchScore: 85,
  },
  {
    id: "3",
    title: "Product Designer",
    company: "Design Studio",
    location: "New York, NY",
    type: "Full-time",
    level: "Mid",
    salary: "$90k - $120k",
    description:
      "We are seeking a talented product designer to create beautiful and intuitive user experiences. You will work closely with engineers and product managers.",
    skills: ["Figma", "UI/UX", "Prototyping", "Design Systems", "User Research"],
    postedAt: "3 days ago",
    matchScore: 78,
  },
  {
    id: "4",
    title: "DevOps Engineer",
    company: "CloudTech Solutions",
    location: "Remote",
    type: "Full-time",
    level: "Senior",
    salary: "$130k - $160k",
    description:
      "Looking for a DevOps engineer to help us scale our infrastructure and improve our deployment processes. Experience with Kubernetes and cloud platforms required.",
    skills: ["Kubernetes", "AWS", "Terraform", "CI/CD", "Python"],
    postedAt: "5 days ago",
  },
  {
    id: "5",
    title: "Backend Engineer",
    company: "DataFlow Inc.",
    location: "London, UK",
    type: "Full-time",
    level: "Mid",
    salary: "£70k - £90k",
    description:
      "Join our backend team to build scalable APIs and microservices. You will work with Go, PostgreSQL, and distributed systems.",
    skills: ["Go", "PostgreSQL", "Redis", "Microservices", "gRPC"],
    postedAt: "1 week ago",
    matchScore: 88,
  },
  {
    id: "6",
    title: "Machine Learning Engineer",
    company: "AI Innovations",
    location: "Berlin, Germany",
    type: "Full-time",
    level: "Senior",
    salary: "€90k - €120k",
    description:
      "We are looking for an ML engineer to develop and deploy machine learning models at scale. Experience with PyTorch and production ML systems required.",
    skills: ["Python", "PyTorch", "TensorFlow", "MLOps", "AWS"],
    postedAt: "4 days ago",
  },
]

export const mockCVs: CV[] = [
  {
    id: "1",
    name: "Software_Engineer_Resume_2024.pdf",
    uploadedAt: "2 days ago",
    fileSize: "245 KB",
    atsScore: 87,
    status: "active",
  },
  {
    id: "2",
    name: "John_Doe_CV_Updated.pdf",
    uploadedAt: "1 week ago",
    fileSize: "312 KB",
    atsScore: 72,
    status: "active",
  },
  {
    id: "3",
    name: "Resume_Draft_v3.docx",
    uploadedAt: "2 weeks ago",
    fileSize: "198 KB",
    status: "draft",
  },
]
