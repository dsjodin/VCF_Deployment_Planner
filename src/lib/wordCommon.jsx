import {
  H as M,
  F as O,
  P as l,
  T as u,
  A as g,
  a as y,
  b as N,
  B as T,
  c as H,
  I as b,
  d as I,
  e as v,
  f as k,
  g as B,
  W as G,
  h as V,
  i as _,
  S as L,
} from "../texts/docxLocalized.js";
function E(e) {
  const n = e.includes(",") ? e.split(",")[1] : e;
  const t = atob(n);
  const o = new Uint8Array(t.length);
  for (let r = 0; r < t.length; r++) {
    o[r] = t.charCodeAt(r);
  }
  return o;
}
function S(e) {
  if (e) {
    if (e.includes("jpeg") || e.includes("jpg")) {
      return "jpg";
    } else if (e.includes("gif")) {
      return "gif";
    } else if (e.includes("bmp")) {
      return "bmp";
    } else {
      return "png";
    }
  } else {
    return "png";
  }
}
const i = {
  primary: "1B2A4A",
  secondary: "2D4A7A",
  tertiary: "4A6A9A",
  body: "333333",
  muted: "666666",
  light: "F2F6FA",
  border: "D0D5DD",
  headerText: "FFFFFF",
  confidential: "DC2626",
  internal: "D97706",
  public: "059669",
};
const f = {
  heading: "Calibri",
  default: "Calibri",
};
const c = {
  normal: 22,
  small: 20,
  compact: 16,
  subtitle: 24,
  subheading: 28,
  heading: 32,
  largeHeading: 36,
  title: 52,
  headerFooter: 18,
};
const s = {
  small: 100,
  medium: 200,
  large: 300,
  xlarge: 400,
  bodyLineSpacing: 276,
  singleLineSpacing: 240,
  coverTop: 600,
  afterTitle: 300,
  afterSubtitle: 300,
  afterVersion: 400,
  beforeClassification: 400,
  beforeH1: 480,
  afterH1: 240,
  beforeH2: 360,
  afterH2: 200,
  beforeH3: 240,
  afterH3: 120,
};
const h = {
  subtle: {
    style: T.SINGLE,
    size: 1,
    color: i.border,
  },
  accent: {
    style: T.SINGLE,
    size: 2,
    color: i.primary,
  },
  none: {
    style: T.NONE,
    size: 0,
    color: "FFFFFF",
  },
  separator: {
    style: T.SINGLE,
    size: 1,
    color: i.border,
    space: 4,
  },
};
const $ = 9026;
function U(e, n = $) {
  const t = e.map((a) => (Number.isFinite(a) && a > 0 ? a : 1));
  const o = t.reduce((a, p) => a + p, 0);
  const r = t.map((a) => Math.floor((n * a) / o));
  r[r.length - 1] += n - r.reduce((a, p) => a + p, 0);
  return r;
}
function q(e) {
  var o;
  const n = (o = e.options.width) == null ? undefined : o.size;
  const t = typeof n == "number" ? n : typeof n == "string" ? parseFloat(n) : NaN;
  if (Number.isFinite(t) && t > 0) {
    return t;
  } else {
    return undefined;
  }
}
function j(e) {
  const n = e.map((r) =>
    r.cells.flatMap((a) => {
      const p = Math.max(1, a.options.columnSpan ?? 1);
      const d = q(a);
      return Array.from(
        {
          length: p,
        },
        () => (d === undefined ? undefined : d / p),
      );
    }),
  );
  const t = Math.max(1, ...n.map((r) => r.length));
  return (
    n.find((r) => r.length === t && r.every((a) => a !== undefined)) ??
    Array.from(
      {
        length: t,
      },
      () => 1,
    )
  );
}
function X(e) {
  const { contentWidth: n, columnWeights: t, ...o } = e;
  const r = o.columnWidths ?? U(t ?? j(o.rows), n);
  return new B({
    width: {
      size: 100,
      type: G.PERCENTAGE,
    },
    ...o,
    columnWidths: r,
  });
}
function ie(e, n = "-") {
  if (e == null) {
    return n;
  } else {
    return String(e);
  }
}
function K() {
  return [
    {
      id: "Normal",
      name: "Normal",
      basedOn: "Normal",
      next: "Normal",
      quickFormat: true,
      run: {
        font: f.default,
        size: c.normal,
        color: i.body,
      },
      paragraph: {
        spacing: {
          after: s.medium,
          line: s.bodyLineSpacing,
        },
      },
    },
    {
      id: "Title",
      name: "Title",
      basedOn: "Normal",
      next: "Normal",
      run: {
        font: f.heading,
        size: c.title,
        bold: true,
        color: i.primary,
      },
      paragraph: {
        alignment: g.CENTER,
        spacing: {
          after: s.afterTitle,
          line: s.singleLineSpacing,
        },
      },
    },
    {
      id: "Heading1",
      name: "Heading 1",
      basedOn: "Normal",
      next: "Normal",
      quickFormat: true,
      run: {
        font: f.heading,
        size: c.largeHeading,
        bold: true,
        color: i.primary,
      },
      paragraph: {
        keepNext: true,
        keepLines: true,
        spacing: {
          before: s.beforeH1,
          after: s.afterH1,
          line: s.singleLineSpacing,
        },
      },
    },
    {
      id: "Heading2",
      name: "Heading 2",
      basedOn: "Normal",
      next: "Normal",
      quickFormat: true,
      run: {
        font: f.heading,
        size: c.subheading,
        bold: true,
        color: i.secondary,
      },
      paragraph: {
        keepNext: true,
        keepLines: true,
        spacing: {
          before: s.beforeH2,
          after: s.afterH2,
          line: s.singleLineSpacing,
        },
      },
    },
    {
      id: "Heading3",
      name: "Heading 3",
      basedOn: "Normal",
      next: "Normal",
      quickFormat: true,
      run: {
        font: f.heading,
        size: c.subtitle,
        bold: true,
        color: i.tertiary,
      },
      paragraph: {
        keepNext: true,
        keepLines: true,
        spacing: {
          before: s.beforeH3,
          after: s.afterH3,
          line: s.singleLineSpacing,
        },
      },
    },
  ];
}
function ae() {
  return [
    ...K(),
    {
      id: "Subtitle",
      name: "Subtitle",
      basedOn: "Normal",
      run: {
        font: f.default,
        size: c.subheading,
        color: i.tertiary,
      },
      paragraph: {
        alignment: g.CENTER,
        spacing: {
          after: s.medium,
        },
      },
    },
  ];
}
function A(e, n = {}) {
  const { isHeader: t = false, fontSize: o = c.small, rowIndex: r = 0 } = n;
  const a = !t && r % 2 === 1;
  return new V({
    tableHeader: t || undefined,
    cantSplit: true,
    children: e.map(
      (p) =>
        new _({
          children: [
            new l({
              spacing: {
                after: 0,
                line: s.singleLineSpacing,
              },
              children: [
                new u({
                  text: p,
                  bold: t,
                  color: t ? i.headerText : i.body,
                  size: o,
                  font: f.default,
                }),
              ],
            }),
          ],
          shading: t
            ? {
                fill: i.primary,
                type: L.CLEAR,
              }
            : a
              ? {
                  fill: i.light,
                  type: L.CLEAR,
                }
              : undefined,
          borders: t
            ? {
                top: h.accent,
                bottom: h.accent,
                left: h.none,
                right: h.none,
              }
            : {
                top: h.subtle,
                bottom: h.subtle,
                left: h.none,
                right: h.none,
              },
          margins: t
            ? {
                top: 100,
                bottom: 100,
                left: 120,
                right: 120,
              }
            : {
                top: 80,
                bottom: 80,
                left: 120,
                right: 120,
              },
        }),
    ),
  });
}
function se(e, n) {
  const t = c.small;
  return X({
    rows: [
      A(["Setting", "Value"], {
        isHeader: true,
        fontSize: t,
      }),
      ...e.map(([o, r], a) =>
        A([o, r], {
          fontSize: t,
          rowIndex: a,
        }),
      ),
    ],
  });
}
function le() {
  return {
    properties: {},
    children: [
      new l({
        children: [new k()],
      }),
      new l({
        children: [
          new u({
            text: "Table of Contents",
            bold: true,
            font: f.heading,
            size: c.largeHeading,
            color: i.primary,
          }),
        ],
        spacing: {
          after: s.afterH1,
        },
      }),
      new v("Table of Contents", {
        hyperlink: true,
        headingStyleRange: "1-3",
      }),
      new l({
        children: [
          new u({
            text: 'To update page numbers: Press Ctrl+A (select all), then press F9. Or right-click the table and select "Update Field" → "Update entire table".',
            italics: true,
            color: i.muted,
            size: c.small,
          }),
        ],
        spacing: {
          before: 400,
        },
      }),
    ],
  };
}
function Z(e) {
  e.push(
    new l({
      text: "",
      spacing: {
        after: s.coverTop,
      },
    }),
  );
}
function C(e, n) {
  return new Promise((t) => {
    if (typeof Image === "undefined") {
      t({
        width: 180,
        height: 120,
      });
      return;
    }
    const o = new Image();
    o.onload = () =>
      t({
        width: o.naturalWidth,
        height: o.naturalHeight,
      });
    o.onerror = () =>
      t({
        width: 180,
        height: 120,
      });
    const r = n || "image/png";
    o.src = `data:${r};base64,${e}`;
  });
}
function x(e, n, t, o) {
  if (e <= 0 || n <= 0) {
    return {
      width: t,
      height: o,
    };
  }
  const r = Math.min(t / e, o / n, 1);
  return {
    width: Math.round(e * r),
    height: Math.round(n * r),
  };
}
async function J(e, n, t = 200, o = 120) {
  try {
    if (n != null && n.includes("svg")) {
      return null;
    }
    const r = E(e);
    const a = S(n);
    const p = await C(e, n);
    const { width: d, height: m } = x(p.width, p.height, t, o);
    return new l({
      alignment: g.CENTER,
      children: [
        new b({
          data: r,
          transformation: {
            width: d,
            height: m,
          },
          type: a,
        }),
      ],
      spacing: {
        after: 600,
      },
    });
  } catch {
    return null;
  }
}
function ce(e, n, t, o = 550, r = 350) {
  const a = [];
  try {
    a.push(
      new l({
        alignment: g.CENTER,
        spacing: {
          before: s.large,
          after: s.small,
          line: s.singleLineSpacing,
        },
        children: [
          new b({
            data: e,
            transformation: {
              width: o,
              height: r,
            },
            type: "png",
          }),
        ],
      }),
    );
    a.push(
      new l({
        alignment: g.CENTER,
        spacing: {
          after: t ? s.small : s.large,
        },
        children: [
          new u({
            text: `Figure: ${n}`,
            italics: true,
            size: c.small,
            color: i.muted,
            font: f.default,
          }),
        ],
      }),
    );
    if (t) {
      a.push(
        new l({
          spacing: {
            after: s.large,
            line: s.bodyLineSpacing,
          },
          children: [
            new u({
              text: t,
              font: f.default,
              size: c.normal,
              color: i.body,
            }),
          ],
        }),
      );
    }
    return a;
  } catch {
    return [];
  }
}
function Q(e) {
  return new l({
    alignment: g.CENTER,
    spacing: {
      after: s.afterSubtitle,
    },
    children: [
      new u({
        text: e,
        font: f.default,
        size: c.heading,
        color: i.muted,
      }),
    ],
  });
}
function Y(e) {
  return new l({
    text: e,
    heading: M.TITLE,
    alignment: g.CENTER,
  });
}
function ue(e, n) {
  return new l({
    alignment: g.CENTER,
    spacing: {
      after: s.medium,
    },
    children: [
      new u({
        text: e,
        font: f.default,
        size: c.largeHeading,
        color: i.tertiary,
      }),
    ],
  });
}
function fe(e) {
  return new l({
    alignment: g.CENTER,
    spacing: {
      after: s.afterVersion,
    },
    children: [
      new u({
        text: `VMware Cloud Foundation ${e}`,
        font: f.default,
        size: c.subheading,
        italics: true,
        color: i.muted,
      }),
    ],
  });
}
async function ee(e, n) {
  try {
    if (n != null && n.includes("svg")) {
      return null;
    }
    const t = E(e);
    const o = S(n);
    const r = await C(e, n);
    const { width: a, height: p } = x(r.width, r.height, 160, 100);
    return new l({
      alignment: g.CENTER,
      children: [
        new b({
          data: t,
          transformation: {
            width: a,
            height: p,
          },
          type: o,
        }),
      ],
      spacing: {
        after: 200,
      },
    });
  } catch {
    return null;
  }
}
async function te(e, n, t, o) {
  e.push(
    new l({
      alignment: g.CENTER,
      children: [
        new u({
          text: "Prepared for:",
          font: f.default,
          size: c.normal,
          color: i.muted,
        }),
      ],
    }),
  );
  if (t) {
    const r = await ee(t, o);
    if (r) {
      e.push(r);
    }
  }
  e.push(
    new l({
      alignment: g.CENTER,
      spacing: {
        after: s.afterSubtitle,
      },
      children: [
        new u({
          text: n,
          font: f.default,
          size: c.subheading,
          bold: true,
        }),
      ],
    }),
  );
}
function W() {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
function D(e) {
  return new l({
    alignment: g.CENTER,
    spacing: {
      after: s.medium,
    },
    children: [
      new u({
        text: e,
        font: f.default,
        size: c.normal,
        color: i.muted,
      }),
    ],
  });
}
function ne(e) {
  const n = {
    confidential: i.confidential,
    internal: i.internal,
    public: i.public,
  };
  return new l({
    alignment: g.CENTER,
    children: [
      new u({
        text: e.toUpperCase(),
        font: f.default,
        size: c.subtitle,
        bold: true,
        color: n[e] || i.confidential,
      }),
    ],
  });
}
function oe(e, n) {
  const t = W();
  e.push(D(`Document Version: ${(n == null ? undefined : n.documentVersion) || "1.0"}`));
  e.push(D(`Date: ${t}`));
  if (n != null && n.author) {
    e.push(D(`Author: ${n.author}`));
  }
}
async function pe(e, n, t, o) {
  const r = [];
  const a = [];
  Z(r);
  if (t != null && t.logoBase64) {
    const d = await J(t.logoBase64, t.logoMimeType);
    if (d) {
      r.push(d);
    }
  }
  if (t != null && t.companyName) {
    r.push(Q(t.companyName));
  }
  r.push(Y(e));
  a.push(
    new l({
      text: "",
      spacing: {
        after: s.large,
      },
    }),
  );
  if (o != null && o.clientName) {
    await te(a, o.clientName, o.clientLogoBase64, o.clientLogoMimeType);
  }
  oe(a, o);
  a.push(
    new l({
      text: "",
      spacing: {
        after: s.beforeClassification,
      },
    }),
  );
  const p = (o == null ? undefined : o.documentClassification) || "confidential";
  a.push(ne(p));
  return {
    topElements: r,
    bottomElements: a,
  };
}
function ge(e, n) {
  return new l({
    text: e,
    keepNext: true,
    spacing: n ?? {
      after: s.small,
    },
  });
}
function he(e = s.large) {
  return new l({
    text: "",
    spacing: {
      after: e,
    },
  });
}
function de() {
  return new l({
    children: [new k()],
  });
}
function me(e, n = M.HEADING_1, t = false) {
  return new l({
    text: e,
    heading: n,
    keepNext: true,
    keepLines: true,
    pageBreakBefore: t,
  });
}
async function we(e, n, t) {
  var p;
  var d;
  const o = [];
  const r =
    (e == null ? undefined : e.logoBase64) &&
    e.showLogoInHeader &&
    ((p = e.logoMimeType) == null || !p.includes("svg"));
  const a = (t == null ? undefined : t.clientLogoBase64) && ((d = t.clientLogoMimeType) == null || !d.includes("svg"));
  if (r || a) {
    try {
      const m = [];
      if (r) {
        const F = E(e.logoBase64);
        const R = S(e.logoMimeType);
        const w = await C(e.logoBase64, e.logoMimeType);
        const z = x(w.width, w.height, 80, 40);
        m.push(
          new b({
            data: F,
            transformation: z,
            type: R,
          }),
        );
      }
      m.push(
        new u({
          text: "\t",
        }),
        new u({
          text: n || "",
          font: f.default,
          size: c.headerFooter,
          color: i.muted,
        }),
      );
      if (a) {
        m.push(
          new u({
            text: "\t",
          }),
        );
        const F = E(t.clientLogoBase64);
        const R = S(t.clientLogoMimeType);
        const w = await C(t.clientLogoBase64, t.clientLogoMimeType);
        const z = x(w.width, w.height, 80, 40);
        m.push(
          new b({
            data: F,
            transformation: z,
            type: R,
          }),
        );
      }
      o.push(
        new l({
          border: {
            bottom: h.separator,
          },
          children: m,
          tabStops: [
            {
              type: y.CENTER,
              position: Math.round(N.MAX / 2),
            },
            {
              type: y.RIGHT,
              position: N.MAX,
            },
          ],
        }),
      );
    } catch {
      o.push(P(e == null ? undefined : e.companyName, n));
    }
  } else {
    o.push(P(e == null ? undefined : e.companyName, n));
  }
  return new I({
    children: o,
  });
}
function P(e, n) {
  const t = e || "";
  const o = n || "";
  return new l({
    border: {
      bottom: h.separator,
    },
    children: [
      new u({
        text: t,
        font: f.default,
        size: c.headerFooter,
        bold: true,
        color: i.primary,
      }),
      new u({
        text: "\t",
      }),
      new u({
        text: o,
        font: f.default,
        size: c.headerFooter,
        color: i.muted,
        italics: true,
      }),
    ],
    tabStops: [
      {
        type: y.RIGHT,
        position: N.MAX,
      },
    ],
  });
}
function ye(e, n = true) {
  const t = (e == null ? undefined : e.documentClassification) || "confidential";
  const o = t === "confidential" ? i.confidential : t === "internal" ? i.internal : i.public;
  return new O({
    children: [
      ...(n
        ? [
            new l({
              alignment: g.CENTER,
              children: [
                new u({
                  text: t.toUpperCase(),
                  font: f.default,
                  size: c.headerFooter,
                  bold: true,
                  color: o,
                }),
              ],
              spacing: {
                after: 50,
              },
            }),
          ]
        : []),
      new l({
        border: {
          top: h.separator,
        },
        children: [
          new u({
            text: `Version ${(e == null ? undefined : e.documentVersion) || "1.0"}`,
            font: f.default,
            size: c.headerFooter,
            color: i.muted,
          }),
          new u({
            text: "\t",
          }),
          new u({
            text: W(),
            font: f.default,
            size: c.headerFooter,
            color: i.muted,
          }),
          new u({
            text: "\t",
          }),
          new u({
            text: "Page ",
            font: f.default,
            size: c.headerFooter,
            color: i.muted,
          }),
          new u({
            children: [H.CURRENT],
            font: f.default,
            size: c.headerFooter,
            color: i.muted,
          }),
          new u({
            text: " of ",
            font: f.default,
            size: c.headerFooter,
            color: i.muted,
          }),
          new u({
            children: [H.TOTAL_PAGES],
            font: f.default,
            size: c.headerFooter,
            color: i.muted,
          }),
        ],
        tabStops: [
          {
            type: y.CENTER,
            position: 4680,
          },
          {
            type: y.RIGHT,
            position: N.MAX,
          },
        ],
      }),
    ],
  });
}
function be() {
  return new I({
    children: [
      new l({
        text: "",
      }),
    ],
  });
}
function Te() {
  return new O({
    children: [
      new l({
        text: "",
      }),
    ],
  });
}
export {
  s as W,
  ge as a,
  A as b,
  me as c,
  X as d,
  se as e,
  he as f,
  ce as g,
  de as h,
  i,
  c as j,
  f as k,
  ae as l,
  le as m,
  ye as n,
  we as o,
  pe as p,
  ue as q,
  fe as r,
  ie as s,
  Te as t,
  be as u,
  U as v,
  K as w,
};
