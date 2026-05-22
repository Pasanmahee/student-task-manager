import { auth } from "@/auth";
import { markAllNotificationsRead, markNotificationRead } from "@/app/dashboard/actions";
import { BrowserNotificationButton } from "@/components/BrowserNotificationButton";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import { redirect } from "next/navigation";

export default async function NotificationsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const notifications = await prisma.notification.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <section>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl font-black text-white">Notifications</h2>
          <p className="mt-2 text-slate-400">System messages, task reminders, and completion updates.</p>
        </div>
        <form action={markAllNotificationsRead}>
          <button className="btn-muted">Mark all as read</button>
        </form>
      </div>

      <BrowserNotificationButton />

      <div className="grid gap-3">
        {notifications.length === 0 && <div className="card p-8 text-center text-slate-300">No notifications yet.</div>}
        {notifications.map((notification) => (
          <article key={notification.id} className="card p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-sky-400/15 px-3 py-1 text-xs font-bold text-sky-200">{notification.type.replace("_", " ")}</span>
                  {!notification.read && <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">Unread</span>}
                </div>
                <h3 className="mt-3 text-xl font-black text-white">{notification.title}</h3>
                <p className="mt-1 text-slate-300">{notification.message}</p>
                <p className="mt-3 text-sm text-slate-500">{formatDistanceToNow(notification.createdAt, { addSuffix: true })}</p>
              </div>
              {!notification.read && (
                <form action={markNotificationRead}>
                  <input type="hidden" name="id" value={notification.id} />
                  <button className="btn-muted text-sm">Mark read</button>
                </form>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
