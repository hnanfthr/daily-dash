"use capstone";

import styles from "../dashboard.module.css";

export default function AcademicWidget() {
  const deadlines = [
    { title: "Proposal Metpen", date: "Besok, 23:59", priority: "High" },
    { title: "Tugas Jarkom Lab", date: "Jumat, 15:00", priority: "Medium" },
    { title: "Presentasi AI", date: "Senin, 08:00", priority: "High" }
  ];

  const capstoneProgress = 65; // hardcoded for now until dynamic

  return (
    <div className={`${styles.card} ${styles.academicWidget}`} style={{ padding: "1.5rem" }}>
      <div className={styles.cardHeader} style={{ marginBottom: "1.5rem" }}>
        <h2 className={styles.cardTitle}>
          <span className={styles.cardTitleIcon}>🎓</span> Semester 6
        </h2>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>Deadline Countdown</h3>
        <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          {deadlines.map((task, idx) => (
            <li key={idx} style={{ 
              display: "flex", justifyContent: "space-between", alignItems: "center", 
              background: "rgba(0,0,0,0.2)", padding: "0.8rem 1rem", borderRadius: "10px",
              borderLeft: `4px solid ${task.priority === "High" ? "var(--danger-color)" : "#f9ab00"}`
            }}>
              <div>
                <strong style={{ display: "block", fontSize: "0.95rem" }}>{task.title}</strong>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{task.date}</span>
              </div>
              <span style={{ 
                fontSize: "0.75rem", padding: "0.2rem 0.5rem", borderRadius: "20px",
                background: task.priority === "High" ? "rgba(239, 68, 68, 0.1)" : "rgba(249, 171, 0, 0.1)",
                color: task.priority === "High" ? "var(--danger-color)" : "#f9ab00"
              }}>
                {task.priority}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <h3 style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>Capstone: Hassans.keuken</h3>
          <span style={{ fontSize: "0.85rem", fontWeight: "bold", color: "var(--accent-color)" }}>{capstoneProgress}%</span>
        </div>
        <div style={{ height: "10px", width: "100%", background: "rgba(255,255,255,0.1)", borderRadius: "10px", overflow: "hidden" }}>
          <div style={{ 
            height: "100%", width: `${capstoneProgress}%`, 
            background: "var(--accent-gradient)", 
            transition: "width 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
            boxShadow: "0 0 10px rgba(139, 92, 246, 0.5)"
          }} />
        </div>
      </div>
    </div>
  );
}
