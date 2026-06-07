(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "orbit-track",
    label: "Orbit Track",
    summary: "Pass window and orbital sweep",
    fields: [
      { key: "satellite", label: "SATELLITE", type: "text" },
      { key: "orbit", label: "ORBIT", type: "text" },
      { key: "passWindow", label: "PASS WINDOW", type: "text" },
      { key: "groundTrack", label: "GROUND TRACK", type: "text" },
      { key: "scanCone", label: "SCAN CONE", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget orbit-track">' +
        '<div class="orbit-map" aria-label="Fictional orbital tracking map">' +
          '<img class="orbit-texture" src="images/main-globe.png" alt="Fictional satellite world map texture">' +
          '<svg viewBox="0 0 900 420" preserveAspectRatio="none" aria-hidden="true">' +
            '<path class="orbit-grid" d="M0 84H900M0 168H900M0 252H900M0 336H900M150 0V420M300 0V420M450 0V420M600 0V420M750 0V420"/>' +
            '<g class="night-land">' +
              '<path d="M34 112 92 76 170 92 231 70 314 111 302 177 219 195 136 177 71 201 29 164Z"/>' +
              '<path d="M282 222 348 176 428 199 485 178 562 229 540 306 444 326 374 294 311 315Z"/>' +
              '<path d="M585 96 666 72 756 108 844 91 874 172 790 218 711 197 638 231 578 177Z"/>' +
              '<path d="M610 274 700 250 817 286 872 350 774 380 686 350 610 372Z"/>' +
            '</g>' +
            '<g class="city-lights">' +
              '<circle cx="122" cy="124" r="2"/><circle cx="153" cy="141" r="1.5"/><circle cx="206" cy="116" r="1.6"/><circle cx="252" cy="145" r="1.5"/>' +
              '<circle cx="392" cy="228" r="2"/><circle cx="430" cy="252" r="1.4"/><circle cx="488" cy="238" r="1.5"/><circle cx="525" cy="278" r="1.7"/>' +
              '<circle cx="672" cy="133" r="2"/><circle cx="732" cy="144" r="1.5"/><circle cx="793" cy="164" r="1.5"/><circle cx="826" cy="128" r="1.4"/>' +
              '<circle cx="694" cy="312" r="1.5"/><circle cx="744" cy="336" r="1.6"/><circle cx="806" cy="326" r="1.7"/>' +
            '</g>' +
            '<path class="ground-band" d="M-40 252C130 120 280 160 420 214S670 348 940 150"/>' +
            '<path class="sat-flyby flyby-a" d="M-30 108C156 14 320 74 472 150S726 260 940 112"/>' +
            '<path class="sat-flyby flyby-b" d="M-20 330C170 244 326 308 470 238S724 82 930 176"/>' +
            '<path class="orbital-pass" d="M-20 310C170 42 360 85 510 176S746 306 920 66"/>' +
          '</svg>' +
          '<div class="satellite-dot flyby-dot-a"><i></i><span>ORBITAL FLYBY</span></div>' +
          '<div class="satellite-dot flyby-dot-b"><i></i><span>RELAY CANDIDATE</span></div>' +
          '<div class="station-marker"><i></i><span>' + e(data.groundTrack) + '</span></div>' +
          '<div class="sat-marker target-lock"><i></i><b></b><em></em><span>LOCKING / ' + e(data.satellite) + '</span></div>' +
          '<div class="scan-cone"><span>' + e(data.scanCone) + '</span></div>' +
        '</div>' +
        '<div class="orbit-meta"><span>ORBIT <b>' + e(data.orbit) + '</b></span><span>PASS WINDOW <b>' + e(data.passWindow) + '</b></span></div>' +
      '</section>';
    }
  });
}());
