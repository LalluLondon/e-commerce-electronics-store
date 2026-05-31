import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const data = await request.json();
    const comparison = await prisma.comparison.update({
      where: { id: params.id },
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
    console.error("Error updating comparison:", error);
    return NextResponse.json({ error: "Failed to update comparison" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await prisma.comparison.delete({
      where: { id: params.id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting comparison:", error);
    return NextResponse.json({ error: "Failed to delete comparison" }, { status: 500 });
  }
}
