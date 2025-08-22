import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    console.log("[v0] Fetching commande by ID:", id)

    const response = await fetch(`http://127.0.0.1:8098/commande-service/api/commandes/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    const responseText = await response.text()
    console.log("[v0] Get commande response status:", response.status)

    if (!response.ok) {
      return NextResponse.json({ error: "Commande non trouvée" }, { status: response.status })
    }

    const data = responseText ? JSON.parse(responseText) : {}
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Get commande error:", error)
    return NextResponse.json({ error: "Erreur de connexion au service commande" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()
    console.log("[v0] Updating commande:", id)

    const response = await fetch(`http://127.0.0.1:8098/commande-service/api/commandes/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    const responseText = await response.text()
    console.log("[v0] Update commande response status:", response.status)

    if (!response.ok) {
      return NextResponse.json({ error: "Erreur lors de la mise à jour" }, { status: response.status })
    }

    const data = responseText ? JSON.parse(responseText) : {}
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Update commande error:", error)
    return NextResponse.json({ error: "Erreur de connexion au service commande" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    console.log("[v0] Deleting commande:", id)

    const response = await fetch(`http://127.0.0.1:8098/commande-service/api/commandes/${id}`, {
      method: "DELETE",
    })

    console.log("[v0] Delete commande response status:", response.status)

    if (!response.ok) {
      return NextResponse.json({ error: "Erreur lors de la suppression" }, { status: response.status })
    }

    return NextResponse.json({ message: "Commande supprimée avec succès" })
  } catch (error) {
    console.error("[v0] Delete commande error:", error)
    return NextResponse.json({ error: "Erreur de connexion au service commande" }, { status: 500 })
  }
}
