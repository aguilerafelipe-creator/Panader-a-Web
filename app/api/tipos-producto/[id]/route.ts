import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

// PUT - Actualizar tipo de producto
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { nombre, descripcion } = await request.json()
    const { id } = params

    if (!nombre) {
      return NextResponse.json({ error: "El nombre es requerido" }, { status: 400 })
    }

    await query("UPDATE tipos_producto SET nombre = ?, descripcion = ? WHERE id = ?", [nombre, descripcion || "", id])

    return NextResponse.json({ id, nombre, descripcion })
  } catch (error) {
    console.error("[v0] Error al actualizar tipo:", error)
    return NextResponse.json({ error: "Error al actualizar tipo de producto" }, { status: 500 })
  }
}

// DELETE - Eliminar tipo de producto
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    await query("DELETE FROM tipos_producto WHERE id = ?", [id])

    return NextResponse.json({ message: "Tipo de producto eliminado correctamente" })
  } catch (error) {
    console.error("[v0] Error al eliminar tipo:", error)
    return NextResponse.json({ error: "Error al eliminar tipo de producto" }, { status: 500 })
  }
}
