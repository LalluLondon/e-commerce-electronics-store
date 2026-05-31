"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../login/login.module.css"; 

export default function VerifyOtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e, index) => {
    const val = e.target.value;
    if (isNaN(val)) return;

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    // Auto-focus next input
    if (val && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    
    if (code.length < 4) {
      setError("Please enter the 4-digit code");
      return;
    }

    setLoading(true);
    setError("");
    
    // Mock OTP verification (accept any 4 digits, or specifically 1234)
    setTimeout(() => {
      setLoading(false);
      // For demo, we'll just accept anything and redirect to dashboard
      // Note: In real life we'd verify with the backend
      router.push("/account/dashboard");
    }, 1500);
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.authContainer} style={{ padding: "2.5rem" }}>
        
        <h2 style={{ marginBottom: "1rem", color: "#0f172a" }}>Verify Email</h2>
        <p style={{ color: "#64748b", marginBottom: "2rem", lineHeight: 1.5 }}>
          We've sent a 4-digit code to your email. Enter it below to verify your account. (For demo purposes, enter any 4 digits like 1234).
        </p>

        {error && <div className={styles.errorAlert}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.authForm}>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginBottom: "1rem" }}>
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                style={{
                  width: "50px",
                  height: "60px",
                  fontSize: "1.5rem",
                  textAlign: "center",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  outline: "none"
                }}
              />
            ))}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

      </div>
    </div>
  );
}
