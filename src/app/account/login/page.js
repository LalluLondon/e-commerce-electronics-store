"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./login.module.css";

export default function LoginRegisterPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({ name: "", email: "", password: "" });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        router.push(data.redirect || "/account/dashboard");
      } else {
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        // Redirect to OTP verification step in a real app, or dashboard here.
        // The prompt asks for OTP verification, let's route to verify-otp
        router.push("/account/verify-otp");
      } else {
        setError(data.error || "Registration failed");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.authContainer}>
        
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabBtn} ${activeTab === "login" ? styles.activeTab : ""}`}
            onClick={() => { setActiveTab("login"); setError(""); }}
          >
            Login
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === "register" ? styles.activeTab : ""}`}
            onClick={() => { setActiveTab("register"); setError(""); }}
          >
            Register
          </button>
        </div>

        <div className={styles.formContainer}>
          {error && <div className={styles.errorAlert}>{error}</div>}

          {activeTab === "login" ? (
            <form onSubmit={handleLoginSubmit} className={styles.authForm}>
              <div className={styles.inputGroup}>
                <label>Email address *</label>
                <input 
                  type="email" 
                  required 
                  value={loginData.email}
                  onChange={e => setLoginData({...loginData, email: e.target.value})}
                />
              </div>
              
              <div className={styles.inputGroup}>
                <label>Password *</label>
                <input 
                  type="password" 
                  required 
                  value={loginData.password}
                  onChange={e => setLoginData({...loginData, password: e.target.value})}
                />
              </div>

              <div className={styles.forgotPassword}>
                <Link href="/account/forgot-password">Forgot password?</Link>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? "Logging in..." : "Log In"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className={styles.authForm}>
              <div className={styles.inputGroup}>
                <label>Full Name *</label>
                <input 
                  type="text" 
                  required 
                  value={registerData.name}
                  onChange={e => setRegisterData({...registerData, name: e.target.value})}
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Email address *</label>
                <input 
                  type="email" 
                  required 
                  value={registerData.email}
                  onChange={e => setRegisterData({...registerData, email: e.target.value})}
                />
              </div>
              
              <div className={styles.inputGroup}>
                <label>Password *</label>
                <input 
                  type="password" 
                  required 
                  value={registerData.password}
                  onChange={e => setRegisterData({...registerData, password: e.target.value})}
                />
              </div>
              
              <p className={styles.disclaimer}>
                Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our privacy policy.
              </p>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? "Registering..." : "Register"}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
