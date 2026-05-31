import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const customers = await prisma.user.findMany({
      where: { role: "CUSTOMER" },
      include: {
        _count: { select: { orders: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    
    // To calculate totalSpent we might need to fetch orders. For simplicity in demo, we'll map it.
    // In a real app, this might be a complex aggregation query or stored in the user model.
    const customersWithStats = await Promise.all(customers.map(async (user) => {
        const orders = await prisma.order.findMany({
            where: { userId: user.id, status: { not: "CANCELLED" } },
            select: { totalAmount: true }
        });
        const totalSpent = orders.reduce((sum, o) => sum + o.totalAmount, 0);
        return {
            ...user,
            totalSpent
        };
    }));

    return NextResponse.json(customersWithStats);
  } catch (error) {
    console.error("Error fetching customers:", error);
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 });
  }
}
