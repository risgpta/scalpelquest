import { DIAGRAM_TYPES, DiagramView } from '../components/diagrams';

/** Hidden QA page: open the app with #diagrams to see every diagram. */
export function DiagramGallery() {
  return (
    <div className="no-scrollbar h-full space-y-3 overflow-y-auto p-4">
      <h1 className="text-lg font-extrabold">Diagram library ({DIAGRAM_TYPES.length})</h1>
      {DIAGRAM_TYPES.map((t) => (
        <div key={t} id={`dg-${t}`}>
          <p className="mb-1 font-mono text-[10px] text-muted">{t}</p>
          <DiagramView type={t} />
        </div>
      ))}
    </div>
  );
}
