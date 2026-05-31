"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./products.module.css";

export default function SortDropdown({ totalResults }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    setSort(searchParams.get("sort") || "newest");
  }, [searchParams]);

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSort(value);
    
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className={styles.sortContainer}>
      <span className={styles.resultCount}>Showing {totalResults} results</span>
      
      <div className={styles.sortControls}>
        <label htmlFor="sort">Sort by:</label>
        <select 
          id="sort" 
          value={sort} 
          onChange={handleSortChange}
          className={styles.sortSelect}
        >
          <option value="newest">Newest First</option>
          <option value="popularity">Popularity</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}
