import React from 'react';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface Row { icon: LucideIcon; label: string }
interface Badge { icon: LucideIcon; label: string; accent?: boolean }

/** A small interface card on a navy panel, with two badges below. Used in place of photos in page introductions. */
const PanelVisual: React.FC<{ title: string; rows: Row[]; badges: Badge[]; numbered?: boolean }> = ({ title, rows, badges, numbered = false }) => (
  <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
    <div className="relative overflow-hidden rounded-lg bg-navy-deep bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1.2px)] bg-[length:16px_16px] px-6 pb-12 pt-6 sm:px-8 sm:pt-8">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orchid/25 blur-3xl" />
      <div className="relative rounded-md bg-white p-4 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[0.8rem] font-semibold text-ink">{title}</span>
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
            <span className="h-1.5 w-1.5 rounded-full bg-orchid" />
          </span>
        </div>
        <ul className="space-y-2">
          {rows.map(({ icon: Icon, label }, i) => (
            <li key={label} className="flex items-center gap-3 rounded border border-line px-3 py-2">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded ${i === 0 ? 'bg-navy text-white' : 'bg-mist text-navy'}`}>
                <Icon size={15} strokeWidth={1.9} />
              </span>
              <span className="text-[0.82rem] font-semibold text-ink">{label}</span>
              {numbered ? (
                <span className="ml-auto text-[0.72rem] font-semibold tabular-nums text-slate/70">0{i + 1}</span>
              ) : (
                <ArrowRight size={14} className="ml-auto text-slate/60" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="relative -mt-5 flex flex-wrap justify-center gap-2 px-1">
      {badges.map(({ icon: Icon, label, accent }) => (
        <span key={label} className="flex items-center gap-2 rounded-md border border-line bg-white px-2.5 py-2 shadow-[0_14px_30px_-18px_rgba(15,37,73,0.5)]">
          <Icon size={15} className={accent ? 'text-orchid' : 'text-navy'} />
          <span className="text-[0.72rem] font-semibold text-ink sm:text-[0.78rem]">{label}</span>
        </span>
      ))}
    </div>
  </div>
);

export default PanelVisual;
