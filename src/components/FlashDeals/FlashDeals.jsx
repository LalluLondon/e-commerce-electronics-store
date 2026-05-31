"use client";

import React, { useState, useEffect } from "react";
import { Zap } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./FlashDeals.module.css";

const FlashDeals = ({ products }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds -= 1;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes -= 1;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours -= 1;
            }
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (num) => num.toString().padStart(2, '0');

  return (
    <div className={styles.flashContainer}>
      <div className={styles.headerArea}>
        <div className={styles.titleArea}>
          <h2 className={styles.title}>
            <Zap size={24} fill="currentColor" /> Flash Deals
          </h2>
          <div className={styles.timer}>
            <span className={styles.timeBox}>{format(timeLeft.hours)}</span>
            <span className={styles.colon}>:</span>
            <span className={styles.timeBox}>{format(timeLeft.minutes)}</span>
            <span className={styles.colon}>:</span>
            <span className={styles.timeBox}>{format(timeLeft.seconds)}</span>
          </div>
        </div>
      </div>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={{ ...product, isFlashDeal: true }} />
        ))}
      </div>
    </div>
  );
};

export default FlashDeals;
