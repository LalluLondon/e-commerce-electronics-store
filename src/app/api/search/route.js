import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (!q) {
    return NextResponse.json([]);
  }

  try {
    const products = await prisma.product.findMany({
      where: {
        isPublished: true,
        title: {
          contains: q,
          mode: "insensitive"
        }
      },
      take: 5,
      select: {
        id: true,
        slug: true,
        title: true,
        price: true,
        salePrice: true,
        images: true,
      }
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Search API Error:", error);
    return NextResponse.json({ error: "Failed to fetch search results" }, { status: 500 });
  }
}
