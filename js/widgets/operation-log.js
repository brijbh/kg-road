(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "operation-log",
    label: "Operation Log",
    summary: "Slow procedural feed",
    fields: [
      { key: "title", label: "LOG TITLE", type: "text" },
      { key: "lines", label: "LOG LINES", type: "textarea" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var lines = helpers.lines(data.lines).map(function (line, index) {
        return '<div class="log-line" style="--delay:' + index + '"><span>' +
          String(index + 1).padStart(2, "0") + '</span>' + e(line) + '</div>';
      }).join("");
      return '<section class="widget operation-log"><div class="widget-kicker">' +
        e(data.title) + '</div><div class="log-lines">' + lines + '</div></section>';
    }
  });
}());
