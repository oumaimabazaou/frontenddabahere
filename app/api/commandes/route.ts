import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Creating commande via proxy...")
    const body = await request.json()
    console.log("[v0] Commande data:", body)

    const response = await fetch("http://127.0.0.1:8098/commande-service/api/commandes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    console.log("[v0] API Gateway response status:", response.status)
    const responseText = await response.text()
    console.log("[v0] API Gateway response:", responseText)

    if (!response.ok) {
      return NextResponse.json({ error: "Erreur lors de la création de la commande" }, { status: response.status })
    }

    let responseData
    try {
      responseData = JSON.parse(responseText)
    } catch (e) {
      console.log("[v0] Response is not JSON, returning as text")
      responseData = { message: responseText }
    }

    return NextResponse.json(responseData)
  } catch (error) {
    console.error("[v0] Commande proxy error:", error)
    return NextResponse.json({ error: "Erreur de connexion au backend" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const statut = searchParams.get("statut")
    const clientId = searchParams.get("clientId")

    let url = "http://127.0.0.1:8098/commande-service/api/commandes"
    if (clientId) {
      url += `/client/${clientId}`
    } else if (statut) {
      url += `?statut=${statut}`
    }

    const response = await fetch(url)
    const responseText = await response.text()

    if (!response.ok) {
      return NextResponse.json({ error: "Erreur lors de la récupération des commandes" }, { status: response.status })
    }

    const responseData = JSON.parse(responseText)
    return NextResponse.json(responseData)
  } catch (error) {
    console.error("[v0] Get commandes error:", error)
    return NextResponse.json({ error: "Erreur de connexion au backend" }, { status: 500 })
  }
}
