(function(){
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function(s){ return document.querySelector(s); };
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }

  var CONTACT = window.CONTACT;
  var WINGS = window.WINGS;
  var STOPS = window.STOPS;
  var VIDEO_CATALOG = window.VIDEO_CATALOG;
  var SHOWCASE = window.SHOWCASE;
  var PROCESS = window.PROCESS;
  var BEATS = STOPS.length + 2;

  window.__corridorState = {
    reduced: reduced,
    BEATS: BEATS,
    panelEls: []
  };

  /* ---------- corridor overlay panels ---------- */
  var panelsEl = $("#panels");
  var panelEls = window.__corridorState.panelEls;

  function addPanel(html, cls, idx, id){
    var d = document.createElement("section");
    d.className = "panel " + cls;
    if (id) d.id = id;
    d.innerHTML = '<div class="inner">' + html + "</div>";
    panelsEl.appendChild(d);
    panelEls[idx] = d;
    return d;
  }

  addPanel(
    "<h1>Adeline Chau</h1>" +
    '<p class="sub">CityUHK Class of 2027 (Global Business Systems Management) · EY Risk Consulting &amp; HSBC Intern. A student who loves AI, creativity, and curiosity — walk the gallery to explore what I direct, build, and lead.</p>' +
    '<div class="heroActions">' +
      '<button id="walkBtn" class="primaryBtn" type="button">Walk in</button>' +
      '<button class="textAction" type="button" data-gallery="all">Open AI Portfolio</button>' +
    "</div>" +
    '<p class="scrollHint" aria-hidden="true">Scroll to walk</p>',
    "", 0, "panel-0"
  );

  STOPS.forEach(function(s, i){
    var html = '<p class="wing">' + esc(WINGS[s.wing]) + "</p>" +
      "<h2>" + esc(s.title) + "</h2>" +
      '<p class="meta">' + esc(s.meta) + "<span>" + esc(s.role) + "</span></p>" +
      '<p class="line">' + esc(s.line) + "</p>";
    if (s.proof) html += '<p class="proof">' + s.proof + "</p>";
    if (s.lines) html += '<ul class="qlist">' + s.lines.map(function(q){ return "<li>" + q + "</li>"; }).join("") + "</ul>";
    if (s.proofImgs){
      html += '<div class="proofRow">' + s.proofImgs.map(function(p){
        var pos = p[2] || "50% 40%";
        return '<button class="proofThumbBtn" type="button" data-photo="' + esc(p[0]) + '" data-photo-cap="' + esc(p[1]) + '" aria-label="View ' + esc(p[1]) + '">' +
          '<img src="' + p[0] + '" alt="' + esc(p[1]) + '" style="object-position:' + esc(pos) + '" loading="lazy"></button>';
      }).join("") + "</div>";
    }

    if (s.isVideoAI){
      html += '<div class="captionActions">' +
        '<button class="act primaryAct" type="button" data-gallery="all">Open AI Portfolio</button>' +
        '<button class="act" id="soundBtn" type="button">Sound on</button>' +
      "</div>";
    }

    var sideCls = s.side < 0 ? "sideL" : "sideR";
    addPanel(html, "caption " + sideCls, i + 1);
  });

  /* Let's talk finale with Email, LinkedIn, and scannable QR Code */
  addPanel(
    '<div class="contactLayout">' +
      '<div class="contactMain">' +
        "<h2>Let's talk</h2>" +
        '<p class="lede">CityUHK Global Business Systems Management, Class of 2027. Open to 2027 graduate programmes, banking, risk consulting, and AI conversations.</p>' +
        '<div class="contactRows">' +
          '<div class="contactItem">' +
            '<span class="contactLabel">Email</span>' +
            '<div class="contactVal">' +
              '<a class="contactLink" href="mailto:' + esc(CONTACT.email) + '">' + esc(CONTACT.email) + "</a>" +
              '<button class="copyBtn" type="button" data-copy-email="' + esc(CONTACT.email) + '">Copy</button>' +
            "</div>" +
          "</div>" +
          '<div class="contactItem">' +
            '<span class="contactLabel">LinkedIn</span>' +
            '<div class="contactVal">' +
              '<a class="contactLink" href="' + esc(CONTACT.linkedinUrl) + '" target="_blank" rel="noopener">' + esc(CONTACT.linkedinName) + " (linkedin.com/in/adeline-chau)</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="heroActions contactBtns">' +
          '<a class="primaryBtn" href="' + esc(CONTACT.linkedinUrl) + '" target="_blank" rel="noopener">Open LinkedIn</a>' +
          '<a class="textAction" href="mailto:' + esc(CONTACT.email) + '">Send email</a>' +
          '<button id="backBtn" class="textAction" type="button">Walk it again</button>' +
        "</div>" +
      "</div>" +
      '<a class="qrCard" href="' + esc(CONTACT.linkedinUrl) + '" target="_blank" rel="noopener" aria-label="Open Adeline Chau LinkedIn profile">' +
        '<img src="' + esc(CONTACT.linkedinQr) + '" alt="LinkedIn QR code for Adeline Chau">' +
        '<span>Scan for LinkedIn</span>' +
      "</a>" +
    "</div>",
    "", BEATS - 1, "panel-finale"
  );

  /* ---------- plain list fallback ---------- */
  var fb = '<button id="fbClose" type="button">Back to corridor</button>' +
    "<h1>Adeline Chau</h1>" +
    '<p class="sub">CityUHK Global Business Systems Management (Information Systems), Class of 2027 · EY Risk Consulting &amp; HSBC Intern.</p>' +
    '<p class="note">A student who loves AI, creativity, and being curious for more knowledge.</p>' +
    '<p><button class="primaryBtn" type="button" data-gallery="all">Open AI Portfolio</button></p>';
  var lastWing = 0;
  STOPS.forEach(function(s){
    if (s.wing !== lastWing){ lastWing = s.wing; fb += "<h3>" + esc(WINGS[s.wing]) + "</h3>"; }
    fb += "<article><h2>" + esc(s.title) + "</h2>" +
      '<p class="meta">' + esc(s.meta) + "<span>" + esc(s.role) + "</span></p>" +
      '<p class="line">' + esc(s.line) + "</p>";
    if (s.proof) fb += '<p class="proof">' + s.proof + "</p>";
    if (s.lines) fb += '<ul class="qlist">' + s.lines.map(function(q){ return "<li>" + q + "</li>"; }).join("") + "</ul>";
    if (s.video) fb += '<video controls playsinline muted loop preload="metadata" poster="' + s.poster + '" src="' + s.video + '"></video>';
    if (s.img) fb += '<img class="thumb" src="' + s.img + '" alt="' + esc(s.title) + '" loading="lazy">';
    if (s.proofImgs){
      fb += s.proofImgs.map(function(p){
        return '<img class="thumb" src="' + p[0] + '" alt="' + esc(p[1]) + '" loading="lazy">';
      }).join("");
    }
    fb += "</article>";
  });
  fb += "<article><h2>Let's talk</h2>" +
    '<p class="line">Email: <a class="textAction" href="mailto:' + esc(CONTACT.email) + '">' + esc(CONTACT.email) + "</a></p>" +
    '<p class="line" style="margin-top:8px">LinkedIn: <a class="textAction" href="' + esc(CONTACT.linkedinUrl) + '" target="_blank" rel="noopener">' + esc(CONTACT.linkedinName) + " (www.linkedin.com/in/adeline-chau)</a></p>" +
    '<img class="thumb" style="max-width:200px;background:#fff;padding:8px" src="' + esc(CONTACT.linkedinQr) + '" alt="LinkedIn QR code for Adeline Chau">' +
    "</article>";
  $("#fallback").innerHTML = fb;

  function listOpen(){ return document.body.classList.contains("fallback"); }
  function galleryOpen(){ var g = $("#gallery"); return !!(g && g.classList.contains("open")); }
  window.__corridorState.listOpen = listOpen;
  window.__corridorState.galleryOpen = galleryOpen;

  function goList(){
    document.body.classList.add("fallback");
    $("#fallback").scrollTop = 0;
    if (window.__sunsetVideo) window.__sunsetVideo.pause();
    var c = $("#fbClose");
    if (c && !document.body.classList.contains("no-gl")) c.focus();
  }
  function closeList(){
    document.body.classList.remove("fallback");
    $("#anchorList").focus();
  }
  window.__corridorState.goList = goList;
  $("#anchorList").addEventListener("click", goList);
  $("#fbClose").addEventListener("click", closeList);

  /* ---------- link helper (zero Muse links) ---------- */
  function renderDossierActions(item){
    var out = [];
    if (item.localDemoUrl){
      out.push('<a class="primaryBtn" href="' + esc(item.localDemoUrl) + '" target="_blank" rel="noopener">Open interactive preview</a>');
    }
    out.push('<button class="textAction" type="button" data-photo="' + esc(item.img) + '" data-photo-cap="' + esc(item.title + " — " + item.category) + '">Inspect full interface</button>');
    return '<div class="dossierActions">' + out.join("") + "</div>";
  }

  function buildDossierRow(item){
    return '<article class="dossier">' +
      '<div class="dossierVisual">' +
        '<div class="browserBar"><i></i><i></i><i></i><span>' + esc(item.chrome) + "</span></div>" +
        '<button class="dossierFrame" type="button" data-photo="' + esc(item.img) + '" data-photo-cap="' + esc(item.title) + '" aria-label="Inspect ' + esc(item.title) + ' full screen">' +
          '<img src="' + item.img + '" alt="' + esc(item.title) + '" loading="lazy">' +
        "</button>" +
      "</div>" +
      '<div class="dossierContent">' +
        '<p class="webMeta">' + esc(item.category) + "</p>" +
        "<h4>" + esc(item.title) + "</h4>" +
        '<p class="dossierLead">' + esc(item.summary) + "</p>" +
        '<div class="dossierSpecs">' +
          '<div class="specRow"><strong>Objective</strong><p>' + esc(item.objective) + "</p></div>" +
          '<div class="specRow"><strong>Inside the product</strong><ul>' +
            item.features.map(function(f){ return "<li>" + esc(f) + "</li>"; }).join("") +
          "</ul></div>" +
          '<div class="specRow"><strong>Iteration &amp; craft</strong><p>' + esc(item.craft) + "</p></div>" +
        "</div>" +
        renderDossierActions(item) +
      "</div>" +
    "</article>";
  }

  /* ---------- AI Portfolio Showcase ---------- */
  var currentTab = "all";
  var lbVideoIdx = -1;

  function buildShowcase(){
    var widescreen = VIDEO_CATALOG.filter(function(v){ return !v.vert; });
    var vertical = VIDEO_CATALOG.filter(function(v){ return !!v.vert; });

    var header =
      '<div class="galHeader"><div class="galHeaderInner">' +
        '<div class="galBrand">Adeline Chau</div>' +
        '<div class="segControl" role="tablist" aria-label="Portfolio sections">' +
          '<button type="button" class="on" data-filter="all">All</button>' +
          '<button type="button" data-filter="videos">Motion Reel (' + VIDEO_CATALOG.length + ')</button>' +
          '<button type="button" data-filter="websites">Web Applications (' + SHOWCASE.websites.length + ')</button>' +
          '<button type="button" data-filter="worlds">3D &amp; Interactive (' + SHOWCASE.worlds.length + ')</button>' +
        "</div>" +
        '<button id="galClose" type="button">Back to corridor</button>' +
      "</div></div>";

    var intro =
      '<div class="galIntro">' +
        "<h2>AI direction, web applications, and 3D workspaces</h2>" +
        "<p>Curated technical and creative work built with AI. All motion reels play automatically below; click any screen for fullscreen audio playback.</p>" +
      "</div>";

    var videosSec =
      '<section class="galSection" id="gal-videos" data-sec="videos">' +
        '<div class="secHead">' +
          "<h3>Directed motion reels</h3>" +
          "<p>Six widescreen studies and two vertical mobile sequences playing live. Select any frame for audio, full resolution, and authorship notes.</p>" +
        "</div>" +
        '<div class="autoReelGrid">' +
          widescreen.map(function(v){
            var idx = VIDEO_CATALOG.indexOf(v);
            return '<button class="autoReelCard" type="button" data-lb-vid="' + idx + '" aria-label="Watch ' + esc(v.title) + ' with sound">' +
              '<div class="autoReelMedia">' +
                '<video class="autoPlayVid" src="' + v.src + '" poster="' + v.poster + '" muted loop playsinline preload="metadata"></video>' +
              "</div>" +
              '<div class="autoReelInfo">' +
                '<p class="reelTitle">' + esc(v.title) + "</p>" +
                '<p class="reelLine">' + esc(v.discipline) + "</p>" +
              "</div>" +
            "</button>";
          }).join("") +
        "</div>" +

        '<div class="vertBlock">' +
          "<h4>Vertical mobile sequences (9:16)</h4>" +
          '<div class="vertGridTwo">' +
            vertical.map(function(v){
              var idx = VIDEO_CATALOG.indexOf(v);
              return '<button class="autoReelCard vertCard" type="button" data-lb-vid="' + idx + '" aria-label="Watch ' + esc(v.title) + ' with sound">' +
                '<div class="autoReelMedia vertMedia">' +
                  '<video class="autoPlayVid" src="' + v.src + '" poster="' + v.poster + '" muted loop playsinline preload="metadata"></video>' +
                "</div>" +
                '<div class="autoReelInfo">' +
                  '<p class="reelTitle">' + esc(v.title) + "</p>" +
                  '<p class="reelLine">' + esc(v.discipline) + "</p>" +
                "</div>" +
              "</button>";
            }).join("") +
          "</div>" +
        "</div>" +
      "</section>";

    var websitesSec =
      '<section class="galSection" id="gal-websites" data-sec="websites">' +
        '<div class="secHead">' +
          "<h3>Web applications &amp; digital tools</h3>" +
          "<p>Full product breakdowns detailing each application's architecture, live interface content, and iteration workflow.</p>" +
        "</div>" +
        '<div class="dossierList">' +
          SHOWCASE.websites.map(function(w){ return buildDossierRow(w); }).join("") +
        "</div>" +
      "</section>";

    var worldsSec =
      '<section class="galSection" id="gal-worlds" data-sec="worlds">' +
        '<div class="secHead">' +
          "<h3>Interactive 3D &amp; spatial workspaces</h3>" +
          "<p>Real-time Three.js environments and time-aware desktop companions built for calm focus and responsive frame rates.</p>" +
        "</div>" +
        '<div class="dossierList">' +
          SHOWCASE.worlds.map(function(w){ return buildDossierRow(w); }).join("") +
        "</div>" +
        (SHOWCASE.additionalApps && SHOWCASE.additionalApps.length
          ? '<div class="extraPrototypes">' +
              "<h4>Additional prototypes &amp; multi-agent systems</h4>" +
              '<div class="extraGrid">' +
                SHOWCASE.additionalApps.map(function(a){
                  return '<article class="extraCard">' +
                    '<p class="webMeta">' + esc(a.category) + "</p>" +
                    "<h5>" + esc(a.title) + "</h5>" +
                    "<p>" + esc(a.summary) + "</p>" +
                    "<ul>" + a.highlights.map(function(h){ return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
                  "</article>";
                }).join("") +
              "</div>" +
            "</div>"
          : "") +
        '<div class="processBlock">' +
          "<h4>Design &amp; engineering process</h4>" +
          '<ol class="gsteps">' +
            PROCESS.map(function(st){
              return "<li><strong>" + esc(st[0]) + ". " + esc(st[1]) + "</strong>" + esc(st[2]) + "</li>";
            }).join("") +
          "</ol>" +
        "</div>" +
      "</section>";

    var footer =
      '<div class="galFooter">' +
        '<span>Connect directly via <a class="textAction" href="mailto:' + esc(CONTACT.email) + '">' + esc(CONTACT.email) + '</a> or <a class="textAction" href="' + esc(CONTACT.linkedinUrl) + '" target="_blank" rel="noopener">LinkedIn</a>.</span>' +
        "<em>A student who loves AI, creativity, and curiosity.</em>" +
      "</div>";

    $("#gallery").innerHTML = header + '<div class="galBody">' + intro + videosSec + websitesSec + worldsSec + footer + "</div>";
  }

  buildShowcase();

  /* ---------- Autoplay management for all 8 showcase reels ---------- */
  var reelObserver = null;
  function syncAutoReels(playing){
    var vids = document.querySelectorAll("#gallery .autoPlayVid");
    if (!playing || reduced){
      vids.forEach(function(v){ v.pause(); });
      return;
    }
    if ("IntersectionObserver" in window){
      if (!reelObserver){
        reelObserver = new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if (entry.isIntersecting && galleryOpen() && !$("#lightbox").classList.contains("open")){
              var p = entry.target.play(); if (p && p.catch) p.catch(function(){});
            } else {
              entry.target.pause();
            }
          });
        }, { root: $("#gallery"), threshold: 0.15 });
        vids.forEach(function(v){ reelObserver.observe(v); });
      }
    }
    vids.forEach(function(v){
      var p = v.play(); if (p && p.catch) p.catch(function(){});
    });
  }

  function setFilter(cat){
    currentTab = cat || "all";
    document.querySelectorAll("#gallery [data-filter]").forEach(function(b){
      b.classList.toggle("on", b.getAttribute("data-filter") === currentTab);
    });
    document.querySelectorAll("#gallery .galSection").forEach(function(s){
      var show = currentTab === "all" || s.getAttribute("data-sec") === currentTab;
      s.classList.toggle("is-hidden", !show);
    });
    $("#gallery").scrollTop = 0;
    syncAutoReels(galleryOpen() && (currentTab === "all" || currentTab === "videos"));
  }

  var galReturn = null;
  function openGallery(cat, fromEl){
    galReturn = fromEl || null;
    if (window.__sunsetVideo) window.__sunsetVideo.pause();
    $("#gallery").classList.add("open");
    var target = (cat === "videos" || cat === "websites" || cat === "worlds") ? cat : "all";
    setFilter(target);
    $("#galClose").focus();
  }
  function closeGallery(){
    syncAutoReels(false);
    $("#gallery").classList.remove("open");
    if (galReturn && galReturn.focus) galReturn.focus();
  }
  window.__corridorState.openGallery = openGallery;

  $("#galClose").addEventListener("click", closeGallery);
  $("#anchorShowcase").addEventListener("click", function(){ openGallery("all", $("#anchorShowcase")); });

  /* ---------- Cinema Lightbox ---------- */
  var lb = $("#lightbox"), lbVideo = $("#lbVideo"), lbKind = $("#lbKind"),
      lbTitle = $("#lbTitle"), lbNote = $("#lbNote"), lbReturn = null;
  var lbFrame = lb.querySelector(".lbFrame");
  var lbImg = document.createElement("img");
  lbImg.className = "lbImg";
  lbImg.style.display = "none";
  lbFrame.appendChild(lbImg);

  var lbNav = document.createElement("div");
  lbNav.className = "lbNav";
  lbNav.innerHTML =
    '<div class="segControl" id="lbPrevNext">' +
      '<button type="button" id="lbPrev">Previous</button>' +
      '<button type="button" id="lbNext">Next</button>' +
    "</div>";
  lb.querySelector(".cap").insertBefore(lbNav, $("#lbClose"));

  function syncSoundBtn(){
    var b = $("#soundBtn"), v = window.__sunsetVideo;
    if (b && v) b.textContent = v.muted ? "Sound on" : "Sound off";
  }
  window.__corridorState.syncSoundBtn = syncSoundBtn;

  function openLightboxVideo(idx, fromEl){
    lbReturn = fromEl || lbReturn;
    lbVideoIdx = (idx + VIDEO_CATALOG.length) % VIDEO_CATALOG.length;
    var v = VIDEO_CATALOG[lbVideoIdx];
    syncAutoReels(false);
    if (window.__sunsetVideo){ window.__sunsetVideo.muted = true; syncSoundBtn(); }

    lbImg.style.display = "none";
    lbVideo.style.display = "block";
    lbNav.style.display = "flex";
    lbKind.textContent = v.discipline + " · " + (lbVideoIdx + 1) + " / " + VIDEO_CATALOG.length;
    lbTitle.textContent = v.title;
    lbNote.textContent = v.notes || "";
    lbVideo.poster = v.poster;
    lbVideo.muted = false;
    if (lbVideo.getAttribute("src") !== v.src) lbVideo.src = v.src;
    lb.classList.add("open");
    var p = lbVideo.play(); if (p && p.catch) p.catch(function(){});
    $("#lbClose").focus();
  }

  function openPhoto(src, caption, fromEl){
    lbReturn = fromEl || null;
    lbVideoIdx = -1;
    lbVideo.pause();
    lbVideo.style.display = "none";
    lbNav.style.display = "none";
    lbImg.src = src;
    lbImg.alt = caption;
    lbImg.style.display = "block";
    lbKind.textContent = "Full view";
    lbTitle.textContent = caption;
    lbNote.textContent = "";
    lb.classList.add("open");
    $("#lbClose").focus();
  }

  function closeLb(){
    lbVideo.pause();
    lbVideoIdx = -1;
    lb.classList.remove("open");
    if (galleryOpen()) syncAutoReels(currentTab === "all" || currentTab === "videos");
    if (lbReturn && lbReturn.focus) lbReturn.focus();
  }

  $("#lbPrev").addEventListener("click", function(){ if (lbVideoIdx >= 0) openLightboxVideo(lbVideoIdx - 1); });
  $("#lbNext").addEventListener("click", function(){ if (lbVideoIdx >= 0) openLightboxVideo(lbVideoIdx + 1); });

  document.addEventListener("click", function(e){
    if (!e.target.closest) return;
    var g = e.target.closest("[data-gallery]");
    if (g){ openGallery(g.getAttribute("data-gallery"), g); return; }
    var flt = e.target.closest("[data-filter]");
    if (flt){ setFilter(flt.getAttribute("data-filter")); return; }
    var lv = e.target.closest("[data-lb-vid]");
    if (lv){ openLightboxVideo(parseInt(lv.getAttribute("data-lb-vid"), 10), lv); return; }
    var ph = e.target.closest("[data-photo]");
    if (ph){ openPhoto(ph.getAttribute("data-photo"), ph.getAttribute("data-photo-cap"), ph); return; }
    var cp = e.target.closest("[data-copy-email]");
    if (cp){
      var email = cp.getAttribute("data-copy-email");
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(email).then(function(){
          cp.textContent = "Copied";
          setTimeout(function(){ cp.textContent = "Copy"; }, 1800);
        });
      }
    }
  });

  $("#lbClose").addEventListener("click", closeLb);
  lb.addEventListener("click", function(e){ if (e.target === lb) closeLb(); });

  document.addEventListener("keydown", function(e){
    if (e.key === "Escape"){
      if (lb.classList.contains("open")) closeLb();
      else if (galleryOpen()) closeGallery();
      else if (listOpen() && !document.body.classList.contains("no-gl")) closeList();
      return;
    }
    if (lb.classList.contains("open") && lbVideoIdx >= 0){
      if (e.key === "ArrowRight") openLightboxVideo(lbVideoIdx + 1);
      else if (e.key === "ArrowLeft") openLightboxVideo(lbVideoIdx - 1);
    }
  });
})();
