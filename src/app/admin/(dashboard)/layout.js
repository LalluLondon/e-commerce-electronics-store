"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Package, Tag, Layers, ShoppingCart, Users,
  Star, Ticket, GitCompareArrows, Truck, Image, Settings,
  LogOut, Menu, X, DollarSign, BarChart3, Bell
} from "lucide-react";
import styles from "../admin.module.css";

const navSections = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
    ],
  },
  {
    label: "Catalog",
    items: [
      { title: "Products", href: "/admin/products", icon: Package },
      { title: "Categories", href: "/admin/categories", icon: Layers },
      { title: "Brands", href: "/admin/brands", icon: Tag },
      { title: "Pricing", href: "/admin/pricing", icon: DollarSign },
      { title: "Inventory", href: "/admin/inventory", icon: BarChart3 },
    ],
  },
  {
    label: "Sales",
    items: [
      { title: "Orders", href: "/admin/orders", icon: ShoppingCart },
      { title: "Payments", href: "/admin/payments", icon: DollarSign },
      { title: "Customers", href: "/admin/customers", icon: Users },
      { title: "Coupons", href: "/admin/coupons", icon: Ticket },
    ],
  },
  {
    label: "Content",
    items: [
      { title: "Reviews", href: "/admin/reviews", icon: Star },
      { title: "Comparisons", href: "/admin/comparisons", icon: GitCompareArrows },
      { title: "Banners", href: "/admin/banners", icon: Image },
    ],
  },
  {
    label: "Shipping",
    items: [
      { title: "Delivery", href: "/admin/delivery", icon: Truck },
    ],
  },
];

export default function AdminDashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const isActive = (href) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  const currentTitle = (() => {
    for (const section of navSections) {
      for (const item of section.items) {
        if (isActive(item.href)) return item.title;
      }
    }
    return "Dashboard";
  })();

  return (
    <div className={styles.adminLayout}>
      {/* Overlay for mobile */}
      <div
        className={`${styles.overlay} ${sidebarOpen ? styles.open : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ""}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarLogo}>
            Tech<span>Bite</span>
          </div>
          <div className={styles.sidebarSub}>Admin Panel</div>
        </div>

        <nav className={styles.sidebarNav}>
          {navSections.map((section) => (
            <div key={section.label} className={styles.navGroup}>
              <div className={styles.navGroupLabel}>{section.label}</div>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${styles.navItem} ${isActive(item.href) ? styles.active : ""}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon size={18} className={styles.navItemIcon} />
                    {item.title}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <header className={styles.topBar}>
          <div className={styles.topBarLeft}>
            <button
              className={styles.hamburger}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <h1 className={styles.pageTitle}>{currentTitle}</h1>
          </div>
          <div className={styles.topBarRight}>
            <button style={{ color: "#86868b", background: "none", border: "none", cursor: "pointer" }}>
              <Bell size={20} />
            </button>
            <div className={styles.adminAvatar}>A</div>
            <span className={styles.adminName}>Admin</span>
          </div>
        </header>

        <div className={styles.pageContent}>
          {children}
        </div>
      </div>
    </div>
  );
}
