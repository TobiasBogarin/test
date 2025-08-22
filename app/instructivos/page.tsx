"use client"

import { HamburgerMenu } from "@/components/hamburger-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, ExternalLink } from "lucide-react"
import Image from "next/image"

// Mock data for instructivos
const instructivos = [
  {
    id: 1,
    aplicativo: "TodoMicro CRM",
    descripcion:
      "Guía completa para el manejo del sistema CRM, incluyendo gestión de clientes, seguimiento de ventas y reportes.",
    pdfUrl: "/instructivos/todomicro-crm.pdf",
    fechaActualizacion: "15/01/2024",
  },
  {
    id: 2,
    aplicativo: "TodoMicro Inventory",
    descripcion:
      "Manual de usuario para el sistema de inventarios, control de stock, movimientos y alertas de reposición.",
    pdfUrl: "/instructivos/todomicro-inventory.pdf",
    fechaActualizacion: "10/01/2024",
  },
  {
    id: 3,
    aplicativo: "TodoMicro Analytics",
    descripcion:
      "Instructivo para el módulo de análisis y reportes, configuración de dashboards y métricas personalizadas.",
    pdfUrl: "/instructivos/todomicro-analytics.pdf",
    fechaActualizacion: "08/01/2024",
  },
  {
    id: 4,
    aplicativo: "TodoMicro HR",
    descripcion: "Guía del sistema de recursos humanos, gestión de empleados, nóminas y evaluaciones de desempeño.",
    pdfUrl: "/instructivos/todomicro-hr.pdf",
    fechaActualizacion: "05/01/2024",
  },
]

export default function InstructivosPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <header className="relative bg-gradient-to-r from-primary via-primary to-secondary text-white">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image src="/logo.png" alt="TodoMicro Logo" width={40} height={40} className="rounded-lg" />
              <h1 className="text-2xl font-bold font-sans">TodoMicro</h1>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <HamburgerMenu />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold font-sans text-foreground mb-2">Instructivos</h2>
          <p className="text-muted-foreground font-serif">
            Documentación y guías de usuario para cada aplicativo del sistema TodoMicro
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {instructivos.map((instructivo) => (
            <Card
              key={instructivo.id}
              className="group hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-border/50 hover:border-primary/30"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors">
                    <FileText className="w-6 h-6 text-primary group-hover:text-primary/80 transition-colors" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg font-sans text-foreground group-hover:text-primary transition-colors">
                      {instructivo.aplicativo}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">Actualizado: {instructivo.fechaActualizacion}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-sm text-muted-foreground mb-4 font-serif leading-relaxed">
                  {instructivo.descripcion}
                </CardDescription>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white"
                    onClick={() => window.open(instructivo.pdfUrl, "_blank")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ver PDF
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/30 text-primary hover:bg-primary/10 bg-transparent"
                    onClick={() => {
                      const link = document.createElement("a")
                      link.href = instructivo.pdfUrl
                      link.download = `${instructivo.aplicativo.toLowerCase().replace(/\s+/g, "-")}-instructivo.pdf`
                      link.click()
                    }}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
