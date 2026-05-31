"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  CreditCard, 
  Settings, 
  LogOut 
} from "lucide-react";
import styles from "./account.module.css";

const navItems = [
  { href: "/account/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/account/orders", label: "My Orders", icon: ShoppingBag },
  { href: "/account/wishlist", label: "My Wishlist", icon: Heart },
  { href: "/account/addresses", label: "Saved Addresses", icon: MapPin },
  { href: "/account/payment-methods", label: "Payment Methods", icon: CreditCard },
  { href: "/account/settings", label: "Account Settings", icon: Settings },
];

export default function AccountLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  // We don't want to show the sidebar on auth pages
  const isAuthPage = pathname.includes("/login") || 
                     pathname.includes("/register") || 
                     pathname.includes("/forgot-password") || 
                     pathname.includes("/verify-otp");

  if (isAuthPage) {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/account/login");
    router.refresh(); // force a refresh to re-evaluate server components
  };

  return (
    <div className={styles.layoutWrapper}>
      <div className={styles.container}>
        
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.userProfile}>
            <div className={styles.avatar}>U</div>
            <div className={styles.userInfo}>
              <h3>My Account</h3>
              <p>Welcome back</p>
            </div>
          </div>

          <ul className={styles.navList}>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <li key={item.href} className={`${styles.navItem} ${isActive ? styles.activeNav : ""}`}>
                  <Link href={item.href}>
                    <Icon size={20} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className={styles.navItem}>
              <button onClick={handleLogout}>
                <LogOut size={20} />
                Logout
              </button>
            </li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className={styles.mainContent}>
          {children}
        </main>

      </div>
    </div>
  );
}
