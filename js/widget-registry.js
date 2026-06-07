(function () {
  "use strict";
  window.Propterm = window.Propterm || {};

  var registry = new Map();
  (Propterm.widgetDefinitions || []).forEach(function (definition) {
    registry.set(definition.id, definition);
  });

  Propterm.widgetRegistry = {
    all: function () { return Array.from(registry.values()); },
    get: function (id) { return registry.get(id); },
    has: function (id) { return registry.has(id); }
  };

  // TODO: Register new widgets in js/widgets/ and include their script in index.html.
}());
