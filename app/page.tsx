"use client"

import Image from "next/image"
import { HamburgerMenu } from "@/components/hamburger-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { VideoPlayer } from "@/components/video-player"
import { Calendar } from "lucide-react"

const latestUpdate = {
  version: "v2.1.0",
  aplicativo: "TodoMicro",
  titulo: "Nueva interfaz de usuario",
  fecha: "2024-01-15",
  videoUrl: "https://www.loom.com/embed/d9d2b3af11d44a53bfada5cb6875a7d7?sid=cad6e4be-8eb7-47da-980d-8041d262bf43",
  descripcion:
    "Hemos rediseñado completamente la interfaz de usuario para ofrecer una experiencia más intuitiva y moderna. Esta actualización incluye nuevos componentes, mejor navegación y un diseño responsive optimizado para todos los dispositivos. Los usuarios notarán mejoras significativas en la velocidad de carga y la facilidad de uso en todas las funcionalidades principales del sistema.",
}

export default function HomePage() {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-to-r from-primary via-primary/90 to-secondary border-b shadow-lg sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image src="/logo.png" alt="TodoMicro Logo" width={40} height={40} className="rounded-lg shadow-sm" />
              <div>
                <h1 className="text-2xl font-bold font-sans text-white">TodoMicro</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <HamburgerMenu />
            </div>
          </div>
        </div>
      </header>

      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <time dateTime={latestUpdate.fecha}>{formatDate(latestUpdate.fecha)}</time>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold font-sans text-foreground leading-tight">
                {latestUpdate.version} {latestUpdate.aplicativo} — {latestUpdate.titulo}
              </h1>

              <VideoPlayer videoUrl={latestUpdate.videoUrl} />

              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed">{latestUpdate.descripcion}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
