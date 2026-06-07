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
      system: {
        name: "ARGUS // NORTHERN LIGHTS",
        agency: "FICTIONAL INTELLIGENCE OPERATIONS / LEVEL 5"
      },
      recommendedWidgets: ["identity-card", "face-scan", "match-score", "geo-track", "movement-timeline", "operation-log", "final-alert"],
      data: {
        "identity-card": {
          name: "Viktor Reyes",
          alias: "Night Courier",
          age: "43",
          nationality: "Unknown",
          status: "Wanted // Priority 1",
          clearance: "Level 5",
          lastSeen: "Prague, CZ",
          caseId: "ARG-7714"
        },
        "face-scan": {
          scanLabel: "BIOMETRIC SCAN ACTIVE",
          matchText: "FACIAL VECTOR MATCHING",
          reference: "REF ARG-7714",
          imageDataUrl: ""
        },
        "match-score": {
          label: "Match Confidence",
          score: "87",
          status: "Identity likely confirmed"
        },
        "geo-track": {
          lastLabel: "Prague Train Station",
          lastCoordinates: "50.0831 N / 14.4352 E",
          currentLabel: "Old Town Sector",
          currentCoordinates: "50.0875 N / 14.4213 E",
          confidence: "82",
          status: "Mobile tower triangulation active"
        },
        "movement-timeline": {
          entries: "12:41 — Prague Train Station\n13:02 — ATM Withdrawal\n13:14 — CCTV Match\n13:22 — Taxi Camera Ping\n13:31 — Mobile Tower Hit"
        },
        "operation-log": {
          title: "INVESTIGATIVE CORRELATION",
          lines: "Initializing facial recognition protocols...\nCross-referencing border control records...\nSearching travel manifest archive...\nMatching gait profile against CCTV feed...\nVerifying mobile signal triangulation...\nBuilding predictive route model..."
        },
        "final-alert": {
          message: "Identity Confirmed // Match Found",
          detail: "Predictive route model updated",
          type: "success"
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
      system: { name: "VAULT // SECURE RELAY", agency: "FICTIONAL ARCHIVE TRANSFER NETWORK" },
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
          detail: "INTEGRITY NOMINAL / 00 PACKETS REJECTED",
          type: "neutral"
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
      system: { name: "COSMOS-7 // UPLINK STATION", agency: "FICTIONAL DEEP SPACE COMMUNICATIONS" },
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
          detail: "CARRIER STABLE / TELEMETRY RECEIVING",
          type: "neutral"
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
