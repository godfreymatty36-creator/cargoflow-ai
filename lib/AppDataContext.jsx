"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import {
  orders as seedOrders,
  execNotifications as seedNotifications,
} from "@/lib/mockData";

const AppDataContext = createContext(null);

const INITIAL_STATS = {
  activeShipments: 482,
  todayOrders: 96,
  pendingPickup: 18,
  inTransit: 214,
  deliveredToday: 71,
  revenueToday: 18400000, // raw ₦
  avgDeliveryTimeHrs: 2.3,
};

const CHAT_ORDER = {
  id: "CFA-10493",
  customer: "Uche Eze",
  origin: "Lagos",
  destination: "Abuja",
  status: "Pending Pickup",
  weight: "120 kg",
  eta: "Pickup tomorrow, morning",
  driver: "Unassigned",
  value: "₦42,000",
  priority: "Standard",
};

const CHAT_ORDER_REVENUE = 42000;

export function AppDataProvider({ children }) {
  const [orders, setOrders] = useState(seedOrders);
  const [notifications, setNotifications] = useState(seedNotifications);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [latestOrderId, setLatestOrderId] = useState(null);
  const [toast, setToast] = useState(null);
  const [timelineLog, setTimelineLog] = useState({});
  const toastTimer = useRef(null);
  const clearTimer = useRef(null);

  const createOrderFromChat = useCallback(() => {
    const stamp = Date.now();
    const freshOrder = { ...CHAT_ORDER, id: `${CHAT_ORDER.id}`, _stamp: stamp };

    setOrders((prev) => [freshOrder, ...prev.filter((o) => o.id !== CHAT_ORDER.id)]);

    setStats((prev) => ({
      ...prev,
      activeShipments: prev.activeShipments + 1,
      todayOrders: prev.todayOrders + 1,
      pendingPickup: prev.pendingPickup + 1,
      revenueToday: prev.revenueToday + CHAT_ORDER_REVENUE,
    }));

    setNotifications((prev) => [
      {
        id: stamp,
        title: "New order from AI chat",
        body: `${CHAT_ORDER.customer} booked 8 cartons (~120kg) from Ikeja, Lagos to Gwarinpa, Abuja — order ref ${CHAT_ORDER.id}.`,
        time: "Just now",
        type: "success",
      },
      ...prev,
    ].slice(0, 8));

    setLatestOrderId(CHAT_ORDER.id);

    setToast({ id: stamp, text: `New order ${CHAT_ORDER.id} created via AI chat` });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4200);

    if (clearTimer.current) clearTimeout(clearTimer.current);
    clearTimer.current = setTimeout(() => setLatestOrderId(null), 4200);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const assignDriver = useCallback(({ orderId, driverName, vehicle, pickupTime }) => {
    const stamp = Date.now();

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "In Transit",
              driver: driverName,
              vehicle,
              eta: pickupTime ? `Pickup ${pickupTime} · ${vehicle}` : o.eta,
            }
          : o
      )
    );

    setStats((prev) => ({
      ...prev,
      pendingPickup: Math.max(0, prev.pendingPickup - 1),
      inTransit: prev.inTransit + 1,
    }));

    setNotifications((prev) =>
      [
        {
          id: stamp,
          title: "Driver assigned",
          body: `${driverName} was assigned to ${orderId} (${vehicle}) — pickup ${pickupTime || "scheduled"}.`,
          time: "Just now",
          type: "info",
        },
        ...prev,
      ].slice(0, 8)
    );

    setLatestOrderId(orderId);
    if (clearTimer.current) clearTimeout(clearTimer.current);
    clearTimer.current = setTimeout(() => setLatestOrderId(null), 4200);
  }, []);

  const addTimelineEvent = useCallback((orderId, label) => {
    const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    setTimelineLog((prev) => ({
      ...prev,
      [orderId]: [...(prev[orderId] || []), { label, time, done: true }],
    }));
  }, []);

  const updateDeliveryStatus = useCallback(({ orderId, status, note, statImpact = {}, toastText }) => {
    const stamp = Date.now();

    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));

    setStats((prev) => {
      const next = { ...prev };
      Object.entries(statImpact).forEach(([key, delta]) => {
        next[key] = Math.max(0, (next[key] || 0) + delta);
      });
      return next;
    });

    if (note) {
      addTimelineEvent(orderId, note);
      setNotifications((prev) =>
        [
          {
            id: stamp,
            title: status === "Delivered" ? "Delivery completed" : status === "Failed Delivery" ? "Delivery failed" : "Delivery update",
            body: `${orderId} — ${note}`,
            time: "Just now",
            type: status === "Delivered" ? "success" : status === "Failed Delivery" ? "warning" : "info",
          },
          ...prev,
        ].slice(0, 8)
      );
    }

    setLatestOrderId(orderId);
    if (clearTimer.current) clearTimeout(clearTimer.current);
    clearTimer.current = setTimeout(() => setLatestOrderId(null), 4200);

    if (toastText) {
      setToast({ id: stamp, text: toastText, tone: status === "Failed Delivery" ? "warning" : "success" });
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 4200);
    }
  }, [addTimelineEvent]);

  return (
    <AppDataContext.Provider
      value={{
        orders,
        notifications,
        stats,
        latestOrderId,
        toast,
        timelineLog,
        createOrderFromChat,
        assignDriver,
        updateDeliveryStatus,
        addTimelineEvent,
        dismissToast,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
}
