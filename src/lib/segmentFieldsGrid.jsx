import { j as r } from "../vendor/reactflow.js";
import { r as o, C as G } from "../vendor/icons.js";
function K({
  value: d,
  onChange: m,
  suggestions: x,
  placeholder: j,
  className: y = "",
  disabled: E = false,
  type: k = "text",
  min: C,
  max: D,
  error: h,
  showSuggestionsOnFocus: I = true,
  filterSuggestions: L = true,
  onSuggestionSelected: l,
}) {
  const [c, s] = o.useState(false);
  const [u, p] = o.useState(-1);
  const f = o.useRef(null);
  const b = o.useRef(null);
  const n =
    L && d
      ? x.filter((e) => {
          var t;
          return (
            e.value.toLowerCase().includes(d.toLowerCase()) ||
            ((t = e.label) == null ? undefined : t.toLowerCase().includes(d.toLowerCase()))
          );
        })
      : x;
  o.useEffect(() => {
    const e = (t) => {
      if (b.current && !b.current.contains(t.target) && f.current && !f.current.contains(t.target)) {
        s(false);
      }
    };
    document.addEventListener("mousedown", e);
    return () => document.removeEventListener("mousedown", e);
  }, []);
  o.useEffect(() => {
    p(-1);
  }, [n.length]);
  const R = o.useCallback(
    (e) => {
      if (!c) {
        if (e.key === "ArrowDown" && n.length > 0) {
          s(true);
          p(0);
          e.preventDefault();
        }
        return;
      }
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          p((t) => (t < n.length - 1 ? t + 1 : 0));
          break;
        case "ArrowUp":
          e.preventDefault();
          p((t) => (t > 0 ? t - 1 : n.length - 1));
          break;
        case "Enter":
          if (u >= 0 && u < n.length) {
            e.preventDefault();
            const t = n[u];
            m(t.value);
            if (l != null) {
              l(t);
            }
            s(false);
          }
          break;
        case "Escape":
          s(false);
          break;
        case "Tab":
          s(false);
          break;
      }
    },
    [c, u, n, m, l],
  );
  const _ = () => {
    if (I && n.length > 0) {
      s(true);
    }
  };
  const A = (e) => {
    const t = e.target.value;
    m(t);
    if (n.length > 0) {
      s(true);
    }
  };
  const O = (e) => {
    var t;
    m(e.value);
    if (l != null) {
      l(e);
    }
    s(false);
    if ((t = f.current) != null) {
      t.focus();
    }
  };
  const $ = (e) => {
    switch (e) {
      case "recent":
        return "Recently Used";
      case "common":
        return "Common Values";
      case "suggested":
        return "Suggestions";
      default:
        return null;
    }
  };
  const N = n.reduce((e, t) => {
    const i = t.category || "suggested";
    e[i] ||= [];
    e[i].push(t);
    return e;
  }, {});
  const w = ["recent", "suggested", "common"];
  return (
    <div className="relative">
      <div className="relative">
        <input
          ref={f}
          type={k}
          value={d}
          onChange={A}
          onFocus={_}
          onKeyDown={R}
          placeholder={j}
          disabled={E}
          min={C}
          max={D}
          className={`bp-input w-full pr-8 ${h ? "border-red-500" : ""} ${y}`}
        />
        {x.length > 0 && !E && (
          <button
            type="button"
            onClick={() => s(!c)}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-blueprint-text-dim hover:text-blueprint-white transition-colors"
          >
            <G size={16} className={`transition-transform ${c ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
      {h && <p className="text-xs text-red-400 mt-1">{h}</p>}
      {c && n.length > 0 && (
        <div
          ref={b}
          className="absolute z-50 w-full mt-1 bg-blueprint-bg-card border border-blueprint-border rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
          {w.map((e) => {
            const t = N[e];
            if (!t || t.length === 0) {
              return null;
            }
            const i = $(e);
            const F = w.slice(0, w.indexOf(e)).reduce((a, v) => {
              var g;
              return a + (((g = N[v]) == null ? undefined : g.length) || 0);
            }, 0);
            return (
              <div key={e}>
                {i && (
                  <div className="px-3 py-1.5 text-xs font-medium text-blueprint-text-dim bg-blueprint-bg-hover uppercase tracking-wider">
                    {i}
                  </div>
                )}
                {t.map((a, v) => {
                  const T = F + v === u;
                  return (
                    <button
                      type="button"
                      onClick={() => O(a)}
                      className={`w-full px-3 py-2 text-left text-sm transition-colors ${T ? "bg-blueprint-cyan/20 text-blueprint-cyan" : "text-blueprint-white hover:bg-blueprint-bg-hover"}`}
                      key={`${e}-${a.value}`}
                    >
                      <div className="font-medium bp-mono">{a.label || a.value}</div>
                      {a.description && <div className="text-xs text-blueprint-text-dim">{a.description}</div>}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
const M = "@container";
const U =
  "grid grid-cols-1 gap-4 @sm:grid-cols-2 @xl:grid-cols-3 @min-[53rem]:grid-cols-[minmax(5.5rem,0.7fr)_minmax(10.5rem,1.3fr)_repeat(3,minmax(8.75rem,1fr))_minmax(5.5rem,0.8fr)]";
export { K as A, M as S, U as a };
