/*
 * Rack names per availability zone (Enterprise Features > Availability Zones).
 *
 * The app created racks as "Rack 1", "Rack 2" from a count. Data centers number racks by hall and
 * position, with gaps (hall 1: 102, 133, 134, 144; hall 2: 2xx), so the zone card takes the rack
 * names as a list. A rack that keeps its name keeps its id, so the hosts assigned to it in the host
 * table (host.rackId) stay assigned when racks are added or removed.
 */

/** "102, 133 134,144" -> ["102", "133", "134", "144"] (comma or space separated, duplicates dropped). */
export function parseRackNames(text) {
  const out = [];
  for (const n of String(text || "").split(/[,;\s]+/)) {
    const name = n.trim();
    if (name && !out.includes(name)) out.push(name);
  }
  return out;
}

export const rackNamesText = (zone) => ((zone && zone.racks) || []).map((r) => r.name).join(", ");

/** The zone patch for a new list of rack names: racks (existing ones kept by name) and rackCount. */
export function zoneRackPatch(zone, names) {
  const existing = (zone && zone.racks) || [];
  const used = new Set(existing.map((r) => r.id));
  const racks = names.map((name) => {
    const keep = existing.find((r) => r.name === name);
    if (keep) return keep;
    const base = `${zone.id}-r-${name.toLowerCase().replace(/[^a-z0-9-]+/g, "-")}`;
    let id = base;
    for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
    used.add(id);
    return { id, name, location: zone.location || "", hostCount: 0, hosts: [] };
  });
  return { racks, rackCount: racks.length };
}

/**
 * A cluster's hosts as the host table shows them: the stored hosts, padded to hostCount with the
 * empty rows the table generates (ids host-1, host-2, ...). A new design stores no hosts until a
 * field is filled in, so without this an AZ or rack choice in the table had nothing to update.
 */
export const clusterHostList = (cluster) => {
  const stored = (cluster && cluster.hosts) || [];
  const count = (cluster && cluster.hostCount) || 0;
  if (stored.length >= count) return stored;
  return Array.from(
    { length: count },
    (_, i) =>
      stored[i] || { id: `host-${i + 1}`, hostname: "", ipAddress: "", subnetMask: "255.255.255.0", gateway: "" },
  );
};

/** Display label: a bare rack number reads as "Rack 102", a name such as "sfo01-r01" as itself. */
export const rackLabel = (rack) => {
  const name = String((rack && rack.name) || "");
  return /^\d/.test(name) ? `Rack ${name}` : name;
};
