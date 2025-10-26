"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-semibold text-foreground">Spark</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Find Jobs
          </Link>
          <Link
            href="/cv-manager"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            CV Manager
          </Link>
          <Link
            href="/ats-review"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            ATS Review
          </Link>
          <Link
            href="/job-rewrite"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Job Rewrite
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
