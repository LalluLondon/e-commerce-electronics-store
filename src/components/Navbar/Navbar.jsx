"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, User, Heart, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);
  
  const { cart, getCartCount, openMiniCart } = useCartStore();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const fetchSearch = async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data);
        setShowDropdown(true);
      } catch (err) {
        console.error("Search failed", err);
      }
    };

    const debounce = setTimeout(fetchSearch, 300);
    return () => clearTimeout(debounce);
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowDropdown(false);
      router.push(`/products?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <nav className={styles.navbarContainer}>
      <div className={styles.topBar}>
        <div className={styles.mobileMenu}>
          <Menu className={styles.menuIcon} size={24} />
        </div>

        <Link href="/" className={styles.logo}>
          Tech<span>Bite</span>
        </Link>

        <div className={styles.searchWrapper} ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
            <Search className={styles.searchIcon} size={18} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search for Mobile Phones, Laptops, TVs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => { if (results.length > 0) setShowDropdown(true); }}
              suppressHydrationWarning
            />
            {query && (
              <button type="button" className={styles.clearBtn} onClick={() => setQuery("")}>
                <X size={16} />
              </button>
            )}
          </form>

          {showDropdown && results.length > 0 && (
            <div className={styles.searchDropdown}>
              {results.map((item) => (
                <Link 
                  key={item.id} 
                  href={`/product/${item.slug}`} 
                  className={styles.dropdownItem}
                  onClick={() => setShowDropdown(false)}
                >
                  <img src={item.images?.[0]} alt={item.title} className={styles.dropdownImg} />
                  <div className={styles.dropdownInfo}>
                    <span className={styles.dropdownTitle}>{item.title}</span>
                    <span className={styles.dropdownPrice}>₹{(item.salePrice || item.price).toLocaleString()}</span>
                  </div>
                </Link>
              ))}
              <Link 
                href={`/products?q=${encodeURIComponent(query)}`} 
                className={styles.viewAllResults}
                onClick={() => setShowDropdown(false)}
              >
                View all results for "{query}"
              </Link>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <Link href="/account" className={styles.actionButton}>
            <div className={styles.iconWrapper}>
              <User size={22} />
            </div>
            <span>Sign In</span>
          </Link>
          <Link href="/wishlist" className={styles.actionButton}>
            <div className={styles.iconWrapper}>
              <Heart size={22} />
              <span className={styles.badge}>0</span>
            </div>
            <span>Wishlist</span>
          </Link>
          <button className={styles.actionButton} onClick={openMiniCart} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }} suppressHydrationWarning>
            <div className={styles.iconWrapper}>
              <ShoppingCart size={22} />
              <span className={styles.badge}>{getCartCount()}</span>
            </div>
            <span>Cart</span>
          </button>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.navLinks}>
          <Link href="/category/mobile-phones" className={styles.navLink}>
            Mobile Phones
          </Link>
          <Link href="/category/laptops" className={styles.navLink}>
            Laptops
          </Link>
          <Link href="/category/air-conditioners" className={styles.navLink}>
            Air Conditioners
          </Link>
          <Link href="/category/air-coolers" className={styles.navLink}>
            Air Coolers
          </Link>
          <Link href="/category/smart-tvs" className={styles.navLink}>
            Smart TVs
          </Link>
          <Link href="/category/accessories" className={styles.navLink}>
            Accessories
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
