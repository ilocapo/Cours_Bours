import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { processDue } from "@/lib/booking/service";
import { getStore } from "@/lib/booking/store";

export const dynamic = "force-dynamic";

// Tâche planifiée (toutes les 15 min) : envoie les rappels dus. Protégée par CRON_SECRET.
// Appel : GET /api/cron/reminders avec l'en-tête « Authorization: Bearer <CRON_SECRET> » (Vercel Cron l'ajoute seul).
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret ?? ""}`);
  if (!secret || given.length !== want.length || !timingSafeEqual(given, want)) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const r = await processDue();
  const store = await getStore();
  await store.saveSettings({ ...(await store.getSettings()), lastCronAt: new Date().toISOString() });
  return NextResponse.json(r);
}
