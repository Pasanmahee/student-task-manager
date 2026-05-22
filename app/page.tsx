import Link from "next/link";
import { ArrowRight, Bell, BookOpenCheck, CalendarCheck2, ListChecks } from "lucide-react";

const features = [
  { icon: CalendarCheck2, title: "Upcoming deadlines", text: "See which assignments need attention first.", style: "border-amber-200 bg-amber-50 text-amber-700" },
  { icon: BookOpenCheck, title: "Course tracking", text: "Group tasks by subject, module, or study area.", style: "border-indigo-200 bg-indigo-50 text-indigo-700" },
  { icon: ListChecks, title: "Progress states", text: "Move work from to do to in progress to done.", style: "border-blue-200 bg-blue-50 text-blue-700" },
  { icon: Bell, title: "Study reminders", text: "Get simple updates before important deadlines.", style: "border-rose-200 bg-rose-50 text-rose-700" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white px-5 py-10 md:px-6">
      <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">
            Student productivity workspace
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-950 md:text-6xl">
            Student Task Manager
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-700">
            Organize assignments, track deadlines, and manage your study workload from one simple dashboard.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/register" className="btn-primary inline-flex items-center gap-2">
              Create account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/login" className="btn-muted">Login</Link>
          </div>
          <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            Demo account: demo@student.local / Student@123
          </p>
        </div>

        <div className="card border-t-4 border-t-blue-500 p-5">
          <div className="mb-5 flex items-center justify-between border-b border-blue-100 pb-4">
            <div>
              <p className="text-sm font-medium text-blue-700">Today</p>
              <h2 className="text-xl font-semibold text-gray-950">Study workload</h2>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">Active</span>
          </div>
          <div className="grid gap-3">
            {features.map((feature) => (
              <div key={feature.title} className={`flex gap-3 rounded-lg border p-3 ${feature.style}`}>
                <feature.icon className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-950">{feature.title}</h3>
                  <p className="mt-0.5 text-sm text-gray-600">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
