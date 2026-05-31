import React from "react";
import Link from "next/link";
import prisma from "@/lib/prisma";
import styles from "./FeaturedComparisons.module.css";

const FeaturedComparisons = async () => {
  // Fetch real products from DB to create comparison cards
  const slugs = [
    "apple-iphone-16-pro-max", "samsung-galaxy-s25-ultra",
    "oneplus-13", "iqoo-13",
    "apple-macbook-air-m4", "dell-xps-13"
  ];

  const products = await prisma.product.findMany({
    where: { slug: { in: slugs } }
  });

  const getProduct = (slug) => products.find(p => p.slug === slug);

  const pairs = [
    { p1: getProduct("apple-iphone-16-pro-max"), p2: getProduct("samsung-galaxy-s25-ultra") },
    { p1: getProduct("oneplus-13"), p2: getProduct("iqoo-13") },
    { p1: getProduct("apple-macbook-air-m4"), p2: getProduct("dell-xps-13") }
  ].filter(pair => pair.p1 && pair.p2);

  if (pairs.length === 0) return null;

  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Compare Top Devices</h2>
      <div className={styles.grid}>
        {pairs.map((comp, idx) => (
          <div key={idx} className={styles.comparisonCard}>
            <div className={styles.vsHeader}>
              <span className={styles.deviceName}>{comp.p1.title}</span>
              <span className={styles.vsBadge}>VS</span>
              <span className={styles.deviceName}>{comp.p2.title}</span>
            </div>
            <div className={styles.imageRow}>
              <div className={styles.mockImage} style={{background: 'none'}}>
                <img src={comp.p1.images[0]} alt={comp.p1.title} style={{maxWidth:'100%', maxHeight:'100%', objectFit:'contain'}} />
              </div>
              <div className={styles.mockImage} style={{background: 'none'}}>
                <img src={comp.p2.images[0]} alt={comp.p2.title} style={{maxWidth:'100%', maxHeight:'100%', objectFit:'contain'}} />
              </div>
            </div>
            <Link href={`/compare?p1=${comp.p1.slug}&p2=${comp.p2.slug}`} className={styles.cta}>
              View Full Comparison
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedComparisons;
