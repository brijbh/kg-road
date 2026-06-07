(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "dish-alignment",
    label: "Dish Alignment",
    summary: "Azimuth, elevation, and drift",
    fields: [
      { key: "azimuth", label: "AZIMUTH", type: "text" },
      { key: "elevation", label: "ELEVATION", type: "text" },
      { key: "drift", label: "DRIFT", type: "text" },
      { key: "calibration", label: "CALIBRATION STATUS", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget dish-alignment"><div class="widget-kicker">DISH ALIGNMENT</div>' +
        '<div class="dish-visual"><i></i><b></b><span></span></div>' +
        '<div class="alignment-row"><span>AZ</span><b>' + e(data.azimuth) + '</b></div>' +
        '<div class="alignment-row"><span>EL</span><b>' + e(data.elevation) + '</b></div>' +
        '<div class="alignment-row"><span>DRIFT</span><b>' + e(data.drift) + '</b></div>' +
        '<div class="calibration-state">' + e(data.calibration) + '</div></section>';
    }
  });
}());
