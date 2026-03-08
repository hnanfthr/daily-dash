import styles from "../dashboard.module.css";
import { useDashboard } from "../context/DashboardContext";

interface Props {
  onOpenModal: () => void;
}

export default function KeuanganWidget({ onOpenModal }: Props) {
  const { transactions } = useDashboard();
  
  const totalIncome = transactions.filter(t => t.type === "income").reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  const formatIDR = (num: number) => `Rp ${num.toLocaleString("id-ID")}`;

  return (
    <div className={`${styles.card} ${styles.keuanganWidget}`}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>
          <span className={styles.cardTitleIcon}>💰</span> Keuangan
        </h2>
        <button className={styles.btn} style={{ padding: "0.4rem 1rem", fontSize: "0.85rem" }} onClick={onOpenModal}>
          + Entry Baru
        </button>
      </div>

      <div style={{ display: "flex", gap: "2rem", marginBottom: "2rem" }}>
        <div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "0.25rem" }}>Total Saldo</p>
          <h3 style={{ fontSize: "2rem", fontWeight: "700" }}>{formatIDR(balance)}</h3>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <span style={{ color: "var(--success-color)", fontSize: "0.85rem" }}>▲ Pemasukan</span>
            <span style={{ fontWeight: "600" }}>{formatIDR(totalIncome)}</span>
          </div>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <span style={{ color: "var(--danger-color)", fontSize: "0.85rem" }}>▼ Pengeluaran</span>
            <span style={{ fontWeight: "600" }}>{formatIDR(totalExpense)}</span>
          </div>
        </div>
      </div>

      <div>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1rem", fontWeight: "500" }}>Recent Transactions</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {transactions.length === 0 && (
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", fontStyle: "italic", textAlign: "center", padding: "1rem" }}>
              Belum ada transaksi.
            </p>
          )}
          {transactions.slice(0, 4).map(t => (
            <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem", background: "rgba(255,255,255,0.02)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.03)" }}>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <div style={{ 
                  width: "40px", height: "40px", borderRadius: "10px", 
                  background: t.type === "income" ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)",
                  color: t.type === "income" ? "var(--success-color)" : "var(--danger-color)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem"
                }}>
                  {t.type === "income" ? "↓" : "↑"}
                </div>
                <div>
                  <p style={{ fontWeight: "500", fontSize: "0.95rem" }}>{t.name}</p>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{t.date}</p>
                </div>
              </div>
              <div style={{ fontWeight: "600", color: t.type === "income" ? "var(--success-color)" : "var(--text-primary)" }}>
                {t.type === "income" ? "+" : "-"} {formatIDR(t.amount)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
