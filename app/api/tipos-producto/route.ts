import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

interface TipoProducto {
  id: number
  nombre: string
  descripcion: string
  created_at: string
  updated_at: string
}

// GET - Obtener todos los tipos de producto
export async function GET() {
  try {
    const tipos = await query<TipoProducto[]>("SELECT * FROM tipos_producto ORDER BY nombre ASC")
    return NextResponse.json(tipos)
  } catch (error) {
    console.error("[v0] Error al obtener tipos:", error)
    return NextResponse.json({ error: "Error al obtener tipos de producto" }, { status: 500 })
  }
}

// POST - Crear nuevo tipo de producto
export async function POST(request: NextRequest) {
  try {
    const { nombre, descripcion } = await request.json()

    if (!nombre) {
      return NextResponse.json({ error: "El nombre es requerido" }, { status: 400 })
    }

    const result = await query<any>("INSERT INTO tipos_producto (nombre, descripcion) VALUES (?, ?)", [
      nombre,
      descripcion || "",
    ])

    return NextResponse.json({ id: result.insertId, nombre, descripcion }, { status: 201 })
  } catch (error) {
    console.error("[v0] Error al crear tipo:", error)
    return NextResponse.json({ error: "Error al crear tipo de producto" }, { status: 500 })
  }
}
