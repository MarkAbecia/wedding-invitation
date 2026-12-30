import { Church, Camera, GlassWater, Heart, Utensils } from "lucide-react";
import { wedding as w } from "@/lib/wedding";
import { Deck } from "./deck";
import { Envelope } from "./envelope";
import { Countdown, DressCode, Faq, Gallery } from "./experience";
import { Florals, Petals } from "./scenery";
import RsvpForm from "./rsvp-form";
import Music from "./music";

const map = (p: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p)}`;
const icons = [GlassWater, Church, Utensils, Camera];

function Slide({ tone, photo, children }: { tone: "ink" | "paper" | "photo"; photo?: string; children: React.ReactNode }) {
  return (
    <section className={`page ${tone}`}>
      {photo && <img src={photo} alt="" className="backdrop" />}
      {tone !== "photo" && <Florals />}
      <div className="content"><div className="card">{children}</div></div>
    </section>
  );
}

function Calendar() {
  const [y, m, d] = w.dateISO.slice(0, 10).split("-").map(Number);
  const offset = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const month = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en", { month: "long", timeZone: "UTC" });
  return (
    <div>
      <h2>{month} {y}</h2>
      <div className="calendar">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: offset }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => (
          <span key={i} className={i + 1 === d ? "day" : ""}>{i + 1 === d && <Heart aria-hidden />}{i + 1}</span>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className="phone">
      <Music />
      <Envelope>
      <Petals />
      <Deck labels={["Cover", "Dear guests", "Date and venue", "Gallery", "Timeline", "Dress code", "RSVP", "Farewell"]}>
        <Slide tone="photo" photo="/photos/hero.jpg">
          <p className="caps">Invitation to our wedding</p>
          <h2>{w.groom} &amp; {w.bride}</h2>
          <p className="text-2xl tracking-widest">{w.dateText}</p>
          <Countdown />
          <p>Swipe to see more</p>
        </Slide>
        <Slide tone="paper">
          <h2>Dear guests</h2>
          <img src="/photos/story.jpg" alt="The couple" className="mx-auto h-76 w-64 rounded-t-full object-cover" />
          <p className="text-xl">{w.story}</p>
          <Heart className="mx-auto text-grape" aria-hidden />
        </Slide>
        <Slide tone="paper">
          <div className="mx-auto w-full max-w-md space-y-5">
            <div className="rounded-2xl border border-current/10 px-4 py-3">
              <Calendar />
            </div>

            <div>
              <h2 className="mb-3">The venue</h2>
              <div className="space-y-4">
                {[...new Set(w.events.map((e) => e.place))].map((p, i) => (
                  <article key={p} className="overflow-hidden rounded-2xl border border-current/10">
                    <div className="flex items-center justify-between gap-3 px-4 py-3">
                      <span className="text-left">
                        <small className="caps block">Venue {i + 1}</small>
                        <span className="block text-base font-medium">{p}</span>
                      </span>
                      <a
                        href={map(p)}
                        target="_blank"
                        rel="noreferrer"
                        className="pill shrink-0"
                      >
                        View map
                      </a>
                    </div>
                    <iframe
                      src={`https://www.google.com/maps?q=${encodeURIComponent(p)}&output=embed`}
                      title={`Map of ${p}`}
                      className="h-44 w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Slide>
        <Slide tone="ink"><h2>Our moments</h2><Gallery /></Slide>
        <Slide tone="ink">
          <h2>Timeline</h2>
          <ol className="timeline">
            {w.events.map((e, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={e.name}>
                  <Icon aria-hidden strokeWidth={1.25} />
                  <div><time>{e.time}</time><p>{e.name}</p><small>{e.note}</small></div>
                </li>
              );
            })}
          </ol>
        </Slide>
        <Slide tone="paper"><h2>Dress code</h2><p>{w.attire}</p><DressCode /></Slide>
        <Slide tone="paper"><h2>Kindly reply</h2><p>Please confirm your attendance by {w.rsvpBy}.</p><RsvpForm /></Slide>
        <Slide tone="photo" photo="/photos/1.jpg">
          <p>See you there, with love</p>
          <h2>{w.groom} &amp; {w.bride}</h2>
        </Slide>
      </Deck>
      </Envelope>
    </div>
  );
}
