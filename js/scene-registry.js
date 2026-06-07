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
      recommendedWidgets: ["packet-transfer", "payload-manifest", "integrity-matrix", "relay-route", "risk-monitor", "operation-log", "final-alert"],
      data: {
        "packet-transfer": {
          payload: "ARCHIVE-SABLE // BLACKBOX MIRROR",
          condition: "in-progress-75",
          progress: "68",
          size: "18.4 TB",
          throughput: "947 MB/S",
          eta: "02:16",
          window: "04:38",
          checksum: "7B1C-44E9-0A72-FD31"
        },
        "payload-manifest": {
          title: "PAYLOAD MANIFEST / CONFIDENTIAL PROP DATA",
          files: "personnel_index.enc | 2.4 TB | TRANSFERRING\nroute_cache.bin | 860 GB | VERIFIED\nsatellite_stills.pkg | 5.8 TB | TRANSFERRING\nfinancial_mirror.vol | 4.1 TB | QUEUED\nblackbox_audio.arc | 920 GB | SEALED\nmission_notes.dat | 340 GB | VERIFIED"
        },
        "integrity-matrix": {
          verified: "14,278",
          retries: "021",
          corruption: "00.03%",
          rows: "SEG-044A | MATCH | 7B1C-44E9\nSEG-044B | MATCH | 0A72-FD31\nSEG-044C | RETRY | 918C-11F0\nSEG-044D | MATCH | 8E22-A90C"
        },
        "relay-route": {
          source: "VAULT-03",
          relayA: "ECHO-4",
          relayB: "NOVA-12",
          relayC: "KITE-7",
          destination: "COLD STORAGE / BLACKBOX",
          latency: "118 MS",
          packetLoss: "0.7%"
        },
        "risk-monitor": {
          traceRisk: "62",
          stability: "84",
          exposure: "37",
          failsafe: "ARMED / MANUAL SEAL",
          window: "04:38"
        },
        "operation-log": {
          title: "TRANSFER OPERATIONS",
          lines: "00:14:22  Relay channel opened through ECHO-4\n00:14:24  Payload manifest sealed\n00:14:27  Segment 0142 verified\n00:14:31  Retry window expanded to 240 ms\n00:14:36  Cold storage mirror accepting blocks\n00:14:41  Route confidence holding above threshold\n00:14:45  Integrity comparison running\n00:14:51  Final archive seal standing by"
        },
        "final-alert": {
          message: "Transfer Window Stable // Archive Copy Active",
          detail: "Blackbox mirror accepting encrypted blocks",
          type: "warning"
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
