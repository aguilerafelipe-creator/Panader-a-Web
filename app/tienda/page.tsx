"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Producto {
  id: number
  nombre: string
  descripcion: string
  precio: number
  tipo_nombre: string
  imagen_url: string
  stock: number
  disponible: boolean
}

export default function TiendaPage() {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null)
  const [productos, setProductos] = useState<Producto[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }

    setUser(JSON.parse(userData))
    cargarProductos()
  }, [router])

  const cargarProductos = async () => {
    try {
      const response = await fetch("/api/productos?disponible=true")
      const data = await response.json()
      setProductos(data)
    } catch (error) {
      console.error("[v0] Error al cargar productos:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold">Panadería Artesanal</h1>
              <p className="text-xs text-muted-foreground">Bienvenido, {user.username}</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Cerrar Sesión
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-balance mb-4">Pan Fresco Todos los Días</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Horneado con amor y los mejores ingredientes desde 1985
          </p>
        </div>
      </section>

      {/* Products Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-3xl font-bold text-balance">Nuestros Productos</h3>
            <p className="text-muted-foreground text-pretty">Descubre nuestra deliciosa selección</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Cargando productos...</p>
            </div>
          ) : productos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No hay productos disponibles en este momento</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {productos.map((producto) => (
                <Card key={producto.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                    <img
                      src={producto.imagen_url || "/placeholder.svg?height=300&width=400"}
                      alt={producto.nombre}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl">{producto.nombre}</CardTitle>
                      <Badge variant="secondary">{producto.tipo_nombre}</Badge>
                    </div>
                    <CardDescription className="text-pretty">{producto.descripcion}</CardDescription>
                  </CardHeader>
                  <CardFooter className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">${producto.precio.toFixed(2)}</span>
                    <Button disabled={producto.stock === 0}>
                      {producto.stock === 0 ? "Agotado" : "Agregar al Carrito"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h4 className="font-bold mb-4">Panadería Artesanal</h4>
              <p className="text-sm text-muted-foreground text-pretty">Horneando pan fresco y delicioso desde 1985</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Horarios</h4>
              <p className="text-sm text-muted-foreground">
                Lunes - Viernes: 6:00 AM - 8:00 PM
                <br />
                Sábados: 7:00 AM - 9:00 PM
                <br />
                Domingos: 7:00 AM - 6:00 PM
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contacto</h4>
              <p className="text-sm text-muted-foreground">
                Tel: (123) 456-7890
                <br />
                Email: info@panaderia.com
                <br />
                Calle Principal #123
              </p>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 Panadería Artesanal. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
