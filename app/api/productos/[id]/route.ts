import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

// PUT - Actualizar producto
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { nombre, descripcion, precio, tipo_id, imagen_url, stock, disponible } = await request.json()
    const { id } = params

    if (!nombre || !precio || !tipo_id) {
      return NextResponse.json({ error: "Nombre, precio y tipo son requeridos" }, { status: 400 })
    }

    await query(
      `UPDATE productos 
       SET nombre = ?, descripcion = ?, precio = ?, tipo_id = ?, imagen_url = ?, stock = ?, disponible = ?
       WHERE id = ?`,
      [nombre, descripcion || "", precio, tipo_id, imagen_url || "", stock || 0, disponible !== false, id],
    )

    return NextResponse.json({
      id,
      nombre,
      descripcion,
      precio,
      tipo_id,
      imagen_url,
      stock,
      disponible,
    })
  } catch (error) {
    console.error("[v0] Error al actualizar producto:", error)
    return NextResponse.json({ error: "Error al actualizar producto" }, { status: 500 })
  }
}

// DELETE - Eliminar producto
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    await query("DELETE FROM productos WHERE id = ?", [id])

    return NextResponse.json({ message: "Producto eliminado correctamente" })
  } catch (error) {
    console.error("[v0] Error al eliminar producto:", error)
    return NextResponse.json({ error: "Error al eliminar producto" }, { status: 500 })
  }
}
