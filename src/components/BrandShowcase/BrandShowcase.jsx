import React from "react";
import Link from "next/link";
import styles from "./BrandShowcase.module.css";

const brands = [
  "Apple", "Samsung", "Sony", "LG", "Dyson", "Dell", "HP", "Asus"
];

const BrandShowcase = () => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Top Brands</h2>
      <div className={styles.grid}>
        {brands.map((brand, index) => (
          <Link href={`/brand/${brand.toLowerCase()}`} key={index} className={styles.brandCard}>
            {brand}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default BrandShowcase;
