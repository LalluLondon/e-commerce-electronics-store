"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { X, Filter, Star } from "lucide-react";
import styles from "./products.module.css";

export default function FilterSidebar({ categories, brands }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [isOpen, setIsOpen] = useState(false);

  // Local state for filters
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStock, setInStock] = useState(false);
  const [minRating, setMinRating] = useState(0);

  // Initialize state from URL params
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setSelectedCategories(cat.split(","));
    else setSelectedCategories([]);

    const br = searchParams.get("brand");
    if (br) setSelectedBrands(br.split(","));
    else setSelectedBrands([]);

    setMinPrice(searchParams.get("minPrice") || "");
    setMaxPrice(searchParams.get("maxPrice") || "");
    setInStock(searchParams.get("inStock") === "true");
    setMinRating(Number(searchParams.get("rating")) || 0);
  }, [searchParams]);

  const updateUrl = (newParams) => {
    const params = new URLSearchParams(searchParams.toString());
    
    Object.keys(newParams).forEach(key => {
      if (newParams[key] === null || newParams[key] === "" || newParams[key] === false || newParams[key] === 0 || (Array.isArray(newParams[key]) && newParams[key].length === 0)) {
        params.delete(key);
      } else {
        if (Array.isArray(newParams[key])) {
          params.set(key, newParams[key].join(","));
        } else {
          params.set(key, newParams[key]);
        }
      }
    });

    // Reset pagination to page 1 if filtering changes (optional, if we had pagination)
    params.delete("page");

    router.push(`/products?${params.toString()}`);
  };

  const handleCategoryChange = (slug) => {
    let newCats = [...selectedCategories];
    if (newCats.includes(slug)) newCats = newCats.filter(c => c !== slug);
    else newCats.push(slug);
    setSelectedCategories(newCats);
    updateUrl({ category: newCats });
  };

  const handleBrandChange = (slug) => {
    let newBrands = [...selectedBrands];
    if (newBrands.includes(slug)) newBrands = newBrands.filter(b => b !== slug);
    else newBrands.push(slug);
    setSelectedBrands(newBrands);
    updateUrl({ brand: newBrands });
  };

  const handlePriceApply = () => {
    updateUrl({ minPrice, maxPrice });
  };

  const handleStockChange = (e) => {
    setInStock(e.target.checked);
    updateUrl({ inStock: e.target.checked });
  };

  const handleRatingChange = (rating) => {
    const newRating = minRating === rating ? 0 : rating;
    setMinRating(newRating);
    updateUrl({ rating: newRating });
  };

  const clearAll = () => {
    router.push("/products");
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button className={styles.mobileFilterBtn} onClick={() => setIsOpen(true)}>
        <Filter size={18} /> Filters
      </button>

      {/* Overlay for mobile */}
      {isOpen && <div className={styles.filterOverlay} onClick={() => setIsOpen(false)} />}

      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ""}`}>
        <div className={styles.sidebarHeader}>
          <h2>Filters</h2>
          <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.filterSection}>
          <div className={styles.filterTitleRow}>
            <h3>Categories</h3>
            {selectedCategories.length > 0 && <button className={styles.clearLink} onClick={() => updateUrl({category: []})}>Clear</button>}
          </div>
          <div className={styles.checkboxList}>
            {categories.map(cat => (
              <label key={cat.id} className={styles.checkboxLabel}>
                <input 
                  type="checkbox" 
                  checked={selectedCategories.includes(cat.slug) || selectedCategories.includes(cat.id)} // backwards compatibility with old IDs
                  onChange={() => handleCategoryChange(cat.slug)}
                />
                <span className={styles.customCheck}></span>
                {cat.name}
              </label>
            ))}
          </div>
        </div>

        <div className={styles.filterSection}>
          <div className={styles.filterTitleRow}>
            <h3>Brands</h3>
            {selectedBrands.length > 0 && <button className={styles.clearLink} onClick={() => updateUrl({brand: []})}>Clear</button>}
          </div>
          <div className={styles.checkboxList}>
            {brands.map(brand => (
              <label key={brand.id} className={styles.checkboxLabel}>
                <input 
                  type="checkbox" 
                  checked={selectedBrands.includes(brand.slug)}
                  onChange={() => handleBrandChange(brand.slug)}
                />
                <span className={styles.customCheck}></span>
                {brand.name}
              </label>
            ))}
          </div>
        </div>

        <div className={styles.filterSection}>
          <h3>Price Range (₹)</h3>
          <div className={styles.priceInputs}>
            <input 
              type="number" 
              placeholder="Min" 
              value={minPrice} 
              onChange={e => setMinPrice(e.target.value)} 
              className={styles.priceInput}
            />
            <span>-</span>
            <input 
              type="number" 
              placeholder="Max" 
              value={maxPrice} 
              onChange={e => setMaxPrice(e.target.value)} 
              className={styles.priceInput}
            />
            <button className={styles.priceApplyBtn} onClick={handlePriceApply}>Go</button>
          </div>
        </div>

        <div className={styles.filterSection}>
          <h3>Availability</h3>
          <label className={styles.checkboxLabel}>
            <input 
              type="checkbox" 
              checked={inStock}
              onChange={handleStockChange}
            />
            <span className={styles.customCheck}></span>
            In Stock Only
          </label>
        </div>

        <div className={styles.filterSection}>
          <div className={styles.filterTitleRow}>
            <h3>Rating</h3>
            {minRating > 0 && <button className={styles.clearLink} onClick={() => handleRatingChange(0)}>Clear</button>}
          </div>
          <div className={styles.ratingList}>
            {[4, 3, 2, 1].map(rating => (
              <button 
                key={rating} 
                className={`${styles.ratingBtn} ${minRating === rating ? styles.ratingActive : ""}`}
                onClick={() => handleRatingChange(rating)}
              >
                <div className={styles.stars}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < rating ? "#f59e0b" : "none"} color={i < rating ? "#f59e0b" : "#cbd5e1"} />
                  ))}
                </div>
                <span>& Up</span>
              </button>
            ))}
          </div>
        </div>

      </aside>
    </>
  );
}
