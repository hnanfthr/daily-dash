"use client";

import { useMemo, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import styles from "../dashboard.module.css";
import { useDashboard } from "../context/DashboardContext";

export default function FinancialChartWidget() {
  const { transactions } = useDashboard();
  const [timeRange, setTimeRange] = useState<"week" | "month">("month");

  // Transform transactions into chart data
  const chartData = useMemo(() => {
    // Basic mock transformation if there aren't enough transactions
    if (transactions.length < 2) {
      return [
        { name: "Mon", income: 0, expense: 50 },
        { name: "Tue", income: 200, expense: 30 },
        { name: "Wed", income: 0, expense: 120 },
        { name: "Thu", income: 0, expense: 40 },
        { name: "Fri", income: 500, expense: 150 },
        { name: "Sat", income: 0, expense: 80 },
        { name: "Sun", income: 0, expense: 200 }
      ];
    }
    
    // In a real scenario, we group by date. For visual flair, we'll map recent ones.
    return transactions.slice(-7).map((tx, i) => ({
      name: `Tx ${i + 1}`,
      income: tx.type === "income" ? tx.amount / 1000 : 0,   // scale down to thousands for chart readability
      expense: tx.type === "expense" ? tx.amount / 1000 : 0
    }));
  }, [transactions]);

  return (
    <div className={`${styles.card}`} style={{ padding: "1.5rem", gridColumn: "span 12" }}>
      <div className={styles.cardHeader} style={{ marginBottom: "1rem" }}>
        <h2 className={styles.cardTitle}>
          <span className={styles.cardTitleIcon}>📈</span> Arus Kas
        </h2>
        
        <div style={{ display: "flex", gap: "0.5rem", background: "rgba(0,0,0,0.3)", padding: "0.3rem", borderRadius: "10px" }}>
          <button 
            style={{ 
              background: timeRange === "week" ? "rgba(255,255,255,0.1)" : "transparent",
              color: timeRange === "week" ? "white" : "var(--text-secondary)",
              border: "none", padding: "0.3rem 0.8rem", borderRadius: "8px", cursor: "pointer", fontSize: "0.8rem", fontWeight: "600"
            }}
            onClick={() => setTimeRange("week")}
          >
            Weekly
          </button>
          <button 
            style={{ 
              background: timeRange === "month" ? "rgba(255,255,255,0.1)" : "transparent",
              color: timeRange === "month" ? "white" : "var(--text-secondary)",
              border: "none", padding: "0.3rem 0.8rem", borderRadius: "8px", cursor: "pointer", fontSize: "0.8rem", fontWeight: "600"
            }}
            onClick={() => setTimeRange("month")}
          >
            Monthly
          </button>
        </div>
      </div>

      <div style={{ height: "250px", width: "100%" }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--success-color)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="var(--success-color)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--danger-color)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="var(--danger-color)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}k`} />
            <Tooltip 
              contentStyle={{ background: "rgba(0,0,0,0.8)", borderColor: "rgba(255,255,255,0.1)", borderRadius: "12px", backdropFilter: "blur(10px)" }}
              itemStyle={{ color: "var(--text-primary)" }}
            />
            <Area type="monotone" dataKey="income" stroke="var(--success-color)" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
            <Area type="monotone" dataKey="expense" stroke="var(--danger-color)" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
