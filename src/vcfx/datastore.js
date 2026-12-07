/*
 * Principal datastore names per cluster.
 *
 * Workbook: Deploy Management Domain row 207 (datastore name). VCF Installer API 9.1.1:
 * vsanDatastoreSpec.datastoreName, nfsDatastoreSpec.datastoreName. SDDC Manager API 9.1:
 * vsanDatastoreSpec.datastoreName, nfsDatastoreSpecs[].datastoreName, vmfsDatastoreSpec.fcSpec[].datastoreName.
 *
 * Stored on the cluster's (or domain's) storageType: datastoreName for vSAN and NFS, fcDatastoreName
 * for FC-VMFS (the field the app already had). Left empty, the exports write the generated name
 * they always wrote: <cluster prefix>-ds-vsan01, -ds-nfs01 or -ds-fc01.
 */

const SUFFIX = { "vsan-esa": "vsan01", "vsan-osa": "vsan01", nfs: "nfs01", "fc-vmfs": "fc01" };
export const DATASTORE_NAME_MAX = 42;
const BAD_CHARS = /[%/\\]/;

/** The name the user entered for the principal datastore, trimmed, or "" when none. */
export function enteredDatastoreName(storage) {
  if (!storage) return "";
  const v = storage.type === "fc-vmfs" ? storage.fcDatastoreName : storage.datastoreName;
  return typeof v === "string" ? v.trim() : "";
}

/** Generated name for a cluster prefix such as "sfo-m01-cl01" (null when the type has no datastore). */
export const defaultDatastoreName = (storage, clusterPrefix) =>
  storage && SUFFIX[storage.type] ? `${clusterPrefix}-ds-${SUFFIX[storage.type]}` : null;

/** The principal datastore name the exports write for this storage and cluster prefix. */
export const datastoreName = (storage, clusterPrefix) =>
  enteredDatastoreName(storage) || defaultDatastoreName(storage, clusterPrefix);

const pad = (n) => String(n).padStart(2, "0");

/**
 * Validation for entered names. domains: [{ id, name, wld, clusters: [{ name, storage, prefix }] }].
 * Duplicates inside one domain (one vCenter) are errors, names vSphere would refuse are warnings.
 */
export function datastoreNameIssues(design, { mgmtPrefix, wldPrefix } = {}) {
  const out = [];
  if (!design || !design.managementDomain) return out;
  const storageOf = (dom, c) => (c && c.storageType) || dom.storageType || {};
  const domains = [
    { dom: design.managementDomain, prefix: mgmtPrefix ? mgmtPrefix(design) : "sddc-m01", wld: null },
    ...(design.workloadDomains || []).map((w, i) => ({
      dom: w,
      prefix: wldPrefix ? wldPrefix(w, i) : `w${pad(i + 1)}`,
      wld: w,
    })),
  ];
  for (const { dom, prefix, wld } of domains) {
    const link = { path: "/domains", label: wld ? `Workload Domains (${wld.name})` : "Management Domain" };
    const push = (id, severity, message) =>
      out.push({
        id: wld ? `wld-${wld.id}-${id}` : id,
        severity,
        category: "storage",
        message: wld ? `${wld.name}: ${message}` : message,
        link,
      });
    const seen = new Map();
    (dom.clusters || []).forEach((c, ci) => {
      const storage = storageOf(dom, c);
      const label = (c && c.name) || `cluster ${ci + 1}`;
      const entered = enteredDatastoreName(storage);
      if (entered && (entered.length > DATASTORE_NAME_MAX || BAD_CHARS.test(entered)))
        push(
          `datastore-name-invalid-${ci}`,
          "warning",
          `Datastore name "${entered}" on ${label} should be at most ${DATASTORE_NAME_MAX} characters without % / \\`,
        );
      const name = datastoreName(storage, `${prefix}-cl${pad(ci + 1)}`);
      if (!name) return;
      const key = name.toLowerCase();
      if (seen.has(key))
        push(
          `datastore-name-duplicate-${ci}`,
          "error",
          `Datastore name "${name}" is used on both ${seen.get(key)} and ${label} (names must be unique per vCenter)`,
        );
      else seen.set(key, label);
    });
  }
  return out;
}
