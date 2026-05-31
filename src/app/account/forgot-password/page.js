"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "../login/login.module.css"; // Reuse login styles

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Mocking an API call
    setTimeout(() => {
      setLoading(false);
      // In a real app, send an email. For demo, we just redirect to OTP.
      router.push("/account/verify-otp?action=reset");
    }, 1500);
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.authContainer} style={{ padding: "2.5rem" }}>
        
        <h2 style={{ marginBottom: "1rem", color: "#0f172a" }}>Reset Password</h2>
        <p style={{ color: "#64748b", marginBottom: "2rem", lineHeight: 1.5 }}>
          Lost your password? Please enter your email address. You will receive a link or an OTP to create a new password via email.
        </p>

        {message && <div className={styles.errorAlert} style={{ background: "#dcfce7", color: "#166534", borderColor: "#bbf7d0" }}>{message}</div>}

        <form onSubmit={handleSubmit} className={styles.authForm}>
          <div className={styles.inputGroup}>
            <label>Email address *</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Sending..." : "Reset password"}
          </button>
          
          <div style={{ textAlign: "center", marginTop: "1rem" }}>
            <Link href="/account/login" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 500 }}>
              Back to Login
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
}
