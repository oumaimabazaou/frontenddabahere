export async function POST(request: Request) {
  try {
    const body = await request.json()
    console.log("[v0] Register proxy - Request body:", body)

    const apiUrl = "http://127.0.0.1:8098/user-service/api/auth/register"
    console.log("[v0] Register proxy - Calling:", apiUrl)

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    console.log("[v0] Register proxy - Response status:", response.status)

    const responseText = await response.text()
    console.log("[v0] Register proxy - Raw response:", responseText)

    if (!response.ok) {
      console.error("[v0] Register proxy - Response not OK:", response.status, response.statusText)
      return Response.json({ error: "Erreur du serveur", details: responseText }, { status: response.status })
    }

    let data
    try {
      data = JSON.parse(responseText)
      console.log("[v0] Register proxy - Parsed JSON data:", data)
    } catch (parseError) {
      console.error("[v0] Register proxy - JSON parse error:", parseError)
      console.error("[v0] Register proxy - Response was not JSON:", responseText)
      return Response.json(
        {
          error: "Réponse invalide du serveur",
          details: "Le serveur a retourné du HTML au lieu de JSON",
          rawResponse: responseText.substring(0, 200), // First 200 chars for debugging
        },
        { status: 500 },
      )
    }

    return Response.json(data, {
      status: response.status,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    })
  } catch (error) {
    console.error("[v0] Register proxy error:", error)
    console.error("[v0] Register proxy error details:", {
      message: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
      cause: error instanceof Error ? error.cause : undefined,
    })
    return Response.json(
      {
        error: "Erreur de connexion au backend",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  })
}
