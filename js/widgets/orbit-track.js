(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "orbit-track",
    label: "Orbit Track",
    summary: "Pass window and orbital sweep",
    fields: [
      { key: "satellite", label: "SATELLITE", type: "text" },
      { key: "orbit", label: "ORBIT", type: "text" },
      { key: "passWindow", label: "PASS WINDOW", type: "text" },
      { key: "groundTrack", label: "GROUND TRACK", type: "text" },
      { key: "scanCone", label: "SCAN CONE", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget orbit-track">' +
        '<div class="orbit-map" aria-label="Fictional orbital tracking map">' +
          '<svg viewBox="0 0 900 420" preserveAspectRatio="none" aria-hidden="true">' +
            '<path class="orbit-grid" d="M0 84H900M0 168H900M0 252H900M0 336H900M150 0V420M300 0V420M450 0V420M600 0V420M750 0V420"/>' +
            '<path class="ground-band" d="M-40 252C130 120 280 160 420 214S670 348 940 150"/>' +
            '<path class="orbital-pass" d="M-20 310C170 42 360 85 510 176S746 306 920 66"/>' +
          '</svg>' +
          '<div class="station-marker"><i></i><span>' + e(data.groundTrack) + '</span></div>' +
          '<div class="sat-marker"><i></i><span>' + e(data.satellite) + '</span></div>' +
          '<div class="scan-cone"><span>' + e(data.scanCone) + '</span></div>' +
        '</div>' +
        '<div class="orbit-meta"><span>ORBIT <b>' + e(data.orbit) + '</b></span><span>PASS WINDOW <b>' + e(data.passWindow) + '</b></span></div>' +
      '</section>';
    }
  });
}());
