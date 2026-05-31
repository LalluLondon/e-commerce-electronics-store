import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(request) {
  try {
    const { code, cartId } = await request.json();
    
    if (!code || !cartId) {
      return NextResponse.json({ error: "Coupon code and cart ID are required" }, { status: 400 });
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() }
    });

    if (!coupon) {
      return NextResponse.json({ error: "Invalid coupon code" }, { status: 404 });
    }

    if (!coupon.isActive) {
      return NextResponse.json({ error: "This coupon is no longer active" }, { status: 400 });
    }

    if (new Date(coupon.expiryDate) < new Date()) {
      return NextResponse.json({ error: "This coupon has expired" }, { status: 400 });
    }

    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return NextResponse.json({ error: "This coupon has reached its usage limit" }, { status: 400 });
    }

    // Apply the coupon to the cart
    const updatedCart = await prisma.cart.update({
      where: { id: cartId },
      data: { couponId: coupon.id },
      include: { items: { include: { product: true } } }
    });

    return NextResponse.json({ 
      success: true, 
      cart: updatedCart,
      coupon: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue
      }
    }, { status: 200 });

  } catch (error) {
    console.error("Coupon Apply Error:", error);
    return NextResponse.json({ error: "Failed to apply coupon" }, { status: 500 });
  }
}
