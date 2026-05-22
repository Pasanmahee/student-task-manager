import Link from "next/link";
import { Bell, LayoutDashboard, ListChecks, LogOut } from "lucide-react";
import { signOut } from "@/auth";

export function DashboardNav({ userName, unreadCount }: { userName: string; unreadCount: number }) {
  return (
    <header className="card mb-5 flex flex-col gap-3 border-l-4 border-l-blue-500 p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-medium text-blue-700">Logged in as</p>
        <h1 className="text-xl font-semibold text-gray-950">{userName}</h1>
      </div>
      <nav className="flex flex-wrap items-center gap-2">
        <Link href="/dashboard" className="btn-muted inline-flex items-center gap-2">
          <LayoutDashboard className="h-4 w-4" /> Dashboard
        </Link>
        <Link href="/dashboard/tasks" className="btn-muted inline-flex items-center gap-2">
          <ListChecks className="h-4 w-4" /> All Tasks
        </Link>
        <Link href="/dashboard/notifications" className="btn-muted inline-flex items-center gap-2">
          <Bell className="h-4 w-4" /> Notifications
          {unreadCount > 0 && <span className="rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white">{unreadCount}</span>}
        </Link>
        <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
          <button className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 inline-flex items-center gap-2">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </form>
      </nav>
    </header>
  );
}
