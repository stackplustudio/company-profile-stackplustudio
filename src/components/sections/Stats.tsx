import { Award, CalendarCheck, Code, Globe, Handshake, Rocket, Star, Users } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import { getSiteStats } from "@/lib/queries";
import { resolveStat } from "@/lib/stats";

const ICONS = { calendar: CalendarCheck, rocket: Rocket, handshake: Handshake, users: Users, star: Star, award: Award, globe: Globe, code: Code } as const;

export default async function Stats() {
  const rows = await getSiteStats();
  if (rows.length === 0) return null;
  const now = new Date();
  const stats = rows.map((s) => resolveStat(s, now));

  return <div aria-label="StackPlus in numbers" className="grid grid-cols-2 divide-y divide-line border-y border-line sm:grid-cols-4 sm:divide-x sm:divide-y-0">{stats.map((stat) => {
    const Icon = ICONS[stat.icon as keyof typeof ICONS] ?? Rocket;
    return <div key={stat.id} className="flex items-start gap-3 px-4 py-6 sm:px-5 lg:px-7"><Icon size={17} aria-hidden="true" className="mt-1 shrink-0 text-accent" /><div className="min-w-0"><p className="text-3xl font-semibold leading-none tracking-tight text-white sm:text-4xl"><CountUp to={stat.value} suffix={stat.suffix} decimals={stat.decimals} /></p><p className="mt-2 text-xs font-bold text-white">{stat.label}</p>{stat.unit && <p className="mt-1 text-xs text-ink">{stat.unit}</p>}</div></div>;
  })}</div>;
}
