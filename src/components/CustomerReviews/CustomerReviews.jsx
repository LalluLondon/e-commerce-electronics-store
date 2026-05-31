import React from "react";
import { Star } from "lucide-react";
import styles from "./CustomerReviews.module.css";

const reviews = [
  { id: 1, name: "Alex Johnson", product: "MacBook Pro M3", comment: "Absolutely incredible machine. The battery life is unlike anything I've ever seen on a laptop.", rating: 5 },
  { id: 2, name: "Sarah Williams", product: "Samsung Galaxy S24 Ultra", comment: "The camera system is top tier. Love the AI features, it makes photo editing a breeze.", rating: 5 },
  { id: 3, name: "Michael Chen", product: "Sony WH-1000XM5", comment: "Best noise cancellation on the market. Very comfortable for long flights.", rating: 4 },
];

const CustomerReviews = () => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>What Our Customers Say</h2>
      <div className={styles.grid}>
        {reviews.map(review => (
          <div key={review.id} className={styles.reviewCard}>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} />
              ))}
            </div>
            <p className={styles.comment}>"{review.comment}"</p>
            <div className={styles.author}>
              {review.name} <span>Verified Buyer</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;
