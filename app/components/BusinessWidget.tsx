"use client";

import styles from "../dashboard.module.css";

export default function BusinessWidget() {
  const projects = [
    { name: "F.M.S", stack: "Next.js + Prisma", progress: 90, status: "Testing" },
    { name: "Lunearte", stack: "React + Tailwind", progress: 40, status: "Development" },
    { name: "Personal Portfolio", stack: "Three.js", progress: 15, status: "UI Design" },
  ];

  return (
    <div className={`${styles.card} ${styles.businessWidget}`} style={{ padding: "1.5rem" }}>
      <div className={styles.cardHeader} style={{ marginBottom: "1rem" }}>
        <h2 className={styles.cardTitle}>
          <span className={styles.cardTitleIcon}>💼</span> Freelance & Business
        </h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "2rem" }}>
        <div style={{ background: "rgba(0,0,0,0.3)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Active Projects</span>
          <div style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--accent-color)" }}>{projects.length}</div>
        </div>
        <div style={{ background: "rgba(0,0,0,0.3)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Pending Invoice</span>
          <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "var(--success-color)", letterSpacing: "-0.5px" }}>2</div>
        </div>
      </div>

      <h3 style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>Client Project Status</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {projects.map((proj, idx) => (
          <div key={idx} style={{ background: "rgba(255,255,255,0.02)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.8rem" }}>
              <div>
                <strong style={{ fontSize: "1rem", display: "block" }}>{proj.name}</strong>
                <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{proj.stack}</span>
              </div>
              <span style={{ 
                fontSize: "0.75rem", padding: "0.2rem 0.6rem", borderRadius: "8px", fontWeight: "600",
                background: proj.progress > 80 ? "rgba(16, 185, 129, 0.15)" : "rgba(139, 92, 246, 0.15)",
                color: proj.progress > 80 ? "var(--success-color)" : "var(--accent-color)"
               }}>
                {proj.status}
              </span>
            </div>
            
            <div style={{ height: "6px", width: "100%", background: "rgba(255,255,255,0.1)", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ 
                height: "100%", width: `${proj.progress}%`, 
                background: proj.progress > 80 ? "var(--success-color)" : "var(--accent-gradient)", 
                transition: "width 1s ease"
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
