import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, List, Share2, MoveHorizontal } from 'lucide-react';
import { nodes as rawNodes, edges as rawEdges, nodeTypes, layout } from '../data/graph.js';

/*
  Interactive knowledge graph of research, projects, and expertise.
  - Hand-placed layout (src/data/graph.js) rendered as static SVG, so the
    prerendered markup and the hydrated client markup are identical.
  - Encoding: 3 categorical hues (validated colour-blind safe, all pairs, both
    themes) + distinct shapes + always-visible labels + legend + list view.
*/

const VB = { x: 0, y: 34, w: 1010, h: 612 };

const neighbours = (() => {
  const map = Object.fromEntries(rawNodes.map((n) => [n.id, new Set()]));
  rawEdges.forEach(([a, b]) => {
    map[a].add(b);
    map[b].add(a);
  });
  return map;
})();

const byId = Object.fromEntries(rawNodes.map((n) => [n.id, n]));
const pos = (id) => ({ x: layout[id][0], y: layout[id][1], side: layout[id][2] });

function Shape({ type, size = 1, className = '' }) {
  if (type === 'hub') return <circle r={17 * size} className={className} />;
  if (type === 'research') return <circle r={10.5 * size} className={className} />;
  if (type === 'project') {
    const s = 19 * size;
    return <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={4} className={className} />;
  }
  const d = 12.5 * size;
  return <path d={`M0 ${-d} L${d} 0 L0 ${d} L${-d} 0 Z`} className={className} />;
}

const fillFor = {
  hub: 'fill-ink',
  research: 'fill-kg-research',
  project: 'fill-kg-project',
  skill: 'fill-kg-skill',
};

export function LegendSwatch({ type }) {
  return (
    <svg viewBox="-14 -14 28 28" className="h-4 w-4 shrink-0" aria-hidden="true">
      <Shape type={type} size={type === 'hub' ? 0.75 : 1} className={fillFor[type]} />
    </svg>
  );
}

function GraphSvg({ selected, active, pinned, onSelect, onActive }) {
  const focus = active || (pinned ? selected : null);
  const lit = focus ? new Set([focus, ...neighbours[focus]]) : null;

  return (
    <svg
      viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
      className="h-auto w-full min-w-[820px] select-none md:min-w-0"
      role="group"
      aria-label="Knowledge graph of research, projects, and expertise. Use Tab to move between nodes and Enter to select one."
    >
      <g>
        {rawEdges.map(([a, b]) => {
          const on = Boolean(focus) && (a === focus || b === focus);
          return (
            <line
              key={`${a}-${b}`}
              x1={pos(a).x}
              y1={pos(a).y}
              x2={pos(b).x}
              y2={pos(b).y}
              className={`transition-[stroke,opacity] duration-300 ${on ? 'stroke-accent' : 'stroke-faint/40 dark:stroke-faint/75'}`}
              strokeWidth={on ? 2.25 : 1.4}
              opacity={lit && !on ? 'var(--kg-edge-dim-opacity, 0.3)' : 1}
            />
          );
        })}
      </g>
      {rawNodes.map((n) => {
        const p = pos(n.id);
        const dim = lit && !lit.has(n.id);
        const isSel = selected === n.id;
        const gap = n.type === 'hub' ? 30 : 20;
        const { lx, ly, anchor } = {
          r: { lx: gap, ly: 5.5, anchor: 'start' },
          l: { lx: -gap, ly: 5.5, anchor: 'end' },
          t: { lx: 0, ly: -gap + 2, anchor: 'middle' },
          b: { lx: 0, ly: gap + 13, anchor: 'middle' },
        }[p.side];
        const conns = [...neighbours[n.id]].map((id) => byId[id].label).join(', ');
        return (
          <g
            key={n.id}
            transform={`translate(${p.x} ${p.y})`}
            role="button"
            tabIndex={0}
            aria-pressed={isSel}
            aria-label={`${n.label}, ${nodeTypes[n.type].label}. Connected to ${conns}.`}
            className="cursor-pointer outline-none [&:focus-visible_.ring]:opacity-100"
            style={{ opacity: dim ? 'var(--kg-node-dim-opacity, 0.25)' : 1, transition: 'opacity 300ms' }}
            onClick={() => onSelect(n.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(n.id);
              }
            }}
            onMouseEnter={() => onActive(n.id)}
            onMouseLeave={() => onActive(null)}
            onFocus={() => onActive(n.id)}
            onBlur={() => onActive(null)}
          >
            {/* generous invisible hit target */}
            <circle r={26} fill="transparent" />
            <circle
              r={n.type === 'hub' ? 25 : 19}
              className={`ring fill-none stroke-accent transition-opacity ${isSel ? 'opacity-100' : 'opacity-0'}`}
              strokeWidth={2}
            />
            <Shape type={n.type} className={`${fillFor[n.type]} stroke-surface`} />
            {n.type === 'hub' && <circle r={5} className="fill-accent" />}
            <text
              x={lx}
              y={ly}
              textAnchor={anchor}
              fontSize={n.type === 'hub' ? 17 : 15}
              className={`fill-ink stroke-surface font-sans ${n.type === 'hub' || isSel ? 'font-semibold' : 'font-medium'}`}
              style={{ paintOrder: 'stroke', strokeWidth: 6, strokeLinejoin: 'round' }}
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function KnowledgeGraph() {
  const [selected, setSelected] = useState('trust');
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(null);
  const [view, setView] = useState('graph');

  const current = byId[active || selected];
  const select = (id) => {
    setSelected(id);
    setPinned(true);
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted" aria-label="Legend">
          {['research', 'project', 'skill'].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <LegendSwatch type={t} />
              {nodeTypes[t].label}
            </li>
          ))}
        </ul>
        <div className="flex rounded-full border border-line p-0.5 text-xs" role="group" aria-label="Choose view">
          {[
            { id: 'graph', label: 'Graph', icon: Share2 },
            { id: 'list', label: 'List', icon: List },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                view === id ? 'bg-ink text-canvas' : 'text-muted hover:text-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
      </div>

      {view === 'graph' ? (
        <div className="grid lg:grid-cols-[1fr_300px]">
          <div className="relative min-w-0 bg-surface">
            <div aria-hidden="true" className="grid-paper pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative overflow-x-auto px-2 py-3 sm:px-4">
              <GraphSvg selected={selected} active={active} pinned={pinned} onSelect={select} onActive={setActive} />
            </div>
            <p className="relative flex items-center gap-1.5 px-5 pb-3 text-xs text-faint md:hidden">
              <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" /> Scroll sideways to explore the graph
            </p>
          </div>
          <aside className="border-t border-line bg-raised/40 p-6 lg:border-l lg:border-t-0" aria-live="polite">
            <p className="label flex items-center gap-2">
              <LegendSwatch type={current.type} />
              {nodeTypes[current.type].label}
            </p>
            <h3 className="mt-3 text-2xl font-medium leading-tight">{current.label}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{current.text}</p>
            {current.to && (
              <Link to={current.to} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Open {current.type === 'project' ? 'case study' : 'details'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <p className="label mt-6">Connected to</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {[...neighbours[current.id]].map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => select(id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-xs text-ink transition-colors hover:border-accent"
                  >
                    <LegendSwatch type={byId[id].type} />
                    {byId[id].label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-faint">
              Hover, tap, or tab through nodes. Every connection reflects a documented technology, topic, or research link.
            </p>
          </aside>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Knowledge graph nodes and their connections</caption>
            <thead className="label border-b border-line">
              <tr>
                <th scope="col" className="px-5 py-3 font-normal">Node</th>
                <th scope="col" className="px-5 py-3 font-normal">Type</th>
                <th scope="col" className="px-5 py-3 font-normal">Connected to</th>
              </tr>
            </thead>
            <tbody>
              {rawNodes.map((n) => (
                <tr key={n.id} className="border-b border-line/70 last:border-0">
                  <th scope="row" className="px-5 py-3 font-medium">
                    {n.to ? (
                      <Link className="hover:text-accent" to={n.to}>
                        {n.label}
                      </Link>
                    ) : (
                      n.label
                    )}
                  </th>
                  <td className="px-5 py-3 text-muted">
                    <span className="inline-flex items-center gap-2">
                      <LegendSwatch type={n.type} /> {nodeTypes[n.type].label}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted">{[...neighbours[n.id]].map((id) => byId[id].label).join(' · ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
