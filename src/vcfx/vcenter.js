/*
 * Management vCenter appliance and storage size.
 *
 * Workbook: Deploy Management Domain rows 324-326 (vCenter appliance size and appliance storage
 * size) and Static Reference Tables rows 48-73 (vCenter disk in GB per size and storage size).
 * VCF Installer API 9.1.1: SddcVcenterSpec.vmSize (tiny, small, medium, large, xlarge) and
 * storageSize (lstorage, xlstorage; left out for the default disk).
 *
 * Stored on managementVMRequirements.vCenterServer: formFactor (small, medium, large, extra-large)
 * and storageSize (default, lstorage, xlstorage). Without a storage size the bring-up JSON writes
 * lstorage, as it always has, and sizing counts the same disk.
 */

export const VCENTER_STORAGE_SIZES = [
  { id: "default", label: "Default" },
  { id: "lstorage", label: "Large (lstorage)" },
  { id: "xlstorage", label: "X-Large (xlstorage)" },
];
export const DEFAULT_VCENTER_STORAGE_SIZE = "lstorage";

const DISK_GB = {
  small: { default: 734, lstorage: 2084, xlstorage: 4344 },
  medium: { default: 933, lstorage: 2233, xlstorage: 4493 },
  large: { default: 1383, lstorage: 2283, xlstorage: 4553 },
  "extra-large": { default: 2308, lstorage: 2408, xlstorage: 4668 },
};

export const vcenterStorageSize = (vc) =>
  (vc && DISK_GB.medium[vc.storageSize] !== undefined && vc.storageSize) || DEFAULT_VCENTER_STORAGE_SIZE;

/** Provisioned vCenter disk in GB for a form factor and storage size (medium when unknown). */
export function vcenterStorageGB(vc) {
  const sizes = DISK_GB[(vc && vc.formFactor) || "medium"] || DISK_GB.medium;
  return sizes[vcenterStorageSize(vc)];
}
