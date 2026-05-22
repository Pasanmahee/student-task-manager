import { LogOut } from "lucide-react";
import { signOut } from "@/auth";
import { DashboardNavLinks } from "@/components/DashboardNavLinks";

export function DashboardNav({ userName, unreadCount }: { userName: string; unreadCount: number }) {
  return (
    <header className="card mb-5 flex flex-col gap-3 border-l-4 border-l-blue-500 p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-medium text-blue-700">Logged in as</p>
        <h1 className="text-xl font-semibold text-gray-950">{userName}</h1>
      </div>
      <nav className="flex flex-wrap items-center gap-2">
        <DashboardNavLinks unreadCount={unreadCount} />
        <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
          <button className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </form>
      </nav>
    </header>
  );
}
