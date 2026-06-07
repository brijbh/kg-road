(function () {
  "use strict";
  window.Propterm = window.Propterm || {};

  var scenes = [
    {
      id: "person-search",
      label: "Person Search",
      description: "Investigative dossier and biometric match",
      personality: "CONTROLLED / INVESTIGATIVE / DOSSIER",
      layout: "dossier",
      accents: { primary: "#e7a43a", secondary: "#48c5d6", danger: "#ff5e57" },
      recommendedWidgets: ["identity-card", "face-scan", "match-score", "data-fields", "operation-log", "final-alert"],
      data: {
        "identity-card": {
          name: "MARA VOSS",
          classification: "SUBJECT // V-071",
          detail: "LAST OBSERVED / TRANSIT SECTOR 14 / 21:42 UTC"
        },
        "face-scan": { scanLabel: "BIOMETRIC GRID ACTIVE", reference: "REF 44-ALPHA-9" },
        "match-score": { score: "94.7", status: "WATCHLIST CORRELATION / HIGH" },
        "data-fields": {
          rows: "STATUS: LOCATE AND OBSERVE\nREGION: NORTH TRANSIT GRID\nAFFILIATION: UNKNOWN\nCASE FILE: ORPHEUS-17"
        },
        "operation-log": {
          title: "CORRELATION SEQUENCE",
          lines: "Loading archived transit imagery\nComparing gait reference markers\nResolving partial biometric geometry\nCross-checking fictional case index\nPreparing observation notice"
        },
        "final-alert": {
          message: "PROBABLE MATCH LOCATED",
          detail: "FICTIONAL PROP DATA / OPERATOR REVIEW REQUIRED"
        }
      }
    },
    {
      id: "data-transfer",
      label: "Data Transfer",
      description: "Procedural payload relay and integrity",
      personality: "PROCEDURAL / MACHINE-HEAVY / PRECISE",
      layout: "transfer",
      accents: { primary: "#53d3b3", secondary: "#8fa9ff", danger: "#ff765e" },
      recommendedWidgets: ["packet-transfer", "data-fields", "operation-log", "final-alert"],
      data: {
        "packet-transfer": { payload: "ARCHIVE-SABLE / 18.4 TB", progress: "73", checksum: "7B1C-44E9-0A72-FD31" },
        "data-fields": {
          rows: "CHANNEL: RELAY ECHO-4\nPACKET SIZE: 8192 KB\nCOMPRESSION: 4.7:1\nRETRY WINDOW: 240 MS\nROUTE: NODE 07 > 12 > 19"
        },
        "operation-log": {
          title: "TRANSFER OPERATIONS",
          lines: "Opening isolated relay channel\nSegmenting fictional archive payload\nValidating packet sequence table\nSynchronizing destination buffer\nRunning final integrity comparison"
        },
        "final-alert": {
          message: "TRANSFER WINDOW STABLE",
          detail: "INTEGRITY NOMINAL / 00 PACKETS REJECTED"
        }
      }
    },
    {
      id: "satellite-comms",
      label: "Satellite / Comms",
      description: "Sparse orbital uplink telemetry",
      personality: "SPARSE / ORBITAL / CALM",
      layout: "orbital",
      accents: { primary: "#65b8e8", secondary: "#e6c46b", danger: "#ff716b" },
      recommendedWidgets: ["signal-wave", "data-fields", "operation-log", "final-alert"],
      data: {
        "signal-wave": { frequency: "2.284 GHz / S-BAND", strength: "-71 dBm", source: "KITE-6 LEO" },
        "data-fields": {
          rows: "ORBIT: 612 KM / 51.8 DEG\nAZIMUTH: 247.4 DEG\nELEVATION: 33.1 DEG\nDOPPLER: -2.7 KHZ\nPASS WINDOW: 04:22"
        },
        "operation-log": {
          title: "UPLINK SEQUENCE",
          lines: "Acquiring predicted orbital corridor\nAligning fictional dish array\nCompensating carrier drift\nLocking telemetry frame sync\nOpening low-bandwidth command channel"
        },
        "final-alert": {
          message: "UPLINK LOCK CONFIRMED",
          detail: "CARRIER STABLE / TELEMETRY RECEIVING"
        }
      }
    }
  ];

  var registry = new Map(scenes.map(function (scene) { return [scene.id, scene]; }));

  Propterm.sceneRegistry = {
    all: function () { return scenes.slice(); },
    get: function (id) { return registry.get(id); }
  };

  // TODO: Add Medical, Radiation, Surveillance, AI Control, and Mission Control scenes here.
  // TODO: Move scene data loading to optional preset packs when browser support permits it offline.
}());
