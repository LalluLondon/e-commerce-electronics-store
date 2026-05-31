import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const data = await request.json();
    const inventory = await prisma.inventory.update({
      where: { id: params.id }, // Note: depending on how we call this, it might be productId
      data: {
        quantity: parseInt(data.quantity),
      },
    });
    return NextResponse.json(inventory);
  } catch (error) {
    console.error("Error updating inventory:", error);
    return NextResponse.json({ error: "Failed to update inventory" }, { status: 500 });
  }
}
