(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "data-fields",
    label: "Data Fields",
    summary: "Operational telemetry rows",
    fields: [
      { key: "rows", label: "ROWS (LABEL: VALUE)", type: "textarea" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var rows = helpers.lines(data.rows).map(function (line) {
        var splitAt = line.indexOf(":");
        var label = splitAt === -1 ? "DATA" : line.slice(0, splitAt);
        var value = splitAt === -1 ? line : line.slice(splitAt + 1);
        return '<div class="data-row"><span>' + e(label.trim()) + '</span><strong>' + e(value.trim()) + '</strong></div>';
      }).join("");
      return '<section class="widget data-fields"><div class="widget-kicker">LIVE SYSTEM VALUES</div>' + rows + '</section>';
    }
  });
}());
