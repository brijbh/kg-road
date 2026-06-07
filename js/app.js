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
      systemData: Propterm.utils.clone(scene.system || { name: scene.label, agency: "FICTIONAL OPERATIONS DISPLAY" }),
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
    state.scene.recommendedWidgets.forEach(function (widgetId) {
      var definition = Propterm.widgetRegistry.get(widgetId);
      if (!definition) return;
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

    var systemGroup = element("section", "editor-group");
    systemGroup.appendChild(element("h3", "", "SYSTEM IDENTITY"));
    [
      { key: "name", label: "SCENE / SYSTEM NAME" },
      { key: "agency", label: "AGENCY / SUBTITLE" }
    ].forEach(function (field) {
      var wrap = element("div", "editor-field");
      var inputId = "system-" + field.key;
      var label = element("label", "", field.label);
      var input = document.createElement("input");
      label.htmlFor = inputId;
      input.id = inputId;
      input.value = state.systemData[field.key] || "";
      input.addEventListener("input", function () {
        state.systemData[field.key] = input.value;
        schedulePreview();
      });
      wrap.append(label, input);
      systemGroup.appendChild(wrap);
    });
    fieldEditor.appendChild(systemGroup);

    if (!state.activeWidgets.length) {
      fieldEditor.appendChild(element("div", "empty-message", "Enable a widget to edit its story values."));
      return;
    }

    state.activeWidgets.forEach(function (widgetId) {
      var definition = Propterm.widgetRegistry.get(widgetId);
      if (!definition) return;
      var group = element("section", "editor-group");
      group.appendChild(element("h3", "", definition.label.toUpperCase()));

      if (widgetId === "face-scan") {
        group.appendChild(renderImageControl(widgetId));
      }

      definition.fields.forEach(function (field) {
        var wrap = element("div", "editor-field");
        var inputId = "field-" + widgetId + "-" + field.key;
        var label = element("label", "", field.label);
        var input;
        if (field.type === "textarea") {
          input = document.createElement("textarea");
        } else if (field.type === "select") {
          input = document.createElement("select");
          (field.options || []).forEach(function (optionValue) {
            var option = document.createElement("option");
            option.value = optionValue;
            option.textContent = optionValue.toUpperCase();
            input.appendChild(option);
          });
        } else {
          input = document.createElement("input");
        }
        label.htmlFor = inputId;
        input.id = inputId;
        input.value = state.widgetData[widgetId] && state.widgetData[widgetId][field.key] || "";
        input.addEventListener(field.type === "select" ? "change" : "input", function () {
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

  function renderImageControl(widgetId) {
    var wrap = element("div", "image-control");
    var previewWrap = element("div", "image-preview");
    var imageDataUrl = state.widgetData[widgetId] && state.widgetData[widgetId].imageDataUrl;

    if (imageDataUrl) {
      var image = document.createElement("img");
      image.src = imageDataUrl;
      image.alt = "Local subject preview";
      previewWrap.appendChild(image);
    } else {
      previewWrap.appendChild(element("span", "", "NO SUBJECT IMAGE"));
    }

    var actions = element("div", "image-actions");
    var uploadLabel = element("label", "image-upload", imageDataUrl ? "REPLACE IMAGE" : "UPLOAD IMAGE");
    var fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/png,image/jpeg,image/webp,image/gif";
    fileInput.addEventListener("change", async function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) return;
      var allowed = ["image/png", "image/jpeg", "image/webp", "image/gif"];
      if (!allowed.includes(file.type) || file.size > 5 * 1024 * 1024) {
        window.alert("Choose a PNG, JPEG, WebP, or GIF image smaller than 5 MB.");
        fileInput.value = "";
        return;
      }
      try {
        state.widgetData[widgetId].imageDataUrl = await Propterm.utils.fileToDataUrl(file);
        renderEditor();
        refreshPreview();
      } catch (error) {
        window.alert("The selected image could not be read locally.");
      }
    });
    uploadLabel.appendChild(fileInput);
    actions.appendChild(uploadLabel);

    if (imageDataUrl) {
      var clearButton = element("button", "image-clear", "CLEAR");
      clearButton.type = "button";
      clearButton.addEventListener("click", function () {
        state.widgetData[widgetId].imageDataUrl = "";
        renderEditor();
        refreshPreview();
      });
      actions.appendChild(clearButton);
    }

    wrap.append(previewWrap, actions);
    return wrap;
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
