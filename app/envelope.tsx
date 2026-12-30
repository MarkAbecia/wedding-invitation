"use client";
import { useEffect, useState } from "react";
import { wedding as w } from "@/lib/wedding";

export function Envelope({ children }: { children: React.ReactNode }) {
  const [step, setStep] = useState<"closed" | "opening" | "leaving" | "open">("closed");
  useEffect(() => {
    if (step === "closed" || step === "open") return;
    const t = setTimeout(() => setStep(step === "opening" ? "leaving" : "open"), step === "opening" ? 1500 : 700);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <>
      {/* mounted only after opening, so the first slide animates in view */}
      {(step === "leaving" || step === "open") && children}
      {step !== "open" && (
        <div className={`gate ${step}`}>
          <img src="/floral.png" alt="" className="floral bottom" />
          <img src="/floral.png" alt="" className="floral top" />
          <p className="gate-title">You’re invited</p>
          <button className="envelope" onClick={() => setStep("opening")} disabled={step !== "closed"} aria-label="Open the invitation">
            <span className="letter">{w.groom} &amp; {w.bride}</span>
            <span className="pocket" />
            <span className="flap" />
            <span className="seal">{w.groom[0]}{w.bride[0]}</span>
          </button>
          <p>Tap the seal to open</p>
        </div>
      )}
    </>
  );
}
