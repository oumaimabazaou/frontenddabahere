import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Adding to panier via proxy...")
    const body = await request.json()
    console.log("[v0] Panier data:", body)

    const response = await fetch("http://127.0.0.1:8098/commande-service/api/paniers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    const responseText = await response.text()
    console.log("[v0] Panier response:", responseText)

    if (!response.ok) {
      return NextResponse.json({ error: "Erreur lors de l'ajout au panier" }, { status: response.status })
    }

    const responseData = JSON.parse(responseText)
    return NextResponse.json(responseData)
  } catch (error) {
    console.error("[v0] Panier proxy error:", error)
    return NextResponse.json({ error: "Erreur de connexion au backend" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const clientId = searchParams.get("clientId")

    if (!clientId) {
      return NextResponse.json({ error: "Client ID requis" }, { status: 400 })
    }

    const response = await fetch(`http://127.0.0.1:8098/commande-service/api/paniers/client/${clientId}`)
    const responseText = await response.text()

    if (!response.ok) {
      return NextResponse.json({ error: "Erreur lors de la récupération du panier" }, { status: response.status })
    }

    const responseData = JSON.parse(responseText)
    return NextResponse.json(responseData)
  } catch (error) {
    console.error("[v0] Get panier error:", error)
    return NextResponse.json({ error: "Erreur de connexion au backend" }, { status: 500 })
  }
}
