// // src/components/QRScanner.jsx
// import React, { useState } from "react";
// import { Scanner } from "@yudiel/react-qr-scanner";

// const QRScanner = ({ onDetected }) => {
//   const [paused, setPaused] = useState(false);

//   const handleScan = (results) => {
//     if (results && results.length > 0) {
//       const code = results[0].rawValue;
//       setPaused(true); // pause scanning after detection
//       onDetected(code); // send result to parent (App.js)
//       setTimeout(() => setPaused(false), 2000); // resume after 2s
//     }
//   };

//   return (
//     <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
//       <Scanner
//         onScan={handleScan}
//         onError={(err) => console.error("Scanner Error:", err)}
//         paused={paused}
//         styles={{ container: { width: 300, height: 300 } }}
//         components={{
//           audio: true,  // beep sound when detected
//           torch: true,  // flashlight toggle (if supported)
//           zoom: true,   // zoom controls
//           finder: true, // targeting overlay
//         }}
//       />
//     </div>
//   );
// };

// export default QRScanner;

import React, { useState } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";

const QRScanner = ({ onDetected }) => {
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(true); // start paused

  // Normalize results to the exact string you had before
  const extractCode = (payload) => {
    if (!payload) return "";
    if (Array.isArray(payload) && payload.length) {
      return payload[0]?.rawValue ?? "";
    }
    if (typeof payload === "string") return payload;
    return payload?.rawValue ?? "";
  };

  const handleScan = (results) => {
    const code = extractCode(results);
    if (code) {
      setPaused(true);           // stop further scans
      onDetected?.(code);        // return only the string (like before)
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      {/* Toggle to open the scanner */}
      {!open && (
        <button
          onClick={() => { setOpen(true); setPaused(true); }}
          style={{
            marginTop: 12,
            padding: "10px 18px",
            fontSize: 16,
            borderRadius: 10,
            border: "1px solid #0ea5e9",
            background: "#0ea5e9",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Scan Barcode
        </button>
      )}

      {open && (
        <div
          style={{
            position: "relative",
            display: "inline-block",
            marginTop: 12,
            padding: 12,
            borderRadius: 12,
            border: "1px solid #e5e7eb",
            boxShadow: "0 6px 20px rgba(0,0,0,.12)",
            background: "#fff",
          }}
        >
          {/* Close (X) — forced above video via zIndex */}
          <button
            onClick={() => { setOpen(false); setPaused(true); }}
            aria-label="Close scanner"
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 9999,   // <<< keeps it above the video/canvas
              width: 32,
              height: 32,
              borderRadius: "9999px",
              border: "none",
              background: "#ef4444",
              color: "#fff",
              fontWeight: 700,
              cursor: "pointer",
              lineHeight: "32px",
            }}
          >
            ×
          </button>

          <Scanner
            onScan={handleScan}
            onError={(err) => console.error("Scanner error:", err)}
            paused={paused}
            styles={{
              container: { width: 320, height: 320 },
              video: { borderRadius: 10 },
            }}
            components={{ audio: true, torch: true, zoom: true, finder: true }}
          />

          {/* Button UNDER the scanner to start/pause scanning */}
          <div style={{ marginTop: 10 }}>
            <button
              onClick={() => setPaused((p) => !p)}
              style={{
                padding: "8px 14px",
                fontSize: 15,
                borderRadius: 8,
                border: "1px solid #111827",
                background: paused ? "#10b981" : "#f59e0b",
                color: "#fff",
                cursor: "pointer",
                minWidth: 130,
              }}
            >
              {paused ? "Start Scan" : "Pause Scan"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRScanner;
