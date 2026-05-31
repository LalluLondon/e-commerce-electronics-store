import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./CategoryNav.module.css";

const categories = [
  { 
    name: "Mobile Phones", 
    slug: "mobile-phones", 
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800",
    tagline: "Discover the latest flagship devices",
    count: "120+ Products",
    badge: "Trending",
    layoutSize: "large"
  },
  { 
    name: "Laptops", 
    slug: "laptops", 
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800",
    tagline: "Powerful machines for work and gaming",
    count: "85+ Products",
    badge: "Featured",
    layoutSize: "large"
  },
  { 
    name: "Air Conditioners", 
    slug: "air-conditioners", 
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800",
    tagline: "Smart cooling for every season",
    count: "40+ Products",
    layoutSize: "medium"
  },
  { 
    name: "Air Coolers", 
    slug: "air-coolers", 
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=800",
    tagline: "Efficient cooling solutions",
    count: "35+ Products",
    layoutSize: "medium"
  },
  { 
    name: "Smart TVs", 
    slug: "smart-tvs", 
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800",
    tagline: "Cinematic experience",
    count: "60+ Products",
    layoutSize: "small"
  },
  { 
    name: "Accessories", 
    slug: "accessories", 
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=800",
    tagline: "Essential add-ons",
    count: "300+ Products",
    layoutSize: "small"
  },
];

const CategoryNav = () => {
  return (
    <section className={styles.categoryContainer}>
      <div className={styles.header}>
        <h2 className={styles.title}>Explore Collections</h2>
        <p className={styles.subtitle}>Curated technology for your modern lifestyle.</p>
      </div>
      
      <div className={styles.bentoGrid}>
        {categories.map((cat) => (
          <Link 
            key={cat.slug} 
            href={`/category/${cat.slug}`} 
            className={`${styles.categoryCard} ${styles[cat.layoutSize]}`}
          >
            <div className={styles.imageWrapper}>
              <img src={cat.image} alt={cat.name} className={styles.catImage} />
              <div className={styles.overlay}></div>
            </div>
            
            {cat.badge && (
              <div className={styles.badge}>{cat.badge}</div>
            )}
            
            <div className={styles.cardContent}>
              <div className={styles.textContent}>
                <h3 className={styles.categoryName}>{cat.name}</h3>
                <p className={styles.tagline}>{cat.tagline}</p>
                <div className={styles.productCount}>{cat.count}</div>
              </div>
              
              <div className={styles.exploreBtn}>
                <ArrowUpRight size={24} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryNav;
