"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function Music({ src = "/music.mp3" }: { src?: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);

  // Browsers block sound until the guest interacts, so start on the first tap or key press.
  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.5; // iPhones ignore this and use the device volume
    el.play().catch(() => {}); // Attempt autoplay; browsers may require a user gesture.

    const events = ["click", "touchend", "keydown"] as const;
    const stop = () => events.forEach((e) => document.removeEventListener(e, start, true));
    function start(e: Event) {
      if (button.current?.contains(e.target as Node)) return; // the button handles itself
      el!.play().then(stop).catch(() => {}); // if blocked, try again on the next tap
    }
    events.forEach((e) => document.addEventListener(e, start, true));
    el.addEventListener("play", stop);

    // Pause when the guest leaves the tab or app, resume when they return.
    let resume = false;
    const onVisibility = () => {
      if (document.hidden) {
        resume = !el.paused;
        el.pause();
      } else if (resume) {
        el.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      el.removeEventListener("play", stop);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <audio
        ref={audio}
        src={src}
        autoPlay
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        ref={button}
        type="button"
        onClick={toggle}
        aria-label={playing ? "Mute music" : "Play music"}
        className="fixed right-3 top-3 z-100 grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur"
      >
        {playing ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
      </button>
    </>
  );
}
