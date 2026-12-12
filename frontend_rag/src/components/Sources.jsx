import { useEffect, useRef } from "react";

export default function Sources({ sources, citation, visible }) {
  const focused = useRef(null);
  const focusedIndex = citation ? sources.findIndex((source) => source.page === citation.page) : -1;

  useEffect(() => {
    if (citation && visible) {
      focused.current?.focus({ preventScroll: true });
      focused.current?.scrollIntoView({ block: "nearest" });
    }
  }, [citation, visible]);

  return (
    <aside className="sources">
      <div className="panel-title"><h2>Sources</h2><span className="count">{sources.length}</span></div>
      {sources.length === 0 ? (
        <p className="muted small">Passages used for each answer will show up here, with their similarity score.</p>
      ) : (
        sources.map((s, i) => (
          <div key={i} ref={i === focusedIndex ? focused : null} tabIndex={i === focusedIndex ? -1 : undefined} className={`src ${citation && s.page === citation.page ? "focus" : ""}`}>
            <div className="src-top">
              <strong>Page {s.page}</strong>
              <span className="muted small">{Math.round(s.score * 100)}% match</span>
            </div>
            <div className="bar thin"><i style={{ width: `${s.score * 100}%` }} /></div>
            <p>{s.text}</p>
          </div>
        ))
      )}
    </aside>
  );
}
