"use client";

import { useState } from "react";
import styles from "../dashboard.module.css";
import { useDashboard } from "../context/DashboardContext";

interface InputPageProps {
  onSuccess: () => void;
}

export default function InputPage({ onSuccess }: InputPageProps) {
  const { addTransaction, addSchedule, addEvent } = useDashboard();
  const [activeForm, setActiveForm] = useState<"keuangan" | "kuliah" | "main">("keuangan");

  // Transaction Form State
  const [txName, setTxName] = useState("");
  const [txAmount, setTxAmount] = useState("");
  const [txType, setTxType] = useState<"income" | "expense">("expense");

  // Class Form State
  const [clCourse, setClCourse] = useState("");
  const [clTime, setClTime] = useState("");
  const [clRoom, setClRoom] = useState("");
  const [clType, setClType] = useState("Teori");

  // Event Form State
  const [evTitle, setEvTitle] = useState("");
  const [evTime, setEvTime] = useState("");
  const [evFriends, setEvFriends] = useState("");
  const [evStatus, setEvStatus] = useState<"Scheduled" | "Pending">("Scheduled");

  const [showToast, setShowToast] = useState(false);

  const triggerSuccess = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      onSuccess(); // Route back to overview
    }, 1500);
  };

  const handleTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(txAmount.replace(/\D/g, "")) || 0;
    if (!txName || amount <= 0) return;
    addTransaction({ name: txName, amount, type: txType, date: "" });
    setTxName(""); setTxAmount(""); setTxType("expense");
    triggerSuccess();
  };

  const handleClassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clCourse || !clTime || !clRoom || !clType) return;
    addSchedule({ course: clCourse, time: clTime, room: clRoom, type: clType });
    setClCourse(""); setClTime(""); setClRoom(""); setClType("Teori");
    triggerSuccess();
  };

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle || !evTime) return;
    const friendsList = evFriends.split(",").map(f => f.trim()).filter(Boolean);
    addEvent({ title: evTitle, time: evTime, friends: friendsList, status: evStatus });
    setEvTitle(""); setEvTime(""); setEvFriends(""); setEvStatus("Scheduled");
    triggerSuccess();
  };

  return (
    <div className={styles.card} style={{ maxWidth: "800px", margin: "0 auto", width: "100%" }}>
      {showToast && (
        <div style={{ position: "absolute", top: "20px", right: "20px", background: "var(--success-color)", color: "white", padding: "1rem 2rem", borderRadius: "12px", animation: "slideInSpring 0.5s forwards", zIndex: 100 }}>
          Berhasil ditambahkan!
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.8rem", fontWeight: "800", letterSpacing: "-0.5px" }}>Tambah Data Baru</h2>
      </div>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "2.5rem", borderBottom: "1px solid var(--glass-border)", paddingBottom: "1.5rem" }}>
        <button 
          className={styles.btn} 
          style={{ background: activeForm === "keuangan" ? "var(--glass-highlight)" : "transparent", borderColor: activeForm === "keuangan" ? "var(--accent-color)" : "transparent" }}
          onClick={() => setActiveForm("keuangan")}
        >
          💰 Keuangan
        </button>
        <button 
          className={styles.btn}
          style={{ background: activeForm === "kuliah" ? "var(--glass-highlight)" : "transparent", borderColor: activeForm === "kuliah" ? "var(--accent-color)" : "transparent" }}
          onClick={() => setActiveForm("kuliah")}
        >
          📚 Jadwal Kuliah
        </button>
        <button 
          className={styles.btn}
          style={{ background: activeForm === "main" ? "var(--glass-highlight)" : "transparent", borderColor: activeForm === "main" ? "var(--accent-color)" : "transparent" }}
          onClick={() => setActiveForm("main")}
        >
          🎮 Rencana Main
        </button>
      </div>

      <div className={styles.inputPageContainer}>
        {activeForm === "keuangan" && (
           <form className={styles.customForm} onSubmit={handleTxSubmit}>
             <div className={styles.formGroup}>
               <label>Nama Transaksi</label>
               <input type="text" className={styles.inputField} value={txName} onChange={e => setTxName(e.target.value)} placeholder="Contoh: Makan Siang" required />
             </div>
             <div className={styles.formGroup}>
               <label>Jumlah (Rp)</label>
               <input type="number" className={styles.inputField} value={txAmount} onChange={e => setTxAmount(e.target.value)} placeholder="50000" required />
             </div>
             <div className={styles.formGroup}>
               <label>Tipe</label>
               <select className={styles.inputField} value={txType} onChange={e => setTxType(e.target.value as any)}>
                 <option value="expense">Pengeluaran</option>
                 <option value="income">Pemasukan</option>
               </select>
             </div>
             <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} style={{ justifyContent: "center", padding: "1rem", fontSize: "1.1rem", marginTop: "1rem" }}>
               Simpan Transaksi
             </button>
           </form>
        )}

        {activeForm === "kuliah" && (
           <form className={styles.customForm} onSubmit={handleClassSubmit}>
             <div className={styles.formGroup}>
               <label>Mata Kuliah</label>
               <input type="text" className={styles.inputField} value={clCourse} onChange={e => setClCourse(e.target.value)} placeholder="Contoh: Algoritma & Pemrograman" required />
             </div>
             <div className={styles.formGroup}>
               <label>Waktu Kelas</label>
               <input type="text" className={styles.inputField} value={clTime} onChange={e => setClTime(e.target.value)} placeholder="08:00 - 10:30" required />
             </div>
             <div className={styles.formGroup}>
               <label>Ruangan / Lokasi</label>
               <input type="text" className={styles.inputField} value={clRoom} onChange={e => setClRoom(e.target.value)} placeholder="Lab Komputer A" required />
             </div>
             <div className={styles.formGroup}>
               <label>Tipe Perkuliahan</label>
               <select className={styles.inputField} value={clType} onChange={e => setClType(e.target.value)}>
                 <option value="Teori">Teori</option>
                 <option value="Praktek">Praktek / Praktikum</option>
               </select>
             </div>
             <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} style={{ justifyContent: "center", padding: "1rem", fontSize: "1.1rem", marginTop: "1rem" }}>
               Simpan Jadwal Kuliah
             </button>
           </form>
        )}

        {activeForm === "main" && (
           <form className={styles.customForm} onSubmit={handleEventSubmit}>
             <div className={styles.formGroup}>
               <label>Aktivitas / Game</label>
               <input type="text" className={styles.inputField} value={evTitle} onChange={e => setEvTitle(e.target.value)} placeholder="Contoh: Valorant Ranked" required />
             </div>
             <div className={styles.formGroup}>
               <label>Waktu Kumpul</label>
               <input type="time" className={styles.inputField} value={evTime} onChange={e => setEvTime(e.target.value)} required />
             </div>
             <div className={styles.formGroup}>
               <label>Teman Mabar (Pisahkan dengan koma)</label>
               <input type="text" className={styles.inputField} value={evFriends} onChange={e => setEvFriends(e.target.value)} placeholder="Misal: Alex, Budi, Dimas" />
             </div>
             <div className={styles.formGroup}>
               <label>Status</label>
               <select className={styles.inputField} value={evStatus} onChange={e => setEvStatus(e.target.value as any)}>
                 <option value="Scheduled">Scheduled (Pasti)</option>
                 <option value="Pending">Pending (Wacana)</option>
               </select>
             </div>
             <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} style={{ justifyContent: "center", padding: "1rem", fontSize: "1.1rem", marginTop: "1rem" }}>
               Add Rencana Main
             </button>
           </form>
        )}
      </div>
    </div>
  );
}
