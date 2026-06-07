(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "decode-stream",
    label: "Decode Stream",
    summary: "Fictional decoded frames",
    fields: [
      { key: "title", label: "STREAM TITLE", type: "text" },
      { key: "frames", label: "DECODED FRAMES", type: "textarea" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var frames = helpers.lines(data.frames).map(function (line, index) {
        return '<div class="decode-frame" style="--delay:' + index + '"><span>FR-' + String(index + 1).padStart(3, "0") + '</span><b>' + e(line) + '</b></div>';
      }).join("");
      return '<section class="widget decode-stream"><div class="widget-kicker">' + e(data.title) + '</div><div class="decode-list">' + frames + '</div></section>';
    }
  });
}());
