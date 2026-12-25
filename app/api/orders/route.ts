import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"
import { forward } from "../_utils/proxy"

export async function GET(req: NextRequest) {
  const response = await forward(req, "/orders")
  if (!process.env.API_BASE_URL) return response
  const orders = await response.json()
  return NextResponse.json({
    items: (Array.isArray(orders) ? orders : []).map((order) => ({ ...order, id: order._id || order.id })),
  })
}

export async function POST(req: NextRequest) {
  return forward(req, "/orders/checkout")
}
