"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Calendar } from "lucide-react"

interface Update {
  version: string
  aplicativo: string
  titulo: string
  fecha: string
  videoUrl: string
  descripcion: string
}

interface UpdateCardCompactProps {
  update: Update
  onClick: () => void
  isSelected?: boolean
}

export function UpdateCardCompact({ update, onClick, isSelected = false }: UpdateCardCompactProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  const getShortDescription = (description: string) => {
    const words = description.split(" ")
    if (words.length <= 20) return description
    return words.slice(0, 20).join(" ") + "..."
  }

  return (
    <Card
      className={`cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.02] border-l-4 ${
        isSelected ? "border-l-primary bg-primary/5 shadow-md" : "border-l-transparent hover:border-l-primary/50"
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4 space-y-3">
        <div className="space-y-2">
          <h3 className="font-semibold text-sm leading-tight font-sans">
            {update.version} {update.aplicativo} — {update.titulo}
          </h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <time dateTime={update.fecha}>{formatDate(update.fecha)}</time>
          </div>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{getShortDescription(update.descripcion)}</p>
      </CardContent>
    </Card>
  )
}
