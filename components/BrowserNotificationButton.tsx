"use client";

import { useState } from "react";
import { BellRing } from "lucide-react";

export function BrowserNotificationButton() {
  const [message, setMessage] = useState("");

  async function enableNotifications() {
    if (!("Notification" in window)) {
      setMessage("This browser does not support notifications.");
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      new Notification("Student Task Manager", { body: "Browser notifications are enabled." });
      setMessage("Browser notifications enabled.");
    } else {
      setMessage("Notification permission was not granted.");
    }
  }

  return (
    <div className="card mb-5 p-5">
      <button onClick={enableNotifications} className="btn-primary inline-flex items-center gap-2">
        <BellRing className="h-5 w-5" /> Enable browser notifications
      </button>
      {message && <p className="mt-3 text-sm text-slate-300">{message}</p>}
    </div>
  );
}
