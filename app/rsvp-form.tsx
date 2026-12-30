"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function RsvpForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const data = Object.fromEntries(new FormData(e.currentTarget));
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="text-xl">
        Thank you! Your RSVP is saved. Check your email (and spam folder) for the confirmation.
      </div>
    );

  const field = "grid gap-2";
  const box = "h-12 w-full border-0 bg-transparent text-ink shadow-none outline-none focus-visible:ring-0";

  return (
    <form onSubmit={submit} className="grid gap-5 text-left">
      <div className="grid gap-5">
        <div className={field}>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" className={box} name="name" required maxLength={80} autoComplete="name" placeholder="Your full name" />
        </div>
        <div className={field}>
          <Label htmlFor="email">Email address</Label>
          <Input id="email" className={box} name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@example.com" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className={field}>
          <Label htmlFor="attending">Will you be attending?</Label>
          <Select name="attending" required>
            <SelectTrigger id="attending" className={box}><SelectValue placeholder="Choose an option" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Yes, I’ll be there</SelectItem>
              <SelectItem value="no">Sorry, I can’t make it</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className={field}>
          <Label htmlFor="guests">Number of seats</Label>
          <Select name="guests" defaultValue="1">
            <SelectTrigger id="guests" className={box}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 seat</SelectItem>
              <SelectItem value="2">2 seats</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className={field}>
        <Label htmlFor="message">Message or dietary notes <span className="font-normal opacity-70">(optional)</span></Label>
        <Textarea id="message" className="min-h-28 w-full rounded-2xl border-white/70 bg-white/95 px-4 py-3 text-ink shadow-sm focus-visible:ring-ink/20" name="message" rows={3} maxLength={500} placeholder="Share a message or let us know about any dietary needs" />
      </div>

      <input name="website" className="absolute left-[-9999px]" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <Label className="flex items-start gap-3 rounded-2xl border border-white/50 bg-white/20 px-4 py-3 leading-snug">
        <Checkbox name="consent" required className="mt-0.5 border-ink/40 bg-white data-[state=checked]:border-ink data-[state=checked]:bg-ink" />
        <span>I agree that these details may be used only to plan the wedding.</span>
      </Label>

      {error && <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <Button type="submit" size="lg" className="h-12 w-full rounded-full text-base shadow-md" disabled={status === "sending"}>
        {status === "sending" ? "Sending your RSVP…" : "Send RSVP"}
      </Button>
    </form>
  );
}
