(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "signal-wave",
    label: "Signal Wave",
    summary: "Orbital carrier waveform",
    fields: [
      { key: "frequency", label: "FREQUENCY", type: "text" },
      { key: "strength", label: "SIGNAL STRENGTH", type: "text" },
      { key: "source", label: "SIGNAL SOURCE", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget signal-wave">' +
        '<img class="signal-texture" src="images/seconday-globe.png" alt="Fictional comms signal texture">' +
        '<div class="widget-kicker">CARRIER WAVE / ' + e(data.source) + '</div>' +
        '<svg viewBox="0 0 600 130" preserveAspectRatio="none" aria-hidden="true">' +
          '<path class="wave-grid" d="M0 26H600M0 65H600M0 104H600M100 0V130M200 0V130M300 0V130M400 0V130M500 0V130"/>' +
          '<path class="wave-line" d="M0 66 C30 66 35 25 60 25 S90 107 120 107 S150 39 180 39 S210 82 240 82 S270 58 300 58 S330 72 360 72 S390 22 420 22 S450 110 480 110 S510 48 540 48 S570 66 600 66"/>' +
        '</svg>' +
        '<div class="wave-meta"><span>' + e(data.frequency) + '</span><strong>' + e(data.strength) + '</strong></div>' +
      '</section>';
    }
  });
}());
