(function () {
  "use strict";

  var Propterm = window.Propterm;
  var sceneList = document.getElementById("scene-list");
  var widgetList = document.getElementById("widget-list");
  var fieldEditor = document.getElementById("field-editor");
  var preview = document.getElementById("scene-preview");
  var personality = document.getElementById("scene-personality");
  var playback = document.getElementById("playback-mode");
  var exportButton = document.getElementById("export-button");
  var fullscreenButton = document.getElementById("fullscreen-button");
  var canvasFrame = document.querySelector(".canvas-frame");
  var sceneStates = new Map();
  var refreshTimer;
  var state;

  function createSceneState(scene) {
    return {
      scene: scene,
      activeWidgets: scene.recommendedWidgets.slice(),
      widgetData: Propterm.utils.clone(scene.data),
      playbackMode: "auto"
    };
  }

  function getSceneState(scene) {
    if (!sceneStates.has(scene.id)) sceneStates.set(scene.id, createSceneState(scene));
    return sceneStates.get(scene.id);
  }

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderScenes() {
    sceneList.replaceChildren();
    Propterm.sceneRegistry.all().forEach(function (scene) {
      var button = element("button", "scene-button");
      button.type = "button";
      button.style.setProperty("--scene-accent", scene.accents.primary);
      button.setAttribute("aria-pressed", String(scene.id === state.scene.id));
      button.appendChild(element("strong", "", scene.label.toUpperCase()));
      button.appendChild(element("small", "", scene.description));
      button.addEventListener("click", function () { selectScene(scene.id); });
      sceneList.appendChild(button);
    });
  }

  function renderWidgets() {
    widgetList.replaceChildren();
    Propterm.widgetRegistry.all().forEach(function (definition) {
      var button = element("button", "widget-toggle");
      var active = state.activeWidgets.includes(definition.id);
      button.type = "button";
      button.setAttribute("aria-pressed", String(active));
      button.appendChild(element("strong", "", definition.label.toUpperCase()));
      button.appendChild(element("small", "", definition.summary));
      button.addEventListener("click", function () { toggleWidget(definition.id); });
      widgetList.appendChild(button);
    });
  }

  function renderEditor() {
    fieldEditor.replaceChildren();
    if (!state.activeWidgets.length) {
      fieldEditor.appendChild(element("div", "empty-message", "Enable a widget to edit its story values."));
      return;
    }

    state.activeWidgets.forEach(function (widgetId) {
      var definition = Propterm.widgetRegistry.get(widgetId);
      if (!definition) return;
      var group = element("section", "editor-group");
      group.appendChild(element("h3", "", definition.label.toUpperCase()));

      definition.fields.forEach(function (field) {
        var wrap = element("div", "editor-field");
        var inputId = "field-" + widgetId + "-" + field.key;
        var label = element("label", "", field.label);
        var input = document.createElement(field.type === "textarea" ? "textarea" : "input");
        label.htmlFor = inputId;
        input.id = inputId;
        input.value = state.widgetData[widgetId] && state.widgetData[widgetId][field.key] || "";
        input.addEventListener("input", function () {
          state.widgetData[widgetId] = state.widgetData[widgetId] || {};
          state.widgetData[widgetId][field.key] = input.value;
          schedulePreview();
        });
        wrap.append(label, input);
        group.appendChild(wrap);
      });
      fieldEditor.appendChild(group);
    });
  }

  function refreshPreview() {
    window.clearTimeout(refreshTimer);
    preview.srcdoc = Propterm.canvasEngine.buildDocument(state);
  }

  function schedulePreview() {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(refreshPreview, 120);
  }

  function selectScene(sceneId) {
    var scene = Propterm.sceneRegistry.get(sceneId);
    if (!scene) return;
    state = getSceneState(scene);
    playback.value = state.playbackMode;
    personality.textContent = scene.personality;
    renderScenes();
    renderWidgets();
    renderEditor();
    refreshPreview();
  }

  function toggleWidget(widgetId) {
    var index = state.activeWidgets.indexOf(widgetId);
    if (index === -1) {
      state.activeWidgets.push(widgetId);
      state.widgetData[widgetId] = state.widgetData[widgetId] || {};
    } else {
      state.activeWidgets.splice(index, 1);
    }
    renderWidgets();
    renderEditor();
    refreshPreview();
  }

  playback.addEventListener("change", function () {
    state.playbackMode = playback.value;
    refreshPreview();
  });

  exportButton.addEventListener("click", function () {
    Propterm.exportEngine.download(state);
  });

  fullscreenButton.addEventListener("click", function () {
    if (canvasFrame.requestFullscreen) canvasFrame.requestFullscreen();
  });

  state = getSceneState(Propterm.sceneRegistry.all()[0]);
  selectScene(state.scene.id);

  // TODO: Add preset import/export and local persistence without introducing a backend.
  // TODO: Add widescreen, ultrawide, vertical, and cockpit aspect-ratio controls.
}());
