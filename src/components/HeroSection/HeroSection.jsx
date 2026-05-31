"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import styles from "./HeroSection.module.css";

const HeroSection = ({ banners = [] }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (banners.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (banners.length === 0) return null;

  return (
    <section className={styles.heroContainer}>
      <div 
        className={styles.slidesWrapper} 
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((slide) => (
          <div key={slide.id} className={styles.slide} style={{ background: "radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%)" }}>
            <div className={styles.textContent}>
              {slide.subtitle && <div className={styles.badge}>{slide.subtitle}</div>}
              <h1 className={styles.title}>{slide.title}</h1>
              {slide.description && <p className={styles.description}>{slide.description}</p>}
              <Link href={slide.link || "#"} className={styles.ctaButton}>
                {slide.buttonText || "Shop Now"} <ArrowRight size={20} />
              </Link>
            </div>
            <div className={styles.imageContent}>
              <div className={styles.imageGlow}></div>
              <div className={styles.mockImage}>
                {slide.image ? <img src={slide.image} alt={slide.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ImageIcon size={64} color="#333336" />}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className={styles.controls}>
        {banners.map((_, idx) => (
          <button 
            key={idx}
            className={`${styles.dot} ${idx === current ? styles.active : ""}`}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;

