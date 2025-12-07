"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

interface TipoProducto {
  id: number
  nombre: string
  descripcion: string
}

export default function TiposAdminPage() {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null)
  const [tipos, setTipos] = useState<TipoProducto[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTipo, setEditingTipo] = useState<TipoProducto | null>(null)
  const [formData, setFormData] = useState({ nombre: "", descripcion: "" })
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== "admin") {
      router.push("/tienda")
      return
    }

    setUser(parsedUser)
    cargarTipos()
  }, [router])

  const cargarTipos = async () => {
    try {
      const response = await fetch("/api/tipos-producto")
      const data = await response.json()
      setTipos(data)
    } catch (error) {
      console.error("[v0] Error al cargar tipos:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenDialog = (tipo?: TipoProducto) => {
    if (tipo) {
      setEditingTipo(tipo)
      setFormData({ nombre: tipo.nombre, descripcion: tipo.descripcion })
    } else {
      setEditingTipo(null)
      setFormData({ nombre: "", descripcion: "" })
    }
    setDialogOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      if (editingTipo) {
        // Actualizar
        await fetch(`/api/tipos-producto/${editingTipo.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
      } else {
        // Crear
        await fetch("/api/tipos-producto", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
      }

      setDialogOpen(false)
      cargarTipos()
    } catch (error) {
      console.error("[v0] Error al guardar tipo:", error)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este tipo de producto?")) return

    try {
      await fetch(`/api/tipos-producto/${id}`, { method: "DELETE" })
      cargarTipos()
    } catch (error) {
      console.error("[v0] Error al eliminar tipo:", error)
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/admin">
            <Button variant="ghost" size="sm">
              ← Volver al Panel
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Gestión de Tipos de Producto</h1>
          <div className="w-24" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Tipos de Producto</h2>
              <p className="text-muted-foreground">Administra las categorías de tus productos</p>
            </div>
            <Button onClick={() => handleOpenDialog()}>+ Nuevo Tipo</Button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Cargando tipos...</p>
            </div>
          ) : (
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tipos.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                        No hay tipos de producto registrados
                      </TableCell>
                    </TableRow>
                  ) : (
                    tipos.map((tipo) => (
                      <TableRow key={tipo.id}>
                        <TableCell>{tipo.id}</TableCell>
                        <TableCell className="font-medium">{tipo.nombre}</TableCell>
                        <TableCell className="text-muted-foreground">{tipo.descripcion}</TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleOpenDialog(tipo)}>
                            Editar
                          </Button>
                          <Button variant="destructive" size="sm" onClick={() => handleDelete(tipo.id)}>
                            Eliminar
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </main>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingTipo ? "Editar Tipo" : "Nuevo Tipo"}</DialogTitle>
            <DialogDescription>
              {editingTipo ? "Modifica los datos del tipo de producto" : "Crea un nuevo tipo de producto"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre *</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                rows={3}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">{editingTipo ? "Actualizar" : "Crear"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
