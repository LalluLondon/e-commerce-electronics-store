"use client";

import React from "react";
import styles from "./Newsletter.module.css";

const Newsletter = () => {
  return (
    <section className={styles.newsletter}>
      <div className={styles.content}>
        <h2 className={styles.title}>Join our Newsletter</h2>
        <p className={styles.description}>
          Subscribe to get exclusive early access to major electronics drops and flash sales.
        </p>
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className={styles.input} 
            required 
            suppressHydrationWarning
          />
          <button type="submit" className={styles.button} suppressHydrationWarning>Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
