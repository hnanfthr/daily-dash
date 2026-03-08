"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import KeuanganWidget from "./components/KeuanganWidget";
import JadwalKuliahWidget from "./components/JadwalKuliahWidget";
import JadwalMainWidget from "./components/JadwalMainWidget";
import InputPage from "./components/InputPage";
import QuickAccessWidget from "./components/QuickAccessWidget";
import WeatherWidget from "./components/WeatherWidget";
import AcademicWidget from "./components/AcademicWidget";
import BusinessWidget from "./components/BusinessWidget";
import FinancialChartWidget from "./components/FinancialChartWidget";
import BasketballWidget from "./components/BasketballWidget";
import styles from "./dashboard.module.css";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  const currentDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  const renderContent = () => {
    switch (activeTab) {
      case "keuangan":
        return <KeuanganWidget onOpenModal={() => setActiveTab("tambah")} />;
      case "jadwal-kuliah":
        return <JadwalKuliahWidget onOpenModal={() => setActiveTab("tambah")} />;
      case "jadwal-main":
        return <JadwalMainWidget onOpenModal={() => setActiveTab("tambah")} />;
      case "tambah":
        return <InputPage onSuccess={() => setActiveTab("overview")} />;
      case "overview":
      default:
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Top Row: Utilities */}
            <div className={styles.grid}>
              <div style={{ gridColumn: "span 8" }}><QuickAccessWidget /></div>
              <div style={{ gridColumn: "span 4" }}><WeatherWidget /></div>
            </div>

            {/* Business & Academics */}
            <div className={styles.grid}>
              <div style={{ gridColumn: "span 6" }}><AcademicWidget /></div>
              <div style={{ gridColumn: "span 6" }}><BusinessWidget /></div>
            </div>

            {/* Financial Overview */}
            <div className={styles.grid} style={{ marginBottom: 0 }}>
              <FinancialChartWidget />
            </div>
            <div className={styles.grid}>
              <KeuanganWidget onOpenModal={() => setActiveTab("tambah")} />
              <JadwalMainWidget onOpenModal={() => setActiveTab("tambah")} />
            </div>

            {/* Schedule & Sports */}
            <div className={styles.grid}>
              <div style={{ gridColumn: "span 8" }}>
                <JadwalKuliahWidget onOpenModal={() => setActiveTab("tambah")} />
              </div>
              <div style={{ gridColumn: "span 4" }}>
                <BasketballWidget />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <div className="bg-mesh">
        <div className="bg-mesh-blob"></div>
      </div>
      <div className={styles.layout}>
        <Sidebar activeItem={activeTab} setActiveItem={setActiveTab} />
        
        <main className={styles.main}>
          <header className={styles.header}>
            <div>
              <h1 className={styles.greeting}>Good Morning, <span>Hanan</span></h1>
              <p className={styles.date}>{currentDate}</p>
            </div>
            
            <div className={styles.actions}>
              <button className={styles.btn}>🔔</button>
              {activeTab !== "tambah" && (
                <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => setActiveTab("tambah")}>
                  + Add Entry
                </button>
              )}
            </div>
          </header>

          <div key={activeTab} className={styles.pageTransition}>
            {renderContent()}
          </div>
        </main>
      </div>
    </>
  );
}
