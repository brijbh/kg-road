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
        '<div class="dish-visual"><div class="dish-base"></div><div class="dish-bowl"></div><div class="dish-arm"></div><div class="dish-beam"></div><div class="dish-target"><i></i><b></b></div><div class="dish-sweep"></div></div>' +
        '<div class="alignment-row"><span>AZIMUTH</span><b>' + e(data.azimuth) + '</b><i style="width:68%"></i></div>' +
        '<div class="alignment-row"><span>ELEVATION</span><b>' + e(data.elevation) + '</b><i style="width:42%"></i></div>' +
        '<div class="alignment-row drift"><span>DRIFT</span><b>' + e(data.drift) + '</b><i style="width:18%"></i></div>' +
        '<div class="calibration-state">' + e(data.calibration) + '</div></section>';
    }
  });
}());
