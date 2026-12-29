(function(){
  "use strict";

  var st = window.__corridorState;
  var WINGS = window.WINGS;
  var STOPS = window.STOPS;
  var BEATS = st.BEATS;
  var reduced = st.reduced;
  var panelEls = st.panelEls;
  var listOpen = st.listOpen;
  var galleryOpen = st.galleryOpen;
  var goList = st.goList;
  var openGallery = st.openGallery;
  var syncSoundBtn = st.syncSoundBtn;

  var $ = function(s){ return document.querySelector(s); };
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

  if (typeof THREE === "undefined"){
    document.body.classList.add("no-gl");
    goList();
    return;
  }

  /* ================= navigation state ================= */
  var targetP = 0, curP = 0, velP = 0, heldDir = 0;
  function clampBeat(v){ return Math.max(0, Math.min(BEATS - 1, v)); }
  function scrollToBeat(i){ targetP = clampBeat(i); if (reduced) curP = targetP; }
  function walkBy(d){ targetP = clampBeat(targetP + d); if (reduced) curP = targetP; }

  $("#walkBtn").addEventListener("click", function(){ scrollToBeat(1); });
  $("#backBtn").addEventListener("click", function(){ scrollToBeat(0); });
  $("#anchorName").addEventListener("click", function(){ scrollToBeat(0); });
  $("#anchorDoor").addEventListener("click", function(){ scrollToBeat(BEATS - 1); });

  var rail = $("#rail"), railBtns = [];
  var stopNames = ["Entrance"].concat(STOPS.map(function(s){ return s.title; })).concat(["Let's talk"]);
  for (var r = 0; r < BEATS; r++){
    (function(i){
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Go to " + stopNames[i]);
      b.innerHTML = "<i></i>";
      b.addEventListener("click", function(){ scrollToBeat(i); });
      rail.appendChild(b);
      railBtns.push(b);
    })(r);
  }

  /* ================= renderer / scene ================= */
  var canvas = $("#gl"), renderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas: canvas, antialias: true, powerPreference: "high-performance"});
  } catch(e){
    document.body.classList.add("no-gl");
    goList();
    return;
  }

  var isPhone = Math.min(window.innerWidth, window.innerHeight) < 760;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 1.5 : 2.0));
  if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = false;

  var maxAniso = renderer.capabilities && renderer.capabilities.getMaxAnisotropy
    ? Math.min(8, renderer.capabilities.getMaxAnisotropy())
    : 4;

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030816);
  scene.fog = new THREE.FogExp2(0x060f22, 0.0066);
  var camera = new THREE.PerspectiveCamera(56, 1, 0.1, 480);

  /* 4 wall-mounted sculptural exhibits along the architectural night skywalk */
  var Z_START = 8.0;
  var FRAME_Z0 = -13.0;
  var SPACING = 16.5;
  var frameZ = STOPS.map(function(_, i){ return FRAME_Z0 - i * SPACING; });
  var DOOR_Z = frameZ[frameZ.length - 1] - 16;
  var DECK_END = DOOR_Z - 4.0;

  function srgb(t){ if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; return t; }
  function canvasTex(w, h, draw){
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    var t = srgb(new THREE.CanvasTexture(c));
    t.anisotropy = maxAniso;
    return t;
  }

  var softGlowTex = canvasTex(128, 128, function(x){
    var g = x.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, "rgba(255,244,220,0.95)");
    g.addColorStop(0.32, "rgba(180,206,245,0.28)");
    g.addColorStop(1, "rgba(120,160,220,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  });

  /* ================= TRUE 3D STARRY NIGHT SKY ================= */
  var skyUniforms = { uTime: { value: 0 } };
  var starUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: renderer.getPixelRatio() }
  };

  (function starryNightSky(){
    var domeGeo = new THREE.SphereGeometry(340, 64, 40);
    var domeMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: skyUniforms,
      vertexShader:
        "varying vec3 vDir;" +
        "void main(){" +
        "  vDir = normalize(position);" +
        "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);" +
        "}",
      fragmentShader:
        "varying vec3 vDir;" +
        "float hash3(vec3 p){" +
        "  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));" +
        "  p *= 17.0;" +
        "  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));" +
        "}" +
        "float noise3(vec3 x){" +
        "  vec3 i = floor(x); vec3 f = fract(x);" +
        "  f = f * f * (3.0 - 2.0 * f);" +
        "  return mix(" +
        "    mix(mix(hash3(i+vec3(0,0,0)), hash3(i+vec3(1,0,0)), f.x)," +
        "        mix(hash3(i+vec3(0,1,0)), hash3(i+vec3(1,1,0)), f.x), f.y)," +
        "    mix(mix(hash3(i+vec3(0,0,1)), hash3(i+vec3(1,0,1)), f.x)," +
        "        mix(hash3(i+vec3(0,1,1)), hash3(i+vec3(1,1,1)), f.x), f.y), f.z);" +
        "}" +
        "float fbm(vec3 p){" +
        "  float s = 0.0; float a = 0.5;" +
        "  for(int i = 0; i < 4; i++){ s += a * noise3(p); p *= 2.04; a *= 0.5; }" +
        "  return s;" +
        "}" +
        "void main(){" +
        "  vec3 d = normalize(vDir);" +
        "  float h = clamp(d.y, -0.2, 1.0);" +
        "  vec3 zenith  = vec3(0.012, 0.028, 0.075);" +
        "  vec3 midSky  = vec3(0.036, 0.078, 0.175);" +
        "  vec3 horizon = vec3(0.075, 0.145, 0.255);" +
        "  vec3 below   = vec3(0.014, 0.030, 0.062);" +
        "  vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.28, h));" +
        "  col = mix(col, zenith, smoothstep(0.24, 0.78, h));" +
        "  col = mix(below, col, smoothstep(-0.08, 0.02, h));" +
        "  vec3 mwAxis = normalize(vec3(0.56, 0.62, -0.55));" +
        "  float bandDist = abs(dot(d, mwAxis));" +
        "  float band = exp(-bandDist * bandDist * 14.0) * smoothstep(0.02, 0.22, h);" +
        "  float n1 = fbm(d * 5.2 + vec3(1.2, 0.4, 2.7));" +
        "  float n2 = fbm(d * 11.5 - vec3(0.8, 1.5, 0.3));" +
        "  float dust = smoothstep(0.32, 0.72, n1) * (0.65 + 0.35 * n2);" +
        "  float darkLane = smoothstep(0.45, 0.68, fbm(d * 8.5 + vec3(4.1, 2.0, 1.0))) * exp(-bandDist * bandDist * 55.0);" +
        "  vec3 mwCol = mix(vec3(0.15, 0.24, 0.44), vec3(0.32, 0.36, 0.52), n2);" +
        "  col += mwCol * band * dust * 0.46;" +
        "  col *= (1.0 - darkLane * band * 0.32);" +
        "  vec3 moonDir = normalize(vec3(-0.22, 0.24, -0.94));" +
        "  float mDot = max(0.0001, dot(d, moonDir));" +
        "  col += vec3(0.14, 0.19, 0.29) * pow(mDot, 12.0) * 0.55;" +
        "  col += vec3(0.28, 0.30, 0.36) * pow(mDot, 90.0) * 0.45;" +
        "  gl_FragColor = vec4(col, 1.0);" +
        "}"
    });
    scene.add(new THREE.Mesh(domeGeo, domeMat));

    var starCount = isPhone ? 1800 : 3400;
    var sPos = new Float32Array(starCount * 3);
    var sCol = new Float32Array(starCount * 3);
    var sSize = new Float32Array(starCount);
    var sPhase = new Float32Array(starCount);
    var starPalette = [
      [0.78, 0.88, 1.00], [0.95, 0.96, 1.00],
      [1.00, 0.94, 0.82], [0.98, 0.84, 0.64]
    ];
    for (var i = 0; i < starCount; i++){
      var theta = Math.random() * Math.PI * 2;
      var elev = Math.asin(0.02 + Math.pow(Math.random(), 0.72) * 0.97);
      var R = 290 + Math.random() * 20;
      sPos[i*3]   = Math.cos(theta) * Math.cos(elev) * R;
      sPos[i*3+1] = Math.sin(elev) * R;
      sPos[i*3+2] = Math.sin(theta) * Math.cos(elev) * R - 32;
      var c = starPalette[(Math.random() * starPalette.length) | 0];
      var mag = Math.pow(Math.random(), 3.2);
      sCol[i*3] = c[0]; sCol[i*3+1] = c[1]; sCol[i*3+2] = c[2];
      sSize[i] = 1.4 + mag * 4.8;
      sPhase[i] = Math.random() * 6.283;
    }
    var starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    starGeo.setAttribute("aColor", new THREE.BufferAttribute(sCol, 3));
    starGeo.setAttribute("aSize", new THREE.BufferAttribute(sSize, 1));
    starGeo.setAttribute("aPhase", new THREE.BufferAttribute(sPhase, 1));
    var starMat = new THREE.ShaderMaterial({
      uniforms: starUniforms,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      vertexShader:
        "attribute vec3 aColor; attribute float aSize; attribute float aPhase;" +
        "uniform float uTime; uniform float uPixelRatio;" +
        "varying vec3 vColor; varying float vAlpha;" +
        "void main(){" +
        "  vColor = aColor;" +
        "  vAlpha = 0.72 + 0.28 * sin(uTime * (1.1 + fract(aPhase) * 2.2) + aPhase * 6.0);" +
        "  vec4 mv = modelViewMatrix * vec4(position, 1.0);" +
        "  gl_PointSize = aSize * uPixelRatio;" +
        "  gl_Position = projectionMatrix * mv;" +
        "}",
      fragmentShader:
        "varying vec3 vColor; varying float vAlpha;" +
        "void main(){" +
        "  float d = length(gl_PointCoord - vec2(0.5));" +
        "  if (d > 0.5) discard;" +
        "  float core = exp(-d * d * 24.0);" +
        "  float halo = (1.0 - smoothstep(0.0, 0.5, d)) * 0.35;" +
        "  gl_FragColor = vec4(vColor, (core + halo) * vAlpha);" +
        "}"
    });
    scene.add(new THREE.Points(starGeo, starMat));

    var moonTex = canvasTex(256, 256, function(x){
      var g = x.createRadialGradient(118, 118, 14, 128, 128, 128);
      g.addColorStop(0, "#fdf8eb"); g.addColorStop(0.75, "#e6dfc9"); g.addColorStop(1, "#bfc6d4");
      x.fillStyle = g; x.fillRect(0, 0, 256, 256);
      [[92,96,36,0.14],[156,112,30,0.12],[116,152,26,0.11],[78,146,20,0.09],[148,162,22,0.10],[128,78,18,0.08]].forEach(function(m){
        var mg = x.createRadialGradient(m[0], m[1], 2, m[0], m[1], m[2]);
        mg.addColorStop(0, "rgba(95,108,132," + m[3] + ")");
        mg.addColorStop(1, "rgba(95,108,132,0)");
        x.fillStyle = mg; x.beginPath(); x.arc(m[0], m[1], m[2], 0, Math.PI * 2); x.fill();
      });
    });
    var moonPos = new THREE.Vector3(-42, 48, -195);
    var moon = new THREE.Mesh(
      new THREE.SphereGeometry(6.2, 32, 24),
      new THREE.MeshBasicMaterial({map: moonTex, fog: false})
    );
    moon.position.copy(moonPos);
    scene.add(moon);
    var moonHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: softGlowTex, transparent: true, opacity: 0.46,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false
    }));
    moonHalo.position.copy(moonPos);
    moonHalo.scale.set(42, 42, 1);
    scene.add(moonHalo);

    var ridgeGeo = new THREE.CylinderGeometry(230, 230, 34, 96, 1, true);
    var ridgeMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, depthWrite: false, fog: false,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "varying vec2 vUv;" +
        "void main(){" +
        "  float a = vUv.x * 6.2831853;" +
        "  float h1 = 0.42 + 0.16 * sin(a * 3.0 + 0.5) + 0.09 * sin(a * 7.0 + 1.8) + 0.04 * sin(a * 17.0);" +
        "  float h2 = 0.28 + 0.12 * sin(a * 4.0 + 2.2) + 0.07 * sin(a * 11.0 - 0.6) + 0.03 * cos(a * 23.0);" +
        "  float m1 = 1.0 - smoothstep(h1 - 0.015, h1 + 0.015, vUv.y);" +
        "  float m2 = 1.0 - smoothstep(h2 - 0.012, h2 + 0.012, vUv.y);" +
        "  vec3 col = mix(vec3(0.028, 0.056, 0.112), vec3(0.014, 0.030, 0.062), m2);" +
        "  float alpha = max(m1 * 0.72, m2 * 0.92) * smoothstep(0.0, 0.12, vUv.y);" +
        "  gl_FragColor = vec4(col, alpha);" +
        "}"
    });
    var ridge = new THREE.Mesh(ridgeGeo, ridgeMat);
    ridge.position.set(0, 7.5, -35);
    scene.add(ridge);
  })();

  /* ---------- occasional subtle shooting star ---------- */
  var shootLine, shootMat, shootState = { active: false, t: 0, next: 3.5, start: new THREE.Vector3(), dir: new THREE.Vector3() };
  (function initShootingStar(){
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(6), 3));
    shootMat = new THREE.LineBasicMaterial({color: 0xeef5ff, transparent: true, opacity: 0, fog: false});
    shootLine = new THREE.Line(g, shootMat);
    scene.add(shootLine);
  })();

  /* ---------- calm starry obsidian mirror water ---------- */
  var waterUniforms = { uTime: { value: 0 } };
  (function mirrorWater(){
    var waterMat = new THREE.ShaderMaterial({
      uniforms: waterUniforms,
      vertexShader:
        "varying vec3 vWorld; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWorld = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }",
      fragmentShader:
        "uniform float uTime; varying vec3 vWorld;" +
        "void main(){" +
        "  float d = abs(vWorld.x);" +
        "  float w1 = sin(vWorld.z * 0.52 - uTime * 0.55 + sin(vWorld.x * 0.55) * 1.2);" +
        "  float w2 = sin(vWorld.x * 1.15 + vWorld.z * 0.24 + uTime * 0.38);" +
        "  float shimmer = smoothstep(0.55, 1.0, (w1 + w2) * 0.5);" +
        "  vec3 base = mix(vec3(0.014, 0.032, 0.068), vec3(0.008, 0.018, 0.042), smoothstep(0.0, 56.0, d));" +
        "  float railGlow = exp(-pow(d - 3.1, 2.0) * 0.36);" +
        "  vec3 bronzeRefl = vec3(0.24, 0.17, 0.09) * railGlow * (0.24 + 0.12 * shimmer);" +
        "  float moonStreak = exp(-pow(vWorld.x + 18.0, 2.0) * 0.0045) * (1.0 - smoothstep(-85.0, 5.0, vWorld.z));" +
        "  vec3 moonRefl = vec3(0.20, 0.28, 0.42) * moonStreak * (0.32 + 0.36 * shimmer);" +
        "  vec3 col = base + bronzeRefl + moonRefl;" +
        "  float fogF = smoothstep(32.0, 190.0, length(vWorld.xz - vec2(0.0, -28.0)));" +
        "  col = mix(col, vec3(0.024, 0.052, 0.105), fogF);" +
        "  gl_FragColor = vec4(col, 1.0);" +
        "}"
    });
    var water = new THREE.Mesh(new THREE.PlaneGeometry(420, 380, 1, 1), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -1.65, -45);
    scene.add(water);
  })();

  /* ---------- soft museum lighting ---------- */
  scene.add(new THREE.HemisphereLight(0x9fb8db, 0x0b1522, 0.72));
  var moonLight = new THREE.DirectionalLight(0xb8d0ee, 0.44);
  moonLight.position.set(-34, 40, -60);
  scene.add(moonLight);

  var keyLight = new THREE.SpotLight(0xffe9c8, 42, 22, 0.78, 0.82, 1.6);
  scene.add(keyLight); scene.add(keyLight.target);
  var fillLight = new THREE.PointLight(0x88acd4, 14, 24, 1.8);
  scene.add(fillLight);
  var doorLight = new THREE.PointLight(0xffe8c2, 46, 52, 1.6);
  doorLight.position.set(0, 2.9, DOOR_Z + 3.5);
  scene.add(doorLight);

  /* ================= SCULPTURAL ARCHITECTURAL GALLERY (Ando / Scarpa / Turrell inspired) ================= */
  var concreteTex = canvasTex(512, 512, function(x, w, h){
    x.fillStyle = "#192431";
    x.fillRect(0, 0, w, h);
    /* Subtle board-formed concrete horizontal ties and fine architectural grain */
    x.strokeStyle = "rgba(195,215,238,0.055)";
    x.lineWidth = 1.5;
    for (var i = 0; i <= 8; i++){
      x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke();
    }
    x.fillStyle = "rgba(8,14,22,0.35)";
    for (var r = 0; r < 4; r++){
      for (var c = 0; c < 4; c++){
        x.beginPath(); x.arc(64 + c * 128, 32 + r * 128, 3, 0, Math.PI * 2); x.fill();
      }
    }
    for (var j = 0; j < 900; j++){
      x.fillStyle = "rgba(255,255,255," + (Math.random() * 0.028) + ")";
      x.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  });
  concreteTex.wrapS = concreteTex.wrapT = THREE.RepeatWrapping;

  var slateMat = new THREE.MeshStandardMaterial({map: concreteTex, color: 0x8ea0b5, roughness: 0.72, metalness: 0.12});
  var deepBlockMat = new THREE.MeshStandardMaterial({color: 0x101925, roughness: 0.82, metalness: 0.14});
  var bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xa48352, roughness: 0.34, metalness: 0.86,
    emissive: 0x593e18, emissiveIntensity: 0.09
  });
  var slitLightMat = new THREE.MeshBasicMaterial({color: 0xe6c181});

  (function architecturalCorridor(){
    var deckLen = Z_START - DECK_END;
    var deckZ = (Z_START + DECK_END) / 2;

    var deckTex = canvasTex(512, 512, function(x, w, h){
      x.fillStyle = "#111a24";
      x.fillRect(0, 0, w, h);
      x.strokeStyle = "rgba(205, 222, 240, 0.08)";
      x.lineWidth = 2;
      for (var i = 0; i <= 4; i++){
        x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke();
      }
      x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke();
      /* Subtle travertine inlay border bands */
      x.fillStyle = "rgba(226, 179, 104, 0.05)";
      x.fillRect(24, 0, 14, h); x.fillRect(w - 38, 0, 14, h);
      for (var j = 0; j < 650; j++){
        x.fillStyle = "rgba(255,255,255," + (Math.random() * 0.025) + ")";
        x.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      }
    });
    deckTex.wrapS = deckTex.wrapT = THREE.RepeatWrapping;
    deckTex.repeat.set(1, deckLen / 6);

    var deck = new THREE.Mesh(
      new THREE.BoxGeometry(6.1, 0.30, deckLen),
      new THREE.MeshStandardMaterial({map: deckTex, color: 0xa8b8c8, roughness: 0.42, metalness: 0.2})
    );
    deck.position.set(0, -0.15, deckZ);
    scene.add(deck);

    /* Stepped concrete curb plinths + frameless glass + recessed floor light lines */
    [-1, 1].forEach(function(s){
      var curb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, deckLen), deepBlockMat);
      curb.position.set(s * 3.08, -0.16, deckZ);
      scene.add(curb);

      var glass = new THREE.Mesh(
        new THREE.PlaneGeometry(deckLen, 0.92),
        new THREE.MeshPhysicalMaterial({
          color: 0xa8c6e0, transparent: true, opacity: 0.09,
          roughness: 0.06, metalness: 0.04, side: THREE.DoubleSide, depthWrite: false
        })
      );
      glass.rotation.y = Math.PI / 2;
      glass.position.set(s * 2.94, 0.48, deckZ);
      glass.renderOrder = 4;
      scene.add(glass);

      var railTop = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, deckLen), bronzeMat);
      railTop.position.set(s * 2.94, 0.96, deckZ);
      scene.add(railTop);

      var floorStrip = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.014, deckLen), slitLightMat);
      floorStrip.position.set(s * 2.66, 0.008, deckZ);
      scene.add(floorStrip);
    });

    /* Rhythmic sculptural architectural blocks, cantilevered sky-aperture baffles & water monoliths */
    var bayZ = [];
    for (var z = 4.5; z > DECK_END + 4; z -= 8.2) bayZ.push(z);

    bayZ.forEach(function(bz, idx){
      var side = idx % 2 === 0 ? -1 : 1;

      /* 1. Asymmetric cantilevered concrete L-baffle overhead framing open sky rectangles (Turrell skyspace feel) */
      var pillarH = 4.65 + (idx % 3) * 0.32;
      var pillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, pillarH, 0.88), slateMat);
      pillar.position.set(side * 3.28, pillarH / 2 - 0.15, bz);
      scene.add(pillar);

      /* Stepped Carlo Scarpa reveal collar on the monolith */
      var collar = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.24, 1.02), deepBlockMat);
      collar.position.set(side * 3.28, 1.2 + (idx % 2) * 0.55, bz);
      scene.add(collar);

      /* Razor-thin vertical architectural light slit embedded in monolith face */
      var vSlit = new THREE.Mesh(new THREE.BoxGeometry(0.03, pillarH - 1.1, 0.04), slitLightMat);
      vSlit.position.set(side * 3.06, pillarH / 2 + 0.1, bz);
      scene.add(vSlit);

      /* Cantilevered horizontal sky baffle extending partway across the corridor */
      var baffleW = 4.4 + (idx % 2) * 1.4;
      var baffle = new THREE.Mesh(new THREE.BoxGeometry(baffleW, 0.24, 0.62), slateMat);
      baffle.position.set(side * (3.28 - baffleW / 2 + 0.2), pillarH - 0.12, bz);
      scene.add(baffle);

      var bTrim = new THREE.Mesh(new THREE.BoxGeometry(baffleW - 0.3, 0.03, 0.05), bronzeMat);
      bTrim.position.set(side * (3.28 - baffleW / 2 + 0.2), pillarH - 0.25, bz);
      scene.add(bTrim);

      /* 2. Opposite-side sculptural floating stepped monolith rising from the mirror lake */
      var waterX = -side * (5.2 + (idx % 3) * 1.35);
      var waterH = 1.65 + ((idx * 7) % 4) * 0.65;
      var waterW = 1.2 + (idx % 2) * 0.65;
      var waterD = 1.8 + ((idx + 1) % 3) * 0.7;
      var monolith = new THREE.Mesh(new THREE.BoxGeometry(waterW, waterH, waterD), deepBlockMat);
      monolith.position.set(waterX, -1.65 + waterH / 2, bz - 1.8);
      scene.add(monolith);

      /* Stepped secondary cap block with faint warm bronze edge */
      var capBlock = new THREE.Mesh(new THREE.BoxGeometry(waterW * 0.62, 0.42, waterD * 0.62), slateMat);
      capBlock.position.set(waterX + side * 0.18, -1.65 + waterH + 0.21, bz - 1.5);
      scene.add(capBlock);

      var mSlit = new THREE.Mesh(new THREE.BoxGeometry(0.03, waterH * 0.55, 0.03), slitLightMat);
      mSlit.position.set(waterX + side * (waterW / 2 + 0.01), -1.65 + waterH * 0.55, bz - 1.8);
      scene.add(mSlit);
    });
  })();

  /* ---------- stepped Scarpa-style recessed wall alcoves & exhibits ---------- */
  var frameBackMat = new THREE.MeshStandardMaterial({color: 0x0b121a, roughness: 0.78, metalness: 0.15});

  /* Face-centered UV framing using Apple Vision coordinates (focusX in [0..1], focusY in [0..1] from bottom) */
  function coverFit(tex, imgAspect, frameAspect, focusX, focusY, zoom){
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    var fx = typeof focusX === "number" ? focusX : 0.5;
    var fy = typeof focusY === "number" ? focusY : 0.5;
    var z = typeof zoom === "number" ? Math.max(1.0, zoom) : 1.0;

    var repX = 1.0, repY = 1.0;
    if (imgAspect > frameAspect){
      repX = (frameAspect / imgAspect) / z;
      repY = 1.0 / z;
    } else {
      repX = 1.0 / z;
      repY = (imgAspect / frameAspect) / z;
    }
    var offX = Math.max(0, Math.min(1 - repX, fx - repX * 0.5));
    var offY = Math.max(0, Math.min(1 - repY, fy - repY * 0.5));
    tex.repeat.set(repX, repY);
    tex.offset.set(offX, offY);
    tex.needsUpdate = true;
  }

  function buildSculpturalAlcove(side, z, wallW, wallH){
    var bay = new THREE.Group();
    /* 3 layered stepped architectural backing blocks (Scarpa stepped reveal) */
    var outer = new THREE.Mesh(new THREE.BoxGeometry(0.28, wallH + 0.45, wallW + 1.1), deepBlockMat);
    outer.position.set(side * 0.18, (wallH + 0.45) / 2, 0);
    bay.add(outer);

    var mid = new THREE.Mesh(new THREE.BoxGeometry(0.20, wallH + 0.15, wallW + 0.55), slateMat);
    mid.position.set(side * 0.06, (wallH + 0.15) / 2, 0);
    bay.add(mid);

    var inner = new THREE.Mesh(new THREE.BoxGeometry(0.14, wallH - 0.15, wallW), deepBlockMat);
    inner.position.set(0, (wallH - 0.15) / 2, 0);
    bay.add(inner);

    /* Thin bronze accent reveal lines flanking the alcove */
    [-1, 1].forEach(function(es){
      var edgeLine = new THREE.Mesh(new THREE.BoxGeometry(0.03, wallH - 0.6, 0.035), bronzeMat);
      edgeLine.position.set(-side * 0.06, wallH / 2, es * (wallW / 2 + 0.14));
      bay.add(edgeLine);
    });

    /* Grounded sculptural stone bench / plinth below the artwork */
    var plinth = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, wallW + 0.3), slateMat);
    plinth.position.set(-side * 0.1, 0.12, 0);
    bay.add(plinth);

    bay.position.set(side * 2.95, 0, z);
    scene.add(bay);
  }

  function buildWallExhibit(s, w, h){
    var grp = new THREE.Group();
    var back = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), frameBackMat);
    grp.add(back);

    var innerW = w - 0.12;
    var innerH = h - 0.12;
    var frameAspect = innerW / innerH;
    var tex = null;

    if (s.video){
      tex = new THREE.TextureLoader().load(s.poster, function(t){
        srgb(t); t.anisotropy = maxAniso;
        coverFit(t, t.image.width / t.image.height, frameAspect, 0.5, 0.5, 1.0);
      });
    } else if (s.img){
      tex = new THREE.TextureLoader().load(s.img, function(t){
        srgb(t);
        t.anisotropy = maxAniso;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.magFilter = THREE.LinearFilter;
        coverFit(t, t.image.width / t.image.height, frameAspect, s.uvFocusX, s.uvFocusY, s.uvZoom);
      });
    }

    var mat = new THREE.MeshStandardMaterial({
      map: tex, roughness: 0.48, metalness: 0.02,
      emissive: 0xffffff, emissiveMap: tex,
      emissiveIntensity: s.isVideoAI ? 0.34 : 0.22
    });
    var art = new THREE.Mesh(new THREE.PlaneGeometry(innerW, innerH), mat);
    art.position.z = 0.036;
    grp.add(art);

    var bw = 0.05;
    [[0, h/2-bw/2, w, bw],[0, -h/2+bw/2, w, bw],[-w/2+bw/2, 0, bw, h],[w/2-bw/2, 0, bw, h]].forEach(function(r){
      var rail = new THREE.Mesh(new THREE.BoxGeometry(r[2], r[3], 0.08), bronzeMat);
      rail.position.set(r[0], r[1], 0.008);
      grp.add(rail);
    });

    return {grp: grp, art: art, frameAspect: frameAspect};
  }

  var frameObjs = [];
  var clickableMeshes = [];
  var sunsetStopIdx = -1;
  var sunsetVideo = null, sunsetTex = null, sunsetFrame = null;

  STOPS.forEach(function(s, i){
    var isAI = !!s.isVideoAI;
    var w = isAI ? 2.48 : 2.24;
    var h = isAI ? 3.28 : 2.94;

    buildSculpturalAlcove(s.side, frameZ[i], w + 1.8, 4.35);

    var ex = buildWallExhibit(s, w, h);
    ex.grp.position.set(s.side * 2.82, 2.02, frameZ[i]);
    ex.grp.rotation.y = -s.side * (Math.PI / 2);
    scene.add(ex.grp);

    if (s.clickable3d){
      ex.art.userData = { gallery: s.gallery || "all" };
      clickableMeshes.push(ex.art);
    }

    if (s.video){
      sunsetStopIdx = i;
      sunsetFrame = ex;
      sunsetVideo = document.createElement("video");
      sunsetVideo.src = s.video;
      sunsetVideo.poster = s.poster;
      sunsetVideo.muted = true;
      sunsetVideo.loop = true;
      sunsetVideo.playsInline = true;
      sunsetVideo.preload = "auto";
      sunsetVideo.setAttribute("playsinline", "");
      window.__sunsetVideo = sunsetVideo;

      sunsetTex = new THREE.VideoTexture(sunsetVideo);
      srgb(sunsetTex);
      sunsetTex.minFilter = THREE.LinearFilter;
      sunsetTex.magFilter = THREE.LinearFilter;
      sunsetVideo.addEventListener("loadedmetadata", function(){
        coverFit(sunsetTex, sunsetVideo.videoWidth / sunsetVideo.videoHeight, ex.frameAspect, 0.5, 0.5, 1.0);
      });

      var sb = $("#soundBtn");
      if (sb) sb.addEventListener("click", function(){
        if (sunsetVideo.paused){ sunsetVideo.muted = false; sunsetVideo.play(); }
        else sunsetVideo.muted = !sunsetVideo.muted;
        syncSoundBtn();
      });
      syncSoundBtn();
    }

    frameObjs.push({stop: i, art: ex.art, grp: ex.grp, isAI: isAI});
  });

  /* ---------- Monumental Stepped Observatory Pavilion Finale (not just a plain door!) ---------- */
  var doorGlow;
  (function sculpturalPavilion(){
    var g = new THREE.Group();
    /* 4 concentric stepped monolithic architectural frames receding into perspective */
    for (var k = 0; k < 4; k++){
      var pw = 6.2 - k * 0.72;
      var ph = 5.1 - k * 0.36;
      var pz = k * -1.15;
      var thick = 0.28 - k * 0.03;
      var mat = k % 2 === 0 ? slateMat : deepBlockMat;

      [-1, 1].forEach(function(s){
        var col = new THREE.Mesh(new THREE.BoxGeometry(thick, ph, 0.42), mat);
        col.position.set(s * (pw / 2), ph / 2, pz);
        g.add(col);
      });
      var lintel = new THREE.Mesh(new THREE.BoxGeometry(pw + thick, thick * 1.1, 0.44), mat);
      lintel.position.set(0, ph, pz);
      g.add(lintel);

      /* Inner warm bronze accent rim on alternating steps */
      if (k === 1 || k === 3){
        var innerTrim = new THREE.Mesh(new THREE.BoxGeometry(pw - thick, 0.04, 0.06), slitLightMat);
        innerTrim.position.set(0, ph - thick * 0.58, pz + 0.16);
        g.add(innerTrim);
      }
    }

    /* Flanking sculptural cantilevered blocks over the mirror lake */
    [-1, 1].forEach(function(s){
      var wingBlock = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.35, 2.2), deepBlockMat);
      wingBlock.position.set(s * 4.55, 0.55, -1.1);
      g.add(wingBlock);
      var floatCube = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.4, 1.15), slateMat);
      floatCube.position.set(s * 5.6, 1.2, -2.8);
      g.add(floatCube);
      var slit = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.8, 0.04), slitLightMat);
      slit.position.set(s * 5.01, 1.25, -2.8);
      g.add(slit);
    });

    /* Soft warm horizon light aperture inside the innermost sanctuary arch */
    var portalTex = canvasTex(256, 256, function(x){
      var gr = x.createRadialGradient(128, 150, 8, 128, 138, 145);
      gr.addColorStop(0, "rgba(255,244,220,0.86)");
      gr.addColorStop(0.45, "rgba(226,179,104,0.28)");
      gr.addColorStop(1, "rgba(226,179,104,0)");
      x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
    });
    var portal = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 3.8),
      new THREE.MeshBasicMaterial({map: portalTex, transparent: true, depthWrite: false,
        blending: THREE.AdditiveBlending, fog: false})
    );
    portal.position.set(0, 2.05, -3.5);
    portal.renderOrder = 3;
    g.add(portal);

    doorGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: softGlowTex, transparent: true, opacity: 0.34,
      depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffdfad
    }));
    doorGlow.position.set(0, 2.2, -2.8);
    doorGlow.scale.set(8.2, 8.2, 1);
    g.add(doorGlow);

    g.position.set(0, 0, DOOR_Z);
    scene.add(g);
  })();

  /* ================= walk-then-turn-head camera viewpoints ================= */
  function stops(){
    var phone = window.innerWidth < 760;
    var pts = [{x: 0, z: 6.6, look: new THREE.Vector3(0, 2.05, -28)}];
    STOPS.forEach(function(s, i){
      var standX = -s.side * (phone ? 0.62 : 0.72);
      var standZ = frameZ[i] + (phone ? 1.85 : 1.15);
      var lookZ = frameZ[i] + (phone ? 0.0 : -0.45);
      pts.push({
        x: standX,
        z: standZ,
        look: new THREE.Vector3(s.side * 2.82, phone ? 2.48 : 2.02, lookZ)
      });
    });
    pts.push({x: 0, z: DOOR_Z + 10.2, look: new THREE.Vector3(0, 2.1, DOOR_Z - 2)});
    return pts;
  }
  var VIEWS = stops();
  function clamp01(v){ return Math.max(0, Math.min(1, v)); }
  function smoother(t){ t = clamp01(t); return t * t * t * (t * (t * 6 - 15) + 10); }
  function walkEase(t){
    t = clamp01(t);
    if (t < 0.18) return 0.02 * smoother(t / 0.18);
    if (t < 0.82) return 0.02 + 0.96 * smoother((t - 0.18) / 0.64);
    return 0.98 + 0.02 * smoother((t - 0.82) / 0.18);
  }
  function lerp(a, b, t){ return a + (b - a) * t; }

  /* ================= raycasting & slower contemplative walk input ================= */
  var raycaster = new THREE.Raycaster();
  var pointerNdc = new THREE.Vector2(99, 99);
  var hoveredAI = false;

  var pointerX = 0, pointerY = 0, parX = 0, parY = 0;
  var lb = $("#lightbox");
  var stageEl = $("#stage");
  var dragId = null, dragStartX = 0, dragStartY = 0, dragY = 0, dragMoved = 0;

  window.addEventListener("wheel", function(e){
    if (listOpen() || galleryOpen() || lb.classList.contains("open")) return;
    if (e.target.closest && e.target.closest(".caption .inner")) return;
    e.preventDefault();
    var d = e.deltaY;
    if (e.deltaMode === 1) d *= 33;
    else if (e.deltaMode === 2) d *= window.innerHeight;
    /* Slower contemplative museum stroll */
    walkBy(d * 0.00055);
  }, {passive: false});

  stageEl.addEventListener("pointerdown", function(e){
    if (listOpen() || galleryOpen() || lb.classList.contains("open")) return;
    if (e.target.closest && e.target.closest("button,nav,header")) return;
    dragId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = dragY = e.clientY;
    dragMoved = 0;
  });

  window.addEventListener("pointermove", function(e){
    pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;

    if (dragId === e.pointerId && !listOpen() && !galleryOpen()){
      dragMoved = Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY);
      walkBy((dragY - e.clientY) * 0.0012);
      dragY = e.clientY;
    }

    if (!listOpen() && !galleryOpen() && !lb.classList.contains("open")){
      raycaster.setFromCamera(pointerNdc, camera);
      var hits = raycaster.intersectObjects(clickableMeshes, false);
      hoveredAI = hits.length > 0;
      canvas.style.cursor = hoveredAI ? "pointer" : "default";
    } else {
      hoveredAI = false;
      canvas.style.cursor = "default";
    }
  }, {passive: true});

  function endDrag(e){
    if (dragId === e.pointerId){
      var wasClick = dragMoved < 6;
      dragId = null;
      if (wasClick && !listOpen() && !galleryOpen() && !lb.classList.contains("open")){
        pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        var hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0 && openGallery){
          openGallery(hits[0].object.userData.gallery || "all");
        }
      }
    }
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", function(e){ if (dragId === e.pointerId) dragId = null; });

  document.addEventListener("touchmove", function(e){
    if (listOpen() || galleryOpen() || lb.classList.contains("open")) return;
    if (e.target.closest && e.target.closest(".caption .inner")) return;
    e.preventDefault();
  }, {passive: false});

  document.addEventListener("keydown", function(e){
    if (listOpen() || galleryOpen() || lb.classList.contains("open") || e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key, handled = true;
    if (k === " " && e.target.closest && e.target.closest("button")) return;
    if (k === "ArrowDown" || k === "ArrowRight") walkBy(0.18);
    else if (k === "ArrowUp" || k === "ArrowLeft") walkBy(-0.18);
    else if (k === "PageDown" || k === " ") walkBy(1);
    else if (k === "PageUp") walkBy(-1);
    else if (k === "Home") scrollToBeat(0);
    else if (k === "End") scrollToBeat(BEATS - 1);
    else handled = false;
    if (handled) e.preventDefault();
  });

  [["#stepFwd", 1], ["#stepBack", -1]].forEach(function(pair){
    var btn = $(pair[0]), dir = pair[1];
    btn.addEventListener("pointerdown", function(e){
      e.preventDefault();
      btn.classList.add("held");
      walkBy(dir * (reduced ? 0.45 : 0.08));
      if (!reduced) heldDir = dir;
    });
    ["pointerup","pointerleave","pointercancel"].forEach(function(ev){
      btn.addEventListener(ev, function(){
        btn.classList.remove("held");
        if (heldDir === dir) heldDir = 0;
      });
    });
    btn.addEventListener("keydown", function(e){
      if (e.key === "Enter" || e.key === " "){ e.preventDefault(); walkBy(dir * 0.4); }
    });
  });

  var baseFov = 56;
  function resize(){
    var w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    baseFov = w < 760 ? 66 : 56;
    camera.fov = baseFov;
    camera.updateProjectionMatrix();
    starUniforms.uPixelRatio.value = renderer.getPixelRatio();
    VIEWS = stops();
  }
  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", resize);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", resize);
  resize();

  var tmpLook = new THREE.Vector3();
  var dirCur = new THREE.Vector3(), dirFwd = new THREE.Vector3(), dirNext = new THREE.Vector3();
  var vigEl = $("#vignette"), wingTag = $("#wingTag");
  var clock = new THREE.Clock();
  var gaitPhase = 0, prevZ = null, speedSmooth = 0, lastBeat = -1;

  function frame(){
    requestAnimationFrame(frame);
    if (document.hidden) return;
    var dt = Math.min(clock.getDelta(), 0.05);
    var t = clock.elapsedTime;

    /* Slower, unhurried museum walk pace */
    if (heldDir !== 0 && !listOpen() && !galleryOpen()) targetP = clampBeat(targetP + heldDir * dt * 0.26);
    if (reduced){ curP = targetP; velP = 0; }
    velP += ((targetP - curP) * 7.5 - velP * 5.2) * dt;
    curP += velP * dt;
    if (curP < 0){ curP = 0; if (velP < 0) velP = 0; }
    if (curP > BEATS - 1){ curP = BEATS - 1; if (velP > 0) velP = 0; }

    parX += (pointerX - parX) * (1 - Math.exp(-dt * 2.2));
    parY += (pointerY - parY) * (1 - Math.exp(-dt * 2.2));

    var seg = Math.min(Math.floor(curP), BEATS - 2);
    var local = clamp01(curP - seg);
    var posT = walkEase(local);

    var centerPull = Math.sin(posT * Math.PI);
    var rawX = lerp(VIEWS[seg].x, VIEWS[seg + 1].x, posT);
    var camX = lerp(rawX, 0, centerPull * 0.72);
    var camZ = lerp(VIEWS[seg].z, VIEWS[seg + 1].z, posT);

    if (prevZ === null) prevZ = camZ;
    var dz = camZ - prevZ; prevZ = camZ;
    gaitPhase += (-dz) / 0.85 * Math.PI;
    var speedInst = dt > 0 ? Math.abs(dz) / dt : 0;
    speedSmooth += (speedInst - speedSmooth) * (1 - Math.exp(-dt * 4.5));
    var walkAmp = reduced ? 0 : smoother(speedSmooth / 0.9);
    var bobY = (Math.abs(Math.sin(gaitPhase)) - 0.5) * 0.042 * walkAmp;
    var swayX = Math.sin(gaitPhase) * 0.018 * walkAmp;
    var roll = Math.sin(gaitPhase) * 0.0038 * walkAmp;
    var breath = reduced ? 0 : Math.sin(t * 0.75) * 0.003 * (1 - walkAmp);

    /* Smooth head turn toward exhibit walls */
    var wCur = 1 - smoother(local / 0.24);
    var wNext = smoother((local - 0.74) / 0.26);
    var wFwd = Math.max(0, 1 - wCur - wNext);
    var wSum = wCur + wFwd + wNext;

    dirCur.set(VIEWS[seg].look.x - camX, VIEWS[seg].look.y - 1.66, VIEWS[seg].look.z - camZ).normalize();
    dirFwd.set(-camX * 0.45, 0.20, -14).normalize();
    dirNext.set(VIEWS[seg + 1].look.x - camX, VIEWS[seg + 1].look.y - 1.66, VIEWS[seg + 1].look.z - camZ).normalize();

    var lx = (wCur * dirCur.x + wFwd * dirFwd.x + wNext * dirNext.x) / wSum;
    var ly = (wCur * dirCur.y + wFwd * dirFwd.y + wNext * dirNext.y) / wSum;
    var lz = (wCur * dirCur.z + wFwd * dirFwd.z + wNext * dirNext.z) / wSum;
    tmpLook.set(
      camX + lx * 10 - lz * parX * 0.40,
      1.66 + ly * 10 - parY * 0.24,
      camZ + lz * 10 + lx * parX * 0.40
    );
    camera.position.set(camX + swayX, 1.66 + bobY + breath, camZ);
    camera.lookAt(tmpLook);
    camera.rotateZ(roll);

    var wantFov = baseFov + clamp01(speedSmooth / 4.2) * 2.6;
    if (Math.abs(camera.fov - wantFov) > 0.01){
      camera.fov += (wantFov - camera.fov) * (1 - Math.exp(-dt * 3));
      camera.updateProjectionMatrix();
    }
    vigEl.style.opacity = (0.94 + Math.abs(Math.sin(gaitPhase)) * 0.04 * walkAmp).toFixed(3);

    if (!reduced){
      skyUniforms.uTime.value = t;
      starUniforms.uTime.value = t;
      waterUniforms.uTime.value = t;

      if (!shootState.active && t > shootState.next){
        shootState.active = true;
        shootState.t = 0;
        shootState.next = t + 6.5 + Math.random() * 7;
        shootState.start.set(-45 + Math.random() * 90, 52 + Math.random() * 28, -140 - Math.random() * 60);
        shootState.dir.set((Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 14), -7 - Math.random() * 6, 4);
      }
      if (shootState.active){
        shootState.t += dt * 1.45;
        if (shootState.t >= 1){
          shootState.active = false;
          shootMat.opacity = 0;
        } else {
          var pArr = shootLine.geometry.attributes.position.array;
          var head = shootState.t;
          var tail = Math.max(0, head - 0.24);
          pArr[0] = shootState.start.x + shootState.dir.x * tail;
          pArr[1] = shootState.start.y + shootState.dir.y * tail;
          pArr[2] = shootState.start.z + shootState.dir.z * tail;
          pArr[3] = shootState.start.x + shootState.dir.x * head;
          pArr[4] = shootState.start.y + shootState.dir.y * head;
          pArr[5] = shootState.start.z + shootState.dir.z * head;
          shootLine.geometry.attributes.position.needsUpdate = true;
          shootMat.opacity = Math.sin(shootState.t * Math.PI) * 0.72;
        }
      }
    }

    if (sunsetVideo && sunsetStopIdx >= 0){
      var aiBeat = sunsetStopIdx + 1;
      var shouldPlay = !listOpen() && !galleryOpen() && !lb.classList.contains("open") &&
        Math.abs(curP - aiBeat) < 0.78;
      if (shouldPlay && sunsetVideo.paused){
        var vp = sunsetVideo.play(); if (vp && vp.catch) vp.catch(function(){});
      } else if (!shouldPlay && !sunsetVideo.paused){
        sunsetVideo.pause();
      }
      if (!sunsetVideo.paused && sunsetFrame && sunsetFrame.art.material.map !== sunsetTex){
        sunsetFrame.art.material.map = sunsetTex;
        sunsetFrame.art.material.emissiveMap = sunsetTex;
        sunsetFrame.art.material.needsUpdate = true;
      }
    }

    frameObjs.forEach(function(fr){
      var d = Math.abs(curP - (fr.stop + 1));
      var near = smoother(1 - clamp01(d / 0.8));
      var hoverBoost = (fr.isAI && hoveredAI) ? 0.10 : 0;
      var baseE = fr.isAI ? 0.30 : 0.20;
      var targetE = baseE + near * 0.12 + hoverBoost;
      fr.art.material.emissiveIntensity += (targetE - fr.art.material.emissiveIntensity) * (1 - Math.exp(-dt * 6));
    });

    var nearStop = Math.max(0, Math.min(STOPS.length - 1, Math.round(curP) - 1));
    keyLight.position.set(camera.position.x, 3.6, frameZ[nearStop] + 1.5);
    keyLight.target.position.set(STOPS[nearStop].side * 2.82, 2.02, frameZ[nearStop]);
    fillLight.position.set(camera.position.x, 3.0, camera.position.z - 5);
    var finale = smoother(curP - (BEATS - 2));
    doorLight.intensity = 46 + finale * 110;
    doorGlow.material.opacity = 0.30 + finale * 0.36;

    for (var i = 0; i < BEATS; i++){
      var ad = Math.abs(curP - i);
      var vis = i === 0 ? 1 - smoother(curP / 0.36) : smoother((0.42 - ad) / 0.22);
      var el = panelEls[i];
      el.style.opacity = vis.toFixed(3);
      el.style.visibility = vis > 0.01 ? "visible" : "hidden";
      var settle = ((1 - vis) * 12).toFixed(1);
      if (el.classList.contains("caption")){
        el.style.transform = window.innerWidth < 760
          ? "translateY(" + settle + "px)"
          : "translateY(calc(-50% + " + settle + "px))";
      } else if (i === 0){
        el.style.transform = "scale(" + (1 + clamp01(curP) * 0.04).toFixed(3) + ")";
      } else {
        el.style.transform = "translateY(" + settle + "px)";
      }
      el.classList.toggle("active", ad < 0.38);
      el.setAttribute("aria-hidden", ad < 0.38 ? "false" : "true");
    }

    var beat = Math.round(curP);
    if (beat !== lastBeat){
      lastBeat = beat;
      railBtns.forEach(function(b, i){ b.classList.toggle("on", i === beat); });
      if (beat >= 1 && beat <= STOPS.length){
        var w = STOPS[beat - 1].wing;
        var parts = WINGS[w].split(" · ");
        wingTag.innerHTML = "<b>" + esc(parts[0]) + "</b>" + esc(parts.slice(1).join(" · "));
        wingTag.classList.add("show");
      } else {
        wingTag.classList.remove("show");
      }
    }
    renderer.render(scene, camera);
  }

  curP = targetP = 0;
  frame();
})();
