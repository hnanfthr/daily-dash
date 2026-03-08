import styles from "../dashboard.module.css";
import { useDashboard, Event } from "../context/DashboardContext";

interface Props {
  onOpenModal: () => void;
}

export default function JadwalMainWidget({ onOpenModal }: Props) {
  const { events, addEvent, deleteEvent } = useDashboard();

  const handleToggleStatus = (ev: Event) => {
    deleteEvent(ev.id);
    addEvent({ ...ev, status: ev.status === "Scheduled" ? "Pending" : "Scheduled" });
  };

  return (
    <div className={`${styles.card} ${styles.jadwalMainWidget}`}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>
          <span className={styles.cardTitleIcon}>🎮</span> Jadwal Main
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", flex: 1 }}>
        {events.length === 0 && (
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", fontStyle: "italic", textAlign: "center", padding: "1rem 0" }}>
             Belum ada rencana hari ini.
          </p>
        )}

        {events.map((evt) => (
          <div key={evt.id} style={{ 
            display: "flex", 
            flexDirection: "column", 
            gap: "0.75rem", 
            padding: "1rem", 
            background: evt.status === "Pending" ? "rgba(255,255,255,0.01)" : "rgba(255,255,255,0.03)", 
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.03)",
            transition: "all 0.3s ease",
            cursor: "pointer",
            opacity: evt.status === "Pending" ? 0.6 : 1
          }}
          onClick={() => handleToggleStatus(evt)}
          onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)" }}
          onMouseOut={(e) => { e.currentTarget.style.backgroundColor = evt.status === "Pending" ? "rgba(255,255,255,0.01)" : "rgba(255,255,255,0.03)" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: "600", textDecoration: evt.status === "Pending" ? "line-through" : "none" }}>{evt.title}</h3>
              <span style={{ 
                fontSize: "0.75rem", 
                padding: "0.3rem 0.6rem", 
                borderRadius: "10px",
                background: evt.status === "Scheduled" ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.15)",
                color: evt.status === "Scheduled" ? "var(--success-color)" : "var(--warning-color)",
                fontWeight: "600"
              }}>
                {evt.status === "Scheduled" ? evt.time : "Pending"}
              </span>
            </div>
            
            {evt.friends.length > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                <span>👥</span> {evt.friends.join(", ")}
              </div>
            )}
          </div>
        ))}

        <button className={styles.btn} style={{ marginTop: "auto", justifyContent: "center", width: "100%", borderStyle: "dashed", opacity: 0.7 }} onClick={onOpenModal}>
          + Add Plan
        </button>
      </div>
    </div>
  );
}
