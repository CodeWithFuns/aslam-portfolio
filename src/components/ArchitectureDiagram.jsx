// Grouped stack overview; ordering does not imply a data flow.
export default function ArchitectureDiagram({ architecture }) {
  const { layers, caption } = architecture;
  return (
    <figure className="card overflow-hidden">
      <div className="relative bg-surface p-4 sm:p-6">
        <div aria-hidden="true" className="grid-paper pointer-events-none absolute inset-0 opacity-40" />
        <ul className="relative space-y-3">
          {layers.map((layer) => (
              <li key={layer.name} className="grid gap-3 rounded-2xl border border-line bg-canvas/90 p-4 backdrop-blur sm:grid-cols-[9rem_1fr] sm:items-center">
                <p className="label flex items-center gap-2">
                  {layer.name}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {layer.nodes.map((n) => (
                    <li key={n} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm leading-snug text-ink">
                      {n}
                    </li>
                  ))}
                </ul>
              </li>
          ))}
        </ul>
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-xs text-faint">{caption}</figcaption>
    </figure>
  );
}
