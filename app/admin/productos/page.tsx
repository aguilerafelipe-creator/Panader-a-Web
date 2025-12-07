"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface Producto {
  id: number
  nombre: string
  descripcion: string
  precio: number
  tipo_id: number
  tipo_nombre: string
  imagen_url: string
  stock: number
  disponible: boolean
}

interface TipoProducto {
  id: number
  nombre: string
}

export default function ProductosAdminPage() {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null)
  const [productos, setProductos] = useState<Producto[]>([])
  const [tipos, setTipos] = useState<TipoProducto[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProducto, setEditingProducto] = useState<Producto | null>(null)
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    tipo_id: "",
    imagen_url: "",
    stock: "",
    disponible: true,
  })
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
    cargarDatos()
  }, [router])

  const cargarDatos = async () => {
    try {
      const [productosRes, tiposRes] = await Promise.all([fetch("/api/productos"), fetch("/api/tipos-producto")])

      const productosData = await productosRes.json()
      const tiposData = await tiposRes.json()

      setProductos(productosData)
      setTipos(tiposData)
    } catch (error) {
      console.error("[v0] Error al cargar datos:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenDialog = (producto?: Producto) => {
    if (producto) {
      setEditingProducto(producto)
      setFormData({
        nombre: producto.nombre,
        descripcion: producto.descripcion,
        precio: producto.precio.toString(),
        tipo_id: producto.tipo_id.toString(),
        imagen_url: producto.imagen_url,
        stock: producto.stock.toString(),
        disponible: producto.disponible,
      })
    } else {
      setEditingProducto(null)
      setFormData({
        nombre: "",
        descripcion: "",
        precio: "",
        tipo_id: "",
        imagen_url: "",
        stock: "0",
        disponible: true,
      })
    }
    setDialogOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      ...formData,
      precio: Number.parseFloat(formData.precio),
      tipo_id: Number.parseInt(formData.tipo_id),
      stock: Number.parseInt(formData.stock),
    }

    try {
      if (editingProducto) {
        await fetch(`/api/productos/${editingProducto.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      } else {
        await fetch("/api/productos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      }

      setDialogOpen(false)
      cargarDatos()
    } catch (error) {
      console.error("[v0] Error al guardar producto:", error)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este producto?")) return

    try {
      await fetch(`/api/productos/${id}`, { method: "DELETE" })
      cargarDatos()
    } catch (error) {
      console.error("[v0] Error al eliminar producto:", error)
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
          <h1 className="text-xl font-bold">Gestión de Productos</h1>
          <div className="w-24" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Productos</h2>
              <p className="text-muted-foreground">Administra el catálogo de tu panadería</p>
            </div>
            <Button onClick={() => handleOpenDialog()}>+ Nuevo Producto</Button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Cargando productos...</p>
            </div>
          ) : (
            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Precio</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productos.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        No hay productos registrados
                      </TableCell>
                    </TableRow>
                  ) : (
                    productos.map((producto) => (
                      <TableRow key={producto.id}>
                        <TableCell>{producto.id}</TableCell>
                        <TableCell className="font-medium">{producto.nombre}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{producto.tipo_nombre}</Badge>
                        </TableCell>
                        <TableCell>${producto.precio.toFixed(2)}</TableCell>
                        <TableCell>{producto.stock}</TableCell>
                        <TableCell>
                          <Badge variant={producto.disponible ? "default" : "outline"}>
                            {producto.disponible ? "Disponible" : "No disponible"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleOpenDialog(producto)}>
                            Editar
                          </Button>
                          <Button variant="destructive" size="sm" onClick={() => handleDelete(producto.id)}>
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
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProducto ? "Editar Producto" : "Nuevo Producto"}</DialogTitle>
            <DialogDescription>
              {editingProducto ? "Modifica los datos del producto" : "Crea un nuevo producto"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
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
                <Label htmlFor="tipo_id">Tipo *</Label>
                <Select
                  value={formData.tipo_id}
                  onValueChange={(value) => setFormData({ ...formData, tipo_id: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {tipos.map((tipo) => (
                      <SelectItem key={tipo.id} value={tipo.id.toString()}>
                        {tipo.nombre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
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

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="precio">Precio *</Label>
                <Input
                  id="precio"
                  type="number"
                  step="0.01"
                  value={formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">Stock</Label>
                <Input
                  id="stock"
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="imagen_url">URL de Imagen</Label>
              <Input
                id="imagen_url"
                type="text"
                placeholder="/placeholder.svg?height=300&width=400"
                value={formData.imagen_url}
                onChange={(e) => setFormData({ ...formData, imagen_url: e.target.value })}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="disponible"
                checked={formData.disponible}
                onCheckedChange={(checked) => setFormData({ ...formData, disponible: checked })}
              />
              <Label htmlFor="disponible">Producto disponible</Label>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">{editingProducto ? "Actualizar" : "Crear"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
