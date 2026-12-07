import { j as e } from "../vendor/reactflow.js";
import {
  r as u,
  g as _Component,
  a6 as _Component2,
  az as _Component3,
  aq as _Component4,
  e as _Component5,
  ar as Ae,
  ab as _Component6,
  C as Ie,
} from "../vendor/icons.js";
import {
  a as Se,
  b as Ce,
  aj as ke,
  ak as Te,
  al as Ee,
  am as L,
  an as oe,
  ao as Me,
  ap as Pe,
  aq as de,
  ar as ce,
  as as Q,
  at as Re,
  au as De,
  av as Be,
} from "../main.jsx";
import {
  k as ue,
  i as K,
  l as Y,
  m as _e,
  n as Fe,
  o as Ve,
  c as $e,
  q as He,
  r as ze,
  t as W,
  u as Oe,
  j as Ge,
  p as Ke,
} from "../lib/hostAutofill.jsx";
function We({ storage: a }) {
  const c = Se((g) => g.design.version);
  if (!Ce(c) || !a || a.type !== "vsan-esa") {
    return null;
  }
  const d = ke(a);
  return (
    <span
      className={`mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border text-xs font-medium ${d ? "bg-amber-500/15 text-amber-400 border-amber-500/30" : "bg-blueprint-cyan/15 text-blueprint-cyan border-blueprint-cyan/30"}`}
      title={
        d
          ? `VCF 9.1 auto-configures vSAN ESA as RAID-6 / FTT-${Te.ftt}. This cluster is below that default — still valid, but RAID-6 is recommended for 9.1.`
          : "RAID-6 / FTT-2 is the VCF 9.1 vSAN ESA default (auto-configured)."
      }
    >
      {d ? "9.1 ESA default: RAID-6 / FTT-2" : "RAID-6 · 9.1 ESA default"}
    </span>
  );
}
const ve = [
  {
    mask: "255.255.255.0",
    label: "/24",
  },
  {
    mask: "255.255.254.0",
    label: "/23",
  },
  {
    mask: "255.255.252.0",
    label: "/22",
  },
  {
    mask: "255.255.248.0",
    label: "/21",
  },
  {
    mask: "255.255.240.0",
    label: "/20",
  },
  {
    mask: "255.255.0.0",
    label: "/16",
  },
];
const Ze = ve.map((a) => a.mask);
function J(a, c, d = 101) {
  if (!a) {
    return `10.0.100.${d + c}`;
  }
  const g = Ke(a);
  if (g) {
    return `${g.baseOctets}.${d + c}`;
  } else {
    return `10.0.100.${d + c}`;
  }
}
function Xe({
  cluster: a,
  onUpdateHosts: c,
  managementSubnet: d,
  dnsDomain: g,
  vmotionSubnet: o,
  vtepSubnet: b,
  vsanSubnet: p,
  managementGateway: j,
  vmotionGateway: y,
  vtepGateway: k,
  vsanGateway: i,
  onUpdateSegmentGateway: t,
  startingHostIndex: h = 0,
  stretchedClusterEnabled: I = false,
  preferredSiteName: T = "Site A",
  secondarySiteName: Z = "Site B",
  onHostSiteChange: P,
  availabilityZones: E = [],
  onHostPlacementChange: M,
  storageColumnLabel: X = "vSAN IP",
  // Principal storage type: the storage column and gateway row follow it (vSAN or NFS network).
  storageType: storageKind,
  nfsSubnet,
  nfsGateway,
  // Where to add a missing NFS network, named in the hint.
  networkPageLabel = "Network",
}) {
  const isNfs = storageKind === "nfs";
  const isVsan = !storageKind || storageKind === "vsan-esa" || storageKind === "vsan-osa";
  const storageSubnet = isNfs ? nfsSubnet : isVsan ? p : undefined;
  var se;
  var re;
  var ae;
  const [w, O] = u.useState(false);
  const [v, S] = u.useState(0);
  const l = u.useMemo(() => {
    if (a.hosts && a.hosts.length === a.hostCount) {
      return a.hosts;
    }
    const s = a.hosts || [];
    return ue(a.hostCount).map((n, f) => s[f] || n);
  }, [a.hosts, a.hostCount]);
  const G = u.useRef(false);
  const _ = u.useMemo(() => (I ? true : l.some((s) => s.siteId)), [I, l]);
  const F = E.length > 0;
  const ge = u.useCallback(
    (s) => E.filter((r) => r.type !== "witness" && (r.type === "primary" ? "preferred" : "secondary") === s),
    [E],
  );
  const je = u.useCallback(
    (s) => {
      var r;
      return ((r = E.find((n) => n.id === s)) == null ? undefined : r.racks) || [];
    },
    [E],
  );
  const D = u.useMemo(() => {
    var n;
    const s = ((n = l[0]) == null ? undefined : n.hostname) || "";
    if (!s.includes(".")) {
      return "";
    }
    const r = s.indexOf(".");
    return s.substring(r);
  }, [l]);
  const U = u.useMemo(() => {
    const s = l[0];
    if (!s) {
      return false;
    }
    const r = s.hostname && /\d+/.test(s.hostname);
    const n = s.ipAddress && K(s.ipAddress);
    return r && n;
  }, [l]);
  u.useEffect(() => {
    if (!U || G.current || a.hostCount <= 1 || l.slice(1).some((f) => f.hostname || f.ipAddress)) {
      return;
    }
    const r = l[0];
    const n = Y(r, a.hostCount, h);
    G.current = true;
    c(a.id, n);
  }, [U, l, a.hostCount, a.id, c, h]);
  u.useEffect(() => {
    if (l.every((r) => !r.hostname && !r.ipAddress)) {
      G.current = false;
    }
  }, [l]);
  const ee = u.useRef(a.hostCount);
  u.useEffect(() => {
    const s = ee.current;
    ee.current = a.hostCount;
    if (a.hostCount <= s) {
      return;
    }
    const r = l[0];
    if (
      r == null ||
      !r.hostname ||
      r == null ||
      !r.ipAddress ||
      !l.slice(s).every((m) => !m.hostname && !m.ipAddress)
    ) {
      return;
    }
    const f = Y(r, a.hostCount, h);
    const x = l.map((m, A) => (A < s && (m.hostname || m.ipAddress) ? m : f[A] || m));
    for (let m = l.length; m < f.length; m++) {
      x.push(f[m]);
    }
    c(a.id, x);
  }, [a.hostCount, a.id, l, c, h]);
  const N = u.useMemo(() => {
    const s = {
      duplicateIPs: new Set(),
      duplicateHostnames: new Set(),
      invalidIPs: new Set(),
      invalidHostnames: new Set(),
    };
    if (!w) {
      return s;
    }
    const r = new Set(_e(l));
    const n = new Set(Fe(l));
    const f = new Set(l.filter((m) => m.ipAddress && !K(m.ipAddress)).map((m) => m.ipAddress));
    const x = new Set(l.filter((m) => m.hostname && !Ve(m.hostname)).map((m) => m.hostname));
    return {
      duplicateIPs: r,
      duplicateHostnames: n,
      invalidIPs: f,
      invalidHostnames: x,
    };
  }, [l, w]);
  const q = u.useMemo(
    () =>
      N.duplicateIPs.size > 0 || N.duplicateHostnames.size > 0 || N.invalidIPs.size > 0 || N.invalidHostnames.size > 0,
    [N],
  );
  const R = u.useCallback(
    (s, r, n) => {
      const f = l.map((x, m) => {
        if (m !== s) {
          return x;
        }
        const A = {
          ...x,
          [r]: n,
        };
        if (r === "ipAddress" && n && K(n) && (!x.gateway || x.gateway === "")) {
          const H = $e(n);
          if (H) {
            A.gateway = H;
          }
        }
        return A;
      });
      c(a.id, f);
    },
    [l, a.id, c],
  );
  const V = u.useCallback(
    (s) => {
      if (!G.current) {
        return;
      }
      const r = l[0];
      if (!r) {
        return;
      }
      const n = r.hostname && /\d+/.test(r.hostname);
      const f = r.ipAddress && K(r.ipAddress);
      if (!n || !f) {
        return;
      }
      const x = Y(r, a.hostCount, h);
      c(a.id, x);
    },
    [l, a.hostCount, a.id, c, h],
  );
  const $ = u.useCallback(
    (s) => {
      const r = l[s];
      if (!r || !r.hostname || !/\d+/.test(r.hostname) || !l.slice(s + 1).some((A) => !A.hostname && !A.ipAddress)) {
        return;
      }
      const x = He({
        hostname: r.hostname,
        ipAddress: r.ipAddress,
        vmotionIp: r.vmotionIp,
        vtepIp: r.vtepIp,
        vsanIp: r.vsanIp,
        gateway: r.gateway,
      });
      if (!x.hostnamePattern && !x.ipPattern) {
        return;
      }
      const m = l.map((A, H) => {
        if (H <= s || A.hostname || A.ipAddress) {
          return A;
        }
        const z = H - s;
        const C = {
          ...A,
        };
        if (x.hostnamePattern) {
          C.hostname = ze(x.hostnamePattern, z);
        }
        if (x.ipPattern) {
          try {
            C.ipAddress = W(x.ipPattern, z);
          } catch {}
        }
        if (x.vmotionIpPattern) {
          try {
            C.vmotionIp = W(x.vmotionIpPattern, z);
          } catch {}
        }
        if (x.vtepIpPattern) {
          try {
            C.vtepIp = W(x.vtepIpPattern, z);
          } catch {}
        }
        if (x.vsanIpPattern) {
          try {
            C.vsanIp = W(x.vsanIpPattern, z);
          } catch {}
        }
        if (!C.gateway && r.gateway) {
          C.gateway = r.gateway;
        }
        if (!C.subnetMask && r.subnetMask) {
          C.subnetMask = r.subnetMask;
        }
        return C;
      });
      c(a.id, m);
    },
    [l, a.id, c],
  );
  const Ne = u.useCallback(() => {
    const s = ue(a.hostCount);
    c(a.id, s);
    O(false);
  }, [a.hostCount, a.id, c]);
  const te = (s, r) =>
    w
      ? r === "ipAddress"
        ? N.duplicateIPs.has(s.ipAddress) || N.invalidIPs.has(s.ipAddress)
        : r === "hostname"
          ? N.duplicateHostnames.has(s.hostname.toLowerCase()) || N.invalidHostnames.has(s.hostname)
          : false
      : false;
  return (
    <div className="mt-4 pt-4 border-t border-blueprint-border">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-blueprint-text-secondary">ESX Host Configuration</h4>
        <div className="flex items-center gap-2">
          <button
            onClick={Ne}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blueprint-bg-hover text-blueprint-text-dim rounded-lg hover:bg-blueprint-border transition-colors"
          >
            <_Component size={14} />
            Clear All
          </button>
          <button
            onClick={() => O(!w)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${w ? (q ? "bg-red-500/20 text-red-400 hover:bg-red-500/30" : "bg-green-500/20 text-green-400 hover:bg-green-500/30") : "bg-blueprint-cyan/20 text-blueprint-cyan hover:bg-blueprint-cyan/30"}`}
          >
            {w && q ? <_Component2 size={14} /> : w ? <_Component3 size={14} /> : <_Component3 size={14} />}Validate
          </button>
        </div>
      </div>
      {((se = l[0]) == null || !se.hostname) && ((re = l[0]) == null || !re.ipAddress) && (
        <div className="mb-3 p-2 bg-blueprint-cyan/10 rounded-lg text-xs text-blueprint-cyan border border-blueprint-cyan/30">
          <strong>Auto-populate:</strong> Fill in the first host (hostname + IP) and all remaining hosts will populate
          automatically.
        </div>
      )}
      {D && ((ae = l[0]) == null ? undefined : ae.hostname) && l.length > 1 && (
        <div className="mb-3 p-2 bg-blueprint-cyan/10 rounded-lg text-xs text-blueprint-cyan border border-blueprint-cyan/30">
          <strong>Domain detected:</strong> Enter short hostnames (e.g., "esxi02") and "{D}" will be auto-appended.
        </div>
      )}
      {w && q && (
        <div className="mb-3 p-2 bg-red-500/10 rounded-lg text-xs text-red-400 border border-red-500/30">
          {N.duplicateIPs.size > 0 && <div>Duplicate IPs: {[...N.duplicateIPs].join(", ")}</div>}
          {N.duplicateHostnames.size > 0 && <div>Duplicate hostnames: {[...N.duplicateHostnames].join(", ")}</div>}
          {N.invalidIPs.size > 0 && <div>Invalid IPs: {[...N.invalidIPs].join(", ")}</div>}
          {N.invalidHostnames.size > 0 && <div>Invalid hostnames: {[...N.invalidHostnames].join(", ")}</div>}
        </div>
      )}
      {(d || o || b || (isVsan && p) || isNfs) && (
        <div className="mb-3">
          <h4 className="text-sm font-semibold text-blueprint-text-secondary mb-2 pb-1 border-b border-blueprint-border">
            Network Gateways
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {d && (
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-blue-500/10 border border-blue-500/20">
                <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                <span className="w-20 text-blue-400 font-medium shrink-0">Management</span>
                <span className="w-28 text-blueprint-text-dim shrink-0">{d}</span>
                <span className="text-blueprint-text-dim shrink-0">GW:</span>
                <input
                  type="text"
                  value={j || ""}
                  onChange={(s) => (t == null ? undefined : t("management", s.target.value))}
                  placeholder="e.g. 10.0.100.1"
                  className="w-28 px-1.5 py-0.5 text-xs border border-blue-500/30 rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            )}
            {o && (
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span className="w-20 text-emerald-400 font-medium shrink-0">vMotion</span>
                <span className="w-28 text-blueprint-text-dim shrink-0">{o}</span>
                <span className="text-blueprint-text-dim shrink-0">GW:</span>
                <input
                  type="text"
                  value={y || ""}
                  onChange={(s) => (t == null ? undefined : t("vmotion", s.target.value))}
                  placeholder="e.g. 10.0.101.1"
                  className="w-28 px-1.5 py-0.5 text-xs border border-emerald-500/30 rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            )}
            {b && (
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-purple-500/10 border border-purple-500/20">
                <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
                <span className="w-20 text-purple-400 font-medium shrink-0">VTEP/Overlay</span>
                <span className="w-28 text-blueprint-text-dim shrink-0">{b}</span>
                <span className="text-blueprint-text-dim shrink-0">GW:</span>
                <input
                  type="text"
                  value={k || ""}
                  onChange={(s) => (t == null ? undefined : t("nsxOverlay", s.target.value))}
                  placeholder="e.g. 10.0.103.1"
                  className="w-28 px-1.5 py-0.5 text-xs border border-purple-500/30 rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            )}
            {isVsan && p && (
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-orange-500/10 border border-orange-500/20">
                <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                <span className="w-20 text-orange-400 font-medium shrink-0">vSAN</span>
                <span className="w-28 text-blueprint-text-dim shrink-0">{p}</span>
                <span className="text-blueprint-text-dim shrink-0">GW:</span>
                <input
                  type="text"
                  value={i || ""}
                  onChange={(s) => (t == null ? undefined : t("vsan", s.target.value))}
                  placeholder="e.g. 10.0.102.1"
                  className="w-28 px-1.5 py-0.5 text-xs border border-orange-500/30 rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
            )}
            {isNfs &&
              (nfsSubnet ? (
                <div
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-orange-500/10 border border-orange-500/20"
                  data-testid="gateway-row-nfs"
                >
                  <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                  <span className="w-20 text-orange-400 font-medium shrink-0">NFS</span>
                  <span className="w-28 text-blueprint-text-dim shrink-0">{nfsSubnet}</span>
                  <span className="text-blueprint-text-dim shrink-0">GW:</span>
                  <input
                    type="text"
                    value={nfsGateway || ""}
                    onChange={(s) => (t == null ? undefined : t("nfs", s.target.value))}
                    placeholder="e.g. 10.0.105.1"
                    className="w-28 px-1.5 py-0.5 text-xs border border-orange-500/30 rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              ) : (
                <div
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400"
                  data-testid="gateway-row-nfs-missing"
                >
                  <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                  No NFS network: add it on the {networkPageLabel} page
                </div>
              ))}
          </div>
        </div>
      )}
      {!F && (
        <p className="mb-2 text-xs text-blueprint-text-dim" data-testid="host-rack-hint">
          Rack placement: add halls and racks under{" "}
          <a href="#/enterprise" className="text-blueprint-cyan hover:underline">
            Enterprise Features → Availability Zones
          </a>
          .
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-blueprint-bg-hover">
              <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">#</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">
                Hostname (FQDN)
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">Mgmt IP</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">vMotion IP</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">{X}</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">VTEP IP</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">Subnet</th>
              {_ && (
                <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">
                  <div className="flex items-center gap-2">
                    <span>Site</span>
                    {P &&
                      l.length > 1 &&
                      (F && M ? (
                        <select
                          onChange={(s) => {
                            if (!s.target.value) {
                              return;
                            }
                            const r = Math.ceil(l.length / 2);
                            l.forEach((n, f) => {
                              P(n.id, f < r ? "preferred" : "secondary");
                            });
                            S((n) => n + 1);
                          }}
                          className="text-[10px] px-1.5 py-0.5 rounded-sm border border-blueprint-cyan/30 text-blueprint-cyan bg-transparent hover:bg-blueprint-cyan/10 transition-colors normal-case tracking-normal font-normal"
                          defaultValue=""
                          key={v}
                        >
                          <option value="" disabled={true}>
                            Auto
                          </option>
                          <option value="site">by Site</option>
                        </select>
                      ) : (
                        <button
                          onClick={() => {
                            const s = Math.ceil(l.length / 2);
                            l.forEach((r, n) => {
                              P(r.id, n < s ? "preferred" : "secondary");
                            });
                          }}
                          className="text-[10px] px-1.5 py-0.5 rounded-sm border border-blueprint-cyan/30 text-blueprint-cyan hover:bg-blueprint-cyan/10 transition-colors normal-case tracking-normal font-normal"
                        >
                          Auto
                        </button>
                      ))}
                  </div>
                </th>
              )}
              {F && <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">AZ</th>}
              {F && <th className="px-3 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">Rack</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-blueprint-border/50">
            {l.map((s, r) => (
              <tr className="hover:bg-blueprint-bg-hover/50" key={s.id}>
                <td className="px-3 py-2 text-blueprint-text-dim font-medium">{r + 1}</td>
                <td className="px-3 py-2">
                  <input
                    type="text"
                    value={s.hostname}
                    title={s.hostname}
                    onChange={(n) => R(r, "hostname", n.target.value)}
                    onBlur={(n) => {
                      if (r > 0 && D && n.target.value && !n.target.value.includes(".")) {
                        R(r, "hostname", n.target.value + D);
                      }
                      if (r === 0) {
                        V("hostname");
                      } else {
                        $(r);
                      }
                    }}
                    placeholder={
                      g
                        ? Oe(g, h + r)
                        : r === 0 && h === 0
                          ? "esxi01.company.com"
                          : D
                            ? `esxi${String(h + r + 1).padStart(2, "0")}${D}`
                            : `esxi${String(h + r + 1).padStart(2, "0")}.company.com`
                    }
                    className={`w-full min-w-[14.5rem] truncate px-2 py-1 text-sm border rounded bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan ${te(s, "hostname") ? "border-red-500/50 bg-red-500/10" : "border-blueprint-border"}`}
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="text"
                    value={s.ipAddress}
                    onChange={(n) => R(r, "ipAddress", n.target.value)}
                    onBlur={() => {
                      if (r === 0) {
                        V("ipAddress");
                      } else {
                        $(r);
                      }
                    }}
                    placeholder={Ge(d || "", h + r).ip}
                    className={`w-full min-w-[8.5rem] px-2 py-1 text-sm border rounded bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan ${te(s, "ipAddress") ? "border-red-500/50 bg-red-500/10" : "border-blueprint-border"}`}
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="text"
                    value={s.vmotionIp || ""}
                    onChange={(n) => R(r, "vmotionIp", n.target.value)}
                    onBlur={() => {
                      if (r === 0) {
                        V("vmotionIp");
                      } else {
                        $(r);
                      }
                    }}
                    placeholder={o ? J(o, h + r) : ""}
                    className="w-full min-w-[8.5rem] px-2 py-1 text-sm border border-blueprint-border rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="text"
                    value={s.vsanIp || ""}
                    onChange={(n) => R(r, "vsanIp", n.target.value)}
                    onBlur={() => {
                      if (r === 0) {
                        V("vsanIp");
                      } else {
                        $(r);
                      }
                    }}
                    placeholder={storageSubnet ? J(storageSubnet, h + r) : ""}
                    className="w-full min-w-[8.5rem] px-2 py-1 text-sm border border-blueprint-border rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="text"
                    value={s.vtepIp || ""}
                    onChange={(n) => R(r, "vtepIp", n.target.value)}
                    onBlur={() => {
                      if (r === 0) {
                        V("vtepIp");
                      } else {
                        $(r);
                      }
                    }}
                    placeholder={b ? J(b, h + r) : ""}
                    className="w-full min-w-[8.5rem] px-2 py-1 text-sm border border-blueprint-border rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan"
                  />
                </td>
                <td className="px-3 py-2">
                  <select
                    value={s.subnetMask}
                    onChange={(n) => R(r, "subnetMask", n.target.value)}
                    className="w-full min-w-[4.5rem] px-2 py-1 text-sm border border-blueprint-border rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan"
                  >
                    {s.subnetMask && !Ze.includes(s.subnetMask) && (
                      <option value={s.subnetMask}>{s.subnetMask} (imported)</option>
                    )}
                    {ve.map(({ mask: n, label: f }) => (
                      <option value={n} key={n}>
                        {f}
                      </option>
                    ))}
                  </select>
                </td>
                {_ && (
                  <td className="px-3 py-2">
                    <select
                      value={s.siteId || ""}
                      onChange={(n) => {
                        const f = n.target.value;
                        if (P != null) {
                          P(s.id, f || null);
                        }
                      }}
                      className={`w-full min-w-[8.5rem] px-2 py-1 text-sm border rounded bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan ${s.siteId === "preferred" ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400" : s.siteId === "secondary" ? "border-blue-500/50 bg-blue-500/10 text-blue-400" : "border-blueprint-border"}`}
                    >
                      <option value="">Not Assigned</option>
                      <option value="preferred">{T}</option>
                      <option value="secondary">{Z}</option>
                    </select>
                  </td>
                )}
                {F && (
                  <td className="px-3 py-2">
                    <select
                      value={s.availabilityZoneId || ""}
                      onChange={(n) =>
                        M == null
                          ? undefined
                          : M(s.id, {
                              availabilityZoneId: n.target.value || undefined,
                              rackId: undefined,
                            })
                      }
                      disabled={_ && !s.siteId}
                      className="w-full min-w-[8rem] px-2 py-1 text-sm border border-blueprint-border rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <option value="">Any</option>
                      {_ && s.siteId
                        ? ge(s.siteId).map((n) => (
                            <option value={n.id} key={n.id}>
                              {n.name}
                            </option>
                          ))
                        : !_ &&
                          E.filter((n) => n.type !== "witness").map((n) => (
                            <option value={n.id} key={n.id}>
                              {n.name}
                            </option>
                          ))}
                    </select>
                  </td>
                )}
                {F && (
                  <td className="px-3 py-2">
                    <select
                      value={s.rackId || ""}
                      onChange={(n) =>
                        M == null
                          ? undefined
                          : M(s.id, {
                              rackId: n.target.value || undefined,
                            })
                      }
                      disabled={!s.availabilityZoneId}
                      className="w-full min-w-[6rem] px-2 py-1 text-sm border border-blueprint-border rounded-sm bg-blueprint-bg-card text-blueprint-white focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <option value="">Any</option>
                      {s.availabilityZoneId &&
                        je(s.availabilityZoneId).map((n) => (
                          <option value={n.id} key={n.id}>
                            {n.name}
                          </option>
                        ))}
                    </select>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 bg-blueprint-bg-hover rounded-full h-2 overflow-hidden">
          <div
            className="bg-blueprint-cyan h-2 rounded-full transition-all duration-300"
            style={{
              width: `${(l.filter((s) => s.hostname && s.ipAddress).length / l.length) * 100}%`,
            }}
          />
        </div>
        <span className="text-xs text-blueprint-text-dim">
          {l.filter((s) => s.hostname && s.ipAddress).length}/{l.length} hosts configured
        </span>
      </div>
    </div>
  );
}
function B({ value: a, presets: c, format: d }) {
  if (a == null || a === "" || (typeof a == "number" && !Number.isFinite(a))) {
    return null;
  }
  const o = c.length > 0 && c.every((p) => typeof p == "number") && typeof a == "string" ? Number(a) : a;
  const b = Number.isNaN(o) ? a : o;
  if (c.includes(b)) {
    return null;
  } else {
    return <option value={a}>{d ? d(a) : String(a)} (imported)</option>;
  }
}
const qe = ["vsan-esa", "vsan-osa"];
const pe = [0, 1, 2, 3];
const me = [1, 2, 4];
const xe = [8, 12, 16, 24, 32, 48, 64, 96, 128];
const be = [256, 384, 512, 768, 1024];
const he = [2, 4, 6];
function Le({ value: a, min: c, max: d, onChange: g }) {
  const [o, b] = u.useState(String(a));
  u.useEffect(() => b(String(a)), [a]);
  const p = () => {
    const j = parseInt(o);
    const y = isNaN(j) || j < c ? c : Math.min(j, d);
    b(String(y));
    g(y);
  };
  return (
    <input
      type="text"
      inputMode="numeric"
      value={o}
      onChange={(j) => b(j.target.value)}
      onBlur={p}
      onKeyDown={(j) => {
        if (j.key === "Enter") {
          p();
        }
      }}
      className="bp-input w-full text-sm"
    />
  );
}
function Qe({ value: a, onDraft: c, onCommit: d, className: g }) {
  const [o, b] = u.useState(String(a));
  const [p, j] = u.useState(false);
  const [y, k] = u.useState(String(a));
  u.useEffect(() => {
    if (!p) {
      b(String(a));
      k(String(a));
    }
  }, [a, p]);
  const i = () => {
    j(false);
    if (o === y) {
      return c(Number.NaN);
    }
    d(parseFloat(o));
  };
  return (
    <input
      type="text"
      inputMode="numeric"
      aria-label="Tier Size (% of DRAM)"
      onFocus={(t) => {
        j(true);
        t.target.select();
      }}
      value={o}
      onChange={(t) => {
        j(true);
        b(t.target.value);
        c(parseFloat(t.target.value));
      }}
      onBlur={i}
      onKeyDown={(t) => {
        if (t.key === "Enter") {
          i();
        }
      }}
      className={g}
    />
  );
}
function tt({ hostSpec: a, hostCount: c, onChange: d, compact: g = false }) {
  const o = a.memoryTiering;
  const b = (o == null ? undefined : o.enabled) ?? false;
  const [p, j] = u.useState(o);
  u.useEffect(() => {
    if (o) {
      j(o);
    }
  }, [o]);
  const [y, k] = u.useState(null);
  const i = g
    ? "block text-xs font-medium text-blueprint-text-secondary mb-1"
    : "block text-sm font-medium text-blueprint-text-secondary mb-1";
  const t = g ? "bp-input w-full text-sm" : "bp-input w-full";
  const h = Ee(o == null ? undefined : o.dramNvmeRatio);
  const I = y !== null && Number.isFinite(y) && y > 0 ? y : h;
  const T = L(a.ramGB, I);
  const Z = a.ramGB * c;
  const P = a.ramGB * I * c;
  const E = a.ramGB * (1 + I) * c;
  const M = b && (I < Re || I > De);
  const X = b && T > Q;
  const w = (v, S) => {
    const l = oe(v);
    return {
      enabled: true,
      dramNvmeRatio: l,
      nvmeTierGB: L(a.ramGB, l),
      nvmeDwpd: S,
    };
  };
  const O = (v) => {
    k(null);
    d(w(v, o == null ? undefined : o.nvmeDwpd));
  };
  u.useEffect(() => {
    if (o == null || !o.enabled || !Number.isFinite(a.ramGB) || a.ramGB <= 0) {
      return;
    }
    const v = oe(o.dramNvmeRatio);
    const S = L(a.ramGB, v);
    if (v !== o.dramNvmeRatio || S !== o.nvmeTierGB) {
      d({
        ...o,
        dramNvmeRatio: v,
        nvmeTierGB: S,
      });
    }
  }, [o, a.ramGB, d]);
  return (
    <div>
      <label
        className={`flex items-center gap-2 ${g ? "text-xs" : "text-sm"} font-medium text-blueprint-text-secondary cursor-pointer`}
      >
        <input
          type="checkbox"
          checked={b}
          onChange={(v) => {
            if (!v.target.checked) {
              return d(undefined);
            }
            k(null);
            d(w((p == null ? undefined : p.dramNvmeRatio) ?? Me, p == null ? undefined : p.nvmeDwpd));
          }}
          className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
        />
        NVMe Memory Tiering
      </label>
      {!b && (
        <p className="text-xs text-blueprint-text-dim mt-1">
          Extends host memory with locally attached NVMe. DRAM per host is unchanged.
        </p>
      )}
      {b && (
        <e.Fragment>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
            <div>
              <label className={i}>Tier Size (% of DRAM)</label>
              <Qe
                value={Pe(I)}
                onDraft={(v) => k(Number.isFinite(v) ? v / 100 : Number.NaN)}
                onCommit={(v) => O(Be(v))}
                className={t}
              />
              {M ? (
                <p className="text-xs text-blueprint-amber mt-1">
                  Enter a value between {de} and {ce} — a value outside that range commits at the nearest bound.
                </p>
              ) : (
                <p className="text-xs text-blueprint-text-dim mt-1">
                  <span className="bp-mono">tier_size_pct</span> — {de}–{ce}. Default 100 (1:1).
                </p>
              )}
            </div>
            <div>
              <label className={i}>NVMe Tier per Host (GB)</label>
              <output
                aria-label="NVMe Tier per Host (GB)"
                className={`${t} block bg-blueprint-bg-hover text-blueprint-text-dim cursor-default`}
              >
                {Number.isFinite(T) ? T : "—"}
              </output>
              {X ? (
                <p className="text-xs text-blueprint-amber mt-1">
                  Above the documented {Q / 1024} TB maximum NVMe tiering capacity per host — check the tier against the
                  device before committing the design.
                </p>
              ) : (
                <p className="text-xs text-blueprint-text-dim mt-1">
                  Derived: DRAM × pct ÷ 100. Device must cover it. Max {Q / 1024} TB.
                </p>
              )}
            </div>
            <div>
              <label className={i}>
                Endurance (DWPD) <span className="text-blueprint-text-dim">(optional)</span>
              </label>
              <input
                type="number"
                min={0}
                step={0.5}
                onFocus={(v) => v.target.select()}
                value={(o == null ? undefined : o.nvmeDwpd) ?? ""}
                onChange={(v) => {
                  const S = parseFloat(v.target.value);
                  d(w(h, Number.isFinite(S) && S >= 0 ? S : undefined));
                }}
                placeholder="3"
                className={t}
              />
              <p className="text-xs text-blueprint-text-dim mt-1">Mixed-Use Enterprise NVMe, 3 DWPD or better.</p>
            </div>
          </div>
          <div className="text-xs text-blueprint-cyan bp-mono mt-2">
            Effective memory: {Math.round(E)} GB ({(E / 1024).toFixed(1)} TB) = {Z} GB DRAM + {Math.round(P)} GB NVMe
            tier (before tiering overhead)
          </div>
          <p className="text-xs text-blueprint-text-dim mt-1">
            Active memory ≤50% of DRAM. Dedicated NVMe — never shared with vSAN.
          </p>
        </e.Fragment>
      )}
    </div>
  );
}
function st({
  storageClusters: a,
  onAdd: c,
  onUpdate: d,
  onRemove: g,
  availabilityZones: o,
  faultDomains: b,
  accentColor: p = "purple-400",
  startingHostIndex: j = 0,
}) {
  const [y, k] = u.useState({});
  if (a.length === 0) {
    return (
      <div className="mt-4 pt-3 border-t border-blueprint-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <_Component4 size={14} className="text-purple-400" />
            <span className="text-sm font-medium text-blueprint-text-secondary">Storage Clusters (vSAN HCI Mesh)</span>
          </div>
          <button
            onClick={c}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs bg-${p}/10 text-${p} border border-${p}/30 rounded-sm hover:bg-${p}/20 transition-colors`}
          >
            <_Component5 size={12} />
            Add Storage Cluster
          </button>
        </div>
        <p className="text-xs text-blueprint-text-dim mt-2 ml-5">
          Add dedicated storage clusters to provide vSAN capacity via HCI Mesh. No additional appliance VMs required.
        </p>
      </div>
    );
  } else {
    return (
      <div className="mt-4 pt-3 border-t border-blueprint-border/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <_Component4 size={14} className="text-purple-400" />
            <span className="text-sm font-medium text-blueprint-text-secondary">Storage Clusters (vSAN HCI Mesh)</span>
            <span className="px-1.5 py-0.5 text-xs bg-purple-400/20 text-purple-400 rounded-sm">{a.length}</span>
          </div>
          <button
            onClick={c}
            className={`flex items-center gap-1 px-2 py-1 text-xs bg-${p}/10 text-${p} border border-${p}/30 rounded-sm hover:bg-${p}/20 transition-colors`}
          >
            <_Component5 size={12} />
            Add
          </button>
        </div>
        <p className="text-xs text-blueprint-text-dim mb-3">
          HCI Mesh is a zero-appliance vSAN feature — no additional VMs are deployed.
        </p>
        <div className="space-y-3">
          {a.map((i) => (
            <div className="border border-purple-400/30 rounded-lg p-3 bg-blueprint-bg-hover/50" key={i.id}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Ae size={14} className="text-purple-400" />
                  <input
                    type="text"
                    value={i.name}
                    onChange={(t) =>
                      d(i.id, {
                        name: t.target.value,
                      })
                    }
                    className="text-sm font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-purple-400 focus:outline-hidden"
                  />
                </div>
                <button
                  onClick={() => g(i.id)}
                  className="p-1 text-blueprint-text-dim hover:text-purple-400 transition-colors"
                  title="Remove storage cluster"
                >
                  <_Component size={14} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Host Count</label>
                  <Le
                    value={i.hostCount}
                    min={3}
                    max={64}
                    onChange={(t) =>
                      d(i.id, {
                        hostCount: t,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">vSAN Type</label>
                  <select
                    value={i.storageType.type}
                    onChange={(t) =>
                      d(i.id, {
                        storageType: {
                          ...i.storageType,
                          type: t.target.value,
                        },
                      })
                    }
                    className="bp-input w-full text-sm"
                  >
                    <B value={i.storageType.type} presets={qe} />
                    <option value="vsan-esa">vSAN ESA</option>
                    <option value="vsan-osa">vSAN OSA</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Capacity (TB)</label>
                  <input
                    type="number"
                    min={1}
                    onFocus={(t) => t.target.select()}
                    value={i.storageType.capacityTB}
                    onChange={(t) =>
                      d(i.id, {
                        storageType: {
                          ...i.storageType,
                          capacityTB: parseInt(t.target.value) || 1,
                        },
                      })
                    }
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                    Failures to Tolerate
                  </label>
                  <select
                    value={i.storageType.ftt}
                    onChange={(t) =>
                      d(i.id, {
                        storageType: {
                          ...i.storageType,
                          ftt: parseInt(t.target.value),
                        },
                      })
                    }
                    className="bp-input w-full text-sm"
                  >
                    <B value={i.storageType.ftt} presets={pe} format={(t) => `FTT=${t}`} />
                    {pe.map((t) => (
                      <option value={t} key={t}>
                        FTT={t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">RAID Type</label>
                  <select
                    value={i.storageType.raidType}
                    onChange={(t) =>
                      d(i.id, {
                        storageType: {
                          ...i.storageType,
                          raidType: t.target.value,
                        },
                      })
                    }
                    className="bp-input w-full text-sm"
                  >
                    <option value="raid1">RAID-1 (Mirroring)</option>
                    <option value="raid5">RAID-5 (Erasure Coding)</option>
                    <option value="raid6">RAID-6 (Erasure Coding)</option>
                  </select>
                  <We storage={i.storageType} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">CPU Sockets</label>
                  <select
                    value={i.hostSpec.cpuSockets}
                    onChange={(t) =>
                      d(i.id, {
                        hostSpec: {
                          ...i.hostSpec,
                          cpuSockets: parseInt(t.target.value),
                        },
                      })
                    }
                    className="bp-input w-full text-sm"
                  >
                    <B value={i.hostSpec.cpuSockets} presets={me} format={(t) => `${t} Socket${t > 1 ? "s" : ""}`} />
                    {me.map((t) => (
                      <option value={t} key={t}>
                        {t} Socket{t > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Cores/Socket</label>
                  <select
                    value={i.hostSpec.coresPerSocket}
                    onChange={(t) =>
                      d(i.id, {
                        hostSpec: {
                          ...i.hostSpec,
                          coresPerSocket: parseInt(t.target.value),
                        },
                      })
                    }
                    className="bp-input w-full text-sm"
                  >
                    <B value={i.hostSpec.coresPerSocket} presets={xe} format={(t) => `${t} Cores`} />
                    {xe.map((t) => (
                      <option value={t} key={t}>
                        {t} Cores
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">RAM/Host (GB)</label>
                  <select
                    value={i.hostSpec.ramGB}
                    onChange={(t) =>
                      d(i.id, {
                        hostSpec: {
                          ...i.hostSpec,
                          ramGB: parseInt(t.target.value),
                        },
                      })
                    }
                    className="bp-input w-full text-sm"
                  >
                    <B value={i.hostSpec.ramGB} presets={be} format={(t) => `${t} GB`} />
                    {be.map((t) => (
                      <option value={t} key={t}>
                        {t} GB
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">NICs</label>
                  <select
                    value={i.hostSpec.nicCount}
                    onChange={(t) =>
                      d(i.id, {
                        hostSpec: {
                          ...i.hostSpec,
                          nicCount: parseInt(t.target.value),
                        },
                      })
                    }
                    className="bp-input w-full text-sm"
                  >
                    <B value={i.hostSpec.nicCount} presets={he} format={(t) => `${t} NICs`} />
                    {he.map((t) => (
                      <option value={t} key={t}>
                        {t} NICs
                      </option>
                    ))}
                  </select>
                </div>
                {o && o.length > 0 && (
                  <div>
                    <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                      Availability Zone
                    </label>
                    <select
                      value={i.availabilityZoneId || ""}
                      onChange={(t) =>
                        d(i.id, {
                          availabilityZoneId: t.target.value || undefined,
                        })
                      }
                      className="bp-input w-full text-sm"
                    >
                      <option value="">None</option>
                      {o.map((t) => (
                        <option value={t.id} key={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                {b && b.length > 0 && (
                  <div>
                    <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Fault Domain</label>
                    <select
                      value={i.faultDomainId || ""}
                      onChange={(t) =>
                        d(i.id, {
                          faultDomainId: t.target.value || undefined,
                        })
                      }
                      className="bp-input w-full text-sm"
                    >
                      <option value="">None</option>
                      {b.map((t) => (
                        <option value={t.id} key={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
              <div className="mt-3 pt-3 border-t border-purple-400/20">
                <button
                  onClick={() =>
                    k((t) => ({
                      ...t,
                      [i.id]: !t[i.id],
                    }))
                  }
                  className="flex items-center gap-2 text-xs text-purple-400 hover:text-purple-300 transition-colors"
                >
                  {y[i.id] ? <_Component6 size={12} /> : <Ie size={12} />}
                  {y[i.id] ? "Hide" : "Show"} Host Configuration ({i.hostCount} hosts)
                </button>
                {y[i.id] && (
                  <div className="mt-2">
                    <Xe
                      cluster={{
                        id: i.id,
                        name: i.name,
                        hostCount: i.hostCount,
                        hostSpec: i.hostSpec,
                        hosts: i.hosts,
                        haEnabled: false,
                        drsEnabled: false,
                      }}
                      onUpdateHosts={(t, h) =>
                        d(i.id, {
                          hosts: h,
                        })
                      }
                      startingHostIndex={j}
                      availabilityZones={o}
                      onHostPlacementChange={(t, h) => {
                        const I = (i.hosts || []).map((T) =>
                          T.id === t
                            ? {
                                ...T,
                                ...h,
                              }
                            : T,
                        );
                        d(i.id, {
                          hosts: I,
                        });
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
export { Xe as E, tt as M, B as O, st as S, We as V };
