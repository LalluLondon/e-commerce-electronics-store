import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const totalProducts = await prisma.product.count();
    const totalCustomers = await prisma.user.count({ where: { role: "USER" } });
    const totalOrders = await prisma.order.count();
    
    // Revenue & Payment Stats logic:
    const payments = await prisma.payment.findMany();
    
    const successfulPayments = payments.filter(p => p.status === "SUCCESS").length;
    const failedPayments = payments.filter(p => p.status === "FAILED").length;
    const pendingPayments = payments.filter(p => p.status === "PENDING").length;
    
    const totalRevenue = payments
      .filter(p => p.status === "SUCCESS")
      .reduce((sum, payment) => sum + payment.amount, 0);

    const outOfStock = await prisma.inventory.count({
      where: { quantity: 0 },
    });
    const lowStock = await prisma.inventory.count({
      where: { quantity: { gt: 0, lte: 10 } }, // Assume 10 is low stock threshold for now
    });

    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true } } },
    });

    return NextResponse.json({
      totalRevenue,
      totalOrders,
      totalProducts,
      totalCustomers,
      inventoryAlerts: { outOfStock, lowStock },
      recentOrders,
      paymentsStats: { successfulPayments, failedPayments, pendingPayments },
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return NextResponse.json({ error: "Failed to fetch dashboard stats" }, { status: 500 });
  }
}
