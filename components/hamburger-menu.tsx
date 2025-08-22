"use client"

import { useState } from "react"
import { Menu, X, ChevronRight, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleMenu}
        className="relative z-50 hover:bg-white/30 text-white hover:text-white transition-colors border border-white/20 hover:border-white/40 w-10 h-10 p-0 flex items-center justify-center"
        aria-label="Toggle menu"
      >
        <div className="relative w-6 h-6 flex items-center justify-center">
          <Menu
            className={`absolute w-6 h-6 transition-all duration-300 ${
              isOpen ? "opacity-0 rotate-180" : "opacity-100 rotate-0"
            }`}
          />
          <X
            className={`absolute w-6 h-6 transition-all duration-300 ${
              isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-180"
            }`}
          />
        </div>
      </Button>

      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
      />

      <nav
        className={`fixed top-0 left-0 h-full w-80 bg-card border-r border-border z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TM</span>
            </div>
            <div>
              <h2 className="font-bold text-lg font-sans text-foreground">TodoMicro</h2>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Navegación</h3>
              <div className="space-y-2">
                <Link
                  href="/"
                  onClick={toggleMenu}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-primary/20 hover:border hover:border-primary/30 transition-all group"
                >
                  <span className="font-medium text-foreground group-hover:text-primary group-hover:font-semibold">
                    Inicio
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
                <Link
                  href="/updates/latest"
                  onClick={toggleMenu}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-primary/20 hover:border hover:border-primary/30 transition-all group"
                >
                  <span className="font-medium text-foreground group-hover:text-primary group-hover:font-semibold">
                    Últimas Updates
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
                <Link
                  href="/updates/all"
                  onClick={toggleMenu}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-primary/20 hover:border hover:border-primary/30 transition-all group"
                >
                  <span className="font-medium text-foreground group-hover:text-primary group-hover:font-semibold">
                    Todas las Updates
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
                <Link
                  href="/instructivos"
                  onClick={toggleMenu}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/20 hover:border hover:border-secondary/30 transition-all group"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors" />
                    <span className="font-medium text-foreground group-hover:text-secondary group-hover:font-semibold">
                      Instructivos
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
