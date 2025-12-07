import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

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
  created_at: string
  updated_at: string
}

// GET - Obtener todos los productos
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const disponible = searchParams.get("disponible")

    let sql = `
      SELECT p.*, tp.nombre as tipo_nombre 
      FROM productos p 
      LEFT JOIN tipos_producto tp ON p.tipo_id = tp.id
    `

    if (disponible === "true") {
      sql += " WHERE p.disponible = TRUE"
    }

    sql += " ORDER BY p.nombre ASC"

    const productos = await query<any[]>(sql)

    const productosConPrecioNumerico = productos.map((p) => ({
      ...p,
      precio: Number.parseFloat(p.precio) || 0,
      disponible: Boolean(p.disponible),
    }))

    return NextResponse.json(productosConPrecioNumerico)
  } catch (error) {
    console.error("[v0] Error al obtener productos:", error)
    return NextResponse.json({ error: "Error al obtener productos" }, { status: 500 })
  }
}

// POST - Crear nuevo producto
export async function POST(request: NextRequest) {
  try {
    const { nombre, descripcion, precio, tipo_id, imagen_url, stock, disponible } = await request.json()

    if (!nombre || !precio || !tipo_id) {
      return NextResponse.json({ error: "Nombre, precio y tipo son requeridos" }, { status: 400 })
    }

    const result = await query<any>(
      `INSERT INTO productos (nombre, descripcion, precio, tipo_id, imagen_url, stock, disponible) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nombre, descripcion || "", precio, tipo_id, imagen_url || "", stock || 0, disponible !== false],
    )

    return NextResponse.json(
      {
        id: result.insertId,
        nombre,
        descripcion,
        precio,
        tipo_id,
        imagen_url,
        stock,
        disponible,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Error al crear producto:", error)
    return NextResponse.json({ error: "Error al crear producto" }, { status: 500 })
  }
}

