"use client";

import { useEffect, useState } from "react";
import styles from "../dashboard.module.css";

interface WeatherData {
  temp: number;
  condition: string;
  icon: string;
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  // Jakarta Timur coordinates approximately (Halim / Jatinegara area)
  // lat: -6.2250, lon: 106.9004
  useEffect(() => {
    async function fetchWeather() {
      try {
        // Using Open-Meteo for free, no-key forecasting
        const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=-6.2250&longitude=106.9004&current_weather=true");
        const data = await res.json();
        
        const code = data.current_weather.weathercode;
        let condition = "Clear";
        let icon = "☀️";

        // Basic WMO weather code mapping
        if (code >= 1 && code <= 3) { condition = "Cloudy"; icon = "⛅"; }
        if (code >= 45 && code <= 48) { condition = "Foggy"; icon = "🌫️"; }
        if (code >= 51 && code <= 67) { condition = "Rain"; icon = "🌧️"; }
        if (code >= 71 && code <= 82) { condition = "Snow/Hail"; icon = "🌨️"; }
        if (code >= 95) { condition = "Thunderstorm"; icon = "⛈️"; }

        setWeather({
          temp: data.current_weather.temperature,
          condition,
          icon
        });
      } catch (err) {
        console.error("Failed to fetch weather", err);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
    // Refresh every 30 mins
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`${styles.card} ${styles.weatherWidget}`} style={{ padding: "1.5rem" }}>
      <div className={styles.cardHeader} style={{ marginBottom: "0.5rem" }}>
        <h2 className={styles.cardTitle}>
          <span className={styles.cardTitleIcon}>🌤️</span> Jaktim Hub
        </h2>
        <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", background: "rgba(255,255,255,0.05)", padding: "0.2rem 0.6rem", borderRadius: "10px" }}>Live</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "1rem" }}>
        {loading ? (
          <div style={{ padding: "1rem", color: "var(--text-secondary)" }}>Fetching satellites...</div>
        ) : weather ? (
          <>
            <div style={{ fontSize: "3rem", lineHeight: "1" }}>{weather.icon}</div>
            <div>
              <div style={{ fontSize: "2rem", fontWeight: "800", letterSpacing: "-1px" }}>{weather.temp}°C</div>
              <div style={{ color: "var(--text-secondary)", fontWeight: "500" }}>{weather.condition}</div>
            </div>
          </>
        ) : (
          <div style={{ color: "var(--danger-color)" }}>Offline</div>
        )}
      </div>

      {/* Mock Traffic Data since real-time traffic usually requires paid APIs (Google Maps API) */}
      <div style={{ marginTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.9rem" }}>
          <span style={{ color: "var(--text-secondary)" }}>🚦 Traffic Cawang - Bypass</span>
          <span style={{ color: "#f9ab00", fontWeight: "600", background: "rgba(249, 171, 0, 0.1)", padding: "0.2rem 0.6rem", borderRadius: "8px" }}>Moderate</span>
        </div>
      </div>
    </div>
  );
}
