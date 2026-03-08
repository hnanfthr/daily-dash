"use client";

import { useEffect, useState } from "react";
import styles from "../dashboard.module.css";
// We will use standard emojis or Lucide icons for shortcuts

export default function QuickAccessWidget() {
  const shortcuts = [
    { name: "GitHub", url: "https://github.com/", icon: "🐙", color: "#333" },
    { name: "Google Colab", url: "https://colab.research.google.com/", icon: "🪐", color: "#f9ab00" },
    { name: "LinkedIn", url: "https://linkedin.com/", icon: "💼", color: "#0077b5" }
  ];

  return (
    <div className={`${styles.card} ${styles.quickAccessWidget}`} style={{ padding: "1.5rem" }}>
      <div className={styles.cardHeader} style={{ marginBottom: "1rem" }}>
        <h2 className={styles.cardTitle}>
          <span className={styles.cardTitleIcon}>🚀</span> Quick Access
        </h2>
      </div>
      
      <div style={{ display: "flex", gap: "1rem", overflowX: "auto", paddingBottom: "0.5rem" }}>
        {shortcuts.map((s, idx) => (
          <a 
            key={idx}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              padding: "1rem",
              borderRadius: "16px",
              textDecoration: "none",
              color: "var(--text-primary)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
              e.currentTarget.style.borderColor = s.color;
              e.currentTarget.style.boxShadow = `0 8px 16px ${s.color}20`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span style={{ fontSize: "2rem" }}>{s.icon}</span>
            <span style={{ fontSize: "0.85rem", fontWeight: "600", whiteSpace: "nowrap" }}>{s.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
