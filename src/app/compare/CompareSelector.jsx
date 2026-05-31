"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import styles from "./compare.module.css";

export default function CompareSelector({ currentProductSlug }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/products`);
        const allProducts = await res.json();
        
        // Filter by query and exclude the currently selected product
        const filtered = allProducts.filter(p => 
          p.title.toLowerCase().includes(query.toLowerCase()) && 
          p.slug !== currentProductSlug
        );
        setResults(filtered.slice(0, 5));
      } catch (err) {
        console.error("Failed to search products", err);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchProducts, 300);
    return () => clearTimeout(debounce);
  }, [query, currentProductSlug]);

  const handleSelect = (slug) => {
    router.push(`/compare?p1=${currentProductSlug}&p2=${slug}`);
  };

  return (
    <div className={styles.selectorContainer}>
      <h3>Select a product to compare</h3>
      
      <div className={styles.searchBox}>
        <Search size={18} className={styles.searchIcon} />
        <input 
          type="text" 
          placeholder="Search for a product..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={styles.searchInput}
        />
        {query && (
          <button className={styles.clearBtn} onClick={() => setQuery("")}>
            <X size={16} />
          </button>
        )}
      </div>

      {loading && <p className={styles.loadingText}>Searching...</p>}

      {!loading && results.length > 0 && (
        <ul className={styles.resultsList}>
          {results.map(product => (
            <li key={product.id} className={styles.resultItem} onClick={() => handleSelect(product.slug)}>
              <img src={product.images?.[0]} alt={product.title} className={styles.resultImg} />
              <div className={styles.resultInfo}>
                <span className={styles.resultTitle}>{product.title}</span>
                <span className={styles.resultPrice}>₹{(product.salePrice || product.price).toLocaleString()}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      
      {!loading && query.length >= 2 && results.length === 0 && (
        <p className={styles.noResults}>No matching products found.</p>
      )}
    </div>
  );
}
