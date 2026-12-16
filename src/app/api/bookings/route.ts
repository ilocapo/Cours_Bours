import { NextResponse } from "next/server";
import { createBooking } from "@/lib/booking/service";
import { clientIp, hit } from "@/lib/ratelimit";

export const dynamic = "force-dynamic";

// POST /api/bookings : réservation depuis le site.
export async function POST(req: Request) {
  // Anti-spam : 8 réservations par adresse et par 10 minutes au maximum.
  if (hit(`book:${clientIp(req.headers)}`, 8, 10 * 60_000, 10 * 60_000)) return NextResponse.json({ error: "Trop de demandes. Réessayez dans quelques minutes." }, { status: 429 });
  const raw = await req.text();
  if (raw.length > 10_000) return NextResponse.json({ error: "Requête trop volumineuse" }, { status: 413 });
  let b: Record<string, unknown>;
  try { b = JSON.parse(raw); if (!b || typeof b !== "object" || Array.isArray(b)) throw new Error("forme"); } catch { return NextResponse.json({ error: "Requête invalide" }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true, token: "ignored" }); // champ piège pour les robots
  let r: Awaited<ReturnType<typeof createBooking>>;
  try { r = await createBooking({
    serviceId: String(b.serviceId ?? ""), date: String(b.date ?? ""), minutes: Number(b.minutes),
    staffId: b.staffId ? String(b.staffId) : null, name: String(b.name ?? ""), phone: String(b.phone ?? ""),
    email: b.email ? String(b.email) : null, consentReminders: b.consentReminders === true, note: String(b.note ?? "").slice(0, 500),
    source: "site",
  }); } catch (e) {
    console.error("Réservation non enregistrée :", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Votre réservation n'a pas pu être enregistrée. Réessayez dans un instant, ou écrivez-nous sur WhatsApp." }, { status: 500 });
  }
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.code === "taken" ? 409 : 422 });
  return NextResponse.json({ ok: true, token: r.booking.token });
}
