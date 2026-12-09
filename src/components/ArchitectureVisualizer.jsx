import { vcfx } from "../vcfx/runtime.js";
import { rackLabel } from "../vcfx/racks.js";
import {
  j as D,
  C as SNn,
  a as Ofn,
  H as Kh,
  P as Xh,
  N as Ebe,
  g as $Nn,
  B as PNn,
  E as ONn,
  b as Cbe,
  d as Abe,
  i as Mbe,
  e as Ibe,
  f as Tbe,
  h as Sbe,
  M as $be,
  k as NNn,
  S as DNn,
} from "../vendor/reactflow.js";
import {
  aP as LNn,
  b6 as FNn,
  r as Vr,
  aK as BNn,
  aS as RNn,
  I as JNn,
  N as LP,
  x as OP,
  d as NP,
  q as _Component,
  z as _Component3,
  E as QU,
  as as mbe,
  v as _Nn,
  A as GNn,
  aq as HNn,
  p as _Component4,
  s as _Component5,
  T as _Component6,
  af as UNn,
  b0 as _Component0,
  b7 as WNn,
  aM as KNn,
  aI as XNn,
  b8 as VNn,
  b9 as QNn,
} from "../vendor/icons.js";
import {
  y as YNn,
  b as $P,
  k as Nfn,
  ah as zk,
  aa as ZNn,
  ae as eDn,
  ab as nDn,
  w as qU,
  p as tDn,
  _ as iDn,
  a as Efn,
  f as rDn,
  h as cDn,
  j as uDn,
  n as sDn,
  aw as oDn,
  t as Cfn,
} from "../main.jsx";
import { g as fDn } from "../vendor/cjs-helpers.js";
import DDn from "../vendor/elk.js";
import { g as WU } from "../lib/clusterStorage.jsx";
import { b as lDn, a as hDn } from "../lib/topologyModel.jsx";
import { F as _Component9 } from "./FirewallRuleTable.jsx";
import { exportToDrawio as dDn } from "../lib/drawioExport.jsx";
import "../lib/getFirewallRules.jsx";
function Pbe({ locked: re, onToggle: Ce }) {
  const In = re ? "Unlock layout — allow nodes to be dragged" : "Lock layout — prevent nodes from moving";
  return (
    <SNn onClick={Ce} title={In} aria-label={In} aria-pressed={re}>
      {re ? <LNn /> : <FNn />}
    </SNn>
  );
}
function Obe(re = true) {
  const [Ce, In] = Vr.useState(re);
  const dn = Vr.useCallback(() => In((Ue) => !Ue), []);
  return {
    locked: Ce,
    setLocked: In,
    toggle: dn,
  };
}
const Dfn = Vr.createContext({
  isPlaying: true,
  registerFitView: () => {},
});
const _Component11 = Dfn.Provider;
function Lfn() {
  return Vr.useContext(Dfn);
}
function Nbe() {
  const { fitView: re } = Ofn();
  const { registerFitView: Ce } = Lfn();
  Vr.useEffect(() => {
    Ce(() =>
      re({
        duration: 300,
      }),
    );
    return () => Ce(null);
  }, [re, Ce]);
  return null;
}
const KU = 240;
const XU = 100;
const Dbe = 4;
const Lbe = 8;
const wDn = KU + Dbe * Lbe;
const gDn = XU + Dbe * Lbe;
function pDn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <path d="M12 2L22 12L12 22L2 12Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 7L17 12L12 17L7 12Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.3" />
    </svg>
  );
}
function mDn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <rect
        x="4"
        y="3"
        width="16"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <line x1="4" y1="9" x2="20" y2="9" stroke="currentColor" strokeWidth="1.5" />
      <line x1="4" y1="15" x2="20" y2="15" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17" cy="6" r="1.5" fill="currentColor" />
      <circle cx="17" cy="12" r="1.5" fill="currentColor" />
      <circle cx="17" cy="18" r="1.5" fill="currentColor" />
    </svg>
  );
}
function Mfn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <circle cx="12" cy="4" r="3" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
      <circle cx="4" cy="18" r="3" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
      <circle cx="20" cy="18" r="3" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
      <line x1="12" y1="7" x2="6" y2="15.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="12" y1="7" x2="18" y2="15.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="7" y1="18" x2="17" y2="18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function vDn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <path
        d="M12 2L20 6V12C20 16.4 16.4 20.2 12 22C7.6 20.2 4 16.4 4 12V6L12 2Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path d="M12 8L15 12H13V16H11V12H9L12 8Z" fill="currentColor" />
    </svg>
  );
}
function yDn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <ellipse
        cx="12"
        cy="6"
        rx="8"
        ry="3"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <path d="M4 6V12C4 13.66 7.58 15 12 15C16.42 15 20 13.66 20 12V6" stroke="currentColor" strokeWidth="2" />
      <path d="M4 12V18C4 19.66 7.58 21 12 21C16.42 21 20 19.66 20 18V12" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
function kDn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <rect x="5" y="8" width="4" height="3" rx="0.5" fill="currentColor" fillOpacity="0.5" />
      <rect x="10" y="8" width="4" height="3" rx="0.5" fill="currentColor" fillOpacity="0.5" />
      <rect x="15" y="8" width="4" height="3" rx="0.5" fill="currentColor" fillOpacity="0.5" />
      <line x1="5" y1="15" x2="19" y2="15" stroke="currentColor" strokeWidth="1" />
      <circle cx="18" cy="15" r="1" fill="currentColor" />
    </svg>
  );
}
function jDn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" strokeWidth="1.5" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.5" />
      <line x1="4.5" y1="7" x2="19.5" y2="7" stroke="currentColor" strokeWidth="1" />
      <line x1="4.5" y1="17" x2="19.5" y2="17" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
function vbe({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <line x1="12" y1="3" x2="12" y2="8" stroke="currentColor" strokeWidth="2" />
      <line x1="5" y1="8" x2="19" y2="8" stroke="currentColor" strokeWidth="2" />
      <line x1="7" y1="8" x2="7" y2="14" stroke="currentColor" strokeWidth="1.5" />
      <line x1="17" y1="8" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" />
      <rect
        x="4"
        y="14"
        width="6"
        height="7"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <rect
        x="14"
        y="14"
        width="6"
        height="7"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.15"
      />
    </svg>
  );
}
function Ifn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <line x1="6" y1="7" x2="8" y2="7" stroke="currentColor" strokeWidth="1.5" />
      <line x1="6" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function xDn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path
        d="M12 4.5V6.5M12 17.5V19.5M19.5 12H17.5M6.5 12H4.5M17.3 6.7L15.9 8.1M8.1 15.9L6.7 17.3M17.3 17.3L15.9 15.9M8.1 8.1L6.7 6.7"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}
function EDn({ size: re = 20, className: Ce }) {
  return (
    <svg width={re} height={re} viewBox="0 0 24 24" fill="none" className={Ce}>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <polyline
        points="4,14 8,14 10,8 12,18 14,11 16,14 20,14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
const CDn = {
  "sddc-manager": pDn,
  vcenter: mDn,
  "nsx-manager": Mfn,
  "nsx-edge": vDn,
  vsan: yDn,
  "fc-storage": Ifn,
  "nfs-storage": Ifn,
  "avi-controller": vbe,
  "avi-se": vbe,
  "avi-lb": vbe,
  "security-svc": Mfn,
  "esxi-host": kDn,
  "workload-domain": _Component3,
  "management-domain": NP,
  cluster: _Component,
  "fleet-manager": jDn,
  "vcf-instance": OP,
  "private-cloud": NP,
  "fleet-container": OP,
  "vcf-automation": xDn,
  "vcf-operations": EDn,
  "vlan-node": LP,
  "supervisor-control-plane": JNn,
  "supervisor-namespace": RNn,
  "vks-cluster": BNn,
};
const Tfn = {
  "sddc-manager": {
    bg: "bg-blue-500/20",
    border: "border-blue-500/50",
    icon: "text-blue-400",
  },
  vcenter: {
    bg: "bg-indigo-500/20",
    border: "border-indigo-500/50",
    icon: "text-indigo-400",
  },
  "nsx-manager": {
    bg: "bg-green-500/20",
    border: "border-green-500/50",
    icon: "text-green-400",
  },
  "nsx-edge": {
    bg: "bg-emerald-500/20",
    border: "border-emerald-500/50",
    icon: "text-emerald-400",
  },
  vsan: {
    bg: "bg-purple-500/20",
    border: "border-purple-500/50",
    icon: "text-purple-400",
  },
  "fc-storage": {
    bg: "bg-rose-500/20",
    border: "border-rose-500/50",
    icon: "text-rose-400",
  },
  "nfs-storage": {
    bg: "bg-amber-500/20",
    border: "border-amber-500/50",
    icon: "text-amber-400",
  },
  "avi-controller": {
    bg: "bg-orange-500/20",
    border: "border-orange-500/50",
    icon: "text-orange-400",
  },
  "avi-se": {
    bg: "bg-amber-500/20",
    border: "border-amber-500/50",
    icon: "text-amber-400",
  },
  "avi-lb": {
    bg: "bg-orange-500/20",
    border: "border-orange-500/50",
    icon: "text-orange-400",
  },
  "security-svc": {
    bg: "bg-red-500/20",
    border: "border-red-500/50",
    icon: "text-red-400",
  },
  "esxi-host": {
    bg: "bg-slate-500/20",
    border: "border-slate-500/50",
    icon: "text-slate-400",
  },
  "workload-domain": {
    bg: "bg-teal-500/20",
    border: "border-teal-500/50",
    icon: "text-teal-400",
  },
  "management-domain": {
    bg: "bg-blue-600/20",
    border: "border-blue-600/50",
    icon: "text-blue-300",
  },
  cluster: {
    bg: "bg-slate-500/20",
    border: "border-slate-500/50",
    icon: "text-slate-400",
  },
  "fleet-manager": {
    bg: "bg-cyan-500/20",
    border: "border-cyan-500/50",
    icon: "text-cyan-400",
  },
  "vcf-instance": {
    bg: "bg-sky-500/20",
    border: "border-sky-500/50",
    icon: "text-sky-400",
  },
  "private-cloud": {
    bg: "bg-slate-600/20",
    border: "border-slate-600/50",
    icon: "text-slate-300",
  },
  "fleet-container": {
    bg: "bg-cyan-600/20",
    border: "border-cyan-600/50",
    icon: "text-cyan-300",
  },
  "vcf-automation": {
    bg: "bg-purple-500/20",
    border: "border-purple-500/50",
    icon: "text-purple-400",
  },
  "vcf-operations": {
    bg: "bg-orange-500/20",
    border: "border-orange-500/50",
    icon: "text-orange-400",
  },
  "vlan-node": {
    bg: "bg-amber-500/20",
    border: "border-amber-500/50",
    icon: "text-amber-400",
  },
  "supervisor-control-plane": {
    bg: "bg-purple-400/20",
    border: "border-purple-400/50",
    icon: "text-purple-400",
  },
  "supervisor-namespace": {
    bg: "bg-purple-500/20",
    border: "border-purple-500/50",
    icon: "text-purple-300",
  },
  "vks-cluster": {
    bg: "bg-purple-600/20",
    border: "border-purple-600/50",
    icon: "text-purple-300",
  },
};
function ybe(re) {
  if (typeof re == "number" && Number.isFinite(re)) {
    return String(re);
  } else {
    return "—";
  }
}
function ADn({ data: re }) {
  const Ce = re;
  const In = CDn[Ce.type] || _Component;
  const dn = Tfn[Ce.type] || Tfn.vcenter;
  const Ue = Ce.instanceCount ?? 1;
  const gn = Math.min(Ue, Dbe);
  const k = Ue > 1;
  const an = Lbe;
  return (
    <div
      className="relative"
      style={
        k
          ? {
              width: KU + gn * an,
              height: XU + gn * an,
            }
          : {
              width: "100%",
              height: "100%",
            }
      }
    >
      {k &&
        Array.from(
          {
            length: gn - 1,
          },
          (Ze, Tt) => {
            const it = gn - 1 - Tt;
            return (
              <div
                className={`absolute rounded-lg border-2 ${dn.bg} ${dn.border}`}
                style={{
                  width: KU,
                  height: XU,
                  top: it * an,
                  left: it * an,
                  opacity: 0.3 + ((gn - it - 1) * 0.25) / Math.max(gn - 1, 1),
                  zIndex: it,
                }}
                key={`cascade-${it}`}
              />
            );
          },
        )}
      <div
        className={`absolute px-3 py-2 rounded-lg border-2 shadow-md overflow-hidden ${dn.bg} ${dn.border} ${k ? "" : "w-full h-full"}`}
        style={{
          ...(k
            ? {
                width: KU,
                height: XU,
              }
            : {}),
          top: 0,
          left: 0,
          zIndex: gn,
        }}
      >
        {Ce.stepNumber && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-blueprint-amber rounded-full flex items-center justify-center text-xs font-bold text-blueprint-bg shadow-sm">
            {Ce.stepNumber}
          </div>
        )}
        {Ce.status && (
          <div
            className={`absolute -top-1 -left-1 w-3 h-3 rounded-full ${Ce.status === "deployed" ? "bg-green-500" : Ce.status === "pending" ? "bg-yellow-500" : "bg-red-500"}`}
          />
        )}
        {(Ce.placementLabel || Ce.siteId) && (
          <div
            className={`absolute -top-2 right-6 px-1.5 py-0.5 rounded text-[10px] font-bold shadow ${Ce.siteId === "preferred" ? "bg-blue-500/80 text-white" : "bg-amber-500/80 text-white"}`}
          >
            {Ce.placementLabel || (Ce.siteId === "preferred" ? "P" : "S")}
          </div>
        )}
        {k && (
          <div className="absolute -top-2 -left-2 w-6 h-6 bg-blueprint-bg-card border border-blueprint-border rounded-full flex items-center justify-center text-xs font-bold text-blueprint-white shadow-sm z-10">
            {Ue}
          </div>
        )}
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-blueprint-bg-card/50 ${dn.icon}`}>
            <In size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <div
              className="text-sm font-semibold text-blueprint-white leading-tight line-clamp-2 break-words"
              title={Ce.label}
            >
              {Ce.label}
            </div>
            {k && (
              <div className="text-xs text-blueprint-text-dim">
                {Ue} {Ce.type === "cluster" ? "hosts" : "instances"}
              </div>
            )}
            {Ce.formFactor && <div className="text-xs text-blueprint-text-dim capitalize">{Ce.formFactor}</div>}
            {Ce.type === "vcf-instance" && (
              <D.Fragment>
                {Ce.instanceRole && (
                  <div
                    className={`text-xs font-medium ${Ce.instanceRole === "primary" ? "text-blueprint-cyan" : "text-blueprint-text-dim"}`}
                  >
                    {Ce.instanceRole === "primary" ? "Primary" : "Secondary"}
                  </div>
                )}
                {Ce.location && <div className="text-xs text-blueprint-text-dim">{Ce.location}</div>}
              </D.Fragment>
            )}
          </div>
        </div>
        {Ce.type === "vcf-instance" && (Ce.domainCount || Ce.hostCount) && (
          <div className="mt-2 pt-2 border-t border-blueprint-border/50 text-xs text-blueprint-text-secondary grid grid-cols-2 gap-1">
            {Ce.domainCount !== undefined && <span>{Ce.domainCount} Domains</span>}
            {Ce.hostCount !== undefined && <span>{Ce.hostCount} Hosts</span>}
          </div>
        )}
        {Ce.resources && (
          <div className="mt-2 pt-2 border-t border-blueprint-border/50 text-xs text-blueprint-text-secondary grid grid-cols-3 gap-1">
            <span>{ybe(Ce.resources.vcpu)} vCPU</span>
            <span>{ybe(Ce.resources.memoryGB)} GB</span>
            <span>{ybe(Ce.resources.storageGB)} GB</span>
          </div>
        )}
      </div>
      <Kh type="target" position={Xh.Top} id="top" className="w-3 h-3 bg-blueprint-text-dim!" />
      <Kh type="source" position={Xh.Bottom} id="bottom" className="w-3 h-3 bg-blueprint-text-dim!" />
      <Kh type="target" position={Xh.Left} id="left" className="w-3 h-3 bg-blueprint-text-dim!" />
      <Kh type="source" position={Xh.Right} id="right" className="w-3 h-3 bg-blueprint-text-dim!" />
    </div>
  );
}
const Fbe = Vr.memo(ADn);
const Sfn = {
  "private-cloud": {
    icon: NP,
    bgColor: "bg-blueprint-bg-hover/50",
    borderColor: "border-blueprint-border",
    headerBg: "bg-slate-700",
    headerText: "text-white",
    iconColor: "text-white",
  },
  fleet: {
    icon: OP,
    bgColor: "bg-blueprint-bg-card/80",
    borderColor: "border-blueprint-cyan",
    headerBg: "bg-blueprint-cyan/80",
    headerText: "text-white",
    iconColor: "text-white",
  },
  "vcf-instance": {
    icon: _Component,
    bgColor: "bg-blueprint-bg-hover/80",
    borderColor: "border-sky-500",
    headerBg: "bg-sky-600",
    headerText: "text-white",
    iconColor: "text-white",
  },
  "management-domain": {
    icon: _Component3,
    bgColor: "bg-blue-900/40",
    borderColor: "border-blue-500",
    headerBg: "bg-blue-700",
    headerText: "text-white",
    iconColor: "text-white",
  },
  cluster: {
    icon: _Component,
    bgColor: "bg-indigo-900/40",
    borderColor: "border-indigo-500",
    headerBg: "bg-indigo-600",
    headerText: "text-white",
    iconColor: "text-white",
  },
  storage: {
    icon: mbe,
    bgColor: "bg-purple-900/40",
    borderColor: "border-purple-500",
    headerBg: "bg-purple-700",
    headerText: "text-white",
    iconColor: "text-white",
  },
  "network-segment": {
    icon: mbe,
    bgColor: "bg-amber-900/40",
    borderColor: "border-blueprint-amber",
    headerBg: "bg-blueprint-amber/80",
    headerText: "text-white",
    iconColor: "text-white",
  },
  "workload-domain": {
    icon: _Component3,
    bgColor: "bg-teal-900/40",
    borderColor: "border-teal-500",
    headerBg: "bg-teal-600",
    headerText: "text-white",
    iconColor: "text-white",
  },
  "vcf-automation": {
    icon: _Nn,
    bgColor: "bg-purple-900/40",
    borderColor: "border-purple-400",
    headerBg: "bg-purple-600",
    headerText: "text-white",
    iconColor: "text-white",
  },
  "vcf-operations": {
    icon: mbe,
    bgColor: "bg-orange-900/40",
    borderColor: "border-orange-400",
    headerBg: "bg-orange-600",
    headerText: "text-white",
    iconColor: "text-white",
  },
  "transit-gateway": {
    icon: LP,
    bgColor: "bg-purple-900/30",
    borderColor: "border-purple-500",
    headerBg: "bg-purple-600",
    headerText: "text-white",
    iconColor: "text-white",
  },
  vpc: {
    icon: QU,
    bgColor: "bg-slate-800/50",
    borderColor: "border-slate-500",
    headerBg: "bg-slate-600",
    headerText: "text-white",
    iconColor: "text-white",
  },
  "site-region": {
    icon: QU,
    bgColor: "bg-sky-900/30",
    borderColor: "border-sky-500",
    headerBg: "bg-sky-600",
    headerText: "text-white",
    iconColor: "text-white",
  },
};
function MDn({ data: re, selected: Ce }) {
  const In = re;
  const dn = Sfn[In.type] || Sfn["vcf-instance"];
  const Ue = dn.icon;
  return (
    <div
      className={`rounded-lg border-2 ${dn.bgColor} ${dn.borderColor} ${Ce ? "ring-2 ring-blueprint-cyan ring-offset-2 ring-offset-blueprint-bg" : ""}`}
      style={{
        width: "100%",
        height: "100%",
        minWidth: 200,
        minHeight: 60,
      }}
    >
      <Ebe
        minWidth={200}
        minHeight={100}
        isVisible={Ce}
        lineClassName="border-blueprint-cyan"
        handleClassName="h-3 w-3 bg-blueprint-bg border-2 border-blueprint-cyan rounded-sm"
      />
      <div className={`flex items-center gap-2 px-3 py-2 rounded-t-md ${dn.headerBg} ${dn.headerText}`}>
        <Ue size={16} className={dn.iconColor} />
        <span className="font-semibold text-sm">{In.label}</span>
        {In.subtitle && <span className="text-xs opacity-80 ml-auto">{In.subtitle}</span>}
        {In.instanceRole && (
          <span
            className={`text-xs px-2 py-0.5 rounded ml-auto ${In.instanceRole === "primary" ? "bg-white/20 text-white" : "bg-blueprint-bg-hover/50 text-blueprint-text-secondary"}`}
          >
            {In.instanceRole === "primary" ? "Primary" : "Secondary"}
          </span>
        )}
      </div>
      {In.location && (
        <div className="absolute top-9 right-2 text-xs text-blueprint-text-secondary bg-blueprint-bg-card/80 px-2 py-0.5 rounded-sm border border-blueprint-border">
          {In.location}
        </div>
      )}
      {(In.domainCount !== undefined || In.hostCount !== undefined) && (
        <div className="absolute bottom-1 left-2 right-2 flex gap-4 text-xs text-blueprint-text-secondary">
          {In.domainCount !== undefined && (
            <span>
              {In.domainCount} Domain{In.domainCount !== 1 ? "s" : ""}
            </span>
          )}
          {In.hostCount !== undefined && (
            <span>
              {In.hostCount} Host{In.hostCount !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      )}
      <Kh type="target" position={Xh.Top} id="top" className="w-3 h-3 bg-blueprint-border!" />
      <Kh type="source" position={Xh.Bottom} id="bottom" className="w-3 h-3 bg-blueprint-border!" />
      <Kh type="target" position={Xh.Left} id="left" className="w-3 h-3 bg-blueprint-border!" />
      <Kh type="source" position={Xh.Right} id="right" className="w-3 h-3 bg-blueprint-border!" />
    </div>
  );
}
const Bbe = Vr.memo(MDn);
function IDn({ data: re }) {
  var dn;
  const Ce = re;
  const In = Ce.dropLineHeight || 50;
  return (
    <div
      className="relative"
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      {(dn = Ce.dropLinePositions) == null
        ? undefined
        : dn.map((Ue, gn) => (
            <div
              className="absolute"
              style={{
                left: Ue + 80,
                top: -In,
                width: 1,
                height: In + 20,
                backgroundColor: Ce.color,
                opacity: 0.4,
              }}
              key={gn}
            />
          ))}
      <div
        className="absolute left-0 right-0"
        style={{
          backgroundColor: Ce.color,
          height: 3,
          bottom: 0,
        }}
      />
      <div
        className="absolute text-xs font-semibold whitespace-nowrap"
        style={{
          bottom: "6px",
          left: "8px",
          color: Ce.color,
        }}
      >
        {Ce.name} VLAN {Ce.vlanId}
      </div>
      {Ce.subnet && (
        <div
          className="absolute text-xs font-medium whitespace-nowrap"
          style={{
            bottom: "6px",
            right: "8px",
            color: Ce.color,
          }}
        >
          {Ce.subnet}
        </div>
      )}
      <Kh type="target" position={Xh.Top} id="top" className="bg-transparent! border-0! w-0! h-0!" />
    </div>
  );
}
const Ffn = Vr.memo(IDn);
function TDn({
  id: re,
  sourceX: Ce,
  sourceY: In,
  targetX: dn,
  targetY: Ue,
  sourcePosition: gn,
  targetPosition: k,
  style: an = {},
  markerEnd: Ze,
  data: Tt,
}) {
  const [it, hi, Rn] = $Nn({
    sourceX: Ce,
    sourceY: In,
    sourcePosition: gn,
    targetX: dn,
    targetY: Ue,
    targetPosition: k,
  });
  const Ne = Tt || {};
  const { isPlaying: yt } = Lfn();
  const he = Ne.animated !== false;
  const Ot = he && yt;
  return (
    <D.Fragment>
      <PNn
        id={re}
        path={it}
        markerEnd={Ze}
        style={{
          ...(typeof an == "object" ? an : {}),
          strokeDasharray: he ? "5 5" : undefined,
          animation: Ot ? "dashdraw 0.5s linear infinite" : undefined,
        }}
      />
      {(Ne.label || Ne.throughput) && (
        <ONn>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${hi}px,${Rn}px)`,
              pointerEvents: "all",
            }}
            className="nodrag nopan"
          >
            <div className="bg-blueprint-bg-card px-2 py-1 rounded-sm shadow-xs border border-blueprint-border text-xs">
              {Ne.label && <div className="font-medium text-blueprint-text-secondary">{Ne.label}</div>}
              {Ne.throughput && <div className="text-blueprint-text-dim text-center">{Ne.throughput}</div>}
            </div>
          </div>
        </ONn>
      )}
    </D.Fragment>
  );
}
const Rbe = Vr.memo(TDn);
const SDn = (re) => ({
  fleet: {
    border: "#8b5cf6",
    bg: re ? "rgba(139, 92, 246, 0.08)" : "rgba(139, 92, 246, 0.06)",
    header: "#7c3aed",
  },
  fleetServices: {
    automation: "#0d9488",
    operations: "#0891b2",
  },
  instance: {
    border: re ? "#3d4f5f" : "#d1d5db",
    bg: re ? "#1e272e" : "#ffffff",
    header: "#0ea5e9",
  },
  managementDomain: {
    header: "#1e40af",
    bg: re ? "#242d35" : "#f3f4f6",
  },
  workloadDomain: {
    header: "#0d9488",
    bg: re ? "#242d35" : "#f3f4f6",
  },
  componentBars: {
    bg: re ? "#1e3a5f" : "#1e40af",
  },
  clusters: {
    border: re ? "#3d4f5f" : "#d1d5db",
    bg: re ? "#2a353d" : "#e5e7eb",
    text: re ? "#e8e8e8" : "#1f2937",
  },
  coreInfra: {
    bg: re ? "#1e3a5f" : "#1e40af",
  },
  containerBg: re ? "#1a2228" : "#f9fafb",
});
function _Component2({ label: re, colors: Ce }) {
  return (
    <div
      className="flex items-center px-4 py-2.5 text-white text-sm font-medium"
      style={{
        backgroundColor: Ce.componentBars.bg,
      }}
    >
      {re}
    </div>
  );
}
function Bfn({ clusters: re, colors: Ce }) {
  const In = re.reduce((dn, Ue) => dn + Ue.hostCount, 0);
  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-md border text-sm font-medium"
      style={{
        backgroundColor: Ce.clusters.bg,
        borderColor: Ce.clusters.border,
        color: Ce.clusters.text,
      }}
    >
      Clusters
      <span className="text-xs opacity-70">
        ({re.length} cluster{re.length !== 1 ? "s" : ""}, {In} hosts)
      </span>
    </div>
  );
}
function Rfn({ colors: re, onComputeClick: Ce, onStorageClick: In, onNetworkClick: dn }) {
  return (
    <div
      className="rounded-lg p-4 mt-3"
      style={{
        backgroundColor: re.coreInfra.bg,
      }}
    >
      <div className="text-white text-sm font-medium mb-3">Core Infrastructure</div>
      <div className="flex items-center justify-around">
        <button
          onClick={(Ue) => {
            Ue.stopPropagation();
            if (Ce != null) {
              Ce();
            }
          }}
          className="flex flex-col items-center gap-1.5 group"
          title="Configure Compute (Domains & Clusters)"
        >
          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center transition-all group-hover:bg-white/40 group-hover:scale-110">
            <_Component size={20} className="text-white" />
          </div>
          <span className="text-xs text-white/80 group-hover:text-white">Compute</span>
        </button>
        <button
          onClick={(Ue) => {
            Ue.stopPropagation();
            if (In != null) {
              In();
            }
          }}
          className="flex flex-col items-center gap-1.5 group"
          title="Configure Storage"
        >
          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center transition-all group-hover:bg-white/40 group-hover:scale-110">
            <HNn size={20} className="text-white" />
          </div>
          <span className="text-xs text-white/80 group-hover:text-white">Storage</span>
        </button>
        <button
          onClick={(Ue) => {
            Ue.stopPropagation();
            if (dn != null) {
              dn();
            }
          }}
          className="flex flex-col items-center gap-1.5 group"
          title="Configure Network"
        >
          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center transition-all group-hover:bg-white/40 group-hover:scale-110">
            <LP size={20} className="text-white" />
          </div>
          <span className="text-xs text-white/80 group-hover:text-white">Network</span>
        </button>
      </div>
    </div>
  );
}
function $Dn({ domain: re, colors: Ce, onComputeClick: In, onStorageClick: dn, onNetworkClick: Ue }) {
  return (
    <div className="mb-4">
      <div
        className="inline-flex items-center px-4 py-2 rounded-full text-white text-sm font-semibold mb-3"
        style={{
          backgroundColor: Ce.managementDomain.header,
        }}
      >
        Management Domain
        <span className="ml-2 text-xs opacity-80">
          ({re.architecture === "consolidated" ? "Consolidated: Management + Workload" : "Standard"})
        </span>
      </div>
      <div className="space-y-1 rounded-lg overflow-hidden mb-3">
        <_Component2 label="vCenter" colors={Ce} />
        <_Component2 label="NSX" colors={Ce} />
        <_Component2 label="SDDC Manager" colors={Ce} />
      </div>
      <div className="mb-3">
        <Bfn clusters={re.clusters} colors={Ce} />
      </div>
      <Rfn colors={Ce} onComputeClick={In} onStorageClick={dn} onNetworkClick={Ue} />
    </div>
  );
}
function PDn({ domains: re, colors: Ce, onComputeClick: In, onStorageClick: dn, onNetworkClick: Ue }) {
  if (re.length === 0) {
    return null;
  } else {
    return (
      <div className="mt-6 pt-4 border-t border-blueprint-border/50 space-y-4">
        {re.map((gn, k) => (
          <div key={gn.id || k}>
            <div
              className="inline-flex items-center px-4 py-2 rounded-full text-white text-sm font-semibold mb-3"
              style={{
                backgroundColor: Ce.workloadDomain.header,
              }}
            >
              {gn.name || `Workload Domain ${k + 1}`}
            </div>
            <div className="space-y-1 rounded-lg overflow-hidden mb-3">
              <div
                className="flex items-center px-4 py-2.5 text-white text-sm font-medium"
                style={{
                  backgroundColor: Ce.workloadDomain.header,
                }}
              >
                vCenter
              </div>
              <div
                className="flex items-center px-4 py-2.5 text-white text-sm font-medium"
                style={{
                  backgroundColor: Ce.workloadDomain.header,
                }}
              >
                NSX
              </div>
            </div>
            <div className="mb-3">
              <Bfn clusters={gn.clusters} colors={Ce} />
            </div>
            <Rfn colors={Ce} onComputeClick={In} onStorageClick={dn} onNetworkClick={Ue} />
          </div>
        ))}
      </div>
    );
  }
}
function ODn({
  instance: re,
  colors: Ce,
  onClick: In,
  onComputeClick: dn,
  onStorageClick: Ue,
  onNetworkClick: gn,
  localManager: k,
}) {
  var an;
  var Ze;
  var Tt;
  var it;
  return (
    <div
      className="rounded-xl border-2 cursor-pointer transition-all hover:shadow-lg hover:shadow-blueprint-cyan/20 overflow-hidden"
      style={{
        borderColor: Ce.instance.border,
        backgroundColor: Ce.instance.bg,
      }}
      onClick={In}
    >
      <div
        className="flex items-center gap-3 px-4 py-3 text-white"
        style={{
          backgroundColor: Ce.instance.header,
        }}
      >
        <NP size={24} className="text-white" />
        <div className="flex-1">
          <div className="font-semibold">VCF Instance</div>
          <div className="text-xs opacity-80">{re.name}</div>
        </div>
        {k && (
          <div
            className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-sm ${k.registeredWithGlobal ? "bg-green-500/20 text-green-400" : "bg-amber-500/20 text-amber-400"}`}
          >
            <QU size={10} />
            {k.registeredWithGlobal ? "Federated" : "Not Registered"}
          </div>
        )}
        {re.role === "primary" && <span className="text-xs bg-white/20 px-2 py-1 rounded-sm">Primary</span>}
      </div>
      {((Ze = (an = re.enterpriseConfig) == null ? undefined : an.stretchedCluster) == null
        ? undefined
        : Ze.enabled) === true && (
        <div
          className="flex items-center justify-center gap-2 px-4 py-1.5 text-xs font-medium"
          style={{
            backgroundColor: "rgba(168, 85, 247, 0.15)",
            color: "#c4b5fd",
          }}
          title="Metro stretched cluster"
        >
          <span>
            {((Tt = re.enterpriseConfig.stretchedCluster.preferredSite) == null ? undefined : Tt.name) || "Site A"}
          </span>
          <span aria-hidden={true}>⇄</span>
          <span>
            {((it = re.enterpriseConfig.stretchedCluster.secondarySite) == null ? undefined : it.name) || "Site B"}
          </span>
          <span className="opacity-70">+ witness</span>
        </div>
      )}
      <div
        className="p-4"
        style={{
          backgroundColor: Ce.managementDomain.bg,
        }}
      >
        <$Dn domain={re.managementDomain} colors={Ce} onComputeClick={dn} onStorageClick={Ue} onNetworkClick={gn} />
        <PDn domains={re.workloadDomains} colors={Ce} onComputeClick={dn} onStorageClick={Ue} onNetworkClick={gn} />
      </div>
    </div>
  );
}
function SP({ label: re, color: Ce, description: In }) {
  return (
    <div
      className="flex items-center justify-between px-4 py-3 text-white font-medium rounded-lg"
      style={{
        backgroundColor: Ce,
      }}
    >
      <span>{re}</span>
      <span className="text-xs opacity-80">{In}</span>
    </div>
  );
}
const NDn = Vr.memo(function ({
  design: Ce,
  onInstanceClick: In,
  onComputeClick: dn,
  onStorageClick: Ue,
  onNetworkClick: gn,
}) {
  var he;
  var Ot;
  var Jn;
  var Tn;
  const an = YNn((rt) => rt.resolvedMode) === "dark";
  const Ze = SDn(an);
  const Tt = Ce.fleetConfig;
  const it = $P(Ce.version);
  if (Tt == null || !Tt.enabled) {
    return (
      <div className="flex items-center justify-center h-full text-blueprint-text-dim">Fleet mode is not enabled</div>
    );
  }
  const Rn = [
    {
      id: "current",
      name: Ce.name,
      location: "Primary Site",
      role: "primary",
      deploymentType: Tt.deploymentType,
      isFirstInstance: true,
      sddcManagerFqdn: `sddc-manager.${Nfn(Ce.networkConfig)}`,
      vcfVersion: Ce.version,
      managementDomain: Ce.managementDomain,
      workloadDomains: Ce.workloadDomains,
      networkConfig: Ce.networkConfig,
      enterpriseConfig: Ce.enterpriseConfig,
    },
    ...(Tt.vcfInstances || []),
  ];
  const Ne = Ce.managementDomain.operationsAndAutomation;
  const yt =
    ((Ot = (he = Ce.enterpriseConfig) == null ? undefined : he.stretchedCluster) == null ? undefined : Ot.enabled) ===
    true;
  return (
    <div
      className="w-full h-full overflow-auto p-6"
      style={{
        backgroundColor: Ze.containerBg,
      }}
    >
      <div
        className="rounded-2xl p-6 min-w-[400px]"
        style={{
          border: `3px dashed ${Ze.fleet.border}`,
          backgroundColor: Ze.fleet.bg,
        }}
      >
        <div
          className="flex items-center justify-center gap-3 py-3 px-6 rounded-lg mb-6 text-white font-bold text-lg"
          style={{
            backgroundColor: Ze.fleet.header,
          }}
        >
          <span>VCF Fleet</span>
          {yt && (
            <span
              className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: "rgba(168, 85, 247, 0.25)",
                color: "#e9d5ff",
              }}
              title="Metro Fleet — one fleet with a single SDDC stretched across two metro sites"
            >
              <GNn size={12} />
              Metro Fleet
            </span>
          )}
        </div>
        {it ? (
          <div
            className="flex items-center justify-between px-4 py-2.5 rounded-lg mb-6 text-white"
            style={{
              backgroundColor: Ze.fleet.header,
              opacity: 0.92,
            }}
          >
            <div className="flex items-center gap-2">
              <_Component3 size={16} />
              <span className="font-medium">VCF Management Services (VCFMS)</span>
              <span className="text-xs opacity-80">Fleet Lifecycle · Identity Broker · Log management</span>
            </div>
            <div className="text-xs opacity-80">Runs on the primary instance</div>
          </div>
        ) : (
          ((Jn = Tt.fleetManager) == null ? undefined : Jn.enabled) === true && (
            <div
              className="flex items-center justify-between px-4 py-2.5 rounded-lg mb-6 text-white"
              style={{
                backgroundColor: Ze.fleet.header,
                opacity: 0.92,
              }}
            >
              <div className="flex items-center gap-2">
                <_Component size={16} />
                <span className="font-medium">Fleet Manager</span>
                <span className="text-xs opacity-80">
                  {Tt.fleetManager.hostname || "fleet-manager"}
                  {Tt.fleetManager.ipAddress ? ` · ${Tt.fleetManager.ipAddress}` : ""}
                </span>
              </div>
              <div className="text-xs opacity-80">
                {Tt.fleetManager.vcpu} vCPU · {Tt.fleetManager.memoryGB} GB
                {Tt.fleetManager.siteAffinity && Tt.fleetManager.siteAffinity !== "none"
                  ? ` · HA: ${Tt.fleetManager.siteAffinity === "preferred-site" ? "prefers Site A side" : "prefers Site B side"}`
                  : ""}
              </div>
            </div>
          )
        )}
        {(Ne.vcfAutomation.mode !== "exclude" || Ne.vcfOperations.mode !== "exclude") && (
          <div className="space-y-2 mb-6">
            {Ne.vcfAutomation.mode !== "exclude" && (
              <SP
                label="VCF Automation"
                color={Ze.fleetServices.automation}
                description={`Fleet-wide self-service & provisioning (${Ne.vcfAutomation.mode.toUpperCase()})`}
              />
            )}
            {Ne.vcfOperations.mode !== "exclude" && (
              <SP
                label="VCF Operations"
                color={Ze.fleetServices.operations}
                description={`Fleet-wide monitoring & analytics (${Ne.vcfOperations.mode.toUpperCase()})`}
              />
            )}
            {!it && Ne.vcfOperationsForLogs.mode !== "exclude" && (
              <SP
                label="VCF Operations for Logs"
                color={Ze.fleetServices.operations}
                description={`Fleet-wide log management (${Ne.vcfOperationsForLogs.mode.toUpperCase()})`}
              />
            )}
            {Ne.vcfOperationsForNetworks.mode !== "exclude" && (
              <SP
                label="VCF Operations for Networks"
                color={Ze.fleetServices.operations}
                description={`Fleet-wide network analytics (${Ne.vcfOperationsForNetworks.mode.toUpperCase()})`}
              />
            )}
            {!it && Ne.identityBroker.mode !== "exclude" && (
              <SP
                label="Identity Broker"
                color={Ze.fleetServices.automation}
                description={`Fleet-wide identity federation (${Ne.identityBroker.mode.toUpperCase()})`}
              />
            )}
          </div>
        )}
        {((Tn = Tt.nsxFederation) == null ? undefined : Tn.enabled) && (
          <div className="mb-6">
            <div
              className="flex items-center justify-between px-4 py-3 rounded-lg text-white font-medium"
              style={{
                backgroundColor: "#7c3aed",
              }}
            >
              <div className="flex items-center gap-2">
                <QU size={18} />
                <span>NSX Federation</span>
              </div>
              <span className="text-xs opacity-80">
                {Tt.nsxFederation.globalManagers.length} Global Manager
                {Tt.nsxFederation.globalManagers.length !== 1 ? "s" : ""} · {Tt.nsxFederation.localManagers.length}{" "}
                Local Manager{Tt.nsxFederation.localManagers.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="mt-2 flex gap-2">
              {Tt.nsxFederation.globalManagers.map((rt) => (
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm border"
                  style={{
                    backgroundColor: an ? "rgba(124, 58, 237, 0.15)" : "rgba(124, 58, 237, 0.1)",
                    borderColor: "rgba(124, 58, 237, 0.3)",
                    color: an ? "#c4b5fd" : "#6d28d9",
                  }}
                  key={rt.id}
                >
                  <div className={`w-2 h-2 rounded-full ${rt.isPrimary ? "bg-green-400" : "bg-amber-400"}`} />
                  <span>{rt.hostname || rt.location}</span>
                  <span className="text-xs opacity-60">{rt.isPrimary ? "Primary" : "Standby"}</span>
                </div>
              ))}
            </div>
            {Tt.nsxFederation.stretchedNetworks.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {Tt.nsxFederation.stretchedNetworks.map((rt) => (
                  <div
                    className="flex items-center gap-1.5 px-2 py-1 rounded-sm text-xs border"
                    style={{
                      backgroundColor: an ? "rgba(16, 185, 129, 0.1)" : "rgba(16, 185, 129, 0.08)",
                      borderColor: "rgba(16, 185, 129, 0.3)",
                      color: an ? "#6ee7b7" : "#059669",
                    }}
                    key={rt.id}
                  >
                    <LP size={12} />
                    <span>{rt.name}</span>
                    <span className="opacity-60">({rt.type})</span>
                    <span className="opacity-60">→ {rt.spanningLocations.join(", ")}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        <div
          className={`grid gap-6 ${Rn.length === 1 ? "grid-cols-1 max-w-lg mx-auto" : Rn.length === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}
        >
          {Rn.map((rt) => {
            var kn;
            var Cn;
            return (
              <ODn
                instance={rt}
                colors={Ze}
                onClick={() => (In == null ? undefined : In(rt.id))}
                onComputeClick={() => (dn == null ? undefined : dn(rt.id))}
                onStorageClick={() => (Ue == null ? undefined : Ue(rt.id))}
                onNetworkClick={() => (gn == null ? undefined : gn(rt.id))}
                localManager={
                  (Cn = (kn = Tt.nsxFederation) == null ? undefined : kn.localManagers) == null
                    ? undefined
                    : Cn.find((Pn) => Pn.vcfInstanceId === rt.id)
                }
                key={rt.id}
              />
            );
          })}
        </div>
        {Rn.length < 23 && (
          <div className="mt-6 text-center text-sm text-blueprint-text-dim">
            <span className="bg-blueprint-bg-hover/50 px-3 py-1 rounded-full border border-blueprint-border">
              {23 - Rn.length} additional instance{23 - Rn.length !== 1 ? "s" : ""} can be added to this fleet (max 23)
            </span>
          </div>
        )}
      </div>
    </div>
  );
});
const LDn = fDn(DDn);
const FDn = new LDn();
function BDn(re, Ce, In, dn, Ue) {
  const gn = new Map(re.map((Ne) => [Ne.id, Ne]));
  const k = new Map();
  const an = [];
  for (const Ne of re) {
    const yt = In.get(Ne.id);
    if (yt && gn.has(yt)) {
      const he = k.get(yt) || [];
      he.push(Ne.id);
      k.set(yt, he);
    } else {
      an.push(Ne.id);
    }
  }
  const Ze = Ue.padding ?? {
    top: 50,
    left: 30,
    bottom: 30,
    right: 30,
  };
  const Tt = `[top=${Ze.top},left=${Ze.left},bottom=${Ze.bottom},right=${Ze.right}]`;
  function it(Ne) {
    var kn;
    var Cn;
    const yt = gn.get(Ne);
    const he = k.get(Ne) || [];
    const Ot = he.length > 0;
    const Jn = dn.get(Ne);
    const Tn = {};
    const rt = {
      id: Ne,
      children: he.map(it),
      layoutOptions: Tn,
    };
    if (!Ot) {
      rt.width =
        (Jn == null ? undefined : Jn.width) ?? ((kn = yt.style) != null && kn.width ? Number(yt.style.width) : 180);
      rt.height =
        (Jn == null ? undefined : Jn.height) ?? ((Cn = yt.style) != null && Cn.height ? Number(yt.style.height) : 100);
    }
    if (Ot) {
      Object.assign(Tn, {
        "elk.algorithm": "layered",
        "elk.direction": Ue.direction || "DOWN",
        "elk.padding": Tt,
        "elk.spacing.nodeNode": String(Ue.nodeSpacing ?? 40),
        "elk.layered.spacing.nodeNodeBetweenLayers": String(Ue.layerSpacing ?? 60),
        "elk.partitioning.activate": "true",
      });
    }
    if ((Jn == null ? undefined : Jn.partition) !== undefined) {
      Tn["elk.partitioning.partition"] = String(Jn.partition);
    }
    if (Jn != null && Jn.layoutOptions) {
      Object.assign(Tn, Jn.layoutOptions);
    }
    return rt;
  }
  const hi = new Set(re.map((Ne) => Ne.id));
  const Rn = Ce.filter((Ne) => hi.has(Ne.source) && hi.has(Ne.target));
  return {
    id: "root",
    children: an.map(it),
    edges: Rn.map((Ne) => ({
      id: Ne.id,
      sources: [Ne.source],
      targets: [Ne.target],
    })),
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": Ue.direction || "DOWN",
      "elk.spacing.nodeNode": String(Ue.nodeSpacing ?? 40),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(Ue.layerSpacing ?? 60),
      "elk.partitioning.activate": "true",
      ...(Ue.includeChildren
        ? {
            "elk.hierarchyHandling": "INCLUDE_CHILDREN",
          }
        : {}),
      ...(Ue.rootLayoutOptions ?? {}),
    },
  };
}
function _fn(re, Ce, In, dn) {
  const Ue = Ce + (re.x ?? 0);
  const gn = In + (re.y ?? 0);
  if (re.id !== "root") {
    dn.set(re.id, {
      x: Ue,
      y: gn,
      width: re.width ?? 0,
      height: re.height ?? 0,
    });
  }
  for (const k of re.children ?? []) {
    _fn(k, Ue, gn, dn);
  }
}
async function Jbe(re, Ce, In, dn, Ue) {
  if (re.length === 0) {
    return {
      nodes: [],
      positions: new Map(),
    };
  }
  const gn = BDn(re, Ce, In, dn || new Map(), Ue || {});
  const k = await FDn.layout(gn);
  const an = new Map();
  for (const Tt of k.children ?? []) {
    _fn(Tt, 0, 0, an);
  }
  return {
    nodes: re.map((Tt) => {
      const it = an.get(Tt.id);
      if (!it) {
        return Tt;
      }
      const hi = {
        ...Tt,
        position: {
          x: it.x,
          y: it.y,
        },
      };
      if (it.width > 0 && it.height > 0) {
        hi.style = {
          ...Tt.style,
          width: it.width,
          height: it.height,
        };
      }
      return hi;
    }),
    positions: an,
  };
}
const RDn = {
  vcfComponent: Fbe,
  container: Bbe,
  networkLine: Ffn,
};
const JDn = {
  animated: Rbe,
};
const ml = 240;
const vl = 100;
const qk = {
  management: "#3b82f6",
  vmotion: "#a855f7",
  vsan: "#f43f5e",
  nsxOverlay: "#22c55e",
  edgeUplink: "#f59e0b",
  edgeTep: "#ec4899",
  applianceManagement: "#6366f1",
};
const _Dn = {
  type: "animated",
  style: {
    stroke: "#94a3b8",
    strokeWidth: 2,
  },
};
const GDn = {
  padding: 0.2,
};
function HDn({ design: re, enterpriseConfig: Ce, onNodesEdgesReady: In }) {
  var Jn;
  var Tn;
  var rt;
  const dn =
    (Ce == null ? undefined : Ce.nsxAdvanced) ?? ((Jn = re.enterpriseConfig) == null ? undefined : Jn.nsxAdvanced);
  const Ue = re.networkConfig;
  const gn = (rt = (Tn = re.managementDomain) == null ? undefined : Tn.applianceIPs) == null ? undefined : rt.nsxEdge;
  const k = Vr.useMemo(() => {
    var Dn;
    var Be;
    var mn;
    var at;
    var Nt;
    if (!dn) {
      return {
        rawNodes: [],
        rawEdges: [],
        hierarchy: new Map(),
        hints: new Map(),
        vlanDefs: [],
        hasDfw: false,
        dfwLabel: "",
        dfwSubtitle: "",
      };
    }
    const kn = [];
    const Cn = [];
    const Pn = new Map();
    const st = new Map();
    const ii = dn.edgeClusters ?? [];
    const Bi = dn.tier0Gateways ?? [];
    const Qi = dn.tier1Gateways ?? [];
    const gi = dn.securityConfig;
    const $t = dn.networkingModel ?? "segment";
    const N = dn.segments ?? [];
    const Yi = dn.transitGateways ?? [];
    const uc = dn.projects ?? [];
    const Hr = (Dn = re.fleetConfig) == null ? undefined : Dn.nsxFederation;
    const or =
      (Hr == null ? undefined : Hr.enabled) && (((Be = Hr.localManagers) == null ? undefined : Be.length) ?? 0) > 0;
    const Fr = (Hr == null ? undefined : Hr.stretchedNetworks) ?? [];
    const Sr = (Hr == null ? undefined : Hr.localManagers) ?? [];
    const Gt = ((mn = re.fleetConfig) == null ? undefined : mn.vcfInstances) ?? [];
    const ir = [];
    if (Ue) {
      if (Ue.management) {
        ir.push({
          key: "management",
          name: "Management",
          vlanId: Ue.management.vlanId,
          subnet: Ue.management.subnet,
          color: qk.management,
        });
      }
      if (Ue.vmotion) {
        ir.push({
          key: "vmotion",
          name: "vMotion",
          vlanId: Ue.vmotion.vlanId,
          subnet: Ue.vmotion.subnet,
          color: qk.vmotion,
        });
      }
      if (Ue.vsan) {
        ir.push({
          key: "vsan",
          name: "vSAN",
          vlanId: Ue.vsan.vlanId,
          subnet: Ue.vsan.subnet,
          color: qk.vsan,
        });
      }
      if (Ue.nsxOverlay) {
        ir.push({
          key: "nsxOverlay",
          name: "NSX Overlay",
          vlanId: Ue.nsxOverlay.vlanId,
          subnet: Ue.nsxOverlay.subnet,
          color: qk.nsxOverlay,
        });
      }
      if (Ue.edgeUplink) {
        ir.push({
          key: "edgeUplink",
          name: "Edge Uplink",
          vlanId: Ue.edgeUplink.vlanId,
          subnet: Ue.edgeUplink.subnet,
          color: qk.edgeUplink,
        });
      }
      if (Ue.edgeTep) {
        ir.push({
          key: "edgeTep",
          name: "Edge TEP",
          vlanId: Ue.edgeTep.vlanId,
          subnet: Ue.edgeTep.subnet,
          color: qk.edgeTep,
        });
      }
      if (Ue.applianceManagement) {
        ir.push({
          key: "applianceManagement",
          name: "Appliance Mgmt",
          vlanId: Ue.applianceManagement.vlanId,
          subnet: Ue.applianceManagement.subnet,
          color: qk.applianceManagement,
        });
      }
    }
    const $r = gi != null && !!gi.dfwEnabled;
    const _n =
      ((at = gi == null ? undefined : gi.sections) == null
        ? undefined
        : at.reduce((Pe, En) => Pe + En.rules.length, 0)) ?? 0;
    const ln = `Distributed Firewall — ${(gi == null ? undefined : gi.defaultRule) === "drop" ? "Default Drop" : "Default Allow"}`;
    const wt = `${((Nt = gi == null ? undefined : gi.securityGroups) == null ? undefined : Nt.length) ?? 0} security groups · ${_n} rules`;
    if (or && Sr.length > 0) {
      Sr.forEach((Pe, En) => {
        const Sn = `site-${Pe.vcfInstanceId}`;
        const Ut = Gt.find((dt) => dt.id === Pe.vcfInstanceId);
        const Qr = (Ut == null ? undefined : Ut.name) || Pe.vcfInstanceId;
        kn.push({
          id: Sn,
          type: "container",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: `Site: ${Qr}`,
            type: "site-region",
            subtitle: `NSX Local Manager: ${Pe.hostname}`,
          },
        });
        st.set(Sn, {
          partition: 0,
          layoutOptions: {
            "elk.padding": "[top=60,left=40,bottom=40,right=40]",
          },
        });
        ii.forEach((dt) => {
          const Oi = dt.edgeNodes ?? [];
          const Dc = Oi.length || dt.memberCount || 2;
          const du = `site-${En}-edge-${dt.id}`;
          kn.push({
            id: du,
            type: "container",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: dt.name,
              type: "cluster",
              subtitle: `${dt.memberCount} nodes · ${dt.formFactor}`,
            },
          });
          Pn.set(du, Sn);
          st.set(du, {
            partition: 0,
            layoutOptions: {
              "elk.padding": "[top=55,left=30,bottom=25,right=30]",
            },
          });
          for (let pi = 0; pi < Dc; pi++) {
            const ts = Oi == null ? undefined : Oi[pi];
            const Xl = gn == null ? undefined : gn[pi];
            const Sd = `site-${En}-edgenode-${dt.id}-${(ts == null ? undefined : ts.id) ?? pi}`;
            const $d = (Xl == null ? undefined : Xl.hostname) ?? (ts == null ? undefined : ts.name) ?? `Edge ${pi + 1}`;
            const E1 = Xl
              ? `${Xl.ipAddress}/${Xl.subnetMask === "255.255.255.0" ? "24" : Xl.subnetMask}`
              : ts
                ? `${ts.transportZones.length} TZ`
                : "";
            kn.push({
              id: Sd,
              type: "vcfComponent",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: $d,
                type: "nsx-edge",
                status: "deployed",
                instanceCount: 1,
                formFactor: E1,
              },
            });
            Pn.set(Sd, du);
            st.set(Sd, {
              width: ml,
              height: vl,
            });
          }
        });
        Bi.forEach((dt) => {
          const Oi = `site-${En}-t0-${dt.id}`;
          kn.push({
            id: Oi,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: dt.name,
              type: "sddc-manager",
              status: "deployed",
              instanceCount: 1,
              formFactor: `${dt.haMode === "active-active" ? "A-A" : "A-S"}${dt.bgpEnabled ? ` · BGP AS ${dt.bgpLocalAS}` : " · Static"}`,
            },
          });
          Pn.set(Oi, Sn);
          st.set(Oi, {
            width: ml,
            height: vl,
            partition: 1,
          });
          if (dt.edgeClusterId) {
            Cn.push({
              id: `site-${En}-edge-${dt.edgeClusterId}-t0-${dt.id}`,
              source: `site-${En}-edge-${dt.edgeClusterId}`,
              target: Oi,
              type: "animated",
              style: {
                stroke: "#22c55e",
                strokeWidth: 2,
              },
            });
          }
        });
        Qi.forEach((dt) => {
          const Oi = `site-${En}-t1-${dt.id}`;
          kn.push({
            id: Oi,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: dt.name,
              type: "vcenter",
              status: "deployed",
              instanceCount: 1,
              formFactor:
                dt.connectedSegments.slice(0, 2).join(", ") + (dt.connectedSegments.length > 2 ? "..." : "") ||
                "No segments",
            },
          });
          Pn.set(Oi, Sn);
          st.set(Oi, {
            width: ml,
            height: vl,
            partition: 2,
          });
          if (dt.tier0GatewayId) {
            Cn.push({
              id: `site-${En}-t0-${dt.tier0GatewayId}-t1-${dt.id}`,
              source: `site-${En}-t0-${dt.tier0GatewayId}`,
              target: Oi,
              type: "animated",
              style: {
                stroke: "#22c55e",
                strokeWidth: 2,
              },
            });
          }
        });
        N.forEach((dt) => {
          const Oi = `site-${En}-segment-${dt.id}`;
          kn.push({
            id: Oi,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: dt.name,
              type: "nsx-edge",
              status: "deployed",
              instanceCount: 1,
              formFactor: `${dt.type === "vlan" ? `VLAN ${dt.vlanId ?? ""}` : "Overlay"} Segment`,
            },
          });
          Pn.set(Oi, Sn);
          st.set(Oi, {
            width: ml,
            height: vl,
            partition: 3,
          });
          dt.connectedGatewayIds.forEach((Dc) => {
            Cn.push({
              id: `site-${En}-t1-${Dc}-seg-${dt.id}`,
              source: `site-${En}-t1-${Dc}`,
              target: Oi,
              type: "animated",
              style: {
                stroke: "#14b8a6",
                strokeWidth: 1.5,
              },
            });
          });
        });
      });
      if (Fr.length > 0 && Sr.length >= 2) {
        Fr.forEach((Pe, En) => {
          const Sn = Sr[0];
          const Ut = Sr[1];
          if (Sn && Ut) {
            Cn.push({
              id: `stretched-${Pe.name}-${En}`,
              source: `site-${Sn.vcfInstanceId}`,
              target: `site-${Ut.vcfInstanceId}`,
              sourceHandle: "right",
              targetHandle: "left",
              type: "animated",
              style: {
                stroke: "#0ea5e9",
                strokeWidth: 3,
                strokeDasharray: "10 5",
              },
              label: `⟷ ${Pe.name} (${Pe.type})`,
              animated: true,
            });
          }
        });
      }
      return {
        rawNodes: kn,
        rawEdges: Cn,
        hierarchy: Pn,
        hints: st,
        vlanDefs: ir,
        hasDfw: $r,
        dfwLabel: ln,
        dfwSubtitle: wt,
      };
    }
    const bn = (Pe, En, Sn, Ut, Qr) => {
      for (let dt = 0; dt < Pe; dt++) {
        const Oi = En == null ? undefined : En[dt];
        const Dc = (Qr == null ? undefined : Qr[dt]) ?? (gn == null ? undefined : gn[dt]);
        const du = `edgenode-${Sn}-${(Oi == null ? undefined : Oi.id) ?? dt}`;
        const pi = (Dc == null ? undefined : Dc.hostname) ?? (Oi == null ? undefined : Oi.name) ?? `Edge ${dt + 1}`;
        const ts = Dc
          ? `${Dc.ipAddress}/${Dc.subnetMask === "255.255.255.0" ? "24" : Dc.subnetMask}`
          : Oi
            ? `${Oi.transportZones.length} TZ`
            : "";
        kn.push({
          id: du,
          type: "vcfComponent",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: pi,
            type: "nsx-edge",
            status: "deployed",
            instanceCount: 1,
            formFactor: ts,
          },
        });
        Pn.set(du, Ut);
        st.set(du, {
          width: ml,
          height: vl,
        });
      }
    };
    ii.forEach((Pe) => {
      const En = Pe.edgeNodes ?? [];
      const Sn = En.length || Pe.memberCount || 2;
      const Ut = `edge-${Pe.id}`;
      const Qr = En.map((dt) =>
        gn == null
          ? undefined
          : gn.find((Oi) => {
              var Dc;
              var du;
              return (
                ((Dc = Oi.hostname) == null ? undefined : Dc.toLowerCase()) ===
                ((du = dt.name) == null ? undefined : du.toLowerCase())
              );
            }),
      );
      kn.push({
        id: Ut,
        type: "container",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: Pe.name,
          type: "cluster",
          subtitle: `${Pe.memberCount} nodes · ${Pe.formFactor}`,
        },
      });
      st.set(Ut, {
        partition: 0,
        layoutOptions: {
          "elk.padding": "[top=55,left=30,bottom=25,right=30]",
        },
      });
      bn(
        Sn,
        En,
        Pe.id,
        Ut,
        Qr.filter((dt) => dt !== undefined),
      );
    });
    if (ii.length === 0 && gn && gn.length > 0) {
      const Pe = "edge-default";
      kn.push({
        id: Pe,
        type: "container",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: "NSX Edge Nodes",
          type: "cluster",
          subtitle: `${gn.length} nodes`,
        },
      });
      st.set(Pe, {
        partition: 0,
        layoutOptions: {
          "elk.padding": "[top=55,left=30,bottom=25,right=30]",
        },
      });
      bn(gn.length, undefined, "default", Pe);
    }
    Bi.forEach((Pe) => {
      const En = `t0-${Pe.id}`;
      kn.push({
        id: En,
        type: "vcfComponent",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: Pe.name,
          type: "sddc-manager",
          status: "deployed",
          instanceCount: 1,
          formFactor: `${Pe.haMode === "active-active" ? "A-A" : "A-S"}${Pe.bgpEnabled ? ` · BGP AS ${Pe.bgpLocalAS}` : " · Static"}`,
        },
      });
      st.set(En, {
        width: ml,
        height: vl,
        partition: 1,
      });
      if (Pe.edgeClusterId) {
        Cn.push({
          id: `edge-${Pe.edgeClusterId}-t0-${Pe.id}`,
          source: `edge-${Pe.edgeClusterId}`,
          target: En,
          type: "animated",
          style: {
            stroke: "#22c55e",
            strokeWidth: 2,
          },
        });
      }
      if (Pe.externalInterfaces) {
        Pe.externalInterfaces.forEach((Sn) => {
          const Ut = `t0intf-${Pe.id}-${Sn.id}`;
          const Qr = Sn.subnets.map((dt) => `${dt.ipAddress}/${dt.prefixLength}`).join(", ");
          kn.push({
            id: Ut,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: `${Sn.name}: ${Qr}`,
              type: "nsx-edge",
              status: "deployed",
              instanceCount: 1,
              formFactor: Sn.type,
            },
          });
          st.set(Ut, {
            width: ml,
            height: vl,
            partition: 1,
          });
          Cn.push({
            id: `t0-${Pe.id}-intf-${Sn.id}`,
            source: En,
            target: Ut,
            type: "animated",
            style: {
              stroke: "#f97316",
              strokeWidth: 1.5,
            },
          });
        });
      }
      if (Pe.bgpEnabled && Pe.bgpNeighbors) {
        Pe.bgpNeighbors.forEach((Sn, Ut) => {
          const Qr = Sn.type === "ibgp" || (Pe.bgpLocalAS != null && Sn.remoteAS === Pe.bgpLocalAS);
          const dt = `bgp-${Pe.id}-${Ut}`;
          const Oi = Qr ? "iBGP" : "eBGP";
          kn.push({
            id: dt,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: Sn.address,
              type: "nsx-edge",
              status: "deployed",
              instanceCount: 1,
              formFactor: `${Oi} · AS ${Sn.remoteAS}`,
            },
          });
          st.set(dt, {
            width: ml,
            height: vl,
            partition: 1,
          });
          Cn.push({
            id: `bgp-edge-${Pe.id}-${Ut}`,
            source: dt,
            target: En,
            sourceHandle: "left",
            targetHandle: "right",
            type: "animated",
            style: {
              stroke: Qr ? "#6366f1" : "#10b981",
              strokeWidth: 2,
              strokeDasharray: "6 4",
            },
            label: Oi,
            animated: true,
          });
        });
      }
    });
    Qi.forEach((Pe) => {
      const En = Pe.connectedSegments.slice(0, 3).join(", ") + (Pe.connectedSegments.length > 3 ? "..." : "");
      const Sn = [];
      if (En) {
        Sn.push(`Segments: ${En}`);
      }
      if (Pe.staticRoutes && Pe.staticRoutes.length > 0) {
        Sn.push(`${Pe.staticRoutes.length} static route${Pe.staticRoutes.length > 1 ? "s" : ""}`);
      }
      if (Pe.natRules && Pe.natRules.length > 0) {
        Sn.push(`${Pe.natRules.length} NAT rule${Pe.natRules.length > 1 ? "s" : ""}`);
      }
      const Ut = `t1-${Pe.id}`;
      kn.push({
        id: Ut,
        type: "vcfComponent",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: Pe.name,
          type: "vcenter",
          status: "deployed",
          instanceCount: 1,
          formFactor: Sn.join(" · ") || "No segments",
        },
      });
      st.set(Ut, {
        width: ml,
        height: vl,
        partition: 2,
      });
      if (Pe.tier0GatewayId) {
        Cn.push({
          id: `t0-${Pe.tier0GatewayId}-t1-${Pe.id}`,
          source: `t0-${Pe.tier0GatewayId}`,
          target: Ut,
          type: "animated",
          style: {
            stroke: "#22c55e",
            strokeWidth: 2,
          },
        });
      }
    });
    if ($t === "segment" || $t === "both") {
      if (N.length > 0) {
        N.forEach((Pe) => {
          const En = `segment-${Pe.id}`;
          kn.push({
            id: En,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: Pe.name,
              type: "nsx-edge",
              status: "deployed",
              instanceCount: 1,
              formFactor: `${Pe.type === "vlan" ? `VLAN ${Pe.vlanId ?? ""}` : "Overlay"} Segment`,
            },
          });
          st.set(En, {
            width: ml,
            height: vl,
            partition: 3,
          });
          Pe.connectedGatewayIds.forEach((Sn) => {
            Cn.push({
              id: `t1-${Sn}-seg-${Pe.id}`,
              source: `t1-${Sn}`,
              target: En,
              type: "animated",
              style: {
                stroke: "#14b8a6",
                strokeWidth: 1.5,
              },
            });
          });
        });
      } else {
        const Pe = new Map();
        Qi.forEach((Sn) => {
          Sn.connectedSegments.forEach((Ut) => {
            const Qr = Pe.get(Ut) ?? [];
            Qr.push(Sn.id);
            Pe.set(Ut, Qr);
          });
        });
        let En = 0;
        Pe.forEach((Sn, Ut) => {
          const Qr = `segment-${En}`;
          kn.push({
            id: Qr,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: Ut,
              type: "nsx-edge",
              status: "deployed",
              instanceCount: 1,
              formFactor: "Overlay Segment",
            },
          });
          st.set(Qr, {
            width: ml,
            height: vl,
            partition: 3,
          });
          Sn.forEach((dt) => {
            Cn.push({
              id: `t1-${dt}-seg-${En}`,
              source: `t1-${dt}`,
              target: Qr,
              type: "animated",
              style: {
                stroke: "#14b8a6",
                strokeWidth: 1.5,
              },
            });
          });
          En++;
        });
      }
    }
    if (($t === "vpc" || $t === "both") && Yi.length > 0) {
      Yi.forEach((Pe) => {
        const En = `tgw-${Pe.id}`;
        const Sn = Pe.type === "distributed";
        const Ut = Sn ? (Pe.natEnabled ? "· Reflexive NAT" : "") : Pe.natEnabled ? "· NAT" : "";
        const Qr = Sn ? "Edge-less" : "Centralized";
        kn.push({
          id: En,
          type: "container",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: Pe.name,
            type: "transit-gateway",
            subtitle: `${Qr} ${Ut} ${Pe.firewallEnabled ? "· FW" : ""}`.trim(),
          },
        });
        st.set(En, {
          width: 280,
          height: 70,
          partition: 2,
        });
        if (Sn && Pe.physicalVlanId != null) {
          const dt = `dtgw-vlan-${Pe.id}`;
          kn.push({
            id: dt,
            type: "networkLine",
            position: {
              x: 0,
              y: 0,
            },
            style: {
              width: 280,
              height: 20,
            },
            data: {
              vlanId: Pe.physicalVlanId,
              name: "Physical VLAN",
              subnet: "",
              color: "#f59e0b",
            },
          });
          st.set(dt, {
            width: 280,
            height: 20,
            partition: 2,
          });
          Cn.push({
            id: `vlan-${Pe.physicalVlanId}-tgw-${Pe.id}`,
            source: dt,
            target: En,
            type: "animated",
            style: {
              stroke: "#f59e0b",
              strokeWidth: 2,
              strokeDasharray: "6 3",
            },
          });
        } else if (!Sn && Pe.providerGatewayId) {
          Cn.push({
            id: `t0-${Pe.providerGatewayId}-tgw-${Pe.id}`,
            source: `t0-${Pe.providerGatewayId}`,
            target: En,
            type: "animated",
            style: {
              stroke: "#a855f7",
              strokeWidth: 2,
            },
          });
        }
      });
      uc.forEach((Pe) => {
        Pe.vpcs.forEach((En) => {
          const Sn = `vpc-${En.id}`;
          kn.push({
            id: Sn,
            type: "container",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: `${Pe.name} / ${En.name}`,
              type: "vpc",
              subtitle: `${En.subnets.length} subnet${En.subnets.length !== 1 ? "s" : ""}`,
            },
          });
          st.set(Sn, {
            partition: 3,
            layoutOptions: {
              "elk.padding": "[top=50,left=30,bottom=30,right=30]",
            },
          });
          const Ut = Yi.find((dt) => dt.id === Pe.transitGatewayId);
          if (Ut) {
            Cn.push({
              id: `tgw-${Ut.id}-vpc-${En.id}`,
              source: `tgw-${Ut.id}`,
              target: Sn,
              type: "animated",
              style: {
                stroke: "#a855f7",
                strokeWidth: 2,
              },
            });
          }
          const Qr = `vpc-gw-${En.id}`;
          kn.push({
            id: Qr,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: "VPC Gateway",
              type: "nsx-manager",
              status: "deployed",
              instanceCount: 1,
              formFactor: En.name,
            },
          });
          Pn.set(Qr, Sn);
          st.set(Qr, {
            width: ml,
            height: vl,
            partition: 0,
          });
          En.subnets.forEach((dt) => {
            const Oi = `subnet-${dt.id}`;
            const Dc =
              dt.type === "public" ? "workload-domain" : dt.type === "private-vpc" ? "avi-controller" : "esxi-host";
            kn.push({
              id: Oi,
              type: "vcfComponent",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: dt.name,
                type: Dc,
                status: "deployed",
                instanceCount: 1,
                formFactor: `${dt.type} · ${dt.cidr}`,
              },
            });
            Pn.set(Oi, Sn);
            st.set(Oi, {
              width: ml,
              height: vl,
              partition: 1,
            });
            Cn.push({
              id: `vpc-gw-${En.id}-sub-${dt.id}`,
              source: Qr,
              target: Oi,
              type: "animated",
              style: {
                stroke: dt.type === "public" ? "#14b8a6" : dt.type === "private-vpc" ? "#f59e0b" : "#64748b",
                strokeWidth: 1.5,
              },
            });
          });
        });
      });
    }
    re.workloadDomains.forEach((Pe, En) => {
      var Xl;
      var Sd;
      var $d;
      var E1;
      var D4;
      var J3;
      var Oa;
      var wE;
      const Sn = ((Xl = Pe.nsxAdvanced) == null ? undefined : Xl.edgeClusters) ?? [];
      const Ut = ((Sd = Pe.nsxAdvanced) == null ? undefined : Sd.tier0Gateways) ?? [];
      const Qr = (($d = Pe.nsxAdvanced) == null ? undefined : $d.tier1Gateways) ?? [];
      const dt = ((E1 = Pe.nsxAdvanced) == null ? undefined : E1.segments) ?? [];
      const Oi = ((D4 = Pe.nsxAdvanced) == null ? undefined : D4.transitGateways) ?? [];
      const Dc = ((J3 = Pe.nsxAdvanced) == null ? undefined : J3.projects) ?? [];
      const du = ((Oa = Pe.nsxAdvanced) == null ? undefined : Oa.networkingModel) ?? "segment";
      const pi = (wE = Pe.applianceIPs) == null ? undefined : wE.nsxEdge;
      if (Sn.length === 0) {
        return;
      }
      const ts = `wd-nsx-${Pe.id}`;
      kn.push({
        id: ts,
        type: "container",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: `${Pe.name} — NSX`,
          type: "workload-domain",
          subtitle: [
            `${Sn.length} edge cluster${Sn.length !== 1 ? "s" : ""}`,
            `${Ut.length} T0`,
            `${Qr.length} T1`,
            Oi.length > 0 ? `${Oi.length} TGW` : "",
            dt.length > 0 ? `${dt.length} segment${dt.length !== 1 ? "s" : ""}` : "",
            Dc.reduce((ui, ic) => ui + ic.vpcs.length, 0) > 0
              ? `${Dc.reduce((ui, ic) => ui + ic.vpcs.length, 0)} VPC${Dc.reduce((ui, ic) => ui + ic.vpcs.length, 0) !== 1 ? "s" : ""}`
              : "",
          ]
            .filter(Boolean)
            .join(" · "),
        },
      });
      st.set(ts, {
        partition: 5 + En,
        layoutOptions: {
          "elk.padding": "[top=60,left=40,bottom=40,right=40]",
        },
      });
      Sn.forEach((ui) => {
        const ic = ui.memberCount || 2;
        const Eu = `wd-edge-${Pe.id}-${ui.id}`;
        kn.push({
          id: Eu,
          type: "container",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: ui.name,
            type: "cluster",
            subtitle: `${ui.memberCount} nodes · ${ui.formFactor}`,
          },
        });
        Pn.set(Eu, ts);
        st.set(Eu, {
          partition: 0,
          layoutOptions: {
            "elk.padding": "[top=55,left=30,bottom=25,right=30]",
          },
        });
        for (let lo = 0; lo < ic; lo++) {
          const Ys = pi == null ? undefined : pi[lo];
          const Bs = `wd-edgenode-${Pe.id}-${ui.id}-${lo}`;
          const Fp =
            (Ys == null ? undefined : Ys.hostname) ??
            `${Pe.name.replace(/\s+/g, "-").toLowerCase()}-nsx-edge-${String(lo + 1).padStart(2, "0")}`;
          const Wk = Ys ? `${Ys.ipAddress}/${Ys.subnetMask === "255.255.255.0" ? "24" : Ys.subnetMask}` : "";
          kn.push({
            id: Bs,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: Fp,
              type: "nsx-edge",
              status: "deployed",
              instanceCount: 1,
              formFactor: Wk,
            },
          });
          Pn.set(Bs, Eu);
          st.set(Bs, {
            width: ml,
            height: vl,
          });
        }
      });
      Ut.forEach((ui) => {
        const ic = `wd-t0-${Pe.id}-${ui.id}`;
        kn.push({
          id: ic,
          type: "vcfComponent",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: ui.name,
            type: "sddc-manager",
            status: "deployed",
            instanceCount: 1,
            formFactor: `${ui.haMode === "active-active" ? "A-A" : "A-S"}${ui.bgpEnabled ? ` · BGP AS ${ui.bgpLocalAS}` : " · Static"}`,
          },
        });
        Pn.set(ic, ts);
        st.set(ic, {
          width: ml,
          height: vl,
          partition: 1,
        });
        if (ui.edgeClusterId) {
          Cn.push({
            id: `wd-edge-${Pe.id}-${ui.edgeClusterId}-t0-${ui.id}`,
            source: `wd-edge-${Pe.id}-${ui.edgeClusterId}`,
            target: ic,
            type: "animated",
            style: {
              stroke: "#22c55e",
              strokeWidth: 2,
            },
          });
        }
      });
      Qr.forEach((ui) => {
        const ic = ui.connectedSegments.slice(0, 3).join(", ") + (ui.connectedSegments.length > 3 ? "..." : "");
        const Eu = [];
        if (ic) {
          Eu.push(`Segments: ${ic}`);
        }
        if (ui.staticRoutes && ui.staticRoutes.length > 0) {
          Eu.push(`${ui.staticRoutes.length} route${ui.staticRoutes.length > 1 ? "s" : ""}`);
        }
        if (ui.natRules && ui.natRules.length > 0) {
          Eu.push(`${ui.natRules.length} NAT`);
        }
        const lo = `wd-t1-${Pe.id}-${ui.id}`;
        kn.push({
          id: lo,
          type: "vcfComponent",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: ui.name,
            type: "vcenter",
            status: "deployed",
            instanceCount: 1,
            formFactor: Eu.join(" · ") || "No segments",
          },
        });
        Pn.set(lo, ts);
        st.set(lo, {
          width: ml,
          height: vl,
          partition: 2,
        });
        if (ui.tier0GatewayId) {
          Cn.push({
            id: `wd-t0-${Pe.id}-${ui.tier0GatewayId}-t1-${ui.id}`,
            source: `wd-t0-${Pe.id}-${ui.tier0GatewayId}`,
            target: lo,
            type: "animated",
            style: {
              stroke: "#22c55e",
              strokeWidth: 2,
            },
          });
        }
      });
      if (du === "segment" || du === "both") {
        if (dt.length > 0) {
          dt.forEach((ui) => {
            const ic = `wd-segment-${Pe.id}-${ui.id}`;
            kn.push({
              id: ic,
              type: "vcfComponent",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: ui.name,
                type: "nsx-edge",
                status: "deployed",
                instanceCount: 1,
                formFactor: `${ui.type === "vlan" ? `VLAN ${ui.vlanId ?? ""}` : "Overlay"} Segment`,
              },
            });
            Pn.set(ic, ts);
            st.set(ic, {
              width: ml,
              height: vl,
              partition: 3,
            });
            ui.connectedGatewayIds.forEach((Eu) => {
              Cn.push({
                id: `wd-t1-${Pe.id}-${Eu}-seg-${ui.id}`,
                source: `wd-t1-${Pe.id}-${Eu}`,
                target: ic,
                type: "animated",
                style: {
                  stroke: "#14b8a6",
                  strokeWidth: 1.5,
                },
              });
            });
          });
        } else {
          const ui = new Map();
          Qr.forEach((Eu) => {
            Eu.connectedSegments.forEach((lo) => {
              const Ys = ui.get(lo) ?? [];
              Ys.push(Eu.id);
              ui.set(lo, Ys);
            });
          });
          let ic = 0;
          ui.forEach((Eu, lo) => {
            const Ys = `wd-segment-${Pe.id}-${ic}`;
            kn.push({
              id: Ys,
              type: "vcfComponent",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: lo,
                type: "nsx-edge",
                status: "deployed",
                instanceCount: 1,
                formFactor: "Overlay Segment",
              },
            });
            Pn.set(Ys, ts);
            st.set(Ys, {
              width: ml,
              height: vl,
              partition: 3,
            });
            Eu.forEach((Bs) => {
              Cn.push({
                id: `wd-t1-${Pe.id}-${Bs}-seg-${ic}`,
                source: `wd-t1-${Pe.id}-${Bs}`,
                target: Ys,
                type: "animated",
                style: {
                  stroke: "#14b8a6",
                  strokeWidth: 1.5,
                },
              });
            });
            ic++;
          });
        }
      }
      if ((du === "vpc" || du === "both") && Oi.length > 0) {
        Oi.forEach((ui) => {
          const ic = `wd-tgw-${Pe.id}-${ui.id}`;
          const Eu = ui.type === "distributed";
          const lo = Eu ? (ui.natEnabled ? "· Reflexive NAT" : "") : ui.natEnabled ? "· NAT" : "";
          const Ys = Eu ? "Edge-less" : "Centralized";
          kn.push({
            id: ic,
            type: "container",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: ui.name,
              type: "transit-gateway",
              subtitle: `${Ys} ${lo} ${ui.firewallEnabled ? "· FW" : ""}`.trim(),
            },
          });
          Pn.set(ic, ts);
          st.set(ic, {
            width: 280,
            height: 70,
            partition: 2,
          });
          if (Eu && ui.physicalVlanId != null) {
            const Bs = `wd-dtgw-vlan-${Pe.id}-${ui.id}`;
            kn.push({
              id: Bs,
              type: "networkLine",
              position: {
                x: 0,
                y: 0,
              },
              style: {
                width: 280,
                height: 20,
              },
              data: {
                vlanId: ui.physicalVlanId,
                name: "Physical VLAN",
                subnet: "",
                color: "#f59e0b",
              },
            });
            Pn.set(Bs, ts);
            st.set(Bs, {
              width: 280,
              height: 20,
              partition: 2,
            });
            Cn.push({
              id: `wd-vlan-${Pe.id}-${ui.physicalVlanId}-tgw-${ui.id}`,
              source: Bs,
              target: ic,
              type: "animated",
              style: {
                stroke: "#f59e0b",
                strokeWidth: 2,
                strokeDasharray: "6 3",
              },
            });
          } else if (!Eu && ui.providerGatewayId) {
            Cn.push({
              id: `wd-t0-${Pe.id}-${ui.providerGatewayId}-tgw-${ui.id}`,
              source: `wd-t0-${Pe.id}-${ui.providerGatewayId}`,
              target: ic,
              type: "animated",
              style: {
                stroke: "#a855f7",
                strokeWidth: 2,
              },
            });
          }
        });
        Dc.forEach((ui) => {
          ui.vpcs.forEach((ic) => {
            const Eu = `wd-vpc-${Pe.id}-${ic.id}`;
            kn.push({
              id: Eu,
              type: "container",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: `${ui.name} / ${ic.name}`,
                type: "vpc",
                subtitle: `${ic.subnets.length} subnet${ic.subnets.length !== 1 ? "s" : ""}`,
              },
            });
            Pn.set(Eu, ts);
            st.set(Eu, {
              partition: 3,
              layoutOptions: {
                "elk.padding": "[top=50,left=30,bottom=30,right=30]",
              },
            });
            const lo = Oi.find((Bs) => Bs.id === ui.transitGatewayId);
            if (lo) {
              Cn.push({
                id: `wd-tgw-${Pe.id}-${lo.id}-vpc-${ic.id}`,
                source: `wd-tgw-${Pe.id}-${lo.id}`,
                target: Eu,
                type: "animated",
                style: {
                  stroke: "#a855f7",
                  strokeWidth: 2,
                },
              });
            }
            const Ys = `wd-vpc-gw-${Pe.id}-${ic.id}`;
            kn.push({
              id: Ys,
              type: "vcfComponent",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: "VPC Gateway",
                type: "nsx-manager",
                status: "deployed",
                instanceCount: 1,
                formFactor: ic.name,
              },
            });
            Pn.set(Ys, Eu);
            st.set(Ys, {
              width: ml,
              height: vl,
              partition: 0,
            });
            ic.subnets.forEach((Bs) => {
              const Fp = `wd-subnet-${Pe.id}-${Bs.id}`;
              const Wk =
                Bs.type === "public" ? "workload-domain" : Bs.type === "private-vpc" ? "avi-controller" : "esxi-host";
              kn.push({
                id: Fp,
                type: "vcfComponent",
                position: {
                  x: 0,
                  y: 0,
                },
                data: {
                  label: Bs.name,
                  type: Wk,
                  status: "deployed",
                  instanceCount: 1,
                  formFactor: `${Bs.type} · ${Bs.cidr}`,
                },
              });
              Pn.set(Fp, Eu);
              st.set(Fp, {
                width: ml,
                height: vl,
                partition: 1,
              });
              Cn.push({
                id: `wd-vpc-gw-${Pe.id}-${ic.id}-sub-${Bs.id}`,
                source: Ys,
                target: Fp,
                type: "animated",
                style: {
                  stroke: Bs.type === "public" ? "#14b8a6" : Bs.type === "private-vpc" ? "#f59e0b" : "#64748b",
                  strokeWidth: 1.5,
                },
              });
            });
          });
        });
      }
    });
    return {
      rawNodes: kn,
      rawEdges: Cn,
      hierarchy: Pn,
      hints: st,
      vlanDefs: ir,
      hasDfw: $r,
      dfwLabel: ln,
      dfwSubtitle: wt,
    };
  }, [dn, Ue, gn, re.fleetConfig, re.workloadDomains]);
  const [an, Ze, Tt] = Cbe([]);
  const { locked: it, toggle: hi } = Obe();
  const [Rn, Ne, yt] = Abe([]);
  const [he, Ot] = Vr.useTransition();
  Vr.useEffect(() => {
    if (k.rawNodes.length === 0) {
      Ot(() => {
        Ze([]);
        Ne([]);
      });
      return;
    }
    Jbe(k.rawNodes, k.rawEdges, k.hierarchy, k.hints, {
      direction: "DOWN",
      nodeSpacing: 40,
      layerSpacing: 60,
      rootLayoutOptions: {
        "elk.layered.spacing.edgeEdgeBetweenLayers": "20",
        "elk.layered.spacing.edgeNodeBetweenLayers": "20",
      },
    }).then(({ nodes: kn, positions: Cn }) => {
      const Pn = (bn) => {
        const Dn = [];
        for (const [Be, mn] of k.hierarchy.entries()) {
          if (mn === bn) {
            Dn.push(Be);
            Dn.push(...Pn(Be));
          }
        }
        return Dn;
      };
      const st = [];
      for (const bn of k.rawNodes) {
        if (!k.hierarchy.has(bn.id)) {
          st.push(bn.id);
        }
      }
      const ii = st.filter((bn) => !bn.startsWith("wd-nsx-"));
      const Bi = st.filter((bn) => bn.startsWith("wd-nsx-"));
      const Qi = new Map();
      for (const bn of ii) {
        const Dn = k.hints.get(bn);
        const Be = (Dn == null ? undefined : Dn.partition) ?? 0;
        const mn = Qi.get(Be) ?? [];
        mn.push(bn);
        Qi.set(Be, mn);
      }
      let gi = Infinity;
      let $t = 0;
      let N = Infinity;
      for (const bn of ii) {
        const Dn = Cn.get(bn);
        if (Dn) {
          gi = Math.min(gi, Dn.x);
          $t = Math.max($t, Dn.x + Dn.width);
          N = Math.min(N, Dn.y);
        }
        for (const Be of Pn(bn)) {
          const mn = Cn.get(Be);
          if (mn) {
            $t = Math.max($t, mn.x + mn.width);
          }
        }
      }
      if (gi === Infinity) {
        gi = 50;
      }
      if (N === Infinity) {
        N = 50;
      }
      const Yi = (gi + $t) / 2;
      for (const [, bn] of Qi) {
        let Dn = Infinity;
        let Be = 0;
        for (const at of bn) {
          const Nt = Cn.get(at);
          if (Nt) {
            Dn = Math.min(Dn, Nt.x);
            Be = Math.max(Be, Nt.x + Nt.width);
          }
        }
        const mn = Yi - (Dn + Be) / 2;
        if (!(Math.abs(mn) < 1)) {
          for (const at of bn) {
            const Nt = Cn.get(at);
            if (Nt) {
              Nt.x += mn;
            }
            for (const Pe of Pn(at)) {
              const En = Cn.get(Pe);
              if (En) {
                En.x += mn;
              }
            }
          }
        }
      }
      $t = 0;
      for (const bn of ii) {
        const Dn = Cn.get(bn);
        if (Dn) {
          $t = Math.max($t, Dn.x + Dn.width);
        }
        for (const Be of Pn(bn)) {
          const mn = Cn.get(Be);
          if (mn) {
            $t = Math.max($t, mn.x + mn.width);
          }
        }
      }
      const uc = 60;
      let Hr = $t + uc;
      for (const bn of Bi) {
        const Dn = Cn.get(bn);
        if (!Dn) {
          continue;
        }
        const Be = Hr - Dn.x;
        const mn = N - Dn.y;
        Dn.x += Be;
        Dn.y += mn;
        for (const at of Pn(bn)) {
          const Nt = Cn.get(at);
          if (Nt) {
            Nt.x += Be;
            Nt.y += mn;
          }
        }
        Hr += Dn.width + uc;
      }
      const or = k.rawNodes.map((bn) => {
        const Dn = Cn.get(bn.id);
        if (!Dn) {
          return bn;
        }
        const Be = {
          ...bn,
          position: {
            x: Dn.x,
            y: Dn.y,
          },
        };
        if (Dn.width > 0 && Dn.height > 0) {
          Be.style = {
            ...bn.style,
            width: Dn.width,
            height: Dn.height,
          };
        }
        return Be;
      });
      let Fr = 0;
      let Sr = 0;
      let Gt = Infinity;
      for (const [, bn] of Cn) {
        Gt = Math.min(Gt, bn.x);
        Fr = Math.max(Fr, bn.x + bn.width);
        Sr = Math.max(Sr, bn.y + bn.height);
      }
      if (Gt === Infinity) {
        Gt = 50;
      }
      const ir = Fr - Gt + 100;
      const $r = [];
      const _n = 24;
      const ln = Sr + 24;
      k.vlanDefs.forEach((bn, Dn) => {
        $r.push({
          id: `vlan-${bn.key}`,
          type: "networkLine",
          position: {
            x: Gt,
            y: ln + Dn * _n,
          },
          style: {
            width: ir,
            height: 20,
          },
          data: {
            vlanId: bn.vlanId,
            name: bn.name,
            subnet: bn.subnet,
            color: bn.color,
          },
        });
      });
      const wt = [];
      if (k.hasDfw) {
        const bn = ln + k.vlanDefs.length * _n + 24;
        wt.push({
          id: "dfw-boundary",
          type: "container",
          position: {
            x: Gt,
            y: bn,
          },
          data: {
            label: k.dfwLabel,
            type: "management-domain",
            subtitle: k.dfwSubtitle,
          },
          style: {
            width: ir,
            height: 80,
          },
        });
      }
      Ot(() => {
        Ze([...or, ...$r, ...wt]);
        Ne(k.rawEdges);
      });
    });
  }, [k, Ze, Ne]);
  Vr.useEffect(() => {
    if (In) {
      In(an, Rn);
    }
  }, [an, Rn, In]);
  if (dn) {
    return (
      <div className="w-full h-full relative">
        {he && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/5 pointer-events-none">
            <span className="text-xs text-blueprint-text-dim/70 animate-pulse">Calculating layout…</span>
          </div>
        )}
        <Mbe
          nodes={an}
          edges={Rn}
          onNodesChange={Tt}
          onEdgesChange={yt}
          nodeTypes={RDn}
          edgeTypes={JDn}
          fitView={true}
          fitViewOptions={GDn}
          minZoom={0.3}
          nodesDraggable={!it}
          nodesConnectable={false}
          defaultEdgeOptions={_Dn}
        >
          <Ibe variant={Tbe.Dots} gap={20} size={1} color="#e2e8f0" />
          <Nbe />
          <Sbe showInteractive={false}>
            <Pbe locked={it} onToggle={hi} />
          </Sbe>
          <$be
            nodeColor={(kn) => {
              switch (kn.data.type) {
                case "nsx-manager":
                  return "#22c55e";
                case "nsx-edge":
                  return "#10b981";
                case "cluster":
                  return "#6366f1";
                case "management-domain":
                  return "#3b82f6";
                default:
                  return "#94a3b8";
              }
            }}
            maskColor="rgba(0, 0, 0, 0.1)"
          />
        </Mbe>
      </div>
    );
  } else {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center p-8 bg-blueprint-bg-card border border-blueprint-border rounded-lg">
          <h3 className="text-lg font-semibold text-blueprint-white mb-2">NSX Advanced Configuration</h3>
          <p className="text-blueprint-text-dim">No NSX advanced topology configured for this instance.</p>
        </div>
      </div>
    );
  }
}
const qDn = {
  vcfComponent: Fbe,
  container: Bbe,
};
const UDn = {
  animated: Rbe,
};
const zDn = {
  type: "animated",
  style: {
    stroke: "#94a3b8",
    strokeWidth: 1.5,
  },
};
const WDn = {
  padding: 0.15,
};
const Uk = 12;
function KDn({ design: re, enterpriseConfig: Ce, onNodesEdgesReady: In }) {
  var he;
  const dn =
    (Ce == null ? undefined : Ce.multiRackNetwork) ??
    ((he = re.enterpriseConfig) == null ? undefined : he.multiRackNetwork);
  const Ue = Vr.useMemo(() => {
    var Hr;
    var or;
    var Fr;
    var Sr;
    var Gt;
    var ir;
    var $r;
    var _n;
    const Ot = [];
    const Jn = [];
    const Tn = [];
    const rt = new Map();
    const kn = new Map();
    const Cn = (dn == null ? undefined : dn.topology) === "core-agg-access";
    const Pn = ((Hr = dn == null ? undefined : dn.spineConfig) == null ? undefined : Hr.switches) ?? [];
    const st = Pn.length || 2;
    const ii = Nfn(re.networkConfig);
    const Bi = [];
    re.managementDomain.clusters.forEach((ln) => {
      var wt;
      for (let bn = 0; bn < ln.hostCount; bn++) {
        const Dn = (wt = ln.hosts) == null ? undefined : wt[bn];
        Bi.push((Dn == null ? undefined : Dn.hostname) || `esx${String(Bi.length + 1).padStart(2, "0")}.${ii}`);
      }
    });
    re.workloadDomains.forEach((ln) => {
      var wt;
      ln.clusters.forEach((bn) => {
        var Dn;
        for (let Be = 0; Be < bn.hostCount; Be++) {
          const mn = (Dn = bn.hosts) == null ? undefined : Dn[Be];
          Bi.push((mn == null ? undefined : mn.hostname) || `esx${String(Bi.length + 1).padStart(2, "0")}.${ii}`);
        }
      });
      if ((wt = ln.storageClusters) != null && wt.length) {
        ln.storageClusters.forEach((bn) => {
          var Dn;
          for (let Be = 0; Be < bn.hostCount; Be++) {
            const mn = (Dn = bn.hosts) == null ? undefined : Dn[Be];
            Bi.push((mn == null ? undefined : mn.hostname) || `esx${String(Bi.length + 1).padStart(2, "0")}.${ii}`);
          }
        });
      }
    });
    let Qi = 0;
    const gi = [];
    const $t =
      (Ce == null ? undefined : Ce.availabilityZones) ??
      ((or = re.enterpriseConfig) == null ? undefined : or.availabilityZones);
    if ($t != null && $t.enabled && $t.zones) {
      const ln = new Map();
      const wt = new Map();
      const bn = [...re.managementDomain.clusters, ...re.workloadDomains.flatMap((Be) => Be.clusters)];
      const Dn = re.workloadDomains.flatMap((Be) =>
        (Be.storageClusters ?? []).map((mn) => ({
          hosts: mn.hosts,
        })),
      );
      for (const Be of [...bn, ...Dn]) {
        if (Be.hosts) {
          for (const mn of Be.hosts) {
            const at = mn.hostname || mn.ipAddress || mn.id;
            if (mn.rackId) {
              const Nt = ln.get(mn.rackId) || [];
              Nt.push(at);
              ln.set(mn.rackId, Nt);
            } else if (mn.availabilityZoneId) {
              const Nt = wt.get(mn.availabilityZoneId) || [];
              Nt.push(at);
              wt.set(mn.availabilityZoneId, Nt);
            }
          }
        }
      }
      for (const Be of $t.zones) {
        if (Be.racks && Be.racks.length > 0) {
          for (const at of Be.racks) {
            const Nt = ln.get(at.id) || [];
            gi.push({
              id: at.id,
              name: `${Be.name} · ${rackLabel(at)}`,
              tor1: ((Fr = at.switchConfig) == null ? undefined : Fr.tor1) || "ToR 1",
              tor2: ((Sr = at.switchConfig) == null ? undefined : Sr.tor2) || "ToR 2",
              hosts: Nt,
            });
          }
          const mn = wt.get(Be.id) || [];
          if (mn.length > 0) {
            const at = Be.racks.map((Nt) => Nt.id);
            mn.forEach((Nt, Pe) => {
              const En = gi.find((Sn) => Sn.id === at[Pe % at.length]);
              if (En) {
                En.hosts.push(Nt);
              }
            });
          }
        } else if (Be.rackCount > 0 && Be.hostCount > 0) {
          const mn = [];
          for (let Nt = 0; Nt < Be.hostCount; Nt++) {
            if (Qi < Bi.length) {
              mn.push(Bi[Qi++]);
            } else {
              mn.push(`esx${String(Qi + 1).padStart(2, "0")}.${ii}`);
              Qi++;
            }
          }
          const at = Math.ceil(mn.length / Be.rackCount);
          for (let Nt = 0; Nt < Be.rackCount; Nt++) {
            const Pe = mn.slice(Nt * at, (Nt + 1) * at);
            if (Pe.length !== 0) {
              gi.push({
                id: `${Be.id}-rack-${Nt}`,
                name: `${Be.name} Rack ${Nt + 1}`,
                tor1: "ToR 1",
                tor2: "ToR 2",
                hosts: Pe,
              });
            }
          }
        }
      }
    }
    if (gi.length === 0) {
      const ln =
        (Ce == null ? undefined : Ce.stretchedCluster) ??
        ((Gt = re.enterpriseConfig) == null ? undefined : Gt.stretchedCluster);
      if (ln != null && ln.enabled) {
        for (const wt of [ln.preferredSite, ln.secondarySite].filter(Boolean)) {
          if ((ir = wt == null ? undefined : wt.rackInfo) != null && ir.length) {
            for (const bn of wt.rackInfo) {
              gi.push({
                id: bn.id,
                name: bn.name,
                tor1: (($r = bn.switchConfig) == null ? undefined : $r.tor1) || "ToR 1",
                tor2: ((_n = bn.switchConfig) == null ? undefined : _n.tor2) || "ToR 2",
                hosts: bn.hosts.map((Dn) => Dn.hostname || Dn.ipAddress || Dn.id),
              });
            }
          }
        }
      }
    }
    if (gi.length === 0) {
      const ln = [];
      re.managementDomain.clusters.forEach((mn) => {
        var at;
        for (let Nt = 0; Nt < mn.hostCount; Nt++) {
          const Pe = (at = mn.hosts) == null ? undefined : at[Nt];
          ln.push((Pe == null ? undefined : Pe.hostname) || `esx${String(ln.length + 1).padStart(2, "0")}.${ii}`);
        }
      });
      re.workloadDomains.forEach((mn) => {
        var at;
        mn.clusters.forEach((Nt) => {
          var Pe;
          for (let En = 0; En < Nt.hostCount; En++) {
            const Sn = (Pe = Nt.hosts) == null ? undefined : Pe[En];
            ln.push((Sn == null ? undefined : Sn.hostname) || `esx${String(ln.length + 1).padStart(2, "0")}.${ii}`);
          }
        });
        if ((at = mn.storageClusters) != null && at.length) {
          mn.storageClusters.forEach((Nt) => {
            var Pe;
            for (let En = 0; En < Nt.hostCount; En++) {
              const Sn = (Pe = Nt.hosts) == null ? undefined : Pe[En];
              ln.push((Sn == null ? undefined : Sn.hostname) || `esx${String(ln.length + 1).padStart(2, "0")}.${ii}`);
            }
          });
        }
      });
      const wt = Uk;
      const Dn = Math.max(dn ? 2 : 1, Math.ceil(ln.length / wt));
      const Be = Math.ceil(ln.length / Dn);
      for (let mn = 0; mn < Dn; mn++) {
        const at = ln.slice(mn * Be, (mn + 1) * Be);
        if (at.length !== 0) {
          gi.push({
            id: `virtual-rack-${mn}`,
            name: `Rack ${mn + 1}`,
            tor1: "ToR 1",
            tor2: "ToR 2",
            hosts: at,
          });
        }
      }
    }
    if (gi.length === 0) {
      for (let ln = 0; ln < 2; ln++) {
        gi.push({
          id: `placeholder-${ln}`,
          name: `Rack ${ln + 1}`,
          tor1: "ToR 1",
          tor2: "ToR 2",
          hosts: [`esx-r${ln + 1}-1`, `esx-r${ln + 1}-2`],
        });
      }
    }
    if (Cn) {
      Ot.push({
        id: "core-switch",
        type: "vcfComponent",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: "Core Router",
          type: "nsx-edge",
          status: "deployed",
        },
      });
      kn.set("core-switch", {
        width: 160,
        height: 55,
        partition: 0,
      });
    }
    for (let ln = 0; ln < st; ln++) {
      const wt = Pn[ln];
      const bn = `spine-${ln}`;
      const Dn = wt != null && wt.asn ? ` (AS ${wt.asn})` : "";
      Ot.push({
        id: bn,
        type: "vcfComponent",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: (wt == null ? undefined : wt.name) || `Spine ${ln + 1}`,
          type: "nsx-manager",
          status: "deployed",
          resources:
            wt != null && wt.mgmtIp
              ? {
                  vcpu: 0,
                  memoryGB: 0,
                  storageGB: 0,
                }
              : undefined,
          formFactor: wt != null && wt.uplinkSpeedGbps ? `${wt.uplinkSpeedGbps}G${Dn}` : undefined,
        },
      });
      kn.set(bn, {
        width: 160,
        height: 55,
        partition: Cn ? 1 : 0,
      });
      if (Cn) {
        Jn.push({
          id: `core-spine-${ln}`,
          source: "core-switch",
          target: bn,
          type: "animated",
          style: {
            stroke: "#a855f7",
            strokeWidth: 2,
          },
          data: {
            animated: true,
          },
        });
      }
    }
    const N = [];
    const Yi = [];
    for (const ln of gi) {
      if (ln.hosts.length <= Uk) {
        N.push(ln);
      } else {
        N.push({
          ...ln,
          hosts: ln.hosts.slice(0, Uk),
        });
        Yi.push(...ln.hosts.slice(Uk));
      }
    }
    if (Yi.length > 0) {
      const ln = Math.ceil(Yi.length / Uk);
      for (let wt = 0; wt < ln; wt++) {
        const bn = Yi.slice(wt * Uk, (wt + 1) * Uk);
        if (bn.length !== 0) {
          N.push({
            id: `spillover-rack-${wt}`,
            name: `Rack ${N.length + 1}`,
            tor1: "ToR 1",
            tor2: "ToR 2",
            hosts: bn,
          });
        }
      }
    }
    N.forEach((ln) => {
      var mn;
      const wt = `rack-container-${ln.id}`;
      Ot.push({
        id: wt,
        type: "container",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: ln.name,
          type: "cluster",
        },
      });
      kn.set(wt, {
        partition: Cn ? 2 : 1,
        layoutOptions: {
          "elk.padding": "[top=40,left=15,bottom=15,right=15]",
          "elk.spacing.nodeNode": "10",
          "elk.layered.spacing.nodeNodeBetweenLayers": "12",
        },
      });
      const bn = `leaf-${ln.id}-tor1`;
      const Dn = `leaf-${ln.id}-tor2`;
      Ot.push({
        id: bn,
        type: "vcfComponent",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: ln.tor1,
          type: "nsx-edge",
          status: "deployed",
        },
      });
      rt.set(bn, wt);
      kn.set(bn, {
        width: 140,
        height: 50,
        partition: 0,
      });
      Ot.push({
        id: Dn,
        type: "vcfComponent",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: ln.tor2,
          type: "nsx-edge",
          status: "deployed",
        },
      });
      rt.set(Dn, wt);
      kn.set(Dn, {
        width: 140,
        height: 50,
        partition: 0,
      });
      for (let at = 0; at < st; at++) {
        const Nt = (mn = Pn[at]) != null && mn.uplinkSpeedGbps ? `${Pn[at].uplinkSpeedGbps}G` : "";
        Tn.push({
          id: `spine${at}-leaf-${ln.id}-tor1`,
          source: `spine-${at}`,
          target: bn,
          type: "animated",
          style: {
            stroke: "#a855f7",
            strokeWidth: 1.5,
            strokeDasharray: "6 3",
          },
          label: Nt,
          data: {
            animated: true,
          },
        });
        Tn.push({
          id: `spine${at}-leaf-${ln.id}-tor2`,
          source: `spine-${at}`,
          target: Dn,
          type: "animated",
          style: {
            stroke: "#a855f7",
            strokeWidth: 1.5,
            strokeDasharray: "6 3",
          },
          label: Nt,
          data: {
            animated: true,
          },
        });
      }
      const Be = 2;
      ln.hosts.forEach((at, Nt) => {
        const Pe = `host-${ln.id}-${Nt}`;
        Ot.push({
          id: Pe,
          type: "vcfComponent",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: at,
            type: "sddc-manager",
            status: "deployed",
          },
        });
        rt.set(Pe, wt);
        const En = Math.floor(Nt / Be);
        kn.set(Pe, {
          width: 160,
          height: 50,
          partition: En + 1,
        });
        Tn.push({
          id: `${bn}-${Pe}`,
          source: bn,
          target: Pe,
          type: "animated",
          style: {
            stroke: "#06b6d4",
            strokeWidth: 1,
          },
          data: {
            animated: true,
          },
        });
        Tn.push({
          id: `${Dn}-${Pe}`,
          source: Dn,
          target: Pe,
          type: "animated",
          style: {
            stroke: "#06b6d4",
            strokeWidth: 1,
          },
          data: {
            animated: true,
          },
        });
      });
    });
    for (let ln = 0; ln < st; ln++) {
      N.forEach((wt) => {
        const bn = `rack-container-${wt.id}`;
        Jn.push({
          id: `synthetic-spine${ln}-${bn}`,
          source: `spine-${ln}`,
          target: bn,
          type: "animated",
          style: {
            stroke: "transparent",
            strokeWidth: 0,
          },
          data: {
            animated: false,
          },
        });
      });
    }
    const uc = N.map((ln) => `rack-container-${ln.id}`);
    return {
      rawNodes: Ot,
      elkEdges: Jn,
      visualEdges: Tn,
      hierarchy: rt,
      hints: kn,
      rackContainerOrder: uc,
    };
  }, [re, dn, Ce]);
  const [gn, k, an] = Cbe([]);
  const { locked: Ze, toggle: Tt } = Obe();
  const [it, hi, Rn] = Abe([]);
  const [Ne, yt] = Vr.useTransition();
  Vr.useEffect(() => {
    Jbe(Ue.rawNodes, Ue.elkEdges, Ue.hierarchy, Ue.hints, {
      direction: "DOWN",
      nodeSpacing: 15,
      layerSpacing: 60,
      includeChildren: false,
      rootLayoutOptions: {
        "elk.layered.nodePlacement.strategy": "NETWORK_SIMPLEX",
        "elk.layered.crossingMinimization.strategy": "LAYER_SWEEP",
      },
    }).then(({ nodes: Ot, positions: Jn }) => {
      var wt;
      const or = new Map();
      for (const [bn, Dn] of Ue.hierarchy) {
        if (!Dn.startsWith("rack-container-")) {
          continue;
        }
        if (!or.has(Dn)) {
          or.set(Dn, {
            tors: [],
            hosts: [],
          });
        }
        const Be = or.get(Dn);
        if (bn.startsWith("leaf-")) {
          Be.tors.push(bn);
        } else if (bn.startsWith("host-")) {
          Be.hosts.push(bn);
        }
      }
      for (const bn of or.values()) {
        bn.hosts = bn.hosts.toSorted((Dn, Be) => {
          const mn = parseInt(Dn.split("-").pop());
          const at = parseInt(Be.split("-").pop());
          return mn - at;
        });
      }
      const Fr = new Map(Ot.map((bn) => [bn.id, bn]));
      const Sr = Ue.rackContainerOrder.filter((bn) => or.has(bn) && Jn.has(bn));
      const Gt = Sr.length > 0 ? Jn.get(Sr[0]).y : 200;
      let $r = -(Sr.length * 360 + (Sr.length - 1) * 20) / 2 + 180;
      $r = 50;
      const _n = new Map();
      let ln = $r;
      for (const bn of Sr) {
        _n.set(bn, {
          x: ln,
          y: Gt,
        });
        ln += 380;
      }
      for (const bn of Sr) {
        const Dn = _n.get(bn);
        const Be = or.get(bn);
        const mn = Be.tors.length;
        const at = mn * 140 + Math.max(0, mn - 1) * 10;
        const Nt = Dn.x + (360 - at) / 2;
        for (let dt = 0; dt < mn; dt++) {
          const Oi = Fr.get(Be.tors[dt]);
          if (Oi) {
            Fr.set(Be.tors[dt], {
              ...Oi,
              position: {
                x: Nt + dt * 150,
                y: Dn.y + 40,
              },
              style: {
                ...Oi.style,
                width: 140,
                height: 50,
              },
            });
          }
        }
        const Pe = 40 + (mn > 0 ? 65 : 0);
        for (let dt = 0; dt < Be.hosts.length; dt++) {
          const Oi = Fr.get(Be.hosts[dt]);
          if (!Oi) {
            continue;
          }
          const Dc = dt % 2;
          const du = Math.floor(dt / 2);
          Fr.set(Be.hosts[dt], {
            ...Oi,
            position: {
              x: Dn.x + 15 + Dc * 170,
              y: Dn.y + Pe + du * 60,
            },
            style: {
              ...Oi.style,
              width: 160,
              height: 50,
            },
          });
        }
        const En = Math.ceil(Be.hosts.length / 2);
        const Sn = En > 0 ? En * 50 + (En - 1) * 10 : 0;
        const Ut = Pe + Sn + 15;
        const Qr = Fr.get(bn);
        if (Qr) {
          Fr.set(bn, {
            ...Qr,
            position: {
              x: Dn.x,
              y: Dn.y,
            },
            style: {
              ...Qr.style,
              width: 360,
              height: Ut,
            },
          });
        }
      }
      if (Sr.length > 0) {
        const bn = _n.get(Sr[0]).x;
        const Dn = _n.get(Sr[Sr.length - 1]).x;
        const Be = bn + (Dn + 360 - bn) / 2;
        const mn = Ot.filter((at) => at.id.startsWith("spine-"))
          .map((at) => at.id)
          .toSorted((at, Nt) => parseInt(at.split("-")[1]) - parseInt(Nt.split("-")[1]));
        if (mn.length > 0) {
          const at = mn.length * 160 + (mn.length - 1) * 15;
          const Nt = Be - at / 2;
          const Pe = ((wt = Jn.get(mn[0])) == null ? undefined : wt.y) ?? Gt - 120;
          for (let En = 0; En < mn.length; En++) {
            const Sn = Fr.get(mn[En]);
            if (Sn) {
              Fr.set(mn[En], {
                ...Sn,
                position: {
                  x: Nt + En * 175,
                  y: Pe,
                },
                style: {
                  ...Sn.style,
                  width: 160,
                  height: 55,
                },
              });
            }
          }
        }
      }
      yt(() => {
        k(Array.from(Fr.values()));
        const bn = Ue.elkEdges.filter((Dn) => !Dn.id.startsWith("synthetic-"));
        hi([...bn, ...Ue.visualEdges]);
      });
    });
  }, [Ue, k, hi]);
  Vr.useEffect(() => {
    if (In) {
      In(gn, it);
    }
  }, [gn, it, In]);
  return (
    <div className="w-full h-full relative">
      {Ne && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/5 pointer-events-none">
          <span className="text-xs text-blueprint-text-dim/70 animate-pulse">Calculating layout…</span>
        </div>
      )}
      <Mbe
        nodes={gn}
        edges={it}
        onNodesChange={an}
        onEdgesChange={Rn}
        nodeTypes={qDn}
        edgeTypes={UDn}
        fitView={true}
        fitViewOptions={WDn}
        minZoom={0.2}
        nodesDraggable={!Ze}
        nodesConnectable={false}
        defaultEdgeOptions={zDn}
      >
        <Ibe variant={Tbe.Dots} gap={20} size={1} color="#e2e8f0" />
        <Nbe />
        <Sbe showInteractive={false}>
          <Pbe locked={Ze} onToggle={Tt} />
        </Sbe>
        <$be
          nodeColor={(Ot) => {
            const Jn = Ot.data;
            if (Jn.type === "nsx-manager") {
              return "#a855f7";
            } else if (Jn.type === "nsx-edge") {
              return "#10b981";
            } else if (Jn.type === "sddc-manager") {
              return "#3b82f6";
            } else if (Jn.type === "cluster") {
              return "#1e293b";
            } else {
              return "#94a3b8";
            }
          }}
          maskColor="rgba(0, 0, 0, 0.1)"
        />
      </Mbe>
    </div>
  );
}
function XDn({ data: re, selected: Ce }) {
  var Tt;
  var it;
  const In = re;
  const { preferredSite: dn, secondarySite: Ue, witness: gn, latency: k } = In;
  const an = ((Tt = dn.hosts) == null ? undefined : Tt.filter((hi) => hi.siteId === "preferred")) || [];
  const Ze = ((it = Ue.hosts) == null ? undefined : it.filter((hi) => hi.siteId === "secondary")) || [];
  return (
    <div
      className="bg-blueprint-bg-card rounded-xl border-2 border-purple-500/50 shadow-xl min-w-[700px]"
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <Ebe
        minWidth={700}
        minHeight={200}
        isVisible={Ce}
        lineClassName="border-purple-400"
        handleClassName="h-3 w-3 bg-blueprint-bg border-2 border-purple-400 rounded-sm"
      />
      <div className="flex items-center justify-between px-4 py-3 bg-linear-to-r from-emerald-600 via-purple-600 to-blue-600 rounded-t-lg">
        <div className="flex items-center gap-2">
          <OP size={20} className="text-white" />
          <span className="font-bold text-white text-lg">{In.clusterName || "Management Cluster"} (Stretched)</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full">
          <span className="text-white text-sm font-medium">vSAN Stretched Cluster</span>
        </div>
      </div>
      <div className="flex divide-x divide-blueprint-border">
        <div className="flex-1 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="font-semibold text-emerald-400 text-sm uppercase tracking-wide">Preferred Site</span>
          </div>
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <_Component4 size={14} className="text-emerald-400" />
              <span className="font-medium text-emerald-300">{dn.name || "Site A"}</span>
            </div>
            {dn.location && <div className="text-xs text-emerald-400/70 mb-3">{dn.location}</div>}
            <div className="space-y-1.5 max-h-32 overflow-y-auto">
              {an.length > 0 ? (
                an.map((hi) => (
                  <div className="flex items-center gap-2 px-2 py-1 bg-emerald-500/10 rounded-sm text-xs" key={hi.id}>
                    <_Component size={12} className="text-emerald-400" />
                    <span className="text-emerald-300 font-mono">{hi.hostname}</span>
                  </div>
                ))
              ) : (
                <div className="text-xs text-emerald-400/50 italic">No hosts assigned</div>
              )}
            </div>
            <div className="mt-3 pt-2 border-t border-emerald-500/20 text-xs text-emerald-400">
              {an.length} host{an.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
        <div className="flex-1 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-blue-400" />
            <span className="font-semibold text-blue-400 text-sm uppercase tracking-wide">Secondary Site</span>
          </div>
          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <_Component4 size={14} className="text-blue-400" />
              <span className="font-medium text-blue-300">{Ue.name || "Site B"}</span>
            </div>
            {Ue.location && <div className="text-xs text-blue-400/70 mb-3">{Ue.location}</div>}
            <div className="space-y-1.5 max-h-32 overflow-y-auto">
              {Ze.length > 0 ? (
                Ze.map((hi) => (
                  <div className="flex items-center gap-2 px-2 py-1 bg-blue-500/10 rounded-sm text-xs" key={hi.id}>
                    <_Component size={12} className="text-blue-400" />
                    <span className="text-blue-300 font-mono">{hi.hostname}</span>
                  </div>
                ))
              ) : (
                <div className="text-xs text-blue-400/50 italic">No hosts assigned</div>
              )}
            </div>
            <div className="mt-3 pt-2 border-t border-blue-500/20 text-xs text-blue-400">
              {Ze.length} host{Ze.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
        <div className="w-48 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-purple-400" />
            <span className="font-semibold text-purple-400 text-sm uppercase tracking-wide">Witness</span>
          </div>
          <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <_Component size={14} className="text-purple-400" />
              <span className="font-medium text-purple-300 text-sm truncate">
                {(gn == null ? undefined : gn.hostname) || "vcf-witness-01"}
              </span>
            </div>
            {(gn == null ? undefined : gn.location) && (
              <div className="text-xs text-purple-400/70 mb-2">{gn.location}</div>
            )}
            <div className="space-y-1 text-xs text-purple-400/80">
              <div className="capitalize">{(gn == null ? undefined : gn.formFactor) || "Medium"}</div>
              {(gn == null ? undefined : gn.vcpu) && (
                <div>
                  {gn.vcpu} vCPU / {gn.memoryGB} GB
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-8 px-4 py-3 bg-blueprint-bg-hover/50 border-t border-blueprint-border rounded-b-xl">
        <div className="flex items-center gap-2">
          <_Component5 size={14} className="text-amber-400" />
          <span className="text-xs text-amber-400">
            Site-to-Site: ≤{(k == null ? undefined : k.maxDataSiteLatencyMs) || 5}ms RTT
          </span>
        </div>
        <div className="w-px h-4 bg-blueprint-border" />
        <div className="flex items-center gap-2">
          <_Component5 size={14} className="text-amber-400" />
          <span className="text-xs text-amber-400">
            Witness: ≤{(k == null ? undefined : k.maxWitnessLatencyMs) || 200}ms RTT
          </span>
        </div>
        {(k == null ? undefined : k.minBandwidthGbps) && (
          <D.Fragment>
            <div className="w-px h-4 bg-blueprint-border" />
            <span className="text-xs text-blueprint-text-dim">{k.minBandwidthGbps} Gbps min bandwidth</span>
          </D.Fragment>
        )}
      </div>
      <Kh type="target" position={Xh.Top} id="top" className="w-3 h-3 bg-purple-500!" />
      <Kh type="source" position={Xh.Bottom} id="bottom" className="w-3 h-3 bg-purple-500!" />
      <Kh type="target" position={Xh.Left} id="left" className="w-3 h-3 bg-purple-500!" />
      <Kh type="source" position={Xh.Right} id="right" className="w-3 h-3 bg-purple-500!" />
    </div>
  );
}
const VDn = Vr.memo(XDn);
const $fn = [
  {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/50",
    text: "text-emerald-400",
    badge: "bg-emerald-500",
  },
  {
    bg: "bg-blue-500/10",
    border: "border-blue-500/50",
    text: "text-blue-400",
    badge: "bg-blue-500",
  },
  {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/50",
    text: "text-cyan-400",
    badge: "bg-cyan-500",
  },
  {
    bg: "bg-teal-500/10",
    border: "border-teal-500/50",
    text: "text-teal-400",
    badge: "bg-teal-500",
  },
  {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/50",
    text: "text-indigo-400",
    badge: "bg-indigo-500",
  },
];
function QDn({ data: re, selected: Ce }) {
  var Ze;
  const In = re;
  const { zone: dn, zoneIndex: Ue, isPrimary: gn, faultDomainName: k } = In;
  const an = $fn[Ue % $fn.length];
  return (
    <div
      className={`rounded-xl border-2 ${an.border} ${an.bg} shadow-lg min-w-[250px]`}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <Ebe
        minWidth={250}
        minHeight={100}
        isVisible={Ce}
        lineClassName={an.border.replace("border-", "border-")}
        handleClassName="h-3 w-3 bg-blueprint-bg border-2 border-blueprint-cyan rounded-sm"
      />
      <div className={`flex items-center justify-between px-4 py-3 ${an.badge} rounded-t-lg`}>
        <div className="flex items-center gap-2">
          <_Component3 size={18} className="text-white" />
          <span className="font-bold text-white">{dn.name || `Zone ${Ue + 1}`}</span>
        </div>
        {gn && <span className="px-2 py-0.5 text-xs bg-white/20 text-white rounded-full">Primary</span>}
      </div>
      <div className="p-4 space-y-3">
        {k && (
          <div className="flex items-center gap-2">
            <_Component6 size={14} className={an.text} />
            <span className="text-xs text-blueprint-text-dim">Fault Domain:</span>
            <span className={`text-xs font-medium ${an.text}`}>{k}</span>
          </div>
        )}
        {dn.location && (
          <div className="flex items-center gap-2">
            <_Component4 size={14} className={an.text} />
            <span className="text-xs text-blueprint-text-dim">Location:</span>
            <span className="text-xs text-blueprint-white">{dn.location}</span>
          </div>
        )}
        {dn.rackCount > 0 && (
          <div className="text-xs text-blueprint-text-dim">
            {dn.rackCount} rack{dn.rackCount !== 1 ? "s" : ""}
            {dn.racks &&
              ((Ze = dn.racks[0]) == null ? undefined : Ze.name) &&
              ` (${dn.racks.map((Tt) => Tt.name).join(", ")})`}
          </div>
        )}
        <div className="pt-2 border-t border-blueprint-border/50">
          <div className="flex items-center gap-2 mb-2">
            <_Component size={14} className={an.text} />
            <span className={`text-xs font-medium ${an.text}`}>
              {dn.hostCount || 0} Host{(dn.hostCount || 0) !== 1 ? "s" : ""}
            </span>
          </div>
          {dn.hostCount && dn.hostCount > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {Array.from({
                length: Math.min(dn.hostCount, 12),
              }).map((Tt, it) => (
                <div
                  className={`w-5 h-5 rounded-sm ${an.badge}/30 border ${an.border} flex items-center justify-center`}
                  title={`Host ${it + 1}`}
                  key={it}
                >
                  <_Component size={10} className={an.text} />
                </div>
              ))}
              {dn.hostCount > 12 && (
                <div
                  className={`w-5 h-5 rounded-sm bg-blueprint-bg-hover flex items-center justify-center text-xs ${an.text}`}
                >
                  +{dn.hostCount - 12}
                </div>
              )}
            </div>
          )}
        </div>
        {dn.uplinkBandwidthGbps && (
          <div className="text-xs text-blueprint-text-dim">Uplink: {dn.uplinkBandwidthGbps} Gbps</div>
        )}
      </div>
      <Kh type="target" position={Xh.Top} id="top" className={`w-3 h-3 !${an.badge}`} />
      <Kh type="source" position={Xh.Bottom} id="bottom" className={`w-3 h-3 !${an.badge}`} />
      <Kh type="target" position={Xh.Left} id="left" className={`w-3 h-3 !${an.badge}`} />
      <Kh type="source" position={Xh.Right} id="right" className={`w-3 h-3 !${an.badge}`} />
    </div>
  );
}
const YDn = Vr.memo(QDn);
const N4 = wDn;
const Lp = gDn;
const Gfn = 50;
const YU = 30;
const nw = 250;
const DP = 20;
const aE = 50;
const zU = 45;
const Hfn = 280;
function qfn(re) {
  const dn = 264 + re * 28;
  return Math.max(Hfn, dn);
}
function dE(re) {
  switch (re.type) {
    case "vsan-esa":
      return {
        label: `vSAN ESA (${re.capacityTB} TB)`,
        color: "#a855f7",
      };
    case "vsan-osa":
      return {
        label: `vSAN OSA (${re.capacityTB} TB)`,
        color: "#a855f7",
      };
    case "nfs":
      return {
        label: `NFS Storage (${re.capacityTB} TB)`,
        color: "#f59e0b",
      };
    case "fc-vmfs":
      return {
        label: `Fibre Channel (${re.capacityTB} TB)`,
        color: "#ef4444",
      };
    default:
      return {
        label: `Storage (${re.capacityTB} TB)`,
        color: "#a855f7",
      };
  }
}
function ZDn() {
  return {
    rawNodes: [],
    rawEdges: [],
    hierarchy: new Map(),
    hints: new Map(),
    mgmtNetworkDefs: [],
    wdPostData: [],
    mgmtDomainId: "mgmt-domain",
    storageToCluster: new Map(),
  };
}
function eLn(re, Ce, In) {
  return Vr.useMemo(() => {
    var Yi;
    var uc;
    var Hr;
    var or;
    var Fr;
    var Sr;
    var Gt;
    var ir;
    var $r;
    var _n;
    var ln;
    var wt;
    var bn;
    var Dn;
    const dn = [];
    const Ue = [];
    const gn = new Map();
    const k = new Map();
    let an = 1;
    let Ze = 0;
    const Tt =
      ((Yi = re.fleetConfig) == null ? undefined : Yi.enabled) &&
      ((Hr = (uc = re.fleetConfig) == null ? undefined : uc.fleetManager) == null ? undefined : Hr.enabled);
    const it = (or = Ce == null ? undefined : Ce.stretchedCluster) == null ? undefined : or.enabled;
    const hi = ((Fr = re.managementDomain) == null ? undefined : Fr.clusters) || [];
    const Rn = "mgmt-domain";
    const Ne = [];
    const yt = zk.sddcManager;
    Ne.push({
      id: "sddc-manager",
      label: "SDDC Manager",
      type: "sddc-manager",
      spec: yt,
      instanceCount: 1,
    });
    const he = zk.vCenterServer;
    Ne.push({
      id: "mgmt-vcenter",
      label: "vCenter Server",
      type: "vcenter",
      spec: he,
      formFactor: "medium",
    });
    const Ot = zk.nsxManager;
    Ne.push({
      id: "mgmt-nsx-manager",
      label: "NSX Manager",
      type: "nsx-manager",
      spec: {
        vcpu: Ot.vcpu * 3,
        memoryGB: Ot.memoryGB * 3,
        storageGB: Ot.storageGB * 3,
      },
      instanceCount: 3,
      formFactor: "medium",
    });
    const Jn = zk.nsxEdge;
    const Tn = ((Sr = re.migrationSource) == null ? undefined : Sr.detectedNsxEdgeCount) ?? 2;
    Ne.push({
      id: "mgmt-nsx-edge",
      label: "NSX Edge",
      type: "nsx-edge",
      spec: {
        vcpu: Jn.vcpu * Tn,
        memoryGB: Jn.memoryGB * Tn,
        storageGB: Jn.storageGB * Tn,
      },
      instanceCount: Tn,
      formFactor: "large",
    });
    if (
      (Gt = re.managementVMRequirements) != null &&
      Gt.aviLoadBalancer &&
      re.managementVMRequirements.aviLoadBalancer.instanceCount > 0
    ) {
      const Be = re.managementVMRequirements.aviLoadBalancer;
      Ne.push({
        id: "mgmt-avi-lb",
        label: "AVI Load Balancer",
        type: "avi-lb",
        spec: {
          vcpu: Be.vcpu * Be.instanceCount,
          memoryGB: Be.memoryGB * Be.instanceCount,
          storageGB: Be.storageGB * Be.instanceCount,
        },
        instanceCount: Be.instanceCount,
      });
    }
    if (
      (ir = re.managementVMRequirements) != null &&
      ir.securityServicesPlatform &&
      re.managementVMRequirements.securityServicesPlatform.instanceCount > 0
    ) {
      const Be = re.managementVMRequirements.securityServicesPlatform;
      Ne.push({
        id: "mgmt-security-svc",
        label: "Security Services",
        type: "security-svc",
        spec: {
          vcpu: Be.vcpu * Be.instanceCount,
          memoryGB: Be.memoryGB * Be.instanceCount,
          storageGB: Be.storageGB * Be.instanceCount,
        },
        instanceCount: Be.instanceCount,
      });
    }
    const rt = ((($r = re.migrationSource) == null ? undefined : $r.detectedAviSECount) ?? 0) > 0;
    const kn = ((_n = re.vksConfig) == null ? undefined : _n.enabled) ?? false;
    if (rt || kn) {
      const Be = zk.aviLoadBalancer;
      Ne.push({
        id: "mgmt-avi-controller",
        label: "Avi LB Controller",
        type: "avi-controller",
        spec: Be,
        instanceCount: Be.instanceCount,
      });
      const mn = zk.aviServiceEngine;
      const at = ((ln = re.migrationSource) == null ? undefined : ln.detectedAviSECount) ?? mn.instanceCount;
      Ne.push({
        id: "mgmt-avi-se",
        label: "Avi Service Engine",
        type: "avi-se",
        spec: {
          vcpu: mn.vcpu * at,
          memoryGB: mn.memoryGB * at,
          storageGB: mn.storageGB * at,
        },
        instanceCount: at,
      });
    }
    const Cn = re.managementDomain.operationsAndAutomation;
    if (Cn) {
      const Be = !Cn.overridePerComponent && Cn.deploymentModel === "exclude";
      ZNn(re.version).forEach((mn) => {
        if ((!In && eDn(mn)) || Be) {
          return;
        }
        const Nt =
          Cn[mn] ??
          ($P(re.version)
            ? {
                mode: "simple",
              }
            : undefined);
        if (Nt && Nt.mode && Nt.mode !== "exclude") {
          const Pe = nDn(re.version, mn);
          if (!Pe) {
            return;
          }
          const En = Nt.mode === "ha" ? Pe.ha : Pe.simple;
          Ne.push({
            id: `appliance-${mn}`,
            label: Pe.displayName,
            type: mn === "vcfAutomation" ? "vcf-automation" : "vcf-operations",
            spec: {
              vcpu: En.vcpu,
              memoryGB: En.ramGB,
              storageGB: En.storageGB,
            },
            instanceCount: En.nodeCount,
          });
        }
      });
    }
    const Pn = re.managementDomain.applianceIPs;
    const st = ((wt = hi[0]) == null ? undefined : wt.id) || "";
    const ii = (Be) => {
      var at;
      var Nt;
      var Pe;
      if (Be.id.startsWith("appliance-")) {
        const En = Be.id.replace("appliance-", "");
        const Sn = Pn == null ? undefined : Pn[En];
        if (
          Sn &&
          typeof Sn == "object" &&
          "nodes" in Sn &&
          Array.isArray(Sn.nodes) &&
          (Nt = (at = Sn.nodes[0]) == null ? undefined : at.placement) != null &&
          Nt.clusterId
        ) {
          return Sn.nodes[0].placement.clusterId;
        }
        if (
          Sn &&
          typeof Sn == "object" &&
          !Array.isArray(Sn) &&
          "placement" in Sn &&
          (Pe = Sn.placement) != null &&
          Pe.clusterId
        ) {
          return Sn.placement.clusterId;
        }
      }
      const mn = re.managementVMRequirements;
      if (mn) {
        const Sn = {
          "sddc-manager": "sddcManager",
          "mgmt-vcenter": "vCenterServer",
          "mgmt-nsx-manager": "nsxManagers",
          "mgmt-nsx-edge": "nsxEdge",
          "mgmt-avi-lb": "aviLoadBalancer",
          "mgmt-security-svc": "securityServicesPlatform",
          "mgmt-avi-controller": "aviLoadBalancer",
          "mgmt-avi-se": "aviServiceEngine",
        }[Be.id];
        const Ut = mn[Sn];
        if (Ut && typeof Ut == "object" && "clusterId" in Ut) {
          return Ut.clusterId;
        }
      }
      return st;
    };
    const Bi = new Map();
    for (const Be of hi) {
      Bi.set(Be.id, []);
    }
    if (!Bi.has(st)) {
      Bi.set(st, []);
    }
    for (const Be of Ne) {
      const mn = ii(Be);
      (Bi.get(mn) ?? Bi.get(st)).push(Be);
    }
    const Qi = new Map();
    for (const [Be, mn] of Bi) {
      if (mn.length > 0) {
        Qi.set(Be, YU + mn.length * N4 + (mn.length - 1) * Gfn + YU + 20);
      } else {
        Qi.set(Be, nw);
      }
    }
    if (Tt && !$P(re.version)) {
      const Be = re.fleetConfig.fleetManager;
      dn.push({
        id: "fleet-manager",
        type: "container",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: "VCF Fleet Manager",
          type: "fleet-manager",
        },
      });
      k.set("fleet-manager", {
        partition: Ze,
        layoutOptions: {
          "elk.algorithm": "box",
          "elk.aspectRatio": "100",
          "elk.padding": "[top=45,left=30,bottom=25,right=30]",
          "elk.nodeSize.constraints": "MINIMUM_SIZE",
          "elk.nodeSize.minimum": `(${N4 + 60}.0, 170.0)`,
        },
      });
      Ze++;
      dn.push({
        id: "fleet-manager-vm",
        type: "vcfComponent",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: "Fleet Manager",
          type: "fleet-manager",
          stepNumber: an++,
          resources: {
            vcpu: Be.vcpu,
            memoryGB: Be.memoryGB,
            storageGB: Be.storageGB,
          },
          status: "deployed",
        },
      });
      gn.set("fleet-manager-vm", "fleet-manager");
      k.set("fleet-manager-vm", {
        width: N4,
        height: Lp,
        partition: 0,
      });
      Ue.push({
        id: "fleet-manager-fleet-manager-vm",
        source: "fleet-manager",
        target: "fleet-manager-vm",
        type: "straight",
        style: {
          stroke: "#475569",
          strokeWidth: 1,
          strokeDasharray: "4 4",
        },
      });
    }
    dn.push({
      id: Rn,
      type: "container",
      position: {
        x: 0,
        y: 0,
      },
      data: {
        label: vcfx.isConsolidated(vcfx.activeView())
          ? "Consolidated Domain (Management + Workload)"
          : "Management Domain",
        type: "management-domain",
        stepNumber: an++,
      },
    });
    k.set(Rn, {
      partition: Ze,
      layoutOptions: {
        "elk.padding": `[top=50,left=${DP},bottom=30,right=${DP}]`,
      },
    });
    Ze++;
    if (Tt && !$P(re.version)) {
      Ue.push({
        id: "fleet-manager-mgmt-domain",
        source: "fleet-manager",
        target: Rn,
        type: "animated",
        data: {
          label: "Fleet Management",
          animated: true,
        },
      });
    }
    const gi = `mgmt-cluster-${(bn = hi[0]) == null ? undefined : bn.id}`;
    hi.forEach((Be, mn) => {
      var Ut;
      var Qr;
      var dt;
      var Oi;
      var Dc;
      var du;
      const at = `mgmt-cluster-${Be.id}`;
      const Nt = mn === 0;
      const Pe = Bi.get(Be.id) || [];
      const En = Qi.get(Be.id) || nw;
      const Sn = Pe.length > 0;
      if (Nt && it) {
        const pi = Ce.stretchedCluster;
        const ts = (Be.hosts || []).filter((E1) => E1.siteId === "preferred").length;
        const Xl = (Be.hosts || []).filter((E1) => E1.siteId === "secondary").length;
        const Sd = Math.max(ts, Xl);
        const $d = qfn(Sd);
        dn.push({
          id: at,
          type: "stretchedCluster",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: `${Be.name} (Stretched)`,
            clusterName: Be.name,
            preferredSite: {
              name: ((Ut = pi.preferredSite) == null ? undefined : Ut.name) || "Site A",
              location: ((Qr = pi.preferredSite) == null ? undefined : Qr.location) || "",
              hostCount: ts || ((dt = pi.preferredSite) == null ? undefined : dt.hostCount) || 0,
              hosts: Be.hosts || [],
            },
            secondarySite: {
              name: ((Oi = pi.secondarySite) == null ? undefined : Oi.name) || "Site B",
              location: ((Dc = pi.secondarySite) == null ? undefined : Dc.location) || "",
              hostCount: Xl || ((du = pi.secondarySite) == null ? undefined : du.hostCount) || 0,
              hosts: Be.hosts || [],
            },
            witness: pi.witnessHost,
            latency: pi.networkLatency,
          },
        });
        k.set(at, {
          partition: 0,
          layoutOptions: {
            "elk.algorithm": "box",
            "elk.aspectRatio": "100",
            "elk.padding": `[top=${$d + 40},left=30,bottom=25,right=30]`,
            "elk.nodeSize.constraints": "MINIMUM_SIZE",
            "elk.nodeSize.minimum": `(${Math.max(700, En)}.0, ${$d + 35 + Lp + 25}.0)`,
          },
        });
      } else if (Sn) {
        dn.push({
          id: at,
          type: "container",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: `${Be.name} (${Be.hostCount} hosts)`,
            type: "cluster",
            subtitle: `${Be.hostCount} hosts`,
          },
        });
        k.set(at, {
          partition: 0,
          layoutOptions: {
            "elk.algorithm": "box",
            "elk.aspectRatio": "100",
            "elk.padding": "[top=45,left=30,bottom=25,right=30]",
            "elk.nodeSize.constraints": "MINIMUM_SIZE",
            "elk.nodeSize.minimum": `(${En}.0, 170.0)`,
          },
        });
      } else {
        const pi = it ? Hfn + 15 + Lp + 25 : 170;
        dn.push({
          id: at,
          type: "container",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: `${Be.name} (${Be.hostCount} hosts)`,
            type: "cluster",
            subtitle: `${Be.hostCount} hosts`,
          },
        });
        k.set(at, {
          partition: 0,
          layoutOptions: {
            "elk.nodeSize.constraints": "MINIMUM_SIZE",
            "elk.nodeSize.minimum": `(${nw}.0, ${pi}.0)`,
          },
        });
      }
      gn.set(at, Rn);
      Pe.forEach((pi) => {
        dn.push({
          id: pi.id,
          type: "vcfComponent",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: pi.label,
            type: pi.type,
            stepNumber: an++,
            instanceCount: pi.instanceCount,
            formFactor: pi.formFactor,
            resources: pi.spec
              ? {
                  vcpu: pi.spec.vcpu,
                  memoryGB: pi.spec.memoryGB,
                  storageGB: pi.spec.storageGB,
                }
              : undefined,
            status: "deployed",
          },
        });
        gn.set(pi.id, at);
        k.set(pi.id, {
          width: N4,
          height: Lp,
          partition: 0,
        });
        Ue.push({
          id: `${at}-${pi.id}`,
          source: at,
          target: pi.id,
          type: "straight",
          style: {
            stroke: "#475569",
            strokeWidth: 1,
            strokeDasharray: "4 4",
          },
        });
      });
      Ue.push({
        id: `${Rn}-${at}`,
        source: Rn,
        target: at,
        type: "animated",
        data: {
          animated: true,
        },
      });
    });
    if (
      (re.managementDomain.storageModel ?? "hci") !== "hci" &&
      (Dn = re.managementDomain.storageClusters) != null &&
      Dn.length
    ) {
      re.managementDomain.storageClusters.forEach((Be) => {
        const mn = `mgmt-sc-cluster-${Be.id}`;
        dn.push({
          id: mn,
          type: "container",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: `${Be.name} (${Be.hostCount} hosts)`,
            type: "cluster",
            subtitle: `${Be.hostCount} hosts · Storage`,
          },
        });
        gn.set(mn, Rn);
        Qi.set(`sc-${Be.id}`, nw);
        k.set(mn, {
          partition: 0,
          layoutOptions: {
            "elk.nodeSize.constraints": "MINIMUM_SIZE",
            "elk.nodeSize.minimum": `(${nw}.0, 170.0)`,
          },
        });
        Ue.push({
          id: `${Rn}-${mn}`,
          source: Rn,
          target: mn,
          type: "animated",
          data: {
            animated: true,
          },
        });
      });
    }
    const N = Ce == null ? undefined : Ce.availabilityZones;
    if (N != null && N.enabled && N.zones && N.zones.length > 0) {
      N.zones.forEach((Be, mn) => {
        var Sn;
        var Ut;
        const at = `az-${Be.id}`;
        const Nt = Be.type === "primary" || mn === 0;
        const Pe = Ce == null ? undefined : Ce.faultDomains;
        const En = Be.faultDomainId
          ? (Ut =
              (Sn = Pe == null ? undefined : Pe.domains) == null
                ? undefined
                : Sn.find((Qr) => Qr.id === Be.faultDomainId)) == null
            ? undefined
            : Ut.name
          : undefined;
        dn.push({
          id: at,
          type: "availabilityZone",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            zone: Be,
            zoneIndex: mn,
            totalZones: N.zones.length,
            isPrimary: Nt,
            faultDomainName: En,
          },
        });
        k.set(at, {
          width: 280,
          height: 140,
          partition: Ze,
        });
        Ue.push({
          id: `${gi}-${at}`,
          source: gi,
          target: at,
          type: "animated",
          data: {
            animated: true,
          },
        });
      });
      Ze++;
    }
    return {
      nodes: dn,
      edges: Ue,
      hierarchy: gn,
      hints: k,
      nextRootPartition: Ze,
      nextStepNumber: an,
      managementComponentIds: Ne.map((Be) => Be.id),
      managementComponents: Ne,
      clusterWidths: Qi,
      mgmtDomainId: Rn,
    };
  }, [re, In, Ce]);
}
function nLn(re, Ce, In) {
  return Vr.useMemo(() => {
    var hi;
    var Rn;
    var Ne;
    const dn = [];
    const Ue = [];
    const gn = new Map();
    const k = new Map();
    const an = new Map();
    const Ze = ((hi = re.managementDomain) == null ? undefined : hi.clusters) || [];
    if (Ze.length === 0) {
      return {
        nodes: dn,
        edges: Ue,
        hierarchy: gn,
        hints: k,
        storageToCluster: an,
      };
    }
    const Tt = ((Rn = Ze[0]) == null ? undefined : Rn.id) || "";
    const it = re.managementDomain.storageModel ?? "hci";
    if (it !== "disaggregated") {
      Ze.forEach((yt, he) => {
        const Ot = he === 0;
        const Jn = Ot ? Ce.get(Tt) || 300 : nw;
        const Tn = he === 0 ? "mgmt-vsan" : `mgmt-storage-${yt.id}`;
        const rt = WU(yt, re.managementDomain.storageType);
        const kn = dE(rt);
        dn.push({
          id: Tn,
          type: "container",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: kn.label,
            type: "storage",
            subtitle: `${rt.capacityTB} TB`,
          },
        });
        gn.set(Tn, In);
        k.set(Tn, {
          width: Jn,
          height: aE,
          partition: 1,
        });
        an.set(Tn, `mgmt-cluster-${yt.id}`);
        if (Ot) {
          ["sddc-manager", "mgmt-vcenter", "mgmt-nsx-manager"].forEach((Pn) => {
            Ue.push({
              id: `${Pn}-${Tn}`,
              source: Pn,
              target: Tn,
              type: "straight",
              style: {
                stroke: kn.color,
                strokeWidth: 1,
                strokeDasharray: "4 4",
              },
            });
          });
        }
        Ue.push({
          id: `mgmt-cluster-${yt.id}-${Tn}`,
          source: `mgmt-cluster-${yt.id}`,
          target: Tn,
          type: "straight",
          style: {
            stroke: kn.color,
            strokeWidth: 1,
            strokeDasharray: "4 4",
          },
        });
        if (yt.additionalStorage && yt.additionalStorage.length > 0) {
          yt.additionalStorage.forEach((Cn, Pn) => {
            const st = dE(Cn);
            const ii = `mgmt-add-storage-${yt.id}-${Pn}`;
            dn.push({
              id: ii,
              type: "container",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: st.label,
                type: "storage",
                subtitle: `${Cn.capacityTB} TB`,
              },
            });
            gn.set(ii, In);
            k.set(ii, {
              width: Jn,
              height: aE,
              partition: 1,
            });
            an.set(ii, `mgmt-cluster-${yt.id}`);
            Ue.push({
              id: `mgmt-cluster-${yt.id}-${ii}`,
              source: `mgmt-cluster-${yt.id}`,
              target: ii,
              type: "straight",
              style: {
                stroke: st.color,
                strokeWidth: 1,
                strokeDasharray: "4 4",
              },
            });
          });
        }
      });
    }
    if (it !== "hci" && (Ne = re.managementDomain.storageClusters) != null && Ne.length) {
      const yt = "#a855f7";
      re.managementDomain.storageClusters.forEach((he) => {
        const Ot = `mgmt-sc-cluster-${he.id}`;
        const Jn = `mgmt-sc-storage-${he.id}`;
        const Tn = dE(he.storageType);
        const rt = Ce.get(`sc-${he.id}`) || nw;
        dn.push({
          id: Jn,
          type: "container",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: `${Tn.label} (HCI Mesh)`,
            type: "storage",
            subtitle: `${he.storageType.capacityTB} TB`,
          },
        });
        gn.set(Jn, In);
        k.set(Jn, {
          width: rt,
          height: aE,
          partition: 1,
        });
        an.set(Jn, Ot);
        Ue.push({
          id: `${Ot}-${Jn}`,
          source: Ot,
          target: Jn,
          type: "straight",
          style: {
            stroke: Tn.color,
            strokeWidth: 1,
            strokeDasharray: "4 4",
          },
        });
        if (it === "mixed") {
          Ze.forEach((kn, Cn) => {
            const Pn = Cn === 0 ? "mgmt-vsan" : `mgmt-storage-${kn.id}`;
            Ue.push({
              id: `${Jn}-${Pn}`,
              source: Jn,
              target: Pn,
              type: "straight",
              label: "HCI Mesh",
              style: {
                stroke: yt,
                strokeWidth: 2,
                strokeDasharray: "6 3",
              },
            });
          });
        } else {
          Ze.forEach((kn) => {
            Ue.push({
              id: `mgmt-cluster-${kn.id}-${Jn}`,
              source: `mgmt-cluster-${kn.id}`,
              target: Jn,
              type: "straight",
              label: "HCI Mesh",
              style: {
                stroke: yt,
                strokeWidth: 2,
                strokeDasharray: "6 3",
              },
            });
          });
        }
      });
    }
    return {
      nodes: dn,
      edges: Ue,
      hierarchy: gn,
      hints: k,
      storageToCluster: an,
    };
  }, [re, Ce, In]);
}
function tLn(re, Ce, In, dn) {
  return Vr.useMemo(() => {
    const Ue = [];
    const gn = [];
    const k = new Map();
    const an = new Map();
    const Ze = new Map();
    const Tt = [];
    let it = dn;
    const hi = "sddc-manager";
    const Rn = "mgmt-nsx-manager";
    re.workloadDomains.forEach((Ne, yt) => {
      var Yi;
      var uc;
      var Hr;
      var or;
      var Fr;
      var Sr;
      var Gt;
      var ir;
      var $r;
      const he = [];
      const Ot =
        (Yi = Ne.clusters.find((_n) => {
          var ln;
          if ((ln = _n.supervisorCluster) == null) {
            return undefined;
          } else {
            return ln.enabled;
          }
        })) == null
          ? undefined
          : Yi.supervisorCluster;
      const Jn = (Ot == null ? undefined : Ot.enabled) && Ot.zoneConfiguration === "multi-zone";
      if (Ot != null && Ot.enabled && !Jn) {
        const _n = Ot.model === "high-availability" ? "HA" : "Simple";
        const ln = Ot.controlPlaneNodes;
        const wt = Ot.controlPlaneResources;
        he.push({
          id: `wd-supervisor-cp-${Ne.id}`,
          label: `Supervisor CP (${_n})`,
          type: "supervisor-control-plane",
          spec: {
            vcpu: wt.vcpuPerNode * ln,
            memoryGB: wt.memoryGBPerNode * ln,
            storageGB: wt.storageGBPerNode * ln,
          },
          instanceCount: ln,
          formFactor: wt.size,
        });
      }
      if (Ne.vmRequirements) {
        const _n = Ne.vmRequirements.vCenterServer;
        he.push({
          id: `wd-vcenter-${Ne.id}`,
          label: "vCenter Server",
          type: "vcenter",
          spec: {
            vcpu: _n.vcpu,
            memoryGB: _n.memoryGB,
            storageGB: _n.storageGB,
          },
          formFactor: _n.formFactor,
        });
        const ln = Ne.vmRequirements.nsxManagers;
        const wt = zk.nsxManager;
        const bn = ln.clusterSize ?? 3;
        const Dn = {
          vcpu: ln.vcpu ?? wt.vcpu,
          memoryGB: ln.memoryGB ?? wt.memoryGB,
          storageGB: ln.storageGB ?? wt.storageGB,
        };
        if (!qU(ln, re.version)) {
          he.push({
            id: `wd-nsx-manager-${Ne.id}`,
            label: "NSX Manager",
            type: "nsx-manager",
            spec: {
              vcpu: Dn.vcpu * bn,
              memoryGB: Dn.memoryGB * bn,
              storageGB: Dn.storageGB * bn,
            },
            instanceCount: bn,
            formFactor: ln.formFactor ?? "medium",
          });
        }
        if ((uc = Ne.vmRequirements.aviLoadBalancer) != null && uc.enabled) {
          const Be = Ne.vmRequirements.aviLoadBalancer;
          he.push({
            id: `wd-avi-lb-${Ne.id}`,
            label: "AVI Load Balancer",
            type: "avi-lb",
            spec: {
              vcpu: Be.vcpu * Be.instanceCount,
              memoryGB: Be.memoryGB * Be.instanceCount,
              storageGB: Be.storageGB * Be.instanceCount,
            },
            instanceCount: Be.instanceCount,
          });
        }
        if ((Hr = Ne.vmRequirements.securityServicesPlatform) != null && Hr.enabled) {
          const Be = Ne.vmRequirements.securityServicesPlatform;
          he.push({
            id: `wd-security-svc-${Ne.id}`,
            label: "Security Services",
            type: "security-svc",
            spec: {
              vcpu: Be.vcpu * Be.instanceCount,
              memoryGB: Be.memoryGB * Be.instanceCount,
              storageGB: Be.storageGB * Be.instanceCount,
            },
            instanceCount: Be.instanceCount,
          });
        }
      }
      const Tn = (or = Ne.nsxAdvanced) == null ? undefined : or.edgeClusters;
      if (Tn && Tn.length > 0) {
        const _n = Tn.reduce((wt, bn) => wt + bn.memberCount, 0);
        const ln = Tn[0].formFactor;
        he.push({
          id: `wd-nsx-edge-${Ne.id}`,
          label: "NSX Edge",
          type: "nsx-edge",
          instanceCount: _n,
          formFactor: ln,
        });
      }
      const rt = he.length;
      const kn = YU + rt * N4 + (rt - 1) * Gfn + YU + 20;
      const Cn = `wd-${Ne.id}`;
      Ue.push({
        id: Cn,
        type: "container",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          label: Ne.name,
          type: "workload-domain",
          stepNumber: it++,
        },
      });
      an.set(Cn, {
        partition: In + yt,
        layoutOptions: {
          "elk.padding": `[top=50,left=${DP},bottom=30,right=${DP}]`,
          "elk.nodeSize.constraints": "MINIMUM_SIZE",
          "elk.nodeSize.minimum": "(300.0, 120.0)",
        },
      });
      gn.push({
        id: `${hi}-${Cn}`,
        source: hi,
        target: Cn,
        type: "animated",
        data: {
          label: "Lifecycle Mgmt",
          animated: true,
        },
      });
      Ne.clusters.forEach((_n, ln) => {
        var Be;
        var mn;
        var at;
        var Nt;
        var Pe;
        var En;
        var Sn;
        const wt = `wd-cluster-${Ne.id}-${_n.id}`;
        const bn = ln === 0;
        if (
          ((Be = _n.stretchedCluster) == null ? undefined : Be.enabled) &&
          (Ce == null ? undefined : Ce.stretchedCluster)
        ) {
          const Ut = Ce.stretchedCluster;
          const Qr = ((mn = _n.stretchedCluster) == null ? undefined : mn.witnessHost) || Ut.witnessHost;
          const dt = bn ? Math.max(700, kn) : Math.max(700, nw);
          const Oi = ((at = Ce == null ? undefined : Ce.availabilityZones) == null ? undefined : at.zones) || [];
          const Dc = Oi.find((Oa) => Oa.sourceStretchedSite === "preferred" || Oa.type === "primary");
          const du = Oi.find((Oa) => Oa.sourceStretchedSite === "secondary" || Oa.type === "secondary");
          const pi =
            (Dc == null ? undefined : Dc.name) || ((Nt = Ut.preferredSite) == null ? undefined : Nt.name) || "Site A";
          const ts =
            (Dc == null ? undefined : Dc.location) || ((Pe = Ut.preferredSite) == null ? undefined : Pe.location) || "";
          const Xl =
            (du == null ? undefined : du.name) || ((En = Ut.secondarySite) == null ? undefined : En.name) || "Site B";
          const Sd =
            (du == null ? undefined : du.location) || ((Sn = Ut.secondarySite) == null ? undefined : Sn.location) || "";
          const $d = ((_n == null ? undefined : _n.hosts) || []).filter((Oa) => Oa.siteId === "preferred").length;
          const E1 = ((_n == null ? undefined : _n.hosts) || []).filter((Oa) => Oa.siteId === "secondary").length;
          const D4 = Math.max($d, E1);
          const J3 = qfn(D4);
          Ue.push({
            id: wt,
            type: "stretchedCluster",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: `${(_n == null ? undefined : _n.name) || "Cluster"} (Stretched)`,
              clusterName: (_n == null ? undefined : _n.name) || "Cluster",
              preferredSite: {
                name: pi,
                location: ts,
                hostCount: $d,
                hosts: (_n == null ? undefined : _n.hosts) || [],
              },
              secondarySite: {
                name: Xl,
                location: Sd,
                hostCount: E1,
                hosts: (_n == null ? undefined : _n.hosts) || [],
              },
              witness: Qr,
              latency: Ut.networkLatency,
            },
          });
          an.set(wt, {
            partition: 0,
            layoutOptions: {
              "elk.algorithm": "box",
              "elk.aspectRatio": "100",
              "elk.padding": `[top=${J3 + 40},left=30,bottom=25,right=30]`,
              "elk.nodeSize.constraints": "MINIMUM_SIZE",
              "elk.nodeSize.minimum": `(${dt}.0, ${J3 + 35 + Lp + 25}.0)`,
            },
          });
        } else if (bn) {
          Ue.push({
            id: wt,
            type: "container",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: `${(_n == null ? undefined : _n.name) || "Cluster"} (${(_n == null ? undefined : _n.hostCount) || 4} hosts)`,
              type: "cluster",
              subtitle: `${(_n == null ? undefined : _n.hostCount) || 4} hosts`,
            },
          });
          an.set(wt, {
            partition: 0,
            layoutOptions: {
              "elk.algorithm": "box",
              "elk.aspectRatio": "100",
              "elk.padding": "[top=45,left=30,bottom=25,right=30]",
              "elk.nodeSize.constraints": "MINIMUM_SIZE",
              "elk.nodeSize.minimum": `(${kn}.0, 170.0)`,
            },
          });
        } else {
          Ue.push({
            id: wt,
            type: "container",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: `${_n.name} (${_n.hostCount} hosts)`,
              type: "cluster",
              subtitle: `${_n.hostCount} hosts`,
            },
          });
          an.set(wt, {
            partition: 0,
            layoutOptions: {
              "elk.nodeSize.constraints": "MINIMUM_SIZE",
              "elk.nodeSize.minimum": `(${nw}.0, 170.0)`,
            },
          });
        }
        if (bn) {
          he.forEach((Ut) => {
            Ue.push({
              id: Ut.id,
              type: "vcfComponent",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: Ut.label,
                type: Ut.type,
                instanceCount: Ut.instanceCount,
                formFactor: Ut.formFactor,
                resources: Ut.spec
                  ? {
                      vcpu: Ut.spec.vcpu,
                      memoryGB: Ut.spec.memoryGB,
                      storageGB: Ut.spec.storageGB,
                    }
                  : undefined,
                status: "pending",
              },
            });
            k.set(Ut.id, wt);
            an.set(Ut.id, {
              width: N4,
              height: Lp,
              partition: 0,
            });
            gn.push({
              id: `${wt}-${Ut.id}`,
              source: wt,
              target: Ut.id,
              type: "animated",
              data: {
                animated: true,
              },
            });
          });
        }
        k.set(wt, Cn);
        gn.push({
          id: `${Cn}-${wt}`,
          source: Cn,
          target: wt,
          type: "animated",
          data: {
            animated: true,
          },
        });
      });
      if (Jn && Ot) {
        const _n = Ot;
        const ln = _n.controlPlaneResources;
        const wt =
          ((Sr = (Fr = Ce == null ? undefined : Ce.availabilityZones) == null ? undefined : Fr.zones) == null
            ? undefined
            : Sr.filter((Dn) => Dn.type !== "witness")) || [];
        Ne.clusters.slice(0, 3).forEach((Dn, Be) => {
          var Pe;
          const mn = `wd-supervisor-cp-z${Be}-${Ne.id}`;
          const at = ((Pe = wt[Be]) == null ? undefined : Pe.name) || `Zone ${Be + 1}`;
          const Nt = `wd-cluster-${Ne.id}-${Dn.id}`;
          Ue.push({
            id: mn,
            type: "vcfComponent",
            position: {
              x: 0,
              y: 0,
            },
            data: {
              label: `Supervisor CP ${Be + 1}`,
              type: "supervisor-control-plane",
              instanceCount: 1,
              formFactor: ln.size,
              resources: {
                vcpu: ln.vcpuPerNode,
                memoryGB: ln.memoryGBPerNode,
                storageGB: ln.storageGBPerNode,
              },
              status: "pending",
              subtitle: at,
            },
          });
          k.set(mn, Nt);
          an.set(mn, {
            width: N4,
            height: Lp,
            partition: 0,
          });
          gn.push({
            id: `${Nt}-${mn}`,
            source: Nt,
            target: mn,
            type: "animated",
            data: {
              animated: true,
            },
          });
        });
        const bn = `wd-supervisor-label-${Ne.id}`;
        Ue.push({
          id: bn,
          type: "vcfComponent",
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: "vSphere Supervisor (Multi-Zone)",
            type: "supervisor-control-plane",
            instanceCount: _n.controlPlaneNodes,
            formFactor: `${_n.controlPlaneNodes} CP VMs across ${Math.min(Ne.clusters.length, 3)} zones`,
            resources: {
              vcpu: ln.vcpuPerNode * _n.controlPlaneNodes,
              memoryGB: ln.memoryGBPerNode * _n.controlPlaneNodes,
              storageGB: ln.storageGBPerNode * _n.controlPlaneNodes,
            },
            status: "pending",
          },
        });
        k.set(bn, Cn);
        an.set(bn, {
          width: N4 + 60,
          height: Lp,
          partition: 0,
        });
        Ne.clusters.slice(0, 3).forEach((Dn, Be) => {
          const mn = `wd-supervisor-cp-z${Be}-${Ne.id}`;
          gn.push({
            id: `${bn}-${mn}`,
            source: bn,
            target: mn,
            type: "animated",
            style: {
              stroke: "#a855f6",
              strokeDasharray: "6 3",
            },
            data: {
              label: `Zone ${Be + 1}`,
              animated: true,
            },
          });
        });
      }
      if (Ne.vmRequirements) {
        const _n = qU(Ne.vmRequirements.nsxManagers, re.version);
        const ln = _n ? `wd-vcenter-${Ne.id}` : `wd-nsx-manager-${Ne.id}`;
        gn.push({
          id: `${Rn}-${ln}`,
          source: Rn,
          sourceHandle: "right",
          target: ln,
          targetHandle: "left",
          type: "animated",
          style: {
            stroke: "#10b981",
            strokeDasharray: "10 5",
          },
          data: {
            label: _n ? "Shared NSX" : "NSX Federation",
            animated: true,
          },
        });
      }
      {
        const _n = Ne.storageModel ?? "hci";
        if (_n !== "disaggregated") {
          Ne.clusters.forEach((ln, wt) => {
            const bn = wt === 0;
            const Dn = bn ? kn : nw;
            const Be = wt === 0 ? `wd-storage-${Ne.id}` : `wd-storage-${Ne.id}-${ln.id}`;
            const mn = WU(ln, Ne.storageType);
            const at = dE(mn);
            Ue.push({
              id: Be,
              type: "container",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: at.label,
                type: "storage",
                subtitle: `${mn.capacityTB} TB`,
              },
            });
            k.set(Be, Cn);
            an.set(Be, {
              width: Dn,
              height: aE,
              partition: 1,
            });
            Ze.set(Be, `wd-cluster-${Ne.id}-${ln.id}`);
            if (bn) {
              he.forEach((Pe) => {
                gn.push({
                  id: `${Pe.id}-${Be}`,
                  source: Pe.id,
                  target: Be,
                  type: "animated",
                  data: {
                    animated: true,
                  },
                });
              });
            }
            const Nt = `wd-cluster-${Ne.id}-${ln.id}`;
            gn.push({
              id: `${Nt}-${Be}`,
              source: Nt,
              target: Be,
              type: "straight",
              style: {
                stroke: at.color,
                strokeWidth: 1,
                strokeDasharray: "4 4",
              },
            });
            if (ln.additionalStorage && ln.additionalStorage.length > 0) {
              ln.additionalStorage.forEach((Pe, En) => {
                const Sn = dE(Pe);
                const Ut = `wd-add-storage-${Ne.id}-${ln.id}-${En}`;
                Ue.push({
                  id: Ut,
                  type: "container",
                  position: {
                    x: 0,
                    y: 0,
                  },
                  data: {
                    label: Sn.label,
                    type: "storage",
                    subtitle: `${Pe.capacityTB} TB`,
                  },
                });
                k.set(Ut, Cn);
                an.set(Ut, {
                  width: Dn,
                  height: aE,
                  partition: 1,
                });
                Ze.set(Ut, `wd-cluster-${Ne.id}-${ln.id}`);
                gn.push({
                  id: `${Nt}-${Ut}`,
                  source: Nt,
                  target: Ut,
                  type: "straight",
                  style: {
                    stroke: Sn.color,
                    strokeWidth: 1,
                    strokeDasharray: "4 4",
                  },
                });
              });
            }
          });
        }
        if (_n !== "hci" && (Gt = Ne.storageClusters) != null && Gt.length) {
          const ln = "#a855f7";
          Ne.storageClusters.forEach((wt) => {
            const bn = `wd-sc-cluster-${Ne.id}-${wt.id}`;
            const Dn = `wd-sc-storage-${Ne.id}-${wt.id}`;
            const Be = dE(wt.storageType);
            Ue.push({
              id: bn,
              type: "container",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: `${wt.name} (${wt.hostCount} hosts)`,
                type: "cluster",
                subtitle: `${wt.hostCount} hosts · Storage`,
              },
            });
            k.set(bn, Cn);
            an.set(bn, {
              partition: 0,
              layoutOptions: {
                "elk.nodeSize.constraints": "MINIMUM_SIZE",
                "elk.nodeSize.minimum": `(${nw}.0, 170.0)`,
              },
            });
            gn.push({
              id: `${Cn}-${bn}`,
              source: Cn,
              target: bn,
              type: "animated",
              data: {
                animated: true,
              },
            });
            Ue.push({
              id: Dn,
              type: "container",
              position: {
                x: 0,
                y: 0,
              },
              data: {
                label: `${Be.label} (HCI Mesh)`,
                type: "storage",
                subtitle: `${wt.storageType.capacityTB} TB`,
              },
            });
            k.set(Dn, Cn);
            an.set(Dn, {
              width: nw,
              height: aE,
              partition: 1,
            });
            Ze.set(Dn, bn);
            gn.push({
              id: `${bn}-${Dn}`,
              source: bn,
              target: Dn,
              type: "straight",
              style: {
                stroke: Be.color,
                strokeWidth: 1,
                strokeDasharray: "4 4",
              },
            });
            if (_n === "mixed") {
              Ne.clusters.forEach((mn, at) => {
                const Nt = at === 0 ? `wd-storage-${Ne.id}` : `wd-storage-${Ne.id}-${mn.id}`;
                gn.push({
                  id: `${Dn}-${Nt}`,
                  source: Dn,
                  target: Nt,
                  type: "straight",
                  label: "HCI Mesh",
                  style: {
                    stroke: ln,
                    strokeWidth: 2,
                    strokeDasharray: "6 3",
                  },
                });
              });
            } else {
              Ne.clusters.forEach((mn) => {
                const at = `wd-cluster-${Ne.id}-${mn.id}`;
                gn.push({
                  id: `${at}-${Dn}`,
                  source: at,
                  target: Dn,
                  type: "straight",
                  label: "HCI Mesh",
                  style: {
                    stroke: ln,
                    strokeWidth: 2,
                    strokeDasharray: "6 3",
                  },
                });
              });
            }
          });
        }
      }
      const Pn = Ne.networkConfig || re.networkConfig;
      const st = `wd-vcenter-${Ne.id}`;
      const ii = `wd-nsx-manager-${Ne.id}`;
      const Bi = `wd-storage-${Ne.id}`;
      const Qi = [];
      Qi.push({
        key: "wd-management",
        name: "Management",
        vlanId: Pn.management.vlanId,
        subnet: Pn.management.subnet,
        color: "#3b82f6",
        connectedComponents: qU((ir = Ne.vmRequirements) == null ? undefined : ir.nsxManagers, re.version)
          ? [st]
          : [st, ii],
      });
      Qi.push({
        key: "wd-vmotion",
        name: "vMotion",
        vlanId: Pn.vmotion.vlanId,
        subnet: Pn.vmotion.subnet,
        color: "#ef4444",
        connectedComponents: [],
      });
      const gi = Ne.clusters.some((_n) => {
        const ln = WU(_n, Ne.storageType).type;
        return ln === "vsan-esa" || ln === "vsan-osa";
      });
      const $t = Ne.clusters.some((_n) => WU(_n, Ne.storageType).type === "nfs");
      if (gi) {
        Qi.push({
          key: "wd-vsan",
          name: "vSAN",
          vlanId: Pn.vsan.vlanId,
          subnet: Pn.vsan.subnet,
          color: "#f97316",
          connectedComponents: [Bi],
        });
      }
      if ($t) {
        Qi.push({
          key: "wd-nfs",
          name: "NFS Storage",
          vlanId: Pn.vsan.vlanId + 100,
          color: "#a855f7",
          connectedComponents: [Bi],
        });
      }
      Qi.push({
        key: "wd-nsx-overlay",
        name: "NSX Overlay TEP",
        vlanId: Pn.nsxOverlay.vlanId,
        subnet: Pn.nsxOverlay.subnet,
        color: "#10b981",
        connectedComponents: qU(($r = Ne.vmRequirements) == null ? undefined : $r.nsxManagers, re.version) ? [] : [ii],
      });
      const N = Pn.vmNetworks || [];
      if (N.length > 0) {
        N.filter((_n) => !_n.domainScope || _n.domainScope === "all" || _n.domainScope === "workload").forEach(
          (_n, ln) => {
            Qi.push({
              key: `wd-vmnet-${ln}`,
              name: _n.name || `VM Network ${ln + 1}`,
              vlanId: _n.vlanId,
              subnet: _n.subnet || undefined,
              color: "#06b6d4",
              connectedComponents: [st],
            });
          },
        );
      }
      Tt.push({
        domainId: Cn,
        networkDefs: Qi,
      });
    });
    return {
      nodes: Ue,
      edges: gn,
      hierarchy: k,
      hints: an,
      wdPostData: Tt,
      wdPartitionCount: re.workloadDomains.length,
      storageToCluster: Ze,
    };
  }, [re, Ce, In, dn]);
}
function iLn(re, Ce, In, dn) {
  return Vr.useMemo(() => {
    var an;
    const Ue = [];
    [
      {
        key: "management",
        name: "Management",
        config: re.networkConfig.management,
        color: "#3b82f6",
        connectedComponents: In,
      },
      {
        key: "vmotion",
        name: "vMotion",
        config: re.networkConfig.vmotion,
        color: "#ef4444",
        connectedComponents: [],
      },
      {
        key: "vsan",
        name: "vSAN",
        config: re.networkConfig.vsan,
        color: "#f97316",
        connectedComponents: ["mgmt-vsan"],
      },
      {
        key: "nsxOverlay",
        name: "NSX Overlay TEP",
        config: re.networkConfig.nsxOverlay,
        color: "#10b981",
        connectedComponents: ["mgmt-nsx-manager", "mgmt-nsx-edge"],
      },
      ...(re.networkConfig.nfs
        ? [
            {
              key: "nfs",
              name: "NFS",
              config: re.networkConfig.nfs,
              color: "#8b5cf6",
              connectedComponents: ["mgmt-vsan"],
            },
          ]
        : []),
    ].forEach((Ze) => {
      if (Ze.config && Ze.config.vlanId) {
        Ue.push({
          key: Ze.key,
          name: Ze.name,
          vlanId: Ze.config.vlanId,
          subnet: Ze.config.subnet || undefined,
          color: Ze.color,
          connectedComponents: Ze.connectedComponents,
        });
      }
    });
    const k = (an = Ce == null ? undefined : Ce.multiRackNetwork) == null ? undefined : an.vxlanConfig;
    if (k != null && k.enabled) {
      Ue.push({
        key: "vxlan-overlay",
        name: `VXLAN Overlay (VNI ${k.vni || "TBD"})`,
        vlanId: 0,
        color: "#8b5cf6",
        connectedComponents: ["mgmt-nsx-manager", "mgmt-nsx-edge"],
      });
    }
    if (re.networkConfig.vmNetworks && re.networkConfig.vmNetworks.length > 0) {
      re.networkConfig.vmNetworks
        .filter((Ze) => !Ze.domainScope || Ze.domainScope === "all" || Ze.domainScope === "management")
        .forEach((Ze, Tt) => {
          Ue.push({
            key: `vmnet-${Tt}`,
            name: Ze.name || `VM Network ${Tt + 1}`,
            vlanId: Ze.vlanId,
            subnet: Ze.subnet || undefined,
            color: "#06b6d4",
            connectedComponents: dn
              .filter((it) => it.type === "vcf-operations" || it.type === "vcf-automation")
              .map((it) => it.id),
          });
        });
    }
    return Ue;
  }, [re, Ce, In, dn]);
}
function rLn(re, Ce, In) {
  const [dn, Ue] = Vr.useTransition();
  Vr.useEffect(() => {
    if (re.rawNodes.length === 0) {
      Ue(() => {
        Ce([]);
        In([]);
      });
      return;
    }
    const gn = re.rawEdges.filter((k) => {
      const an = re.hierarchy.get(k.source) ?? "__root__";
      const Ze = re.hierarchy.get(k.target) ?? "__root__";
      return an === Ze;
    });
    re.wdPostData.forEach(({ domainId: k }) => {
      gn.push({
        id: `elk-order-${k}`,
        source: re.mgmtDomainId,
        target: k,
        type: "animated",
      });
    });
    for (let k = 1; k < re.wdPostData.length; k++) {
      gn.push({
        id: `elk-order-wd-chain-${k}`,
        source: re.wdPostData[k - 1].domainId,
        target: re.wdPostData[k].domainId,
        type: "animated",
      });
    }
    Jbe(re.rawNodes, gn, re.hierarchy, re.hints, {
      direction: "DOWN",
      nodeSpacing: 30,
      layerSpacing: 20,
    }).then(({ nodes: k, positions: an }) => {
      var Jn;
      const Ze = [...k];
      const Tt = (Tn) => {
        const rt = [];
        const kn = [Tn];
        while (kn.length > 0) {
          const Cn = kn.pop();
          for (const [Pn, st] of re.hierarchy.entries()) {
            if (st === Cn) {
              rt.push(Pn);
              kn.push(Pn);
            }
          }
        }
        return rt;
      };
      const it = [re.mgmtDomainId, ...re.wdPostData.map((Tn) => Tn.domainId)];
      const hi = DP;
      const Rn = 50;
      const Ne = 30;
      const yt = 20;
      const he = 15;
      for (const Tn of it) {
        const rt = an.get(Tn);
        if (!rt) {
          continue;
        }
        const kn = [];
        const Cn = [];
        for (const [$t, N] of re.hierarchy.entries()) {
          if (N !== Tn) {
            continue;
          }
          const Yi = Ze.find((Hr) => Hr.id === $t);
          if (!Yi) {
            continue;
          }
          const uc = Yi.data;
          if (uc.type === "storage") {
            Cn.push($t);
          } else if (uc.type === "cluster" || Yi.type === "stretchedCluster") {
            kn.push($t);
          }
        }
        if (kn.length === 0) {
          continue;
        }
        const Pn = kn.toSorted(($t, N) => {
          const Yi = an.get($t);
          const uc = an.get(N);
          return ((Yi == null ? undefined : Yi.x) ?? 0) - ((uc == null ? undefined : uc.x) ?? 0);
        });
        const st = rt.y + Rn;
        let ii = rt.x + hi;
        for (const $t of Pn) {
          const N = an.get($t);
          if (!N) {
            continue;
          }
          const Yi = ii - N.x;
          const uc = st - N.y;
          an.set($t, {
            ...N,
            x: ii,
            y: st,
          });
          for (let or = 0; or < Ze.length; or++) {
            if (Ze[or].id === $t) {
              Ze[or] = {
                ...Ze[or],
                position: {
                  x: ii,
                  y: st,
                },
              };
              break;
            }
          }
          const Hr = Tt($t);
          for (const or of Hr) {
            const Fr = an.get(or);
            if (!Fr) {
              continue;
            }
            const Sr = Fr.x + Yi;
            const Gt = Fr.y + uc;
            an.set(or, {
              ...Fr,
              x: Sr,
              y: Gt,
            });
            for (let ir = 0; ir < Ze.length; ir++) {
              if (Ze[ir].id === or) {
                Ze[ir] = {
                  ...Ze[ir],
                  position: {
                    x: Sr,
                    y: Gt,
                  },
                };
                break;
              }
            }
          }
          ii += N.width + yt;
        }
        const Bi = Math.max(
          ...Pn.map(($t) => {
            var N;
            return ((N = an.get($t)) == null ? undefined : N.height) ?? 0;
          }),
        );
        const Qi = st + Bi + he;
        const gi = new Map();
        for (const $t of Cn) {
          const N = an.get($t);
          if (!N) {
            continue;
          }
          const Yi = re.storageToCluster.get($t) ?? "__none__";
          const uc = Yi !== "__none__" ? an.get(Yi) : null;
          const Hr = uc ? uc.x : rt.x + hi;
          const or = uc ? uc.width : N.width;
          const Fr = gi.get(Yi) ?? 0;
          const Sr = Qi + Fr;
          gi.set(Yi, Fr + N.height + 4);
          an.set($t, {
            ...N,
            x: Hr,
            y: Sr,
            width: or,
          });
          for (let Gt = 0; Gt < Ze.length; Gt++) {
            if (Ze[Gt].id === $t) {
              Ze[Gt] = {
                ...Ze[Gt],
                position: {
                  x: Hr,
                  y: Sr,
                },
                style: {
                  ...Ze[Gt].style,
                  width: or,
                },
              };
              break;
            }
          }
        }
      }
      for (const Tn of it) {
        const rt = Tt(Tn);
        if (rt.length === 0) {
          continue;
        }
        let kn = Infinity;
        let Cn = Infinity;
        let Pn = -Infinity;
        let st = -Infinity;
        for (const $t of rt) {
          const N = an.get($t);
          if (N) {
            kn = Math.min(kn, N.x);
            Cn = Math.min(Cn, N.y);
            Pn = Math.max(Pn, N.x + N.width);
            st = Math.max(st, N.y + N.height);
          }
        }
        if (kn === Infinity) {
          continue;
        }
        const ii = kn - hi;
        const Bi = Cn - Rn;
        const Qi = Pn - kn + hi * 2;
        const gi = st - Cn + Rn + Ne;
        an.set(Tn, {
          x: ii,
          y: Bi,
          width: Qi,
          height: gi,
        });
        for (let $t = 0; $t < Ze.length; $t++) {
          if (Ze[$t].id === Tn) {
            Ze[$t] = {
              ...Ze[$t],
              position: {
                x: ii,
                y: Bi,
              },
              style: {
                ...Ze[$t].style,
                width: Qi,
                height: gi,
              },
            };
            break;
          }
        }
      }
      {
        const Tn = ["fleet-manager", ...it];
        let rt = Infinity;
        let kn = 0;
        for (const Cn of Tn) {
          const Pn = an.get(Cn);
          if (Pn) {
            rt = Math.min(rt, Pn.x);
            kn = Math.max(kn, Pn.width);
          }
        }
        if (rt !== Infinity && kn > 0) {
          const Cn = new Map();
          for (const Pn of Tn) {
            const st = an.get(Pn);
            if (st) {
              Cn.set(Pn, {
                x: st.x,
              });
            }
          }
          for (const Pn of Tn) {
            const st = an.get(Pn);
            if (st) {
              an.set(Pn, {
                ...st,
                x: rt,
                width: kn,
              });
              for (let ii = 0; ii < Ze.length; ii++) {
                if (Ze[ii].id === Pn) {
                  Ze[ii] = {
                    ...Ze[ii],
                    position: {
                      x: rt,
                      y: Ze[ii].position.y,
                    },
                    style: {
                      ...Ze[ii].style,
                      width: kn,
                    },
                  };
                  break;
                }
              }
            }
          }
          for (const Pn of Tn) {
            const st = (Jn = Cn.get(Pn)) == null ? undefined : Jn.x;
            if (st === undefined) {
              continue;
            }
            const ii = rt - st;
            if (!(Math.abs(ii) < 0.5)) {
              for (const [Bi, Qi] of re.hierarchy.entries()) {
                if (Qi !== Pn) {
                  continue;
                }
                const gi = an.get(Bi);
                if (!gi) {
                  continue;
                }
                const $t = gi.x + ii;
                an.set(Bi, {
                  ...gi,
                  x: $t,
                });
                for (let Yi = 0; Yi < Ze.length; Yi++) {
                  if (Ze[Yi].id === Bi) {
                    Ze[Yi] = {
                      ...Ze[Yi],
                      position: {
                        x: $t,
                        y: Ze[Yi].position.y,
                      },
                    };
                    break;
                  }
                }
                const N = Tt(Bi);
                for (const Yi of N) {
                  const uc = an.get(Yi);
                  if (!uc) {
                    continue;
                  }
                  const Hr = uc.x + ii;
                  an.set(Yi, {
                    ...uc,
                    x: Hr,
                  });
                  for (let or = 0; or < Ze.length; or++) {
                    if (Ze[or].id === Yi) {
                      Ze[or] = {
                        ...Ze[or],
                        position: {
                          x: Hr,
                          y: Ze[or].position.y,
                        },
                      };
                      break;
                    }
                  }
                }
              }
            }
          }
        }
      }
      const Ot = an.get(re.mgmtDomainId);
      if (Ot && re.mgmtNetworkDefs.length > 0) {
        const Tn = Ot.y + Ot.height + 15;
        let rt = 0;
        for (const kn of re.rawNodes) {
          if (kn.type === "vcfComponent") {
            const Cn = an.get(kn.id);
            if (Cn) {
              rt = Math.max(rt, Cn.y + Lp);
            }
          }
        }
        re.mgmtNetworkDefs.forEach((kn, Cn) => {
          const Pn = Tn + Cn * zU;
          const st = [];
          kn.connectedComponents.forEach((Bi) => {
            const Qi = an.get(Bi);
            if (Qi) {
              st.push(Qi.x - Ot.x);
            }
          });
          const ii = rt > 0 ? Pn - rt : 0;
          Ze.push({
            id: `network-${kn.key}`,
            type: "networkLine",
            position: {
              x: Ot.x,
              y: Pn,
            },
            style: {
              width: Ot.width,
              height: 20,
            },
            data: {
              vlanId: kn.vlanId,
              name: kn.name,
              subnet: kn.subnet,
              color: kn.color,
              dropLinePositions: st,
              dropLineHeight: ii,
            },
          });
        });
      }
      if (Ot && re.mgmtNetworkDefs.length > 0 && re.wdPostData.length > 0) {
        const Tn = Ot.y + Ot.height + 15 + re.mgmtNetworkDefs.length * zU + 15;
        const rt = new Set();
        re.wdPostData.forEach(({ domainId: Cn }) => {
          rt.add(Cn);
          for (const [Pn, st] of re.hierarchy.entries()) {
            if (st === Cn) {
              rt.add(Pn);
            }
          }
        });
        for (const [Cn, Pn] of re.hierarchy.entries()) {
          if (rt.has(Pn)) {
            rt.add(Cn);
          }
        }
        let kn = Infinity;
        for (const Cn of rt) {
          const Pn = an.get(Cn);
          if (Pn) {
            kn = Math.min(kn, Pn.y);
          }
        }
        if (kn < Tn && kn !== Infinity) {
          const Cn = Tn - kn;
          for (let Pn = 0; Pn < Ze.length; Pn++) {
            if (rt.has(Ze[Pn].id)) {
              Ze[Pn] = {
                ...Ze[Pn],
                position: {
                  x: Ze[Pn].position.x,
                  y: Ze[Pn].position.y + Cn,
                },
              };
              const st = an.get(Ze[Pn].id);
              if (st) {
                an.set(Ze[Pn].id, {
                  ...st,
                  y: st.y + Cn,
                });
              }
            }
          }
        }
      }
      for (let Tn = 0; Tn < re.wdPostData.length; Tn++) {
        const { domainId: rt, networkDefs: kn } = re.wdPostData[Tn];
        const Cn = an.get(rt);
        if (!Cn || kn.length === 0) {
          continue;
        }
        const Pn = Cn.y + Cn.height + 10;
        let st = 0;
        for (const ii of kn) {
          for (const Bi of ii.connectedComponents) {
            const Qi = an.get(Bi);
            if (Qi) {
              st = Math.max(st, Qi.y + Lp);
            }
          }
        }
        kn.forEach((ii, Bi) => {
          const Qi = Pn + Bi * zU;
          const gi = [];
          ii.connectedComponents.forEach((N) => {
            const Yi = an.get(N);
            if (Yi) {
              gi.push(Yi.x - Cn.x);
            }
          });
          const $t = st > 0 ? Qi - st : 0;
          Ze.push({
            id: `${rt}-network-${ii.key}`,
            type: "networkLine",
            position: {
              x: Cn.x,
              y: Qi,
            },
            style: {
              width: Cn.width,
              height: 20,
            },
            data: {
              vlanId: ii.vlanId,
              name: ii.name,
              subnet: ii.subnet,
              color: ii.color,
              dropLinePositions: gi,
              dropLineHeight: $t,
            },
          });
        });
        if (Tn < re.wdPostData.length - 1) {
          const ii = Pn + kn.length * zU + 15;
          const Bi = new Set();
          for (let gi = Tn + 1; gi < re.wdPostData.length; gi++) {
            const $t = re.wdPostData[gi].domainId;
            Bi.add($t);
            for (const [N, Yi] of re.hierarchy.entries()) {
              if (Yi === $t) {
                Bi.add(N);
              }
            }
          }
          for (const [gi, $t] of re.hierarchy.entries()) {
            if (Bi.has($t)) {
              Bi.add(gi);
            }
          }
          let Qi = Infinity;
          for (const gi of Bi) {
            const $t = an.get(gi);
            if ($t) {
              Qi = Math.min(Qi, $t.y);
            }
          }
          if (Qi < ii && Qi !== Infinity) {
            const gi = ii - Qi;
            for (let $t = 0; $t < Ze.length; $t++) {
              if (Bi.has(Ze[$t].id)) {
                Ze[$t] = {
                  ...Ze[$t],
                  position: {
                    x: Ze[$t].position.x,
                    y: Ze[$t].position.y + gi,
                  },
                };
                const N = an.get(Ze[$t].id);
                if (N) {
                  an.set(Ze[$t].id, {
                    ...N,
                    y: N.y + gi,
                  });
                }
              }
            }
          }
        }
      }
      Ue(() => {
        Ce(Ze);
        In(re.rawEdges);
      });
    });
  }, [re, Ce, In]);
  return {
    isPending: dn,
  };
}
const cLn = {
  vcfComponent: Fbe,
  container: Bbe,
  networkLine: Ffn,
  stretchedCluster: VDn,
  availabilityZone: YDn,
};
const uLn = {
  animated: Rbe,
  straight: DNn,
};
const sLn = {
  padding: 0.15,
};
const oLn = {
  type: "animated",
  style: {
    stroke: "#94a3b8",
    strokeWidth: 2,
  },
};
const fLn = `
  @keyframes dashdraw {
    from { stroke-dashoffset: 10; }
    to { stroke-dashoffset: 0; }
  }
`;
function _Component7({
  design: re,
  enterpriseConfig: Ce,
  onNodeClick: In,
  onInstanceClick: dn,
  viewMode: Ue = "instance",
  isFirstInstance: gn = true,
  onComputeClick: k,
  onStorageClick: an,
  onNetworkClick: Ze,
  onNodesEdgesReady: Tt,
}) {
  var gi;
  var $t;
  var N;
  var Yi;
  var uc;
  const it =
    ((gi = re.fleetConfig) == null ? undefined : gi.enabled) &&
    ((N = ($t = re.fleetConfig) == null ? undefined : $t.fleetManager) == null ? undefined : N.enabled);
  const { fitView: hi } = Ofn();
  const Rn = eLn(re, Ce, gn);
  const Ne = nLn(re, Rn.clusterWidths, Rn.mgmtDomainId);
  const yt = tLn(re, Ce, Rn.nextRootPartition, Rn.nextStepNumber);
  const he = iLn(re, Ce, Rn.managementComponentIds, Rn.managementComponents);
  const Ot = Vr.useMemo(() => {
    var ir;
    var $r;
    if (($r = (ir = re.managementDomain) == null ? undefined : ir.clusters) == null || !$r.length) {
      return ZDn();
    }
    const Hr = [...Rn.nodes, ...Ne.nodes, ...yt.nodes];
    const or = [...Rn.edges, ...Ne.edges, ...yt.edges];
    const Fr = new Map();
    for (const [_n, ln] of Rn.hierarchy) {
      Fr.set(_n, ln);
    }
    for (const [_n, ln] of Ne.hierarchy) {
      Fr.set(_n, ln);
    }
    for (const [_n, ln] of yt.hierarchy) {
      Fr.set(_n, ln);
    }
    const Sr = new Map(Rn.hints);
    for (const [_n, ln] of Ne.hints) {
      Sr.set(_n, ln);
    }
    for (const [_n, ln] of yt.hints) {
      Sr.set(_n, ln);
    }
    const Gt = new Map();
    for (const [_n, ln] of Ne.storageToCluster) {
      Gt.set(_n, ln);
    }
    for (const [_n, ln] of yt.storageToCluster) {
      Gt.set(_n, ln);
    }
    return {
      rawNodes: Hr,
      rawEdges: or,
      hierarchy: Fr,
      hints: Sr,
      mgmtNetworkDefs: he,
      wdPostData: yt.wdPostData,
      mgmtDomainId: Rn.mgmtDomainId,
      storageToCluster: Gt,
    };
  }, [
    Rn,
    Ne,
    yt,
    he,
    (uc = (Yi = re.managementDomain) == null ? undefined : Yi.clusters) == null ? undefined : uc.length,
  ]);
  const [Jn, Tn, rt] = Cbe([]);
  const { locked: kn, toggle: Cn } = Obe();
  const [Pn, st, ii] = Abe([]);
  const { isPending: Bi } = rLn(Ot, Tn, st);
  Vr.useEffect(() => {
    if (Tt && Ue === "instance") {
      Tt(Jn, Pn);
    }
  }, [Jn, Pn, Tt, Ue]);
  Vr.useEffect(() => {
    const Hr = setTimeout(() => {
      hi({
        padding: 0.2,
        duration: 300,
      });
    }, 100);
    return () => clearTimeout(Hr);
  }, [Jn.length, Pn.length, hi]);
  const Qi = Vr.useCallback(
    (Hr, or) => {
      if (In) {
        const Fr = or.data;
        const Sr = or.data;
        const Gt = Fr.type || Sr.type;
        if (Gt) {
          In(or.id, Gt);
        }
      }
    },
    [In],
  );
  if (Ue === "infrastructure") {
    return <KDn design={re} enterpriseConfig={Ce} onNodesEdgesReady={Tt} />;
  } else if (Ue === "nsx") {
    return <HDn design={re} enterpriseConfig={Ce} onNodesEdgesReady={Tt} />;
  } else if (Ue === "fleet" && it) {
    return <NDn design={re} onInstanceClick={dn} onComputeClick={k} onStorageClick={an} onNetworkClick={Ze} />;
  } else {
    return (
      <div className="w-full h-full relative">
        <style>{fLn}</style>
        {Bi && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/5 pointer-events-none">
            <span className="text-xs text-blueprint-text-dim/70 animate-pulse">Calculating layout...</span>
          </div>
        )}
        <Mbe
          nodes={Jn}
          edges={Pn}
          onNodesChange={rt}
          onEdgesChange={ii}
          onNodeClick={Qi}
          nodeTypes={cLn}
          edgeTypes={uLn}
          fitView={true}
          fitViewOptions={sLn}
          minZoom={0.3}
          nodesDraggable={!kn}
          nodesConnectable={false}
          defaultEdgeOptions={oLn}
        >
          <Ibe variant={Tbe.Dots} gap={20} size={1} color="#e2e8f0" />
          <Nbe />
          <Sbe showInteractive={false}>
            <Pbe locked={kn} onToggle={Cn} />
          </Sbe>
          <div className="absolute bottom-36 left-4 z-10">
            <button
              onClick={() =>
                hi({
                  padding: 0.2,
                  duration: 300,
                })
              }
              className="bg-blueprint-bg-card/95 backdrop-blur-sm border border-blueprint-border rounded-sm shadow-card px-3 py-2 text-sm font-medium text-blueprint-cyan hover:bg-blueprint-bg-hover hover:border-blueprint-cyan transition-all flex items-center gap-2"
              title="Fit view to show all components"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
                />
              </svg>
              Fit View
            </button>
          </div>
          <$be
            nodeColor={(Hr) => {
              switch (Hr.data.type) {
                case "private-cloud":
                  return "#64748b";
                case "fleet":
                case "fleet-container":
                  return "#06b6d4";
                case "vcf-instance":
                  return "#0ea5e9";
                case "management-domain":
                  return "#3b82f6";
                case "cluster":
                  return "#6366f1";
                case "storage":
                  return "#a855f7";
                case "network-segment":
                  return "#f59e0b";
                case "workload-domain":
                  return "#14b8a6";
                case "vcenter":
                  return "#6366f1";
                case "nsx-manager":
                  return "#22c55e";
                case "nsx-edge":
                  return "#10b981";
                case "vsan":
                  return "#a855f7";
                case "vcf-automation":
                  return "#a855f7";
                case "vcf-operations":
                  return "#f97316";
                case "fleet-manager":
                  return "#06b6d4";
                default:
                  return "#94a3b8";
              }
            }}
            maskColor="rgba(0, 0, 0, 0.1)"
          />
        </Mbe>
      </div>
    );
  }
}
function _Component10(re) {
  return (
    <NNn>
      <_Component7 {...re} />
    </NNn>
  );
}
const jbe = {
  base: "#22d3ee",
  "stretched-witness": "#f59e0b",
  "multi-site": "#8b5cf6",
  replication: "#10b981",
  "brownfield-import": "#94a3b8",
  hcx: "#ec4899",
  internal: "#64748b",
};
const aLn = {
  instance: {
    fill: "#0ea5e9",
    stroke: "#38bdf8",
  },
  az: {
    fill: "#1e40af",
    stroke: "#3b82f6",
  },
  witness: {
    fill: "#6d28d9",
    stroke: "#a78bfa",
  },
  "peer-instance": {
    fill: "#0d9488",
    stroke: "#2dd4bf",
  },
  recovery: {
    fill: "#047857",
    stroke: "#34d399",
  },
  installer: {
    fill: "#475569",
    stroke: "#94a3b8",
  },
};
const dLn = {
  "l2-stretched": "L2",
  "l3-routed": "L3",
  mixed: "L2+L3",
  unspecified: "—",
};
const PP = 188;
const Ufn = 78;
const VU = 920;
const bLn = 480;
function wLn(re) {
  const Ce = new Map();
  const In = re.some((Ue) => Ue.id === "az1");
  const dn = re.filter((Ue) => Ue.kind === "peer-instance");
  for (const Ue of re) {
    switch (Ue.id) {
      case "witness":
        Ce.set(Ue.id, {
          x: VU / 2 - PP / 2,
          y: 24,
        });
        break;
      case "az1":
        Ce.set(Ue.id, {
          x: 90,
          y: 250,
        });
        break;
      case "az2":
        Ce.set(Ue.id, {
          x: 380,
          y: 250,
        });
        break;
      case "instance-primary":
        Ce.set(Ue.id, {
          x: 150,
          y: 210,
        });
        break;
      case "recovery":
        Ce.set(Ue.id, {
          x: VU - PP - 60,
          y: 340,
        });
        break;
      case "installer":
        Ce.set(Ue.id, {
          x: 40,
          y: 40,
        });
        break;
    }
  }
  dn.forEach((Ue, gn) => {
    Ce.set(Ue.id, {
      x: VU - PP - 60,
      y: (In ? 120 : 90) + gn * 108,
    });
  });
  return Ce;
}
function Pfn(re) {
  return {
    x: re.x + PP / 2,
    y: re.y + Ufn / 2,
  };
}
function _Component8({ site: re, pos: Ce }) {
  const In = aLn[re.kind];
  return (
    <g data-testid={`topo-site-${re.id}`} transform={`translate(${Ce.x}, ${Ce.y})`}>
      <rect width={PP} height={Ufn} rx={10} fill={In.fill} fillOpacity={0.18} stroke={In.stroke} strokeWidth={2} />
      <text x={12} y={26} fill="#f8fafc" fontSize={14} fontWeight={600}>
        {re.label.length > 22 ? `${re.label.slice(0, 21)}…` : re.label}
      </text>
      {re.sublabel && (
        <text x={12} y={46} fill="#cbd5e1" fontSize={11}>
          {re.sublabel.length > 26 ? `${re.sublabel.slice(0, 25)}…` : re.sublabel}
        </text>
      )}
      {typeof re.rackCount == "number" && (
        <text x={12} y={64} fill="#94a3b8" fontSize={10}>
          {re.rackCount} rack{re.rackCount === 1 ? "" : "s"}
        </text>
      )}
    </g>
  );
}
function _Component1({ design: re }) {
  var Ze;
  var Tt;
  const Ce = Vr.useMemo(() => lDn(re), [re]);
  const In = Vr.useMemo(() => wLn(Ce.sites), [Ce.sites]);
  const dn = Ce.flowGroups.filter((it) => it.active);
  const Ue =
    ((Ze = dn.find((it) => it.tag !== "base")) == null ? undefined : Ze.tag) ??
    ((Tt = dn[0]) == null ? undefined : Tt.tag) ??
    "base";
  const [gn, k] = Vr.useState(Ue);
  const an = Ce.flowGroups.find((it) => it.tag === gn) ?? Ce.flowGroups[0];
  return (
    <div className="w-full h-full overflow-auto p-6 bg-blueprint-bg" data-testid="network-topology-flow-view">
      <div className="mb-3">
        <h2 className="text-xl font-bold text-blueprint-white">Network Topology & Flows</h2>
        <p className="text-sm text-blueprint-text-dim">
          The shape of this design and the active traffic-flow groups. Click an edge or a flow chip to see its port
          rules. Transport types (L2/L3) are shown per Broadcom design docs — see references below. No security feature
          is auto-enabled by this tool.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-3" data-testid="flow-group-chips">
        {Ce.flowGroups.map((it) => {
          const hi = jbe[it.tag];
          const Rn = it.tag === gn;
          return (
            <button
              type="button"
              data-testid={`flow-group-${it.tag}`}
              disabled={!it.active}
              onClick={() => it.active && k(it.tag)}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border transition-colors ${it.active ? (Rn ? "border-blueprint-cyan bg-blueprint-cyan/15 text-blueprint-white" : "border-blueprint-border text-blueprint-text-secondary hover:text-blueprint-white") : "border-blueprint-border/40 text-blueprint-text-dim opacity-50 cursor-not-allowed"}`}
              key={it.tag}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor: hi,
                }}
              />
              {it.label}
              <span className="bp-mono opacity-80">{it.active ? it.ruleCount : "off"}</span>
            </button>
          );
        })}
      </div>
      <div className="border border-blueprint-border rounded-lg bg-blueprint-bg-card/40 mb-4">
        <svg viewBox={`0 0 ${VU} ${bLn}`} className="w-full h-auto" role="img" aria-label="Network topology diagram">
          {Ce.flowGroups.flatMap((it) =>
            it.edges.map((hi) => {
              const Rn = In.get(hi.from);
              const Ne = In.get(hi.to);
              if (!Rn || !Ne) {
                return null;
              }
              const yt = Pfn(Rn);
              const he = Pfn(Ne);
              const Ot = {
                x: (yt.x + he.x) / 2,
                y: (yt.y + he.y) / 2,
              };
              const Jn = jbe[it.tag];
              const Tn = it.tag === gn;
              return (
                <g
                  data-testid={`edge-${hi.from}-${hi.to}`}
                  onClick={() => k(it.tag)}
                  style={{
                    cursor: "pointer",
                  }}
                  key={`${it.tag}-${hi.from}-${hi.to}`}
                >
                  <line x1={yt.x} y1={yt.y} x2={he.x} y2={he.y} stroke="transparent" strokeWidth={16} />
                  <line
                    x1={yt.x}
                    y1={yt.y}
                    x2={he.x}
                    y2={he.y}
                    stroke={Jn}
                    strokeWidth={Tn ? 3.5 : 2}
                    strokeOpacity={Tn ? 1 : 0.6}
                    strokeDasharray={it.tag === "brownfield-import" ? "6 4" : undefined}
                  />
                  <g transform={`translate(${Ot.x - 16}, ${Ot.y - 9})`}>
                    <rect width={32} height={18} rx={4} fill="#0f172a" stroke={Jn} strokeWidth={1} />
                    <text x={16} y={13} fill="#e2e8f0" fontSize={10} textAnchor="middle">
                      {dLn[hi.transport]}
                    </text>
                  </g>
                </g>
              );
            }),
          )}
          {Ce.sites.map((it) => {
            const hi = In.get(it.id);
            if (hi) {
              return <_Component8 site={it} pos={hi} key={it.id} />;
            } else {
              return null;
            }
          })}
        </svg>
      </div>
      {an && (
        <div className="border border-blueprint-border rounded-lg overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-blueprint-bg-card/60">
            <span className="flex items-center gap-2 font-semibold text-blueprint-white">
              <span
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: jbe[an.tag],
                }}
              />
              {an.label} flows
            </span>
            <span className="text-sm text-blueprint-text-dim bp-mono">
              {an.ruleCount} rule{an.ruleCount === 1 ? "" : "s"}
            </span>
          </div>
          {an.rules.length > 0 ? (
            <_Component9 rules={an.rules} />
          ) : (
            <p className="px-4 py-4 text-sm text-blueprint-text-dim">
              No rules for this flow group in the current design.
            </p>
          )}
        </div>
      )}
      <div className="mt-4 text-xs text-blueprint-text-dim">
        <div className="flex items-start gap-2 mb-2">
          <UNn size={14} className="mt-0.5 shrink-0" />
          <span>
            Rack detail is thin in the current model; rack counts are shown only where a stretched site carries rack
            info. Transport type badges (L2 / L3 / L2+L3) summarise the Broadcom design-doc guidance linked below.
          </span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {hDn.map((it) => (
            <a
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blueprint-cyan underline decoration-dotted"
              key={it.url}
            >
              {it.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
function MLn() {
  var or;
  var Fr;
  var Sr;
  const re = tDn();
  const [Ce] = iDn();
  const In = Efn((Gt) => Gt.design);
  const dn = Efn((Gt) => Gt.setActiveInstance);
  const Ue = $P(In.version ?? "");
  const gn = rDn();
  const k = cDn();
  const an = uDn();
  const [Ze, Tt] = Vr.useState(true);
  const [it, hi] = Vr.useState(false);
  const [Rn, Ne] = Vr.useState(() => (Ce.get("view") === "topology" && Ue ? "topology" : "instance"));
  const yt = Vr.useRef([]);
  const he = Vr.useRef([]);
  const Ot = Vr.useRef(null);
  const Jn = Vr.useRef(null);
  const Tn = Vr.useCallback((Gt) => {
    Ot.current = Gt;
  }, []);
  const rt = Vr.useMemo(
    () => ({
      isPlaying: Ze,
      registerFitView: Tn,
    }),
    [Ze, Tn],
  );
  const kn = Vr.useCallback(() => {
    var Gt;
    if ((Gt = Ot.current) != null) {
      Gt.call(Ot);
    }
  }, []);
  const Cn = Vr.useCallback((Gt, ir) => {
    yt.current = Gt;
    he.current = ir;
  }, []);
  const Pn =
    ((or = In.fleetConfig) == null ? undefined : or.enabled) &&
    ((Sr = (Fr = In.fleetConfig) == null ? undefined : Fr.fleetManager) == null ? undefined : Sr.enabled);
  const st = Pn;
  const ii = (Gt) => {
    dn(Gt === "current" ? null : Gt);
    re("/domains");
  };
  const Bi = (Gt) => {
    dn(Gt === "current" ? null : Gt);
    re("/domains");
  };
  const Qi = (Gt) => {
    dn(Gt === "current" ? null : Gt);
    re("/network");
  };
  const gi = (Gt) => {
    dn(Gt === "current" ? null : Gt);
    Ne("instance");
  };
  const $t = (Gt, ir) => {
    if (Rn === "fleet" && (ir === "vcf-instance" || ir === "management-domain" || ir === "workload-domain")) {
      Gt.match(/^instance-([^-]+)/);
      Ne("instance");
    }
  };
  const N = Vr.useMemo(() => {
    const Gt = {
      vcpu: 0,
      memoryGB: 0,
      storageGB: 0,
    };
    gn.workloadDomains.forEach((ir) => {
      var _n;
      if (!ir.vmRequirements) {
        return;
      }
      const $r = sDn(ir.vmRequirements, (_n = ir.nsxAdvanced) == null ? undefined : _n.edgeClusters, In.version);
      Gt.vcpu += $r.vcpu;
      Gt.memoryGB += $r.memoryGB;
      Gt.storageGB += $r.storageGB;
    });
    return Gt;
  }, [gn.workloadDomains, In.version]);
  const Yi = () => {
    var Gt;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if ((Gt = Jn.current) != null) {
      Gt.requestFullscreen();
    }
  };
  const uc =
    Rn === "nsx"
      ? `${In.name}-nsx-topology`
      : Rn === "fleet"
        ? `${In.name}-fleet`
        : Rn === "infrastructure"
          ? `${In.name}-fabric-topology`
          : In.name;
  const Hr = () => {
    hi(true);
    try {
      const Gt = yt.current.map(($r) => ({
        id: $r.id,
        type: $r.type,
        position: $r.position,
        data: $r.data,
        width: $r.width,
        height: $r.height,
        measured: $r.measured,
        style: $r.style,
      }));
      const ir = he.current.map(($r) => ({
        id: $r.id,
        source: $r.source,
        target: $r.target,
        label: typeof $r.label == "string" ? $r.label : undefined,
      }));
      dDn(Gt, ir, uc);
      Cfn.success("Draw.io file exported successfully");
    } catch {
      Cfn.error("Failed to export Draw.io file");
    } finally {
      hi(false);
    }
  };
  return (
    <_Component11 value={rt}>
      <div className="flex flex-col h-full bg-blueprint-bg">
        <div className="p-4 border-b border-blueprint-border bg-blueprint-bg-card">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-blueprint-white">Architecture Visualizer</h1>
                {k && Rn === "instance" && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
                    <NP size={16} className="text-blueprint-cyan" />
                    <span className="text-sm text-blueprint-cyan font-medium">
                      {gn.instanceName}
                      {!gn.isFleetInstance && " (Primary)"}
                    </span>
                  </div>
                )}
              </div>
              <p className="text-sm text-blueprint-text-dim mt-1 bp-mono">
                Interactive VCF topology diagram with deployment flow
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-blueprint-bg rounded-lg p-1 mr-2 border border-blueprint-border">
                <button
                  onClick={() => Ne("instance")}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${Rn === "instance" ? "bg-blueprint-cyan/20 text-blueprint-cyan font-medium border border-blueprint-cyan/50" : "text-blueprint-text-secondary hover:text-blueprint-white"}`}
                  title="Instance View - detailed single instance architecture"
                >
                  <_Component3 size={16} />
                  <span>Instance</span>
                </button>
                {Pn && (
                  <button
                    onClick={() => Ne("fleet")}
                    disabled={!st}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${Rn === "fleet" ? "bg-blueprint-cyan/20 text-blueprint-cyan font-medium border border-blueprint-cyan/50" : st ? "text-blueprint-text-secondary hover:text-blueprint-white" : "text-blueprint-text-dim cursor-not-allowed"}`}
                    title={
                      st
                        ? "Fleet View - fleet architecture overview"
                        : "Enable Fleet Mode in Fleet Topology to unlock Fleet View"
                    }
                  >
                    <OP size={16} />
                    <span>Fleet</span>
                  </button>
                )}
                <button
                  onClick={() => Ne("nsx")}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${Rn === "nsx" ? "bg-blueprint-cyan/20 text-blueprint-cyan font-medium border border-blueprint-cyan/50" : "text-blueprint-text-secondary hover:text-blueprint-white"}`}
                  title="NSX Topology - logical network architecture"
                >
                  <LP size={16} />
                  <span>NSX</span>
                </button>
                <button
                  onClick={() => Ne("infrastructure")}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${Rn === "infrastructure" ? "bg-blueprint-cyan/20 text-blueprint-cyan font-medium border border-blueprint-cyan/50" : "text-blueprint-text-secondary hover:text-blueprint-white"}`}
                  title="Infrastructure - physical network fabric topology"
                >
                  <_Component size={16} />
                  <span>Infrastructure</span>
                </button>
                {Ue && (
                  <button
                    onClick={() => Ne("topology")}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${Rn === "topology" ? "bg-blueprint-cyan/20 text-blueprint-cyan font-medium border border-blueprint-cyan/50" : "text-blueprint-text-secondary hover:text-blueprint-white"}`}
                    title="Network Topology & Flows - active firewall flow groups across sites"
                  >
                    <_Component0 size={16} />
                    <span>Topology & Flows</span>
                  </button>
                )}
              </div>
              <button
                onClick={() => Tt(!Ze)}
                className="flex items-center gap-2 px-3 py-2 bg-blueprint-bg-hover border border-blueprint-border hover:border-blueprint-cyan text-blueprint-text-secondary hover:text-blueprint-cyan rounded-lg transition-colors"
                title={Ze ? "Pause animation" : "Play animation"}
              >
                {Ze ? <WNn size={16} /> : <KNn size={16} />}
                <span className="text-sm">{Ze ? "Pause" : "Play"}</span>
              </button>
              <button
                onClick={kn}
                className="flex items-center gap-2 px-3 py-2 bg-blueprint-bg-hover border border-blueprint-border hover:border-blueprint-cyan text-blueprint-text-secondary hover:text-blueprint-cyan rounded-lg transition-colors"
                title="Reset view — fit the diagram back to the screen"
              >
                <XNn size={16} />
              </button>
              <button
                onClick={Yi}
                className="flex items-center gap-2 px-3 py-2 bg-blueprint-bg-hover border border-blueprint-border hover:border-blueprint-cyan text-blueprint-text-secondary hover:text-blueprint-cyan rounded-lg transition-colors"
                title="Toggle fullscreen"
              >
                <VNn size={16} />
              </button>
              <button
                onClick={Hr}
                disabled={it || Rn === "fleet" || Rn === "topology"}
                className="flex items-center gap-2 px-4 py-2 bg-blueprint-cyan text-blueprint-bg rounded-lg hover:bg-blueprint-cyan/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                title={
                  Rn === "fleet" || Rn === "topology"
                    ? "Draw.io export unavailable for this view"
                    : "Export as editable Draw.io diagram"
                }
              >
                <QNn size={16} />
                <span className="text-sm">{it ? "Exporting..." : "Export Draw.io"}</span>
              </button>
            </div>
          </div>
          <div className="flex gap-4 mt-4">
            <div className="bp-stat-card px-4 py-2">
              <div className="text-xs text-blueprint-cyan font-medium uppercase tracking-wider">Domains</div>
              <div className="text-lg font-bold text-blueprint-white bp-mono">{1 + gn.workloadDomains.length}</div>
            </div>
            <div className="bp-stat-card px-4 py-2">
              <div className="text-xs text-blueprint-cyan font-medium uppercase tracking-wider">vCenters</div>
              <div className="text-lg font-bold text-blueprint-white bp-mono">{1 + gn.workloadDomains.length}</div>
            </div>
            <div className="bp-stat-card px-4 py-2">
              <div className="text-xs text-blueprint-cyan font-medium uppercase tracking-wider">NSX Managers</div>
              <div className="text-lg font-bold text-blueprint-white bp-mono">
                {3 +
                  gn.workloadDomains.reduce((Gt, ir) => {
                    var $r;
                    var _n;
                    var ln;
                    return (
                      Gt +
                      (oDn(($r = ir.vmRequirements) == null ? undefined : $r.nsxManagers, In.version)
                        ? (((ln = (_n = ir.vmRequirements) == null ? undefined : _n.nsxManagers) == null
                            ? undefined
                            : ln.clusterSize) ?? 0)
                        : 0)
                    );
                  }, 0)}
              </div>
            </div>
            <div className="bp-stat-card px-4 py-2">
              <div className="text-xs text-blueprint-cyan font-medium uppercase tracking-wider">Total Hosts</div>
              <div className="text-lg font-bold text-blueprint-white bp-mono">
                {gn.managementDomain.clusters.reduce((Gt, ir) => Gt + ir.hostCount, 0) +
                  gn.workloadDomains.reduce((Gt, ir) => Gt + ir.clusters.reduce(($r, _n) => $r + _n.hostCount, 0), 0)}
              </div>
            </div>
            <div className="bp-stat-card px-4 py-2">
              <div className="text-xs text-blueprint-amber font-medium uppercase tracking-wider">WLD VM Resources</div>
              <div className="text-sm font-bold text-blueprint-white bp-mono">
                {N.vcpu} vCPU / {N.memoryGB} GB RAM
              </div>
            </div>
          </div>
        </div>
        <div ref={Jn} className="flex-1 relative blueprint-grid-lg">
          {Rn === "topology" ? (
            <_Component1 design={In} />
          ) : (
            <_Component10
              design={
                Rn === "fleet"
                  ? In
                  : {
                      ...In,
                      managementDomain: gn.managementDomain,
                      workloadDomains: gn.workloadDomains,
                      networkConfig: gn.networkConfig,
                    }
              }
              enterpriseConfig={an}
              onNodeClick={$t}
              onInstanceClick={gi}
              viewMode={Rn}
              isFirstInstance={gn.isFirstInstance}
              onComputeClick={ii}
              onStorageClick={Bi}
              onNetworkClick={Qi}
              onNodesEdgesReady={Cn}
            />
          )}
          {(Rn === "instance" || Rn === "fleet") && (
            <div className="absolute bottom-4 left-4 bg-blueprint-bg-card/95 backdrop-blur-sm border border-blueprint-border rounded-lg shadow-card p-4 text-xs">
              <div className="font-semibold text-blueprint-cyan mb-2 uppercase tracking-wider">Legend</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-blueprint-text-secondary">
                  <div className="w-3 h-3 rounded-full bg-blueprint-cyan shadow-[0_0_8px_rgba(0,206,209,0.5)]" />
                  <span>Deployed</span>
                </div>
                <div className="flex items-center gap-2 text-blueprint-text-secondary">
                  <div className="w-3 h-3 rounded-full bg-blueprint-amber shadow-[0_0_8px_rgba(243,156,18,0.5)]" />
                  <span>Pending</span>
                </div>
                <div className="flex items-center gap-2 text-blueprint-text-secondary">
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span>Step Number</span>
                </div>
                <div className="flex items-center gap-2 text-blueprint-text-secondary">
                  <div className="w-8 border-t-2 border-dashed border-blueprint-text-dim" />
                  <span>Data Flow</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </_Component11>
  );
}
export { MLn as default };
