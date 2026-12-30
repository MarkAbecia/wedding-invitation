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
  const box = "w-full rounded-full bg-white text-ink";
  return (
    <form onSubmit={submit} className="grid gap-4 text-left">
      <Label className={field}>Full name<Input className={box} name="name" required maxLength={80} autoComplete="name" /></Label>
      <Label className={field}>Email<Input className={box} name="email" type="email" required maxLength={120} autoComplete="email" /></Label>
      <div className={field}>
        <Label htmlFor="attending">Are you coming?</Label>
        <Select name="attending" required>
          <SelectTrigger id="attending" className={box}><SelectValue placeholder="Choose one" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="yes">Yes, I will be there</SelectItem>
            <SelectItem value="no">Sorry, I can’t make it</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className={field}>
        <Label htmlFor="guests">Seats, including you</Label>
        <Select name="guests" defaultValue="1">
          <SelectTrigger id="guests" className={box}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="1">1</SelectItem><SelectItem value="2">2</SelectItem></SelectContent>
        </Select>
      </div>
      <Label className={field}>Message or food notes<Textarea className={box} name="message" rows={3} maxLength={500} /></Label>
      <input name="website" className="absolute -left-[9999px]" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <Label className="flex items-start gap-3 leading-snug">
        <Checkbox name="consent" required className="bg-white" />
        I agree that these details are used only to plan this wedding.
      </Label>
      {error && <p role="alert">{error}</p>}
      <Button size="lg" className="rounded-full" disabled={status === "sending"}>{status === "sending" ? "Sending RSVP…" : "Send RSVP"}</Button>
    </form>
  );
}
