import { auth } from "@/auth";
import { markAllNotificationsRead, markNotificationRead } from "@/app/dashboard/actions";
import { BrowserNotificationButton } from "@/components/BrowserNotificationButton";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import { BellRing, CheckCheck, Clock3, MailOpen } from "lucide-react";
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
          <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-blue-700">
            <BellRing className="h-4 w-4" aria-hidden="true" /> Notification center
          </p>
          <h2 className="mt-1 text-3xl font-semibold text-gray-950">Notifications</h2>
          <p className="mt-2 text-gray-600">System messages, task reminders, and completion updates.</p>
        </div>
        <form action={markAllNotificationsRead}>
          <button className="btn-muted inline-flex items-center gap-2"><CheckCheck className="h-4 w-4" /> Mark all as read</button>
        </form>
      </div>

      <BrowserNotificationButton />

      <div className="grid gap-3">
        {notifications.length === 0 && <div className="card border-blue-100 bg-blue-50 p-8 text-center text-blue-800">No notifications yet.</div>}
        {notifications.map((notification) => (
          <article key={notification.id} className="card border-l-4 border-l-blue-500 p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                    <BellRing className="h-3.5 w-3.5" aria-hidden="true" /> {notification.type.replace("_", " ")}
                  </span>
                  {!notification.read && <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">Unread</span>}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-gray-950">{notification.title}</h3>
                <p className="mt-1 text-gray-700">{notification.message}</p>
                <p className="mt-3 inline-flex items-center gap-1 text-sm text-gray-500"><Clock3 className="h-4 w-4" aria-hidden="true" /> {formatDistanceToNow(notification.createdAt, { addSuffix: true })}</p>
              </div>
              {!notification.read && (
                <form action={markNotificationRead}>
                  <input type="hidden" name="id" value={notification.id} />
                  <button className="btn-muted inline-flex items-center gap-2 text-sm"><MailOpen className="h-4 w-4" /> Mark read</button>
                </form>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
