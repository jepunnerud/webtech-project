export async function GET() {
  const res = await fetch('https://api.vercel.app/products')

  if (!res.ok) {
    return Response.json(
      { error: `Upstream request failed with status ${res.status}` },
      { status: 502 }
    )
  }

  const data = await res.json()
  return Response.json(data)
}
