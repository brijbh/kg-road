(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "geo-track",
    label: "Geo Track",
    summary: "Fictional vector location map",
    fields: [
      { key: "lastLabel", label: "LAST KNOWN LOCATION", type: "text" },
      { key: "lastCoordinates", label: "LAST KNOWN COORDINATES", type: "text" },
      { key: "currentLabel", label: "CURRENT PING", type: "text" },
      { key: "currentCoordinates", label: "CURRENT COORDINATES", type: "text" },
      { key: "confidence", label: "TRACK CONFIDENCE", type: "text" },
      { key: "status", label: "LOCATION STATUS", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget geo-track">' +
        '<div class="geo-map" aria-label="Fictional vector tracking map">' +
          '<svg viewBox="0 0 800 450" preserveAspectRatio="none" aria-hidden="true">' +
            '<g class="districts"><path d="M20 35H246L276 142 188 228 20 191Z"/><path d="M270 25H523L551 151 425 216 276 142Z"/><path d="M541 22H780V185L657 229 551 151Z"/><path d="M18 211L188 228 301 323 249 430H20Z"/><path d="M202 225L425 216 493 332 301 423 301 323Z"/><path d="M439 218L657 229 780 197V430H505L493 332Z"/></g>' +
            '<g class="roads"><path d="M-20 352C160 280 245 285 402 172S655 79 830 110"/><path d="M102 -20C153 108 258 181 379 242S591 342 646 480"/><path d="M-20 135C153 145 288 114 424 198S659 311 830 286"/><path d="M329 -20C350 93 327 204 286 286S249 397 251 470"/></g>' +
            '<path class="track-path" d="M225 306 C310 259 405 282 562 177"/>' +
          '</svg>' +
          '<div class="map-marker last-marker"><i></i><span>LAST KNOWN<b>' + e(data.lastLabel) + '</b></span></div>' +
          '<div class="map-marker current-marker"><i></i><span>CURRENT PING<b>' + e(data.currentLabel) + '</b></span></div>' +
          '<div class="map-scan"></div>' +
          '<div class="geo-overlay"><span>' + e(data.lastCoordinates) + '</span><span>' + e(data.currentCoordinates) + '</span></div>' +
        '</div>' +
        '<div class="geo-status"><span>TRACK CONFIDENCE <strong>' + e(data.confidence) + '%</strong></span><b>' + e(data.status) + '</b></div>' +
      '</section>';
    }
  });
}());
