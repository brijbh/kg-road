(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "packet-transfer",
    label: "Packet Transfer",
    summary: "Transfer lanes and blocks",
    fields: [
      { key: "payload", label: "PAYLOAD", type: "text" },
      {
        key: "condition",
        label: "TRANSFER CONDITION",
        type: "select",
        options: ["in-progress-75", "completed-100", "failed-95", "custom"]
      },
      { key: "progress", label: "PROGRESS", type: "text" },
      { key: "size", label: "TOTAL SIZE", type: "text" },
      { key: "throughput", label: "THROUGHPUT", type: "text" },
      { key: "eta", label: "ETA", type: "text" },
      { key: "window", label: "TRANSFER WINDOW", type: "text" },
      { key: "checksum", label: "CHECKSUM", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var condition = ["in-progress-75", "completed-100", "failed-95", "custom"].includes(data.condition)
        ? data.condition
        : "custom";
      var presetProgress = {
        "in-progress-75": 75,
        "completed-100": 100,
        "failed-95": 95
      };
      var numeric = condition === "custom"
        ? Math.max(0, Math.min(100, parseFloat(data.progress) || 0))
        : presetProgress[condition];
      var state = condition === "completed-100" ? "completed" : condition === "failed-95" ? "failed" : "in-progress";
      var lanes = Array.from({ length: 4 }, function (_, laneIndex) {
        var blocks = Array.from({ length: 20 }, function (_, index) {
          var fillLimit = Math.round((numeric + laneIndex * 4) / 5);
          var className = index < fillLimit ? "filled" : state === "in-progress" && index < fillLimit + 3 && laneIndex < 2 ? "pending" : "";
          return '<i class="' + className + '" data-block="' + index + '" style="--i:' + index + '"></i>';
        }).join("");
        var laneClass = state === "in-progress" && laneIndex < 2 ? " writing" : "";
        return '<div class="packet-lane' + laneClass + '" data-lane="' + laneIndex + '"><span>LANE ' + String(laneIndex + 1).padStart(2, "0") + '</span>' + blocks + '<b></b></div>';
      }).join("");
      var statusText = state === "completed"
        ? "ARCHIVE SEALED // 100% COMPLETE"
        : state === "failed"
          ? "COPY HALTED // 95% // VERIFICATION FAILED"
          : "WRITING SEGMENT 0142 // LANE 01";
      return '<section class="widget packet-transfer">' +
        '<div class="transfer-head"><span>PAYLOAD / ' + e(data.payload) + '</span><strong class="transfer-percent" data-progress="' + numeric + '">' + numeric + '%</strong></div>' +
        '<div class="transfer-metrics"><span>TOTAL <b>' + e(data.size) + '</b></span><span>RATE <b>' + e(data.throughput) + '</b></span><span>ETA <b>' + e(data.eta) + '</b></span><span>WINDOW <b>' + e(data.window) + '</b></span></div>' +
        '<div class="copy-status" data-transfer-state="' + state + '"><span>' + e(state.toUpperCase()) + '</span><b id="copy-status-line">' + e(statusText) + '</b></div>' +
        '<div class="packet-lanes">' + lanes + '</div>' +
        '<div class="checksum">INTEGRITY HASH <span>' + e(data.checksum) + '</span></div>' +
      '</section>';
    }
  });
}());
