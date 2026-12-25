import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"
import { forward } from "../../_utils/proxy"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const response = await forward(req, `/books/${params.id}`)
  if (!process.env.API_BASE_URL || !response.ok) return response
  const book = await response.json()
  return NextResponse.json({ ...book, id: book._id || book.id })
}
