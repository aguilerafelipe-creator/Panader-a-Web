import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

interface Usuario {
  id: number
  username: string
  password: string
  role: string
  nombre_completo: string
  email: string
}

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json({ error: "Usuario y contraseña son requeridos" }, { status: 400 })
    }

    // Buscar usuario en la base de datos
    const usuarios = await query<Usuario[]>(
      "SELECT id, username, password, role, nombre_completo, email FROM usuarios WHERE username = ?",
      [username],
    )

    if (usuarios.length === 0) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 401 })
    }

    const usuario = usuarios[0]

    // Verificar contraseña (en producción deberías usar bcrypt)
    if (usuario.password !== password) {
      return NextResponse.json({ error: "Contraseña incorrecta" }, { status: 401 })
    }

    // Retornar datos del usuario (sin la contraseña)
    return NextResponse.json({
      id: usuario.id,
      username: usuario.username,
      role: usuario.role,
      nombre_completo: usuario.nombre_completo,
      email: usuario.email,
    })
  } catch (error) {
    console.error("[v0] Error en login:", error)
    return NextResponse.json({ error: "Error en el servidor" }, { status: 500 })
  }
}
