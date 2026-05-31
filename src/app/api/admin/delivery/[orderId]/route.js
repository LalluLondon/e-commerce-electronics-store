import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const data = await request.json();
    
    // Upsert the delivery tracking info
    const tracking = await prisma.deliveryTracking.upsert({
      where: { orderId: params.orderId },
      update: {
        courier: data.courier,
        trackingNumber: data.trackingNumber,
      },
      create: {
        orderId: params.orderId,
        courier: data.courier,
        trackingNumber: data.trackingNumber,
        status: "Shipped", // Assuming updating tracking means it's shipped
      },
    });

    // Optionally update the order status to SHIPPED if a tracking number is provided
    if (data.trackingNumber) {
        await prisma.order.update({
            where: { id: params.orderId },
            data: { status: "SHIPPED" }
        });
    }

    return NextResponse.json(tracking);
  } catch (error) {
    console.error("Error updating tracking:", error);
    return NextResponse.json({ error: "Failed to update tracking" }, { status: 500 });
  }
}
