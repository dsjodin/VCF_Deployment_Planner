function t(r) {
  var e;
  if ((e = r.clusters) == null) {
    return undefined;
  } else {
    return e[0];
  }
}
function a(r, e) {
  return (r == null ? undefined : r.storageType) ?? e;
}
function n(r) {
  return r.storageType !== undefined;
}
export { t as a, a as g, n as h };
