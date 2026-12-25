import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"
import { forward } from "../_utils/proxy"

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const q = url.searchParams.toString()
  const response = await forward(req, `/books${q ? `?${q}` : ""}`)
  if (!process.env.API_BASE_URL) return response

  const books = await response.json()
  const search = url.searchParams.get("q")?.toLowerCase()
  const limit = Number(url.searchParams.get("limit") || "0")
  const items = (Array.isArray(books) ? books : [])
    .filter((book) => !search || book.title?.toLowerCase().includes(search) || book.author?.toLowerCase().includes(search))
    .slice(0, limit > 0 ? limit : undefined)
    .map((book) => ({ ...book, id: book._id || book.id }))
  return NextResponse.json({ items })
}
