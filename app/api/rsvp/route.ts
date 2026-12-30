import { z } from "zod";
import { wedding } from "@/lib/wedding";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(120),
  attending: z.enum(["yes", "no"]),
  guests: z.coerce.number().int().min(1).max(2),
  message: z.string().max(500).default(""),
  website: z.string().max(0).default(""), // bot trap
  consent: z.literal("on"),
});

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("Please check your details and try again.", 400);

  const { APPS_SCRIPT_URL, RSVP_SECRET } = process.env;
  if (!APPS_SCRIPT_URL || !RSVP_SECRET) return fail("RSVP is not set up yet.", 500);

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ ...parsed.data, secret: RSVP_SECRET, wedding }),
      signal: AbortSignal.timeout(20000),
    });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error);
    return Response.json({ ok: true });
  } catch {
    return fail("Could not save your RSVP. Please try again.", 502);
  }
}
