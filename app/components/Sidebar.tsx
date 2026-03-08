"use client";

import styles from "../dashboard.module.css";

interface SidebarProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
}

export default function Sidebar({ activeItem, setActiveItem }: SidebarProps) {
  const navItems = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "keuangan", label: "Keuangan", icon: "💰" },
    { id: "jadwal-kuliah", label: "Jadwal Kuliah", icon: "📚" },
    { id: "jadwal-main", label: "Jadwal Main", icon: "🎮" },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        DailyDash.
      </div>
      
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <div 
            key={item.id}
            className={`${styles.navItem} ${activeItem === item.id ? styles.active : ""}`}
            onClick={() => setActiveItem(item.id)}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>

      <div className={styles.userProfile}>
        <div className={styles.avatar}>H</div>
        <div className={styles.userInfo}>
          <span className={styles.userName}>Hanan</span>
          <span className={styles.userRole}>Premium User</span>
        </div>
      </div>
    </aside>
  );
}
