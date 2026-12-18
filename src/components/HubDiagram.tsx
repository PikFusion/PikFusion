import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud } from 'lucide-react';
import { serviceIcons } from './ui/serviceIcons';

const W = 520;
const H = 440;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

/** Service nodes around the PikFusion hub. x, y are node centres; path runs from the node to the hub. */
const nodes = [
  { name: 'IT Services', to: '/services/it-services', x: 460, y: 220, path: 'M428 220H316', end: [316, 220] },
  { name: 'Cloud & DevOps', to: '/services/it-services#cloud-devops', icon: Cloud, x: 80, y: 78, path: 'M112 78H226a14 14 0 0 1 14 14V164', end: [240, 164] },
  { name: 'AI & ML', to: '/services/ai-ml', x: 350, y: 52, path: 'M318 52H294a14 14 0 0 0-14 14V164', end: [280, 164] },
  { name: 'Outsourcing', to: '/services/outsourcing', x: 82, y: 220, path: 'M114 220H204', end: [204, 220] },
  { name: 'Medical Coding', to: '/services/medical-coding', x: 240, y: 380, path: 'M240 348V276', end: [240, 276] },
  { name: 'Healthcare BPO', to: '/services/healthcare-bpo', x: 440, y: 352, path: 'M408 352H314a14 14 0 0 1-14-14V276', end: [300, 276] },
] as const;

/** The home page diagram: a circuit core connected to each service area, with small charges running along the lines. */
const HubDiagram: React.FC = () => (
  <div className="relative mx-auto mb-6 w-full max-w-[34rem]" style={{ aspectRatio: `${W} / ${H}` }}>
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <filter id="hub-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="hub-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1D3F7A" />
          <stop offset="100%" stopColor="#0F2549" />
        </radialGradient>
      </defs>

      {/* Lines from each service to the core, each carrying a short charge that sparks on arrival. */}
      {nodes.map((n) => <path key={n.name} d={n.path} fill="none" stroke="#DCE2EC" strokeWidth="1.5" />)}
      {nodes.map((n, i) => {
        const delay = { animationDelay: `${i * 0.62}s` };
        return (
          <g key={`${n.name}-charge`}>
            <path d={n.path} pathLength={100} fill="none" stroke="#A73AAF" strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round" className="hub-trail" style={delay} />
            <path d={n.path} pathLength={100} fill="none" stroke="#C25BCB" strokeWidth="2.2" strokeLinecap="round" filter="url(#hub-glow)" className="hub-bolt" style={delay} />
            <circle cx={n.end[0]} cy={n.end[1]} r="5" fill="#E7A6EC" filter="url(#hub-glow)" className="hub-spark" style={delay} />
          </g>
        );
      })}

      {/* The core: a chip whose traces and centre light up as each charge arrives. */}
      <g>
        {[184, 202, 220, 238, 256].map((v) => (
          <g key={v} stroke="#C9D2E0" strokeWidth="2" strokeLinecap="round">
            <path d={`M${v + 20} 158v-6`} />
            <path d={`M${v + 20} 282v6`} />
            <path d={`M198 ${v}h-6`} />
            <path d={`M322 ${v}h6`} />
          </g>
        ))}
        <rect x="204" y="164" width="112" height="112" rx="14" fill="#fff" stroke="#DCE2EC" strokeWidth="1.5" />
        <rect x="222" y="182" width="76" height="76" rx="10" fill="url(#hub-core)" />
        <g fill="none" stroke="#3D5D96" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M260 220V194M260 220V246M260 220H234M260 220H286" />
          <path d="M260 206h12v-8M260 234h-12v8M272 220v12h8M248 220v-12h-8" />
        </g>
        <g fill="none" stroke="#E7A6EC" strokeWidth="1.5" strokeLinecap="round" className="hub-traces">
          <path d="M260 220V194" pathLength={100} />
          <path d="M260 220V246" pathLength={100} />
          <path d="M260 220H234" pathLength={100} />
          <path d="M260 220H286" pathLength={100} />
        </g>
        <g fill="#7F9AC9">
          <circle cx="272" cy="198" r="1.8" />
          <circle cx="248" cy="242" r="1.8" />
          <circle cx="280" cy="232" r="1.8" />
          <circle cx="240" cy="208" r="1.8" />
        </g>
        <circle cx="260" cy="220" r="15" fill="#A73AAF" fillOpacity="0.22" className="hub-pulse" />
        <circle cx="260" cy="220" r="7" fill="#C25BCB" filter="url(#hub-glow)" className="hub-heart" />
        <circle cx="260" cy="220" r="2.6" fill="#fff" />
      </g>
    </svg>

    <ul>
      {nodes.map((n) => {
        const Icon = 'icon' in n ? n.icon : serviceIcons[n.to];
        return (
          <li key={n.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: pct(n.x, W), top: pct(n.y, H), width: pct(64, W) }}>
            <Link
              to={n.to}
              className="group relative flex aspect-square w-full items-center justify-center rounded-lg border border-line bg-white text-navy shadow-[0_10px_24px_-16px_rgba(15,37,73,0.45)] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-navy"
            >
              <Icon className="h-[38%] w-[38%]" strokeWidth={1.75} aria-hidden="true" />
              <span
                className="pointer-events-none absolute left-1/2 top-[calc(100%+8px)] -translate-x-1/2 whitespace-nowrap text-[0.66rem] font-semibold text-slate sm:text-[0.8rem]"
              >
                {n.name}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  </div>
);

export default HubDiagram;
