"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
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

interface AccordionSidebarProps {
  updates: Update[]
  selectedUpdate: Update
  onUpdateSelect: (update: Update) => void
}

interface UpdateCardCompactProps {
  update: Update
  isActive?: boolean
  onClick: () => void
}

function UpdateCardCompact({ update, isActive, onClick }: UpdateCardCompactProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-sm hover:bg-accent/5 border-l-4 border-l-transparent",
        isActive && "border-l-primary bg-accent/10",
      )}
      onClick={onClick}
    >
      <CardContent className="p-3">
        <h4 className="font-medium text-sm leading-tight mb-1">
          {update.version} {update.aplicativo} — {update.titulo}
        </h4>
        <p className="text-xs text-muted-foreground mb-2">
          {new Date(update.fecha).toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })}
        </p>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{update.descripcion}</p>
      </CardContent>
    </Card>
  )
}

export function AccordionSidebar({ updates, selectedUpdate, onUpdateSelect }: AccordionSidebarProps) {
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
    recent: false,
    all: false,
  })

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const recentUpdates = updates.slice(0, 5)

  return (
    <div className="space-y-4">
      {/* Últimas Updates */}
      <Card>
        <div
          className="flex items-center justify-between p-4 cursor-pointer hover:bg-accent/5 transition-colors"
          onClick={() => toggleSection("recent")}
        >
          <h3 className="font-semibold text-base">Últimas updates</h3>
          {openSections.recent ? (
            <ChevronDown className="h-4 w-4 transition-transform" />
          ) : (
            <ChevronRight className="h-4 w-4 transition-transform" />
          )}
        </div>
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            openSections.recent ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <CardContent className="pt-0 pb-4 space-y-3">
            {recentUpdates.map((update, index) => (
              <UpdateCardCompact
                key={index}
                update={update}
                isActive={selectedUpdate === update}
                onClick={() => onUpdateSelect(update)}
              />
            ))}
          </CardContent>
        </div>
      </Card>

      {/* Todas las Updates */}
      <Card>
        <div
          className="flex items-center justify-between p-4 cursor-pointer hover:bg-accent/5 transition-colors"
          onClick={() => toggleSection("all")}
        >
          <h3 className="font-semibold text-base">Todas las updates</h3>
          {openSections.all ? (
            <ChevronDown className="h-4 w-4 transition-transform" />
          ) : (
            <ChevronRight className="h-4 w-4 transition-transform" />
          )}
        </div>
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            openSections.all ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <CardContent className="pt-0 pb-4 space-y-3 max-h-96 overflow-y-auto">
            {updates.map((update, index) => (
              <UpdateCardCompact
                key={index}
                update={update}
                isActive={selectedUpdate === update}
                onClick={() => onUpdateSelect(update)}
              />
            ))}
          </CardContent>
        </div>
      </Card>
    </div>
  )
}
