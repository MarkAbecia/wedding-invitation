"use client";
import { useEffect, useState } from "react";
import { wedding as w } from "@/lib/wedding";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Date.parse(w.dateISO) - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.floor((left ?? 0) / 1000);
  return (
    <p className="min-h-6 tabular-nums">
      {left !== null && `${Math.floor(s / 86400)} days, ${Math.floor(s / 3600) % 24} hours, ${Math.floor(s / 60) % 60} minutes and ${s % 60} seconds to go`}
    </p>
  );
}

export function Gallery() {
  return (
    <div className="mosaic">
      {w.gallery.map((src, i) => (
        <Dialog key={src}>
          <DialogTrigger aria-label={`View photo ${i + 1}`}><img src={src} alt="" loading="lazy" /></DialogTrigger>
          <DialogContent className="bg-ink p-2 text-white" aria-describedby={undefined}>
            <DialogTitle className="sr-only">Photo {i + 1}</DialogTitle>
            <img src={src} alt={`Photo ${i + 1}`} className="max-h-[80vh] w-full object-contain" />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}

export function DressCode() {
  return (
    <Tabs defaultValue={w.dress[0].who} className="mx-auto w-full max-w-3xl gap-6">
      <TabsList className="mx-auto h-auto w-full max-w-md flex-wrap justify-center gap-1 rounded-full border border-ink/10 bg-white/70 p-1.5 shadow-sm">
        {w.dress.map((d) => (
          <TabsTrigger
            key={d.who}
            value={d.who}
            className="flex-1 rounded-full px-5 py-2.5 text-sm font-medium data-[state=active]:bg-ink data-[state=active]:text-white data-[state=active]:shadow-md"
          >
            {d.who}
          </TabsTrigger>
        ))}
      </TabsList>

      {w.dress.map((d) => (
        <TabsContent
          key={d.who}
          value={d.who}
          className="mt-0 w-full overflow-hidden rounded-3xl border border-ink/10 bg-white text-ink shadow-[0_20px_50px_-30px_rgba(36,32,28,0.35)]"
        >
          <div className="border-b border-ink/10 px-6 py-7 text-center sm:px-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-ink/50">Palette</p>
            <div className="flex justify-center -space-x-3">
              {d.colors.map((c, i) => (
                <i
                  key={c}
                  className="h-16 w-16 rounded-full border-4 border-white shadow-md ring-1 ring-ink/10 sm:h-20 sm:w-20"
                  style={{ background: c, zIndex: d.colors.length - i }}
                  aria-label={`Dress code color ${c}`}
                  role="img"
                />
              ))}
            </div>
          </div>

          <div className="grid gap-px bg-ink/10 sm:grid-cols-2">
            <div className="bg-white px-6 py-6 sm:px-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">Women</p>
              <p className="leading-relaxed">{d.women}</p>
            </div>
            <div className="bg-white px-6 py-6 sm:px-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">Men</p>
              <p className="leading-relaxed">{d.men}</p>
            </div>
            <div className="bg-ink/[0.035] px-6 py-5 sm:col-span-2 sm:px-8">
              <p className="text-sm"><span className="font-semibold">Please avoid:</span> {d.avoid}</p>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export function Faq() {
  return (
    <Accordion type="single" collapsible>
      {w.faq.map((f) => (
        <AccordionItem key={f.q} value={f.q} className="border-ink">
          <AccordionTrigger className="text-lg">{f.q}</AccordionTrigger>
          <AccordionContent className="text-base">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
