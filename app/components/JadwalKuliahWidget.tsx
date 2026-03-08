import styles from "../dashboard.module.css";
import { useDashboard } from "../context/DashboardContext";

interface Props {
  onOpenModal: () => void;
}

export default function JadwalKuliahWidget({ onOpenModal }: Props) {
  const { schedules } = useDashboard();

  return (
    <div className={`${styles.card} ${styles.jadwalKuliahWidget}`}>
      <div className={styles.cardHeader}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <h2 className={styles.cardTitle}>
            <span className={styles.cardTitleIcon}>📚</span> Jadwal Kuliah
          </h2>
          <span style={{ background: "rgba(139, 92, 246, 0.1)", color: "var(--accent-color)", padding: "0.25rem 0.75rem", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "600" }}>
            {schedules.length} Kelas
          </span>
        </div>
        <button className={styles.btn} style={{ padding: "0.4rem 1rem", fontSize: "0.85rem" }} onClick={onOpenModal}>
          + Tambah Kelas
        </button>
      </div>

      {schedules.length === 0 ? (
         <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", fontStyle: "italic", textAlign: "center", padding: "2rem" }}>
           Belum ada jadwal kuliah.
         </p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
          {schedules.map((item) => (
            <div key={item.id} style={{ 
              padding: "1.25rem", 
              borderRadius: "16px", 
              background: "linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
              border: "1px solid rgba(255,255,255,0.05)",
              position: "relative",
              overflow: "hidden"
            }}>
              <div style={{ width: "4px", height: "100%", background: "var(--accent-gradient)", position: "absolute", left: 0, top: 0 }}></div>
              
              <p style={{ color: "var(--accent-color)", fontWeight: "600", fontSize: "0.85rem", marginBottom: "0.5rem" }}>
                {item.time}
              </p>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.75rem", lineHeight: "1.3" }}>
                {item.course}
              </h3>
              
              <div style={{ display: "flex", gap: "1rem", marginTop: "auto" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--text-secondary)", fontSize: "0.85rem" }}>
                  <span>📍</span> {item.room}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--text-secondary)", fontSize: "0.85rem" }}>
                  <span>📝</span> {item.type}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
