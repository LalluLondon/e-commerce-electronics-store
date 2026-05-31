import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { cookies } from "next/headers";
import crypto from "crypto";

// Helper to get or create a session ID for guest carts
async function getCartIdentifier() {
  const session = await getSession();
  const cookieStore = await cookies();
  
  let sessionId = cookieStore.get("cart_session")?.value;
  
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    cookieStore.set("cart_session", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: "/",
    });
  }

  return {
    userId: session?.userId || null,
    sessionId,
  };
}

// Ensure a cart exists for the current user/session and return it
async function getOrCreateCart(userId, sessionId) {
  let cart;

  if (userId) {
    // Check if user has a cart
    cart = await prisma.cart.findUnique({ where: { userId }, include: { items: { include: { product: true } } } });
    
    // Check if there is a guest cart that needs to be merged
    const guestCart = await prisma.cart.findUnique({ where: { sessionId }, include: { items: true } });
    
    if (guestCart && guestCart.userId !== userId) {
      if (cart) {
        // Merge guest items into user cart
        for (const item of guestCart.items) {
          const existingItem = cart.items.find(i => i.productId === item.productId);
          if (existingItem) {
            await prisma.cartItem.update({
              where: { id: existingItem.id },
              data: { quantity: existingItem.quantity + item.quantity }
            });
          } else {
            await prisma.cartItem.update({
              where: { id: item.id },
              data: { cartId: cart.id }
            });
          }
        }
        await prisma.cart.delete({ where: { id: guestCart.id } });
        cart = await prisma.cart.findUnique({ where: { userId }, include: { items: { include: { product: true } } } });
      } else {
        // Adopt guest cart
        cart = await prisma.cart.update({
          where: { id: guestCart.id },
          data: { userId },
          include: { items: { include: { product: true } } }
        });
      }
    }
    
    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId, sessionId },
        include: { items: { include: { product: true } } }
      });
    }
  } else {
    // Guest cart
    cart = await prisma.cart.findUnique({ where: { sessionId }, include: { items: { include: { product: true } } } });
    if (!cart) {
      cart = await prisma.cart.create({
        data: { sessionId },
        include: { items: { include: { product: true } } }
      });
    }
  }

  return cart;
}

export async function GET() {
  try {
    const { userId, sessionId } = await getCartIdentifier();
    const cart = await getOrCreateCart(userId, sessionId);
    return NextResponse.json({ success: true, cart }, { status: 200 });
  } catch (error) {
    console.error("Cart GET Error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { productId, quantity = 1 } = await request.json();
    if (!productId) return NextResponse.json({ error: "Product ID is required" }, { status: 400 });

    const { userId, sessionId } = await getCartIdentifier();
    const cart = await getOrCreateCart(userId, sessionId);

    // Check inventory
    const inventory = await prisma.inventory.findUnique({ where: { productId } });
    if (!inventory || inventory.quantity < quantity) {
      return NextResponse.json({ error: "Not enough stock" }, { status: 400 });
    }

    // Check if item exists in cart
    const existingItem = await prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId }
    });

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (inventory.quantity < newQuantity) {
        return NextResponse.json({ error: "Not enough stock for this quantity" }, { status: 400 });
      }
      
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQuantity }
      });
    } else {
      await prisma.cartItem.create({
        data: { cartId: cart.id, productId, quantity }
      });
    }

    const updatedCart = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: { items: { include: { product: true } } }
    });

    return NextResponse.json({ success: true, cart: updatedCart }, { status: 200 });
  } catch (error) {
    console.error("Cart POST Error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { cartItemId, quantity } = await request.json();
    if (!cartItemId || quantity < 1) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

    const { userId, sessionId } = await getCartIdentifier();
    const cart = await getOrCreateCart(userId, sessionId);

    const item = await prisma.cartItem.findFirst({
      where: { id: cartItemId, cartId: cart.id },
      include: { product: { include: { inventory: true } } }
    });

    if (!item) return NextResponse.json({ error: "Item not found" }, { status: 404 });

    if (item.product.inventory && item.product.inventory.quantity < quantity) {
      return NextResponse.json({ error: "Not enough stock" }, { status: 400 });
    }

    await prisma.cartItem.update({
      where: { id: cartItemId },
      data: { quantity }
    });

    const updatedCart = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: { items: { include: { product: true } } }
    });

    return NextResponse.json({ success: true, cart: updatedCart }, { status: 200 });
  } catch (error) {
    console.error("Cart PUT Error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const url = new URL(request.url);
    const cartItemId = url.searchParams.get("itemId");
    const clearAll = url.searchParams.get("clear");

    const { userId, sessionId } = await getCartIdentifier();
    const cart = await getOrCreateCart(userId, sessionId);

    if (clearAll === "true") {
      await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    } else if (cartItemId) {
      await prisma.cartItem.deleteMany({
        where: { id: cartItemId, cartId: cart.id }
      });
    }

    const updatedCart = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: { items: { include: { product: true } } }
    });

    return NextResponse.json({ success: true, cart: updatedCart }, { status: 200 });
  } catch (error) {
    console.error("Cart DELETE Error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
