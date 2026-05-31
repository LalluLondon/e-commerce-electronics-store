import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(request) {
  try {
    const { customerInfo, address, paymentMethod, paymentDetails, cartId } = await request.json();
    const session = await getSession();

    if (!cartId) {
      return NextResponse.json({ error: "Missing cart details" }, { status: 400 });
    }

    // Basic demo simulation of payment failure if user types "fail" in UPI
    if (paymentMethod === "upi" && paymentDetails?.upiId?.includes("fail")) {
      return NextResponse.json({ error: "Payment failed by bank." }, { status: 400 });
    }

    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // 1. Fetch Cart with Items & Inventory
    const cart = await prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        items: { include: { product: { include: { inventory: true } } } }
      }
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty or not found" }, { status: 400 });
    }

    // 2. Validate Inventory
    for (const item of cart.items) {
      if (!item.product.inventory || item.product.inventory.quantity < item.quantity) {
        return NextResponse.json({ 
          error: `Not enough stock for ${item.product.title}. Only ${item.product.inventory?.quantity || 0} left.` 
        }, { status: 400 });
      }
    }

    // 3. Process calculations
    let subtotal = 0;
    for (const item of cart.items) {
      const price = item.product.salePrice || item.product.price;
      subtotal += price * item.quantity;
    }
    const shipping = subtotal > 100000 ? 0 : 500;
    const totalAmount = subtotal + shipping; // Ignoring discount for simplicity here

    // 4. Handle Address
    let userId = session?.userId;
    
    if (!userId) {
      const existingUser = await prisma.user.findUnique({ where: { email: customerInfo.email } });
      if (existingUser) {
        userId = existingUser.id;
      } else {
        const tempUser = await prisma.user.create({
          data: {
            email: customerInfo.email,
            name: customerInfo.name,
            phone: customerInfo.mobile,
            password: "guest_checkout_no_login"
          }
        });
        userId = tempUser.id;
      }
    }

    const savedAddress = await prisma.address.create({
      data: {
        street: `${address.house}, ${address.street}`,
        city: address.city,
        state: address.state,
        zipCode: address.pincode,
        country: "India",
        userId: userId
      }
    });

    // 5. Generate Order Number
    const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // 6. Transaction for Order Creation & Inventory Deduction
    const result = await prisma.$transaction(async (tx) => {
      
      // Create Order
      const order = await tx.order.create({
        data: {
          orderNumber,
          userId: userId,
          status: "CONFIRMED",
          totalAmount,
          shippingAddressId: savedAddress.id,
          couponId: cart.couponId,
          paymentMethod: paymentMethod,
          paymentStatus: "PAID",
        }
      });

      // Create Payment Record
      await tx.payment.create({
        data: {
          orderId: order.id,
          userId: userId,
          paymentMethod: paymentMethod,
          transactionId: transactionId,
          amount: totalAmount,
          status: "SUCCESS"
        }
      });

      // Create Order Items & Deduct Inventory
      for (const item of cart.items) {
        const price = item.product.salePrice || item.product.price;
        
        await tx.orderItem.create({
          data: {
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
            price: price
          }
        });

        // Deduct inventory
        await tx.inventory.update({
          where: { productId: item.productId },
          data: {
            quantity: { decrement: item.quantity }
          }
        });
      }

      // Clear the Cart
      await tx.cartItem.deleteMany({
        where: { cartId: cart.id }
      });
      
      // Optional: Clear coupon from cart
      await tx.cart.update({
        where: { id: cart.id },
        data: { couponId: null }
      });

      return order;
    });

    return NextResponse.json({ success: true, order: result }, { status: 200 });
  } catch (error) {
    console.error("Checkout Processing Error:", error);
    return NextResponse.json({ error: "Internal Server Error processing checkout" }, { status: 500 });
  }
}
