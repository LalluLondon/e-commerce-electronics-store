import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const product = await prisma.product.findUnique({
      where: { id: resolvedParams.id },
      include: {
        category: true,
        brand: true,
        inventory: true,
      },
    });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const resolvedParams = await params;
    const data = await request.json();
    
    // Extract fields that need special handling, and strip out relation objects that shouldn't be updated directly
    const { 
      sku, stockQuantity, categoryId, brandId, price, salePrice, saleStart, saleEnd,
      id, category, brand, inventory, reviews, createdAt, updatedAt, ...productData 
    } = data;

    const updateData = {
      ...productData,
    };

    if (price !== undefined && price !== null) updateData.price = parseFloat(price);
    if (salePrice !== undefined) updateData.salePrice = salePrice ? parseFloat(salePrice) : null;
    if (saleStart !== undefined) updateData.saleStart = saleStart ? new Date(saleStart) : null;
    if (saleEnd !== undefined) updateData.saleEnd = saleEnd ? new Date(saleEnd) : null;

    if (categoryId) updateData.category = { connect: { id: categoryId } };
    if (brandId) updateData.brand = { connect: { id: brandId } };

    if (sku !== undefined || stockQuantity !== undefined) {
      updateData.inventory = {
        update: {
          ...(sku !== undefined && { sku }),
          ...(stockQuantity !== undefined && { quantity: parseInt(stockQuantity) }),
        },
      };
    }

    const product = await prisma.product.update({
      where: { id: resolvedParams.id },
      data: updateData,
      include: {
        category: true,
        brand: true,
        inventory: true,
      },
    });
    
    // Invalidate the cache for the entire storefront so changes are visible instantly
    revalidatePath('/', 'layout');
    
    return NextResponse.json(product);
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const resolvedParams = await params;
    await prisma.product.delete({
      where: { id: resolvedParams.id },
    });
    
    revalidatePath('/', 'layout');
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
