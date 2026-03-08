"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Transaction = { id: string; name: string; amount: number; type: "income" | "expense"; date: string };
export type Schedule = { id: string; time: string; course: string; room: string; type: string };
export type Event = { id: string; title: string; time: string; friends: string[]; status: "Scheduled" | "Pending" };

interface DashboardContextType {
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  
  schedules: Schedule[];
  addSchedule: (sc: Omit<Schedule, "id">) => void;
  deleteSchedule: (id: string) => void;
  
  events: Event[];
  addEvent: (ev: Omit<Event, "id">) => void;
  deleteEvent: (id: string) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  // Load from LocalStorage
  useEffect(() => {
    const savedTx = localStorage.getItem("dashboard_transactions");
    const savedSc = localStorage.getItem("dashboard_schedules");
    const savedEv = localStorage.getItem("dashboard_events");
    
    if (savedTx) setTransactions(JSON.parse(savedTx));
    if (savedSc) setSchedules(JSON.parse(savedSc));
    if (savedEv) setEvents(JSON.parse(savedEv));

    setIsLoaded(true);
  }, []);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("dashboard_transactions", JSON.stringify(transactions));
      localStorage.setItem("dashboard_schedules", JSON.stringify(schedules));
      localStorage.setItem("dashboard_events", JSON.stringify(events));
    }
  }, [transactions, schedules, events, isLoaded]);

  // Generators
  const generateId = () => Math.random().toString(36).substr(2, 9);
  const getTodayDateStr = () => new Date().toLocaleDateString("id-ID", { month: "short", day: "numeric" });

  // Transactions
  const addTransaction = (tx: Omit<Transaction, "id">) => {
    setTransactions([{ ...tx, id: generateId(), date: tx.date || getTodayDateStr() }, ...transactions]);
  };
  const deleteTransaction = (id: string) => setTransactions(transactions.filter(t => t.id !== id));

  // Schedules
  const addSchedule = (sc: Omit<Schedule, "id">) => {
    setSchedules([...schedules, { ...sc, id: generateId() }]);
  };
  const deleteSchedule = (id: string) => setSchedules(schedules.filter(s => s.id !== id));

  // Events
  const addEvent = (ev: Omit<Event, "id">) => {
    setEvents([...events, { ...ev, id: generateId() }]);
  };
  const deleteEvent = (id: string) => setEvents(events.filter(e => e.id !== id));

  if (!isLoaded) return null; // Avoid hydration mismatch

  return (
    <DashboardContext.Provider value={{
      transactions, addTransaction, deleteTransaction,
      schedules, addSchedule, deleteSchedule,
      events, addEvent, deleteEvent
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) throw new Error("useDashboard must be used within DashboardProvider");
  return context;
}
