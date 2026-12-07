function i(r, o) {
  const n = m(r);
  if (o === "greenfield") {
    if (n) {
      return {
        major: n.major,
        minor: n.minor,
        update: 0,
      };
    } else {
      return {
        major: 9,
        minor: 0,
        update: 0,
      };
    }
  } else if (n && n.major === 9 && n.minor >= 1) {
    return {
      major: 8,
      minor: 0,
      update: 3,
    };
  } else if (n && n.major === 9) {
    return {
      major: 8,
      minor: 0,
      update: 1,
    };
  } else {
    return {
      major: 8,
      minor: 0,
      update: 0,
    };
  }
}
function m(r) {
  if (!r || r.trim() === "") {
    return;
  }
  const o = r.match(/(\d+)\.(\d+)(?:\.(\d+))?/);
  if (!o) {
    const t = r.match(/(\d+)/);
    if (t) {
      return {
        major: parseInt(t[1], 10),
        minor: 0,
        update: 0,
      };
    } else {
      return undefined;
    }
  }
  const n = parseInt(o[1], 10);
  const e = parseInt(o[2], 10);
  let a = o[3] ? parseInt(o[3], 10) : 0;
  if (!o[3]) {
    const t = r.match(/Update\s+(\d+)/i);
    if (t) {
      a = parseInt(t[1], 10);
    }
  }
  return {
    major: n,
    minor: e,
    update: a,
  };
}
function s(r, o) {
  if (r.major !== o.major) {
    return r.major < o.major;
  } else if (r.minor !== o.minor) {
    return r.minor < o.minor;
  } else {
    return r.update < o.update;
  }
}
function u(r) {
  if (r.update > 0) {
    return `${r.major}.${r.minor} Update ${r.update}`;
  } else {
    return `${r.major}.${r.minor}`;
  }
}
function d(r, o) {
  const n = i(r, o);
  const e = r ?? "9.0";
  const a = o ? ` (${o})` : "";
  return `Upgrade hosts to ESX ${u(n)} or later before importing for a VCF ${e}${a} design.`;
}
export { d as b, s as e, u as f, i as g, m as p };
