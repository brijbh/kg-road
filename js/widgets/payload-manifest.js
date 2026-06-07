(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "payload-manifest",
    label: "Payload Manifest",
    summary: "Fictional file list and states",
    fields: [
      { key: "title", label: "MANIFEST TITLE", type: "text" },
      { key: "files", label: "FILES (NAME | SIZE | STATUS)", type: "textarea" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var rows = helpers.lines(data.files).map(function (line, index) {
        var parts = line.split("|").map(function (part) { return part.trim(); });
        return '<div class="manifest-row" style="--delay:' + index + '"><span>' + e(parts[0] || "payload.bin") +
          '</span><b>' + e(parts[1] || "--") + '</b><em>' + e(parts[2] || "QUEUED") + '</em></div>';
      }).join("");
      return '<section class="widget payload-manifest"><div class="widget-kicker">' + e(data.title) +
        '</div><div class="manifest-list">' + rows + '</div></section>';
    }
  });
}());
