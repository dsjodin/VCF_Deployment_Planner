import { P as e, T as r, A as t } from "../texts/docxLocalized.js";
import { W as n, i, j as o, k as s } from "./wordCommon.jsx";
function l(a) {
  return `DRAFT — contains ${a} placeholder value${a === 1 ? "" : "s"}`;
}
function m(a) {
  return new e({
    alignment: t.CENTER,
    spacing: {
      after: n.large,
    },
    children: [
      new r({
        text: l(a),
        font: s.default,
        size: o.subheading,
        bold: true,
        color: i.confidential,
      }),
    ],
  });
}
export { m as createDraftWatermarkParagraph, l as draftWatermarkText };
