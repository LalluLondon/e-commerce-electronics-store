import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h4>Shop Electronics</h4>
          <ul>
            <li><Link href="/category/mobile-phones">Mobile Phones</Link></li>
            <li><Link href="/category/laptops">Laptops</Link></li>
            <li><Link href="/category/air-conditioners">Air Conditioners</Link></li>
            <li><Link href="/category/tvs">Smart TVs</Link></li>
            <li><Link href="/category/accessories">Accessories</Link></li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h4>Customer Service</h4>
          <ul>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/track-order">Track Your Order</Link></li>
            <li><Link href="/returns">Returns Policy</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h4>About TechBite</h4>
          <ul>
            <li><Link href="/about">Our Story</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/press">Press</Link></li>
            <li><Link href="/sustainability">Sustainability</Link></li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h4>Account</h4>
          <ul>
            <li><Link href="/account">Manage Account</Link></li>
            <li><Link href="/orders">Order History</Link></li>
            <li><Link href="/wishlist">Wishlist</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} TechBite Inc. All rights reserved.</p>
        <div className={styles.legalLinks}>
          <Link href="/privacy" style={{ marginRight: '16px' }}>Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
