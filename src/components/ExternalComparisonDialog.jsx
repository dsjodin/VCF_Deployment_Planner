import { j as jsx } from "../vendor/reactflow.js";
export default function Unavailable({ onClose } = {}) {
  return (
    <section
      style={{
        padding: "32px",
        color: "#dce9f5",
        background: "#142132",
      }}
    >
      <h2>Feature unavailable in this capture</h2>
      <p>
        This feature was not captured in the supplied HAR: ExternalComparisonDialog-C-PygtmN.js. Other captured features
        remain available.
      </p>
      {onClose ? <button onClick={onClose}>Close</button> : <a href="#/">Back to dashboard</a>}
    </section>
  );
}
