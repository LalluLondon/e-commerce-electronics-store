"use client";

import React, { useState } from "react";
import styles from "./productDetail.module.css";
import { Image as ImageIcon } from "lucide-react";

export default function ProductGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className={styles.placeholder}>
        <ImageIcon size={100} color="#cbd5e1" />
      </div>
    );
  }

  return (
    <div className={styles.galleryContainer}>
      <div className={styles.mainImageWrapper}>
        <img 
          src={images[activeIndex]} 
          alt={`${title} - view ${activeIndex + 1}`} 
          className={styles.mainImage} 
        />
      </div>
      
      {images.length > 1 && (
        <div className={styles.thumbnailStrip}>
          {images.map((img, idx) => (
            <button 
              key={idx}
              className={`${styles.thumbnailBtn} ${idx === activeIndex ? styles.activeThumb : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1}`}
            >
              <img src={img} alt={`Thumbnail ${idx + 1}`} className={styles.thumbnailImg} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
