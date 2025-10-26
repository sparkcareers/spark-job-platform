"use client"

import { CVCard } from "@/components/cv/cv-card"
import { mockCVs } from "@/lib/mock-data"

export function CVList() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Your CVs</h2>

      {mockCVs.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-lg">
          <p className="text-muted-foreground">No CVs uploaded yet. Upload your first CV to get started.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {mockCVs.map((cv) => (
            <CVCard key={cv.id} cv={cv} />
          ))}
        </div>
      )}
    </div>
  )
}
