"use client"

import { useState } from "react"
import Image from "next/image"
import { HamburgerMenu } from "@/components/hamburger-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { UpdateCardCompact } from "@/components/update-card-compact"
import { VideoPlayer } from "@/components/video-player"
import { Calendar } from "lucide-react"

const allUpdates = [
  {
    version: "v2.1.0",
    aplicativo: "TodoMicro",
    titulo: "Nueva interfaz de usuario",
    fecha: "2024-01-15",
    videoUrl: "https://www.loom.com/embed/d9d2b3af11d44a53bfada5cb6875a7d7?sid=cad6e4be-8eb7-47da-980d-8041d262bf43",
    descripcion:
      "Hemos rediseñado completamente la interfaz de usuario para ofrecer una experiencia más intuitiva y moderna. Esta actualización incluye nuevos iconos, mejor navegación y un diseño más limpio que facilita el uso diario de la aplicación.",
  },
  {
    version: "v2.0.5",
    aplicativo: "TodoMicro",
    titulo: "Mejoras de rendimiento",
    fecha: "2024-01-10",
    videoUrl: "https://www.loom.com/embed/d9d2b3af11d44a53bfada5cb6875a7d7?sid=cad6e4be-8eb7-47da-980d-8041d262bf43",
    descripcion:
      "Optimizaciones significativas en el rendimiento de la aplicación. Reducción del tiempo de carga en un 40% y mejoras en la sincronización de datos en tiempo real.",
  },
  {
    version: "v2.0.0",
    aplicativo: "TodoMicro",
    titulo: "Integración con calendario",
    fecha: "2024-01-05",
    videoUrl: "https://www.loom.com/embed/d9d2b3af11d44a53bfada5cb6875a7d7?sid=cad6e4be-8eb7-47da-980d-8041d262bf43",
    descripcion:
      "Nueva funcionalidad que permite sincronizar tus tareas con Google Calendar y Outlook. Ahora puedes ver tus tareas directamente en tu calendario favorito.",
  },
  {
    version: "v1.9.8",
    aplicativo: "TodoMicro",
    titulo: "Notificaciones push",
    fecha: "2023-12-28",
    videoUrl: "https://www.loom.com/embed/d9d2b3af11d44a53bfada5cb6875a7d7?sid=cad6e4be-8eb7-47da-980d-8041d262bf43",
    descripcion:
      "Sistema de notificaciones push completamente renovado con opciones de personalización avanzadas y recordatorios inteligentes.",
  },
  {
    version: "v1.9.5",
    aplicativo: "TodoMicro",
    titulo: "Modo oscuro",
    fecha: "2023-12-20",
    videoUrl: "https://www.loom.com/embed/d9d2b3af11d44a53bfada5cb6875a7d7?sid=cad6e4be-8eb7-47da-980d-8041d262bf43",
    descripcion:
      "Implementación del modo oscuro solicitado por la comunidad. Diseño elegante que reduce la fatiga visual durante el uso nocturno.",
  },
  {
    version: "v1.9.0",
    aplicativo: "TodoMicro",
    titulo: "Colaboración en equipo",
    fecha: "2023-12-15",
    videoUrl: "https://www.loom.com/embed/d9d2b3af11d44a53bfada5cb6875a7d7?sid=cad6e4be-8eb7-47da-980d-8041d262bf43",
    descripcion:
      "Nuevas funcionalidades de colaboración que permiten compartir proyectos y trabajar en equipo de manera más eficiente.",
  },
]

export default function AllUpdatesPage() {
  const [selectedUpdate, setSelectedUpdate] = useState(allUpdates[0])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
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
                <p className="text-sm text-white/80">Todas las Actualizaciones</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <HamburgerMenu />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1 space-y-4">
            <div className="sticky top-24">
              <h2 className="text-lg font-bold font-sans mb-4 text-foreground">
                Todas las Updates ({allUpdates.length})
              </h2>
              <div className="space-y-3">
                {allUpdates.map((update, index) => (
                  <UpdateCardCompact
                    key={index}
                    update={update}
                    onClick={() => setSelectedUpdate(update)}
                    isSelected={selectedUpdate.version === update.version}
                  />
                ))}
              </div>
            </div>
          </aside>

          <main className="lg:col-span-3">
            <article className="space-y-6">
              <header className="space-y-3 pb-6 border-b">
                <h1 className="text-3xl lg:text-4xl font-bold font-sans leading-tight text-foreground">
                  {selectedUpdate.version} {selectedUpdate.aplicativo} — {selectedUpdate.titulo}
                </h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <time dateTime={selectedUpdate.fecha}>{formatDate(selectedUpdate.fecha)}</time>
                  <span>•</span>
                  <span>TodoMicro Team</span>
                </div>
              </header>

              <VideoPlayer
                videoUrl={selectedUpdate.videoUrl}
                title={`${selectedUpdate.version} - ${selectedUpdate.titulo}`}
              />

              <div className="prose prose-gray max-w-none">
                <p className="text-foreground leading-relaxed text-lg">{selectedUpdate.descripcion}</p>
              </div>
            </article>
          </main>
        </div>
      </div>
    </div>
  )
}
