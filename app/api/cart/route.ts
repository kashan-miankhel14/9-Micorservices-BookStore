import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"
import { forward } from "../_utils/proxy"

export async function GET(req: NextRequest) {
  const response = await forward(req, "/cart")
  if (!process.env.API_BASE_URL || !response.ok) return response
  const cart = await response.json()
  return NextResponse.json({
    ...cart,
    items: (cart.items || []).map((item) => ({ ...item, id: item._id || item.id })),
  })
}

export async function POST(req: NextRequest) {
  return forward(req, "/cart/add")
}
