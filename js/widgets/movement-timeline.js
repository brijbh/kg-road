(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "movement-timeline",
    label: "Movement Timeline",
    summary: "Investigative breadcrumb history",
    fields: [
      { key: "entries", label: "TIMELINE ENTRIES", type: "textarea" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var entries = helpers.lines(data.entries).map(function (line, index) {
        var separator = line.indexOf("—");
        if (separator === -1) separator = line.indexOf("-");
        var time = separator === -1 ? "--:--" : line.slice(0, separator).trim();
        var event = separator === -1 ? line : line.slice(separator + 1).trim();
        return '<div class="timeline-entry" style="--delay:' + index + '"><i></i><time>' +
          e(time) + '</time><span>' + e(event) + '</span></div>';
      }).join("");
      return '<section class="widget movement-timeline"><div class="widget-kicker">MOVEMENT / EVENT HISTORY</div>' +
        '<div class="timeline-list">' + entries + '</div></section>';
    }
  });
}());
