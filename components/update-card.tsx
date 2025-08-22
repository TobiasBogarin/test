"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Update {
  version: string
  aplicativo: string
  titulo: string
  fecha: string
  videoUrl: string
  descripcion: string
}

interface UpdateCardProps {
  update: Update
  isActive?: boolean
  onClick: () => void
}

export function UpdateCard({ update, isActive, onClick }: UpdateCardProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.02]",
        isActive && "ring-2 ring-primary bg-accent/10",
      )}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <h3 className="font-semibold text-sm leading-tight">
          {update.version} {update.aplicativo} — {update.titulo}
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          {new Date(update.fecha).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </CardContent>
    </Card>
  )
}
