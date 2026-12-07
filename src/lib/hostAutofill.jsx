import { D as R } from "../main.jsx";
const w = /(\d+)/g;
const I = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
const _ = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
const N = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/;
function T(t) {
  if (!t) {
    return null;
  }
  const n = [...t.matchAll(w)];
  if (n.length === 0) {
    return null;
  }
  const e = n[n.length - 1];
  const a = parseInt(e[0], 10);
  const s = e.index;
  const r = t.substring(0, s);
  const o = t.substring(s + e[0].length);
  const c = e[0].length;
  return {
    prefix: r,
    suffix: o,
    startNumber: a,
    padding: c,
    increment: 1,
  };
}
function g(t) {
  if (!t) {
    return null;
  }
  const n = I;
  const e = t.match(n);
  if (!e) {
    return null;
  }
  const a = `${e[1]}.${e[2]}.${e[3]}`;
  const s = parseInt(e[4], 10);
  return {
    baseOctets: a,
    startLastOctet: s,
    increment: 1,
  };
}
function D(t) {
  return {
    hostnamePattern: T(t.hostname) || undefined,
    ipPattern: g(t.ipAddress) || undefined,
    vmotionIpPattern: (t.vmotionIp && g(t.vmotionIp)) || undefined,
    vtepIpPattern: (t.vtepIp && g(t.vtepIp)) || undefined,
    vsanIpPattern: (t.vsanIp && g(t.vsanIp)) || undefined,
  };
}
function G(t, n) {
  const e = t.startNumber + n * t.increment;
  const a = String(e).padStart(t.padding, "0");
  return `${t.prefix}${a}${t.suffix}`;
}
function b(t, n) {
  const e = t.startLastOctet + n * t.increment;
  if (e < 0 || e > 255) {
    throw new Error(`Generated IP last octet ${e} is out of range`);
  }
  return `${t.baseOctets}.${e}`;
}
function X(t, n, e = 0) {
  if (n < 1) {
    return [t];
  }
  if (!t.hostname && !t.ipAddress) {
    return V(n);
  }
  let a = t.gateway;
  if ((!a || a === "") && t.ipAddress) {
    const o = F(t.ipAddress);
    if (o) {
      a = o;
      t = {
        ...t,
        gateway: a,
      };
    }
  }
  const s = D({
    hostname: t.hostname,
    ipAddress: t.ipAddress,
    vmotionIp: t.vmotionIp,
    vtepIp: t.vtepIp,
    vsanIp: t.vsanIp,
    gateway: t.gateway,
  });
  if (!s.hostnamePattern && !s.ipPattern) {
    const o = [t];
    for (let c = 1; c < n; c++) {
      o.push({
        id: `host-${c + 1}`,
        hostname: "",
        ipAddress: "",
        subnetMask: t.subnetMask,
        gateway: a,
        vmotionIp: "",
        vtepIp: "",
        vsanIp: "",
      });
    }
    return o;
  }
  const r = [t];
  for (let o = 1; o < n; o++) {
    const c = {
      id: `host-${o + 1}`,
      hostname: "",
      ipAddress: "",
      subnetMask: t.subnetMask,
      gateway: a,
      vmotionIp: "",
      vtepIp: "",
      vsanIp: "",
    };
    if (s.hostnamePattern) {
      c.hostname = G(s.hostnamePattern, o);
    }
    if (s.ipPattern) {
      try {
        c.ipAddress = b(s.ipPattern, o);
      } catch {}
    }
    if (s.vmotionIpPattern) {
      try {
        c.vmotionIp = b(s.vmotionIpPattern, o);
      } catch {}
    }
    if (s.vtepIpPattern) {
      try {
        c.vtepIp = b(s.vtepIpPattern, o);
      } catch {}
    }
    if (s.vsanIpPattern) {
      try {
        c.vsanIp = b(s.vsanIpPattern, o);
      } catch {}
    }
    r.push(c);
  }
  return r;
}
function V(t) {
  return Array.from(
    {
      length: t,
    },
    (n, e) => ({
      id: `host-${e + 1}`,
      hostname: "",
      ipAddress: "",
      subnetMask: "255.255.255.0",
      gateway: "",
    }),
  );
}
function F(t) {
  if (!t) {
    return null;
  }
  const n = I;
  const e = t.match(n);
  if (!e) {
    return null;
  }
  const [, a, s, r] = e;
  if ([a, s, r].some((o) => parseInt(o, 10) > 255)) {
    return null;
  } else {
    return `${a}.${s}.${r}.1`;
  }
}
function Z(t) {
  const n = I;
  const e = t.match(n);
  if (e) {
    return e.slice(1).every((a) => {
      const s = parseInt(a, 10);
      return s >= 0 && s <= 255;
    });
  } else {
    return false;
  }
}
function k(t) {
  return _.test(t) && t.includes(".");
}
function j(t) {
  const n = new Map();
  t.forEach((e) => {
    if (e.ipAddress) {
      n.set(e.ipAddress, (n.get(e.ipAddress) || 0) + 1);
    }
  });
  return Array.from(n.entries())
    .filter(([, e]) => e > 1)
    .map(([e]) => e);
}
function q(t) {
  const n = new Map();
  t.forEach((e) => {
    if (e.hostname) {
      const a = e.hostname.toLowerCase();
      n.set(a, (n.get(a) || 0) + 1);
    }
  });
  return Array.from(n.entries())
    .filter(([, e]) => e > 1)
    .map(([e]) => e);
}
function h(t) {
  if (!t) {
    return null;
  }
  const n = t.match(N);
  if (!n) {
    return null;
  }
  const [, e, a, s, , r] = n;
  return {
    baseOctets: `${e}.${a}.${s}`,
    prefix: parseInt(r, 10),
  };
}
function B(t, n = 0, e = "esxi") {
  const a = t.trim() || R;
  const s = String(n + 1).padStart(2, "0");
  return `${e}${s}.${a}`;
}
function J(t, n = 0) {
  const e = h(t);
  if (!e) {
    return {
      ip: `192.168.100.${101 + n}`,
      gateway: "192.168.100.1",
    };
  }
  const s = Math.min(101 + n, 254);
  return {
    ip: `${e.baseOctets}.${s}`,
    gateway: `${e.baseOctets}.1`,
  };
}
const Q = {
  management: [100, 1600, 1610, 10],
  vmotion: [101, 1601, 1611, 11],
  vsan: [102, 1602, 1612, 12],
  nsxOverlay: [103, 1603, 1613, 13],
  nfs: [105, 1605, 1615, 15],
  vmNetwork: [200, 300, 400, 500, 1000, 2000],
};
const K = {
  management: ["10.0.100.0/24", "192.168.100.0/24", "172.16.100.0/24"],
  vmotion: ["10.0.101.0/24", "192.168.101.0/24", "172.16.101.0/24"],
  vsan: ["10.0.102.0/24", "192.168.102.0/24", "172.16.102.0/24"],
  nsxOverlay: ["10.0.103.0/24", "192.168.103.0/24", "172.16.103.0/24"],
  nfs: ["10.0.105.0/24", "192.168.105.0/24", "172.16.105.0/24"],
};
function L(t) {
  const n = h(t);
  if (!n) {
    return null;
  }
  const e = n.baseOctets.split(".").map(Number);
  e[2] = Math.min(e[2] + 1, 255);
  return `${e.join(".")}.0/${n.prefix}`;
}
function W(t) {
  const n = h(t);
  if (n) {
    return {
      start: `${n.baseOctets}.10`,
      end: `${n.baseOctets}.250`,
      gateway: `${n.baseOctets}.1`,
    };
  } else {
    return null;
  }
}
const Y = [
  {
    value: "8.8.8.8",
    label: "Google DNS Primary",
    description: "Public DNS",
  },
  {
    value: "8.8.4.4",
    label: "Google DNS Secondary",
    description: "Public DNS",
  },
  {
    value: "1.1.1.1",
    label: "Cloudflare DNS",
    description: "Fast public DNS",
  },
  {
    value: "9.9.9.9",
    label: "Quad9 DNS",
    description: "Security-focused DNS",
  },
];
const H = [
  {
    value: "time.vmware.com",
    label: "VMware Time Server",
    description: "Recommended for VCF",
  },
  {
    value: "pool.ntp.org",
    label: "NTP Pool",
    description: "Global NTP pool",
  },
  {
    value: "time.google.com",
    label: "Google Time",
    description: "Google NTP",
  },
  {
    value: "time.cloudflare.com",
    label: "Cloudflare Time",
    description: "Cloudflare NTP",
  },
  {
    value: "time.windows.com",
    label: "Windows Time",
    description: "Microsoft NTP",
  },
];
const O = "vcf-deployment-planner-recent-values";
const U = 5;
function y() {
  try {
    const t = localStorage.getItem(O);
    if (t) {
      return JSON.parse(t);
    }
  } catch {}
  return {
    hostnames: [],
    ips: [],
    vlans: [],
    domains: [],
    dnsServers: [],
    ntpServers: [],
  };
}
function tt(t, n) {
  try {
    const e = y();
    const a = e[t];
    const s = a.indexOf(n);
    if (s > -1) {
      a.splice(s, 1);
    }
    a.unshift(n);
    e[t] = a.slice(0, U);
    localStorage.setItem(O, JSON.stringify(e));
  } catch {}
}
function et(t) {
  return (y()[t] || []).map((e) => ({
    value: String(e),
    category: "recent",
  }));
}
function P(t) {
  return [(t >>> 24) & 255, (t >>> 16) & 255, (t >>> 8) & 255, t & 255].join(".");
}
function p(t, n, e, a) {
  if (!t) {
    return null;
  }
  const s = t.match(N);
  if (!s) {
    return null;
  }
  const [, r, o, c, i, m] = s;
  const u = [r, o, c, i].map(Number);
  const d = parseInt(m, 10);
  if (u.some((x) => x > 255) || d > 32) {
    return null;
  }
  const f = (u[0] << 24) + (u[1] << 16) + (u[2] << 8) + u[3];
  const v = 32 - d;
  const l = Math.pow(2, v);
  const A = ~(l - 1) >>> 0;
  const S = (f & A) >>> 0;
  const M = (S + l - 1) >>> 0;
  return {
    start: S,
    end: M,
    subnet: t,
    name: n,
    instanceId: e,
    instanceName: a,
  };
}
function E(t, n) {
  return t.start <= n.end && n.start <= t.end;
}
function z(t) {
  const n = [];
  for (let e = 0; e < t.length; e++) {
    for (let a = e + 1; a < t.length; a++) {
      const s = t[e];
      const r = t[a];
      if (E(s, r)) {
        const o = Math.max(s.start, r.start);
        const c = Math.min(s.end, r.end);
        const i = s.instanceId === r.instanceId;
        const m = i ? "error" : "warning";
        const u = s.instanceName || "Instance 1";
        const d = r.instanceName || "Instance 2";
        const f = s.name || s.subnet;
        const v = r.name || r.subnet;
        let l;
        if (i) {
          l = `Network conflict: ${f} (${s.subnet}) overlaps with ${v} (${r.subnet})`;
        } else {
          l = `IP range conflict between ${u} and ${d}: ${f} (${s.subnet}) overlaps with ${v} (${r.subnet})`;
        }
        n.push({
          range1: s,
          range2: r,
          overlapStart: P(o),
          overlapEnd: P(c),
          severity: m,
          message: l,
        });
      }
    }
  }
  return n;
}
function $(t, n, e) {
  var s;
  var r;
  var o;
  var c;
  if (!t) {
    return [];
  }
  const a = [];
  if ((s = t.management) != null && s.subnet) {
    const i = p(t.management.subnet, "Management", n, e);
    if (i) {
      a.push(i);
    }
  }
  if ((r = t.vmotion) != null && r.subnet) {
    const i = p(t.vmotion.subnet, "vMotion", n, e);
    if (i) {
      a.push(i);
    }
  }
  if ((o = t.vsan) != null && o.subnet) {
    const i = p(t.vsan.subnet, "vSAN", n, e);
    if (i) {
      a.push(i);
    }
  }
  if ((c = t.nsxOverlay) != null && c.subnet) {
    const i = p(t.nsxOverlay.subnet, "NSX Overlay", n, e);
    if (i) {
      a.push(i);
    }
  }
  if (t.vmNetworks) {
    t.vmNetworks.forEach((i, m) => {
      if (i.subnet) {
        const u = p(i.subnet, i.name || `VM Network ${m + 1}`, n, e);
        if (u) {
          a.push(u);
        }
      }
    });
  }
  return a;
}
function nt(t, n) {
  const e = [];
  const a = $(t.networkConfig, "primary", t.name || "Primary Instance");
  e.push(...a);
  for (const s of n) {
    const r = $(s.networkConfig, s.id, s.name);
    e.push(...r);
  }
  return z(e);
}
function st(t, n, e = 10) {
  let a = t;
  for (let s = 0; s < e; s++) {
    const r = p(a);
    if (!r) {
      return null;
    }
    if (!n.some((i) => E(r, i))) {
      return a;
    }
    const c = L(a);
    if (!c) {
      return null;
    }
    a = c;
  }
  return null;
}
export {
  Q as C,
  W as a,
  K as b,
  F as c,
  Y as d,
  H as e,
  $ as f,
  et as g,
  st as h,
  Z as i,
  J as j,
  V as k,
  X as l,
  j as m,
  q as n,
  k as o,
  h as p,
  D as q,
  G as r,
  tt as s,
  b as t,
  B as u,
  nt as v,
};
