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
    <Tabs defaultValue={w.dress[0].who} className="items-center">
      <TabsList className="h-auto flex-wrap">
        {w.dress.map((d) => <TabsTrigger key={d.who} value={d.who}>{d.who}</TabsTrigger>)}
      </TabsList>
      {w.dress.map((d) => (
        <TabsContent key={d.who} value={d.who} className="w-full rounded-2xl bg-white px-6 py-8 text-ink">
          <div className="mb-6 flex justify-center">
            {d.colors.map((c) => <i key={c} className="-ml-2 h-14 w-10 rounded-full border-2 border-ink" style={{ background: c }} />)}
          </div>
          <p><b>Women:</b> {d.women}</p><p><b>Men:</b> {d.men}</p><p><b>Please avoid:</b> {d.avoid}</p>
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
