import React from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductSection.module.css";

const ProductSection = ({ title, link, products, icon, bgColor = "transparent" }) => {
  return (
    <section className={styles.section} style={{ backgroundColor: bgColor }}>
      <SectionHeader title={title} link={link} icon={icon} />
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
