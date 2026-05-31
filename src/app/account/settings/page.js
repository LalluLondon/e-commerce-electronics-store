import React from "react";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import styles from "../login/login.module.css"; // Reuse some form styles

export const metadata = {
  title: 'Account Settings | TechBite',
};

export default async function SettingsPage() {
  const session = await getSession();
  
  if (!session || !session.userId) {
    return <div>Please log in.</div>;
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId }
  });

  return (
    <div>
      <div style={{ marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid #f1f5f9" }}>
        <h1 style={{ fontSize: "1.5rem", color: "#0f172a", margin: 0 }}>Account Settings</h1>
      </div>

      <div style={{ maxWidth: "600px" }}>
        <form className={styles.authForm}>
          
          <h3 style={{ margin: "0 0 1rem 0", color: "#0f172a" }}>Profile Information</h3>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className={styles.inputGroup}>
              <label>Full Name</label>
              <input type="text" defaultValue={user?.name || ""} />
            </div>
            <div className={styles.inputGroup}>
              <label>Phone Number</label>
              <input type="tel" defaultValue={user?.phone || ""} placeholder="e.g. +91 9876543210" />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input type="email" defaultValue={user?.email || ""} readOnly style={{ background: "#f8fafc", color: "#64748b" }} />
            <span style={{ fontSize: "0.75rem", color: "#64748b" }}>Email address cannot be changed directly.</span>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #f1f5f9", margin: "2rem 0" }} />

          <h3 style={{ margin: "0 0 1rem 0", color: "#0f172a" }}>Password Change</h3>

          <div className={styles.inputGroup}>
            <label>Current Password</label>
            <input type="password" />
          </div>

          <div className={styles.inputGroup}>
            <label>New Password</label>
            <input type="password" />
          </div>

          <div className={styles.inputGroup}>
            <label>Confirm New Password</label>
            <input type="password" />
          </div>

          <button type="button" className={styles.submitBtn} style={{ width: "fit-content", marginTop: "2rem", padding: "0.75rem 2rem" }}>
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
