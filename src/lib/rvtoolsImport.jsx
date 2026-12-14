// The original rvtoolsImport chunk was not in the HAR capture. The Excel import calls
// readExcelSheetNames for every .xlsx to decide between an RVTools export and a VCF Planning
// and Preparation Workbook, so it is written again here: it reads only xl/workbook.xml with the
// JSZip already bundled in main.jsx. The RVTools parser itself is still missing.
import { a$ as JSZip } from "../main.jsx";

export async function readExcelSheetNames(data) {
  const zip = await JSZip.loadAsync(data);
  const workbookXml = zip.file("xl/workbook.xml");
  if (!workbookXml) {
    throw new Error("Invalid xlsx: missing xl/workbook.xml");
  }
  const workbook = new DOMParser().parseFromString(await workbookXml.async("text"), "application/xml");
  const sheets = workbook.getElementsByTagNameNS("*", "sheet");
  const names = [];
  for (let index = 0; index < sheets.length; index++) {
    names.push(sheets[index].getAttribute("name") || `Sheet${index + 1}`);
  }
  return names;
}

export async function parseRVToolsExport() {
  throw new Error(
    "RVTools import is not available in this version (the rvtoolsImport module was not in the original capture). VCF Planning and Preparation Workbooks can still be imported.",
  );
}
