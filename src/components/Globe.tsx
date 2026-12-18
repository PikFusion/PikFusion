import React, { useEffect, useRef } from 'react';
import { places } from '../data/places';

const RAD = Math.PI / 180;
const TILT = -18 * RAD; // look slightly down on the northern hemisphere
const START = -68; // centre longitude at load: Europe, the Gulf and India in view
const SPEED = 4; // degrees per second

type Vec = [number, number, number];
const toVec = (lat: number, lon: number): Vec => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];

/** Rotates a point on the unit sphere and returns screen-space x, y (unit disc) and depth z (towards the viewer). */
const project = (v: Vec, rot: number): Vec => {
  const c = Math.cos(rot * RAD), s = Math.sin(rot * RAD);
  const x = v[0] * c - v[1] * s;
  const y = v[0] * s + v[1] * c;
  const ct = Math.cos(TILT), st = Math.sin(TILT);
  const z = x * ct - v[2] * st;
  const up = x * st + v[2] * ct;
  return [y, -up, z];
};

/** Points along the great circle from a to b, lifted off the surface in the middle. */
const arcPoints = (a: Vec, b: Vec, n = 48): Vec[] => {
  const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const lift = 0.04 + w * 0.06;
  const pts: Vec[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w);
    const h = 1 + lift * Math.sin(Math.PI * t);
    pts.push([(a[0] * s1 + b[0] * s2) * h, (a[1] * s1 + b[1] * s2) * h, (a[2] * s1 + b[2] * s2) * h]);
  }
  return pts;
};

const home = places.find((p) => p.home)!;
const homeVec = toVec(home.lat, home.lon);
const markers = places.map((p) => ({ ...p, v: toVec(p.lat, p.lon) }));
const arcs = places
  .filter((p) => !p.home && Math.abs(p.lat - home.lat) + Math.abs(p.lon - home.lon) > 6)
  .map((p) => arcPoints(homeVec, toVec(p.lat, p.lon)));

const sideClass = {
  tl: 'right-2 bottom-2',
  tr: 'left-2 bottom-2',
  bl: 'right-2 top-2',
  br: 'left-2 top-2',
};

/** A dotted globe that turns slowly and can be dragged, marking where PikFusion's client websites are. */
const Globe: React.FC = () => {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const box = wrap.current, cv = canvas.current;
    if (!box || !cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dots: Vec[] = [];
    let rot = START, size = 0, dpr = 1, visible = false, frame = 0, last = 0, idle = 0;
    let drag: { x: number; rot: number } | null = null;

    const draw = () => {
      const r = size * 0.43, c = size / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = '#334A73';
      for (const d of dots) {
        const p = project(d, rot);
        if (p[2] <= 0.02) continue;
        ctx.globalAlpha = 0.18 + 0.72 * p[2];
        ctx.beginPath();
        ctx.arc(c + p[0] * r, c + p[1] * r, size * 0.0038 * (0.55 + 0.45 * p[2]), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#A73AAF';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      for (const arc of arcs) {
        ctx.beginPath();
        let pen = false;
        for (const v of arc) {
          const p = project(v, rot);
          if (p[2] > 0 || Math.hypot(p[0], p[1]) > 1) {
            if (pen) ctx.lineTo(c + p[0] * r, c + p[1] * r);
            else ctx.moveTo(c + p[0] * r, c + p[1] * r);
            pen = true;
          } else pen = false;
        }
        ctx.stroke();
      }
      markers.forEach((m, i) => {
        const p = project(m.v, rot);
        const x = c + p[0] * r, y = c + p[1] * r, front = p[2] > 0.05;
        if (front) {
          if (m.home) {
            ctx.fillStyle = 'rgba(167,58,175,0.18)';
            ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = m.home ? '#A73AAF' : '#173567';
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(x, y, m.home ? 5.5 : 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        const el = labels.current[i];
        if (el) {
          el.style.transform = `translate(${x}px, ${y}px)`;
          el.style.opacity = front ? String(Math.min(1, (p[2] - 0.05) * 5)) : '0';
        }
      });
    };

    const resize = () => {
      size = box.clientWidth;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = size * dpr;
      cv.height = size * dpr;
      draw();
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!drag && now > idle) rot += SPEED * dt;
      draw();
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!still && visible && !frame && dots.length) { last = 0; frame = requestAnimationFrame(tick); }
    };

    const down = (e: PointerEvent) => { drag = { x: e.clientX, rot }; cv.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      rot = drag.rot + ((e.clientX - drag.x) / size) * 180;
      if (!frame) draw();
    };
    const up = () => { drag = null; idle = performance.now() + 1500; };
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);

    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !dots.length) {
        fetch('/img/globe-dots.json')
          .then((r) => r.json())
          .then((flat: number[]) => {
            for (let i = 0; i < flat.length; i += 2) dots.push(toVec(flat[i] / 10, flat[i + 1] / 10));
            draw();
            start();
          })
          .catch(() => undefined);
      } else start();
    }, { rootMargin: '200px' });
    io.observe(box);

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
      cv.removeEventListener('pointerdown', down);
      cv.removeEventListener('pointermove', move);
      cv.removeEventListener('pointerup', up);
      cv.removeEventListener('pointercancel', up);
    };
  }, []);

  return (
    <div ref={wrap} className="globe relative mx-auto aspect-square w-full max-w-[38rem] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-[7%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#F4F6FA_55%,#E2E8F1_100%)] shadow-[0_40px_80px_-40px_rgba(15,37,73,0.35),inset_-12px_-18px_40px_rgba(23,53,103,0.08)]"
      />
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />
      <ul aria-hidden="true" className="pointer-events-none absolute inset-0">
        {markers.map((m, i) => (
          <li key={m.name} ref={(el) => { labels.current[i] = el; }} className="absolute left-0 top-0 opacity-0">
            <span
              className={`absolute whitespace-nowrap rounded border bg-white px-2 py-0.5 text-[0.75rem] font-semibold shadow-[0_2px_8px_-4px_rgba(14,27,51,0.35)] ${sideClass[m.side]} ${m.home ? 'border-orchid/40 text-orchid' : 'border-line text-ink'}`}
            >
              {m.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Globe;
