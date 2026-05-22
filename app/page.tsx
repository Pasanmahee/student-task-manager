import Link from "next/link";
import { ArrowRight, Bell, CheckCircle2, Database, Shield, Sparkles } from "lucide-react";

const features = [
  { icon: CheckCircle2, title: "Task CRUD", text: "Create, update, complete, and delete student tasks." },
  { icon: Database, title: "Supabase + Prisma", text: "A real PostgreSQL database with type-safe queries." },
  { icon: Shield, title: "Auth.js Login", text: "Credentials-based login and protected dashboard routes." },
  { icon: Bell, title: "Notifications", text: "Task and system notifications for student workflow." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <section className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-100">
            <Sparkles className="h-4 w-4" /> Modern full stack live demo
          </div>
          <h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">
            Student Task Manager
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300">
            A clean classroom-ready project showing how frontend, authentication, backend logic,
            database, search, notifications, tests, and cloud deployment connect in one app.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/register" className="btn-primary inline-flex items-center gap-2">
              Start demo <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/login" className="btn-muted">Login</Link>
          </div>
          <p className="mt-5 text-sm text-slate-400">
            Demo account: demo@student.local / Student@123
          </p>
        </div>

        <div className="card p-6">
          <div className="rounded-3xl bg-slate-950/80 p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Today</p>
                <h2 className="text-2xl font-bold">Study workload</h2>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm text-emerald-200">Live</span>
            </div>
            {features.map((feature) => (
              <div key={feature.title} className="mb-3 flex gap-4 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4">
                <feature.icon className="mt-1 h-6 w-6 text-sky-300" />
                <div>
                  <h3 className="font-bold">{feature.title}</h3>
                  <p className="text-sm text-slate-400">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
