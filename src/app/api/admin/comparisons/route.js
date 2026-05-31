import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const comparisons = await prisma.comparison.findMany({
      include: {
        productA: { select: { title: true } },
        productB: { select: { title: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(comparisons);
  } catch (error) {
    console.error("Error fetching comparisons:", error);
    return NextResponse.json({ error: "Failed to fetch comparisons" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    const comparison = await prisma.comparison.create({
      data: {
        title: data.title,
        slug: data.slug,
        productAId: data.productAId,
        productBId: data.productBId,
        content: data.content,
        isPublished: data.isPublished,
      },
    });
    return NextResponse.json(comparison);
  } catch (error) {
    console.error("Error creating comparison:", error);
    return NextResponse.json({ error: "Failed to create comparison" }, { status: 500 });
  }
}
