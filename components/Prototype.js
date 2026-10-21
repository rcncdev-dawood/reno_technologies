"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Eye, EyeOff, Home, ListTree, RotateCcw } from "lucide-react";
import { FLOWS, NAV_TARGETS, SCREENS, START } from "@/lib/prototype";

const pct = (n, total) => `${(n / total) * 100}%`;

function Spot({ spot, w, h, show, onGo }) {
  const [x, y, sw, sh, to] = spot;
  return (
    <button
      type="button"
      aria-label={`Go to ${to}`}
      onClick={() => onGo(to)}
      className={`proto-spot ${show ? "show" : ""}`}
      style={{ left: pct(x, w), top: pct(y, h), width: pct(sw, w), height: pct(sh, h) }}
    />
  );
}

export default function Prototype() {
  const [stack, setStack] = useState([START]);
  const [dir, setDir] = useState("fwd");
  const [show, setShow] = useState(false);
  const [list, setList] = useState(false);
  const bodyRef = useRef(null);

  const current = stack[stack.length - 1];
  const screen = SCREENS[current];

  const go = useCallback((to) => {
    if (to === "back") {
      setDir("back");
      setStack((s) => (s.length > 1 ? s.slice(0, -1) : ["dashboard"]));
      return;
    }
    if (!SCREENS[to]) return;
    setDir("fwd");
    setStack((s) => {
      if (s[s.length - 1] === to) return s;
      // tab screens: history reset, taaki back sahi lage
      if (NAV_TARGETS.includes(to)) return [to];
      return [...s, to];
    });
  }, []);

  // Har naye screen par top se shuru + agle screens ki images pehle se load
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
    const targets = new Set([
      ...screen.spots.map((s) => s[4]),
      ...(screen.barSpots || []).map((s) => s[4]),
      ...(screen.bar === "nav" ? NAV_TARGETS : []),
    ]);
    targets.forEach((t) => {
      const sc = SCREENS[t];
      if (!sc) return;
      new Image().src = `/prototype/${t}.webp`;
      if (sc.barH) new Image().src = `/prototype/${t}-bar.webp`;
    });
  }, [current, screen]);

  const groups = useMemo(() => {
    const g = {};
    Object.values(SCREENS).forEach((s) => (g[s.group] ||= []).push(s));
    return g;
  }, []);

  const hasBar = !!screen.barH;
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_320px]">
      <div className="flex flex-col items-center gap-5">
        {/* controls */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button className="btn btn-ghost !px-4 !py-2 !min-h-0" onClick={() => go("back")} disabled={stack.length < 2}>
            <ArrowLeft size={16} /> Back
          </button>
          <button className="btn btn-ghost !px-4 !py-2 !min-h-0" onClick={() => { setDir("back"); setStack([START]); }}>
            <RotateCcw size={16} /> Restart
          </button>
          <button className="btn btn-ghost !px-4 !py-2 !min-h-0" onClick={() => go("dashboard")}>
            <Home size={16} /> Dashboard
          </button>
          <button className="btn btn-ghost !px-4 !py-2 !min-h-0" onClick={() => setShow((v) => !v)} aria-pressed={show}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />} {show ? "Hide" : "Show"} hotspots
          </button>
          <button className="btn btn-ghost !px-4 !py-2 !min-h-0 lg:!hidden" onClick={() => setList((v) => !v)}>
            <ListTree size={16} /> All screens
          </button>
        </div>

        {/* phone */}
        <div className="proto-phone">
          <div className="proto-screen" key={current} data-dir={dir}>
            <div className="proto-body" ref={bodyRef}>
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/prototype/${current}.webp`} alt={screen.title} width={screen.w} height={screen.h} draggable={false} />
                {screen.spots.map((s, i) => (
                  <Spot key={i} spot={s} w={screen.w} h={screen.h} show={show} onGo={go} />
                ))}
              </div>
            </div>
            {hasBar && (
              <div className="proto-bar">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/prototype/${current}-bar.webp`} alt="" width={screen.w} height={screen.barH} draggable={false} />
                  {screen.barSpots
                    ? screen.barSpots.map((s, i) => (
                        <Spot key={i} spot={s} w={screen.w} h={screen.barH} show={show} onGo={go} />
                      ))
                    : NAV_TARGETS.map((t, i) => (
                        <Spot key={t} spot={[i * 156, 0, 156, screen.barH, t]} w={780} h={screen.barH} show={show} onGo={go} />
                      ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="max-w-sm text-center text-sm text-[var(--muted)]">
          <b className="text-[var(--text)]">{screen.title}</b> &middot; Tap buttons, cards and the bottom tabs. Scroll inside the
          phone. Demo mode: koi bhi login chalega.
        </p>
      </div>

      {/* screen list */}
      <aside className={`card max-h-[80vh] overflow-y-auto !p-4 ${list ? "block" : "hidden"} lg:block`}>
        <h3 className="font-display mb-3 text-lg font-bold">All screens ({Object.keys(SCREENS).length})</h3>
        {Object.entries(groups).map(([name, items]) => (
          <div key={name} className="mb-4">
            <div className="mb-1.5 text-xs uppercase tracking-widest text-[var(--teal-2)]">{name}</div>
            <div className="flex flex-wrap gap-1.5">
              {items.map((s) => (
                <button
                  key={s.slug}
                  onClick={() => { setStack([s.slug]); setDir("fwd"); setList(false); }}
                  className={`chip !py-1.5 !text-xs ${s.slug === current ? "!border-[var(--teal-2)] !text-[var(--teal-2)]" : ""}`}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-2 flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
          {FLOWS.map((f) => (
            <button key={f.to} onClick={() => go(f.to)} className="btn btn-ghost !min-h-0 !px-3 !py-1.5 !text-xs">
              {f.label}
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
