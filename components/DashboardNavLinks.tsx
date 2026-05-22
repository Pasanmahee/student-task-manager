"use client";

import Link from "next/link";
import { Bell, LayoutDashboard, ListChecks } from "lucide-react";
import { usePathname } from "next/navigation";

function navClass(isActive: boolean) {
  return [
    "inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition",
    isActive
      ? "border-blue-600 bg-blue-600 !text-white shadow-sm hover:bg-blue-700 hover:!text-white"
      : "border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300 hover:bg-blue-100",
  ].join(" ");
}

function iconClass(isActive: boolean) {
  return ["h-4 w-4", isActive ? "text-white stroke-white" : "text-current"].join(" ");
}

export function DashboardNavLinks({ unreadCount }: { unreadCount: number }) {
  const pathname = usePathname();

  const isDashboard = pathname === "/dashboard";
  const isTasks = pathname === "/dashboard/tasks";
  const isNotifications = pathname === "/dashboard/notifications";

  return (
    <>
      <Link href="/dashboard" className={navClass(isDashboard)} aria-current={isDashboard ? "page" : undefined}>
        <LayoutDashboard className={iconClass(isDashboard)} /> Dashboard
      </Link>
      <Link href="/dashboard/tasks" className={navClass(isTasks)} aria-current={isTasks ? "page" : undefined}>
        <ListChecks className={iconClass(isTasks)} /> All Tasks
      </Link>
      <Link
        href="/dashboard/notifications"
        className={navClass(isNotifications)}
        aria-current={isNotifications ? "page" : undefined}
      >
        <Bell className={iconClass(isNotifications)} /> Notifications
        {unreadCount > 0 && (
          <span
            className={[
              "rounded-full px-2 py-0.5 text-xs font-semibold",
              isNotifications ? "bg-white text-blue-700" : "bg-rose-500 text-white",
            ].join(" ")}
          >
            {unreadCount}
          </span>
        )}
      </Link>
    </>
  );
}
