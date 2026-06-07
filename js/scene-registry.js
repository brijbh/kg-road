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
      recommendedWidgets: ["uplink-control", "orbit-track", "dish-alignment", "signal-lock", "frequency-panel", "signal-wave", "decode-stream", "operation-log", "final-alert"],
      data: {
        "uplink-control": {
          mode: "acquiring",
          action: "ACQUIRE SIGNAL",
          command: "Begin low-band uplink handshake",
          target: "KITE-6 LEO",
          groundStation: "ARAVALLI ARRAY / WEST DISH"
        },
        "orbit-track": {
          satellite: "KITE-6 LEO",
          orbit: "612 KM / 51.8 DEG",
          passWindow: "04:22",
          groundTrack: "ARAVALLI ARRAY",
          scanCone: "SCAN CONE 31 DEG"
        },
        "dish-alignment": {
          azimuth: "247.4 DEG",
          elevation: "33.1 DEG",
          drift: "-0.08 DEG/S",
          calibration: "CALIBRATION ACTIVE / MOTOR TRIM"
        },
        "signal-lock": {
          confidence: "61",
          snr: "18.4 DB",
          packetLoss: "2.1%",
          carrier: "SEARCHING / UNSTABLE"
        },
        "frequency-panel": {
          band: "S-BAND",
          frequency: "2.284 GHz",
          modulation: "QPSK / LOW RATE",
          protocol: "LAYER-3 TELEMETRY",
          crypto: "FICTIONAL KEY WINDOW"
        },
        "signal-wave": {
          frequency: "2.284 GHz / S-BAND",
          strength: "-71 dBm",
          source: "KITE-6 LEO"
        },
        "decode-stream": {
          title: "DECODE STREAM / TELEMETRY FRAMES",
          frames: "FRAME SYNC SEARCHING\nBEACON CARRIER PARTIAL\nGROUND ARRAY HANDSHAKE SENT\nTELEMETRY HEADER DETECTED\nLOW RATE CHANNEL STANDING BY"
        },
        "operation-log": {
          title: "UPLINK SEQUENCE",
          lines: "00:02:10  Predicted orbital corridor acquired\n00:02:13  Dish slew command accepted\n00:02:17  Carrier sweep entering S-band window\n00:02:23  Drift compensation model updating\n00:02:29  Beacon tone detected below threshold\n00:02:34  Telemetry frame sync pending\n00:02:40  Operator action standing by"
        },
        "final-alert": {
          message: "Signal Acquisition In Progress",
          detail: "Carrier unstable / dish trim active",
          type: "warning"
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
