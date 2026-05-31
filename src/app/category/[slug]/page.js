import React from "react";
import prisma from "@/lib/prisma";
import ProductCard from "@/components/ProductCard/ProductCard";
import { notFound } from "next/navigation";
import styles from "../../products/products.module.css";

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const category = await prisma.category.findUnique({
    where: { slug }
  });

  if (!category) return notFound();

  const products = await prisma.product.findMany({
    where: { 
      categoryId: category.id,
      isPublished: true 
    },
    include: { category: true }
  });

  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
        <div className={styles.grid}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
          {products.length === 0 && <p>No products found in this category.</p>}
        </div>
      </div>
    </div>
  );
}
