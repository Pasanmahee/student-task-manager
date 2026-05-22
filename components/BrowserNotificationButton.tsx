"use client";

import { useState } from "react";
import { BellRing, Loader2 } from "lucide-react";

export function BrowserNotificationButton() {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function enableNotifications() {
    setIsLoading(true);
    try {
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
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="card mb-5 p-5">
      <button onClick={enableNotifications} disabled={isLoading} className="btn-primary inline-flex cursor-pointer items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60">
        {isLoading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <BellRing className="h-5 w-5" aria-hidden="true" />}
        {isLoading ? "Enabling..." : "Enable browser notifications"}
      </button>
      {message && <p className="mt-3 text-sm text-blue-700">{message}</p>}
    </div>
  );
}
