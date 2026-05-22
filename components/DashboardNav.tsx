import Link from "next/link";
import { Bell, LayoutDashboard, ListChecks, LogOut } from "lucide-react";
import { signOut } from "@/auth";

export function DashboardNav({ userName, unreadCount }: { userName: string; unreadCount: number }) {
  return (
    <header className="card mb-6 flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm text-slate-400">Logged in as</p>
        <h1 className="text-2xl font-black text-white">{userName}</h1>
      </div>
      <nav className="flex flex-wrap items-center gap-3">
        <Link href="/dashboard" className="btn-muted inline-flex items-center gap-2">
          <LayoutDashboard className="h-4 w-4" /> Dashboard
        </Link>
        <Link href="/dashboard/tasks" className="btn-muted inline-flex items-center gap-2">
          <ListChecks className="h-4 w-4" /> All Tasks
        </Link>
        <Link href="/dashboard/notifications" className="btn-muted inline-flex items-center gap-2">
          <Bell className="h-4 w-4" /> Notifications
          {unreadCount > 0 && <span className="rounded-full bg-sky-400 px-2 py-0.5 text-xs text-slate-950">{unreadCount}</span>}
        </Link>
        <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
          <button className="btn-muted inline-flex items-center gap-2">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </form>
      </nav>
    </header>
  );
}
