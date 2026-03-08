"use client";

import styles from "../dashboard.module.css";

export default function BasketballWidget() {
  const teamStats = {
    team: "East Jaktim Ballers",
    wins: 12,
    losses: 4,
    streak: "W3"
  };

  const schedule = [
    { day: "Selasa", time: "19:00", type: "Coaching / Drills", location: "GOR Jaktim" },
    { day: "Jumat", time: "20:00", type: "Scrimmage", location: "Lapangan GBK" }
  ];

  return (
    <div className={`${styles.card} ${styles.basketballWidget}`} style={{ padding: "1.5rem" }}>
      <div className={styles.cardHeader} style={{ marginBottom: "1rem" }}>
        <h2 className={styles.cardTitle}>
          <span className={styles.cardTitleIcon}>🏀</span> Basketball Stats
        </h2>
      </div>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
        <div style={{ flex: 1, background: "rgba(0,0,0,0.3)", padding: "1rem", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)", textAlign: "center" }}>
          <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Record (W-L)</div>
          <div style={{ fontSize: "2rem", fontWeight: "900", letterSpacing: "-1px" }}>
            <span style={{ color: "var(--success-color)" }}>{teamStats.wins}</span>
            <span style={{ color: "var(--text-secondary)", margin: "0 5px" }}>-</span>
            <span style={{ color: "var(--danger-color)" }}>{teamStats.losses}</span>
          </div>
        </div>
        <div style={{ flex: 1, background: "rgba(0,0,0,0.3)", padding: "1rem", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Streak</div>
          <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#f9ab00" }}>{teamStats.streak}🔥</div>
        </div>
      </div>

      <h3 style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>Weekly Coaching & Practice</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
        {schedule.map((session, idx) => (
          <div key={idx} style={{ background: "rgba(255,255,255,0.03)", padding: "0.8rem 1.2rem", borderRadius: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: "700", fontSize: "0.95rem" }}>{session.type}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{session.location}</div>
            </div>
            <div style={{ textAlign: "right", background: "rgba(139, 92, 246, 0.15)", padding: "0.4rem 0.8rem", borderRadius: "8px", border: "1px solid rgba(139, 92, 246, 0.3)" }}>
              <div style={{ color: "var(--accent-color)", fontWeight: "bold", fontSize: "0.85rem" }}>{session.day}</div>
              <div style={{ color: "white", fontSize: "0.8rem" }}>{session.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
