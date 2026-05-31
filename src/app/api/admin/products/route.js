import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        brand: true,
        inventory: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    const { sku, stockQuantity, categoryId, brandId, price, salePrice, ...productData } = data;

    const product = await prisma.product.create({
      data: {
        ...productData,
        price: parseFloat(price),
        salePrice: salePrice ? parseFloat(salePrice) : null,
        category: { connect: { id: categoryId } },
        brand: { connect: { id: brandId } },
        inventory: {
          create: {
            sku: sku,
            quantity: parseInt(stockQuantity),
          },
        },
      },
      include: {
        category: true,
        brand: true,
        inventory: true,
      },
    });
    return NextResponse.json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
