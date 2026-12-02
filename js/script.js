(function(){
  var C = CONFIG;
  var $ = function(id){ return document.getElementById(id); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // colors
  var map = { blush:"--blush", blushDeep:"--blush-deep", ivory:"--ivory", beige:"--beige", gold:"--gold", goldDeep:"--gold-deep", rose:"--rose", roseDeep:"--rose-deep", lav:"--lav", mint:"--mint", sky:"--sky", peach:"--peach", ink:"--ink" };
  Object.keys(map).forEach(function(k){ if (C.colors && C.colors[k]) document.documentElement.style.setProperty(map[k], C.colors[k]); });

  // date helpers
  var when = new Date(C.dateISO);
  var dateText = C.dateText || when.toLocaleDateString("en-US", { weekday:"long", year:"numeric", month:"long", day:"numeric", timeZone:C.timeZone });
  var shortDate = when.toLocaleDateString("en-US", { year:"numeric", month:"long", day:"numeric", timeZone:C.timeZone });

  function dirUrl(place, addr, pin){
    var dest = pin && /^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(pin) ? pin.replace(/\s+/g, "") : place + ", " + addr;
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(dest);
  }

  // text
  document.title = C.pageTitle || (C.babyName.replace(/^Baby\s+/i, "") + "'s Invitation");
  $("heroKicker").textContent = C.heroKicker;
  $("heroNumber").textContent = C.heroNumber;
  $("babyName").textContent = C.babyName.replace(/\s+Oruga\s*$/i, "");
  $("heroSub").textContent = C.heroSubtitle;
  $("occasion").textContent = " 1ST " + C.occasion;
  $("inviteMsg").textContent = C.inviteMessage;
  $("parents").textContent = C.parents;
  $("dateTitle").textContent = dateText;
  $("closeMsg").textContent = C.closingMessage;
  $("family").textContent = C.family;
  $("dressTheme").textContent = C.dressTheme;
  $("dressNote").textContent = C.dressNote;

  if (C.photo) {
    var img = document.createElement("div");
    img.className = "photo"; img.setAttribute("role","img"); img.setAttribute("aria-label", C.babyName);
    img.style.backgroundImage = 'url("' + C.photo + '")';
    img.style.backgroundSize = (C.photoZoom || 100) + "% auto";
    img.style.backgroundPosition = C.photoPos || "50% 30%";
    $("heroArt").appendChild(img);
  }

  function fillCard(id, o){
    var card = $(id);
    card.querySelector('[data-f="when"]').textContent = dateText + " · " + o.time;
    card.querySelector('[data-f="venue"]').textContent = o.venue;
    card.querySelector('[data-f="address"]').textContent = o.address;
    card.querySelector('[data-f="dir"]').href = dirUrl(o.venue, o.address, o.pin);
  }
  fillCard("cardBaptism", { time:C.baptismTime, venue:C.churchName, address:C.churchAddress, pin:C.churchPin });
  fillCard("cardParty",   { time:C.receptionTime, venue:C.receptionVenue, address:C.receptionAddress, pin:C.receptionPin });

  // swatches
  C.dressColors.forEach(function(c){
    var d = document.createElement("div"); d.className = "sw";
    var i = document.createElement("i"); i.style.background = c.hex; i.setAttribute("role","img"); i.setAttribute("aria-label", c.name);
    var s = document.createElement("span"); s.textContent = c.name;
    d.appendChild(i); d.appendChild(s); $("swatches").appendChild(d);
  });

  // add to calendar (Google Calendar link; works on phones and desktops)
  (function(){
    var end = new Date(when.getTime() + (C.durationHours || 5) * 3600000);
    function g(d){ return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var details = "Christening: " + C.churchName + " at " + C.baptismTime + ". Reception: " + C.receptionVenue + ", " + C.receptionAddress + " at " + C.receptionTime + ".";
    $("calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(C.pageTitle || "Birthday & Christening") +
      "&dates=" + g(when) + "/" + g(end) +
      "&details=" + encodeURIComponent(details) +
      "&location=" + encodeURIComponent(C.churchName + ", " + C.churchAddress);
  })();

  // gift guide
  (function(){
    if (!C.giftMessage) { $("gift").hidden = true; return; }
    $("giftEyebrow").textContent = C.giftEyebrow || "";
    $("giftTitle").textContent = C.giftTitle || "Gift Guide";
    $("giftMsg").textContent = C.giftMessage;
    (C.giftDetails || []).forEach(function(g){
      var d = document.createElement("div"); d.className = "gift-item";
      var s = document.createElement("small"); s.textContent = g.label;
      var p = document.createElement("p"); p.textContent = g.value;
      d.appendChild(s); d.appendChild(p); $("giftList").appendChild(d);
    });
  })();

  // greeting and contact (shown only when filled in)
  (function(){
    var link = C.greetingLink, num = C.contactNumber;
    if (!link && !num) return;
    $("greet").hidden = false;
    $("greetEyebrow").textContent = C.greetEyebrow || "";
    $("greetTitle").textContent = C.greetTitle || "Send a Greeting";
    $("greetMsg").textContent = C.greetMessage || "";
    if (link) { var b = $("greetBtn"); b.href = link; b.textContent = C.greetButton || "Message Us"; b.hidden = false; }
    if (num) {
      $("contactLabel").textContent = C.contactName ? "Contact " + C.contactName : "Contact";
      $("contactText").textContent = num; $("contactLine").hidden = false;
    }
  })();

  // butterflies
  var spots = [
    { x:"8%",  y:"72%", s:"28px", d:"16s", l:"0s",   c1:"#f7c935", c2:"#f06a9a" },
    { x:"84%", y:"64%", s:"22px", d:"19s", l:"-5s",  c1:"#ff8fb3", c2:"#f7c935" },
    { x:"70%", y:"88%", s:"32px", d:"22s", l:"-9s",  c1:"#ffd45a", c2:"#f7c935" },
    { x:"22%", y:"92%", s:"20px", d:"18s", l:"-3s",  c1:"#f08fa8", c2:"#f7c935" },
    { x:"46%", y:"80%", s:"24px", d:"24s", l:"-12s", c1:"#ff9fbd", c2:"#fff0a6" }
  ];
  spots.forEach(function(p){
    var b = document.createElement("div"); b.className = "bf";
    b.style.setProperty("--x", p.x); b.style.setProperty("--y", p.y); b.style.setProperty("--s", p.s);
    b.style.setProperty("--d", p.d); b.style.setProperty("--l", p.l);
    b.style.setProperty("--c1", p.c1); b.style.setProperty("--c2", p.c2);
    b.innerHTML = '<svg viewBox="0 0 40 32"><use href="#butterfly"/></svg>';
    $("flutter").appendChild(b);
  });
  for (var pi = 0; pi < 12; pi++) {
    var pt = document.createElement("i"); pt.className = "petal";
    pt.style.setProperty("--px", (4 + pi * 8.2) + "%");
    pt.style.setProperty("--sz", (7 + (pi % 4) * 2) + "px");
    pt.style.setProperty("--d", (15 + (pi * 7) % 11) + "s");
    pt.style.setProperty("--l", "-" + ((pi * 5) % 17) + "s");
    pt.style.setProperty("--sw", (pi % 2 ? 40 : -40) + "px");
    $("flutter").appendChild(pt);
  }
  ["gallery", "details", "countdown", "dress"].forEach(function(id){
    var rv = document.querySelector("#" + id + " .rv"); if (!rv) return;
    var g = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    g.setAttribute("class", "garland"); g.setAttribute("viewBox", "0 0 300 30"); g.setAttribute("aria-hidden", "true");
    g.innerHTML = '<use href="#garland"/>'; rv.insertBefore(g, rv.firstChild);
  });
  if (reduce) $("flutter").hidden = true;

  // opening envelope
  $("coverTop").textContent = C.coverTop;
  $("coverHint").textContent = C.coverHint;
  $("cardTop").textContent = C.birthdayLabel;
  $("cardName").textContent = C.babyName.replace(/^Baby\s+/i, "");
  $("cardBot").textContent = dateText;
  var cover = $("cover"), env = $("env"), opened = false;
  function finishOpen(){
    document.documentElement.classList.remove("locked");
    window.scrollTo(0, 0);
    cover.classList.add("gone");
    setTimeout(function(){ cover.style.display = "none"; }, 1000);
  }
  env.addEventListener("click", function(){
    if (opened) return;
    opened = true;
    cover.classList.add("opening");
    env.classList.add("open");
    env.setAttribute("aria-label", "Invitation opening");
    setTimeout(finishOpen, reduce ? 150 : 2200);
    startMusic();
  });

  // background song: starts on the envelope tap (browsers only allow sound after a tap)
  var audio = null, musicBtn = null;
  function startMusic(){
    if (!C.music || audio) return;
    audio = new Audio(C.music);
    audio.loop = true; audio.preload = "auto";
    audio.volume = (typeof C.musicVolume === "number") ? C.musicVolume : 0.5;
    musicBtn = document.createElement("button");
    musicBtn.type = "button"; musicBtn.className = "music-btn"; musicBtn.hidden = true;
    musicBtn.setAttribute("aria-label", "Pause music"); musicBtn.textContent = "\u266A";
    document.body.appendChild(musicBtn);
    function sync(){ var on = !audio.paused; musicBtn.classList.toggle("off", !on); musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music"); }
    audio.addEventListener("play", sync); audio.addEventListener("pause", sync);
    audio.addEventListener("error", function(){ musicBtn.hidden = true; });
    musicBtn.addEventListener("click", function(){ if (audio.paused) { audio.play().catch(function(){}); } else { audio.pause(); } });
    var p = audio.play();
    if (p && p.then) p.then(function(){ musicBtn.hidden = false; sync(); }).catch(function(){ musicBtn.hidden = false; sync(); });
    else musicBtn.hidden = false;
    document.addEventListener("visibilitychange", function(){ if (document.hidden && !audio.paused) { audio.pause(); audio._auto = true; } else if (!document.hidden && audio._auto) { audio._auto = false; audio.play().catch(function(){}); } });
  }


  // slideshow
  $("galEyebrow").textContent = C.galleryEyebrow;
  $("galTitle").textContent = C.galleryTitle;
  (function(){
    var photos = Array.isArray(C.photos) ? C.photos : [];
    if (!photos.length) { $("gallery").hidden = true; return; }

    var hues = ["fff0a6", "ffd6e5", "ffe9a0", "ffc9dc", "fff3bd"];
    function placeholder(i){
      var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><rect width='400' height='500' fill='%23" + hues[i % hues.length] + "'/>" +
        "<circle cx='200' cy='200' r='70' fill='%23fffbf6' opacity='.85'/><path d='M70 500c10-110 70-160 130-160s120 50 130 160z' fill='%23fffbf6' opacity='.85'/>" +
        "<text x='200' y='455' text-anchor='middle' font-family='Georgia,serif' font-size='26' letter-spacing='6' fill='%238f6f33'>TEST PHOTO " + (i + 1) + "</text></svg>";
      return "data:image/svg+xml;utf8," + svg;
    }

    var track = $("showTrack"), dots = $("showDots"), cap = $("showCap");
    var slides = [], dotEls = [], cur = 0, timer = null;
    var moveQueue = [], isMoving = false, auto = true, inView = false;
    var prev = $("showPrev"), next = $("showNext"), frame = $("showFrame");

    photos.forEach(function(p, i){
      var slide = document.createElement("div");
      slide.className = "show-slide";
      slide.setAttribute("aria-hidden", "true");
      var im = document.createElement("img");
      im.alt = p.caption || (C.babyName + " photo " + (i + 1));
      im.decoding = "async";
      im.loading = i === 0 ? "eager" : "lazy";
      im.src = p.src || placeholder(i);
      im.style.objectPosition = p.pos || C.photoFocus || "50% 25%";
      slide.appendChild(im);
      track.appendChild(slide);
      slides.push(slide);

      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Show photo " + (i + 1));
      dot.addEventListener("click", function(){ go(i, true); });
      dots.appendChild(dot);
      dotEls.push(dot);
    });

    // A duplicate of photo 1 makes the automatic last-to-first transition seamless.
    var firstClone = slides[0].cloneNode(true);
    firstClone.setAttribute("aria-hidden", "true");
    firstClone.setAttribute("data-clone", "true");
    track.appendChild(firstClone);
    var renderedSlides = slides.concat([firstClone]);

    function render(n){
      cur = Math.max(0, Math.min(photos.length, n));
      track.style.transition = "";
      track.style.transform = "translate3d(" + (-100 * cur) + "%, 0, 0)";
      renderedSlides.forEach(function(slide, i){
        slide.setAttribute("aria-hidden", i === cur ? "false" : "true");
      });
      var activeDot = cur === photos.length ? 0 : cur;
      dotEls.forEach(function(dot, i){
        if (i === activeDot) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      cap.textContent = photos[activeDot].caption || "";
      prev.disabled = cur === 0;
      next.disabled = cur >= photos.length - 1;
    }

    function show(n){
      cur = Math.max(0, Math.min(photos.length, n));
      track.style.transition = "";
      // Restore the CSS transition after a previous no-animation reset.
      track.style.transform = "translate3d(" + (-100 * cur) + "%, 0, 0)";
      renderedSlides.forEach(function(slide, i){
        slide.setAttribute("aria-hidden", i === cur ? "false" : "true");
      });
      var activeDot = cur === photos.length ? 0 : cur;
      dotEls.forEach(function(dot, i){
        if (i === activeDot) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      cap.textContent = photos[activeDot].caption || "";
      prev.disabled = cur === 0;
      next.disabled = cur >= photos.length - 1;
    }

    function stop(){ if (timer) { clearInterval(timer); timer = null; } }
    function manualStop(){ auto = false; stop(); }

    function moveOneStep(delta, isAuto){
      var target = cur + delta;
      if (isAuto && delta > 0 && cur === photos.length - 1) target = photos.length;
      if (target < 0 || target > photos.length) return;
      if (isMoving) {
        if (!isAuto) moveQueue.push(delta);
        return;
      }
      isMoving = true;
      show(target);
    }

    function resetAfterClone(){
      // Jump from the duplicate first image to the real first image without animation.
      track.style.transition = "none";
      cur = 0;
      track.style.transform = "translate3d(0, 0, 0)";
      renderedSlides.forEach(function(slide, i){
        slide.setAttribute("aria-hidden", i === 0 ? "false" : "true");
      });
      dotEls.forEach(function(dot, i){
        if (i === 0) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      cap.textContent = photos[0].caption || "";
      prev.disabled = true;
      next.disabled = false;
      // Force the browser to apply transition:none before restoring the transition.
      void track.offsetWidth;
      track.style.transition = "";
    }

    track.addEventListener("transitionend", function(e){
      if (e.target !== track || e.propertyName !== "transform") return;
      if (cur === photos.length) resetAfterClone();
      isMoving = false;

      while (moveQueue.length) {
        var delta = moveQueue.shift();
        var target = cur + delta;
        if (target >= 0 && target < photos.length) {
          moveOneStep(delta, false);
          break;
        }
      }
    });

    function go(n, manual){
      if (manual) manualStop();
      moveQueue = [];
      if (isMoving) {
        // Direct dot/key/swipe navigation intentionally takes priority over queued clicks.
        track.style.transition = "none";
        isMoving = false;
        void track.offsetWidth;
        track.style.transition = "";
      }
      show(Math.max(0, Math.min(photos.length - 1, n)));
    }

    prev.addEventListener("click", function(){ manualStop(); moveOneStep(-1, false); });
    next.addEventListener("click", function(){ manualStop(); moveOneStep(1, false); });

    // Manual interaction pauses autoplay so the visitor stays in control.
    $("show").addEventListener("pointerdown", manualStop, true);
    var x0 = null;
    frame.addEventListener("touchstart", function(e){
      x0 = (e.target.closest && e.target.closest(".show-nav")) ? null : e.touches[0].clientX;
    }, { passive: true });
    frame.addEventListener("touchend", function(e){
      if (x0 !== null) {
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) {
          manualStop();
          go(cur + (dx < 0 ? 1 : -1), false);
        }
      }
      x0 = null;
    }, { passive: true });
    frame.addEventListener("touchcancel", function(){ x0 = null; }, { passive: true });
    $("show").addEventListener("keydown", function(e){
      if (e.key === "ArrowLeft") go(cur - 1, true);
      else if (e.key === "ArrowRight") go(cur + 1, true);
    });

    function start(){
      stop();
      var seconds = Number(C.slideSeconds);
      if (!auto || !inView || reduce || !Number.isFinite(seconds) || seconds <= 0 || photos.length < 2) return;
      timer = setInterval(function(){
        if (document.hidden || isMoving) return;
        moveOneStep(1, true);
      }, seconds * 1000);
    }

    if (photos.length < 2) {
      prev.hidden = true;
      next.hidden = true;
      dots.hidden = true;
    }

    render(0);
    if ("IntersectionObserver" in window) {
      var galleryObserver = new IntersectionObserver(function(entries){
        inView = entries[0].isIntersecting;
        if (inView) start();
        else stop();
      }, { threshold: 0.5 });
      galleryObserver.observe($("show"));
    } else {
      inView = true;
      start();
    }

    document.addEventListener("visibilitychange", function(){
      if (document.hidden) stop();
      else start();
    });
  })();

  // scroll reveal (starts visible; only content below the fold is softened until it arrives)
  var rvs = Array.prototype.slice.call(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting) { en.target.classList.remove("rv-pre"); io.unobserve(en.target); } });
    }, { threshold: .08 });
    rvs.forEach(function(el){
      if (el.getBoundingClientRect().top > window.innerHeight * .9) { el.classList.add("rv-pre"); io.observe(el); }
    });
    setTimeout(function(){ rvs.forEach(function(el){ el.classList.remove("rv-pre"); }); }, 6000);
  }

  // countdown
  var dEl = $("cd-d"), hEl = $("cd-h"), mEl = $("cd-m"), sEl = $("cd-s");
  function pad(n){ return n < 10 ? "0" + n : String(n); }
  function tick(){
    var diff = when.getTime() - Date.now();
    if (diff <= 0) {
      $("count").hidden = true;
      var done = $("cdDone"); done.hidden = false; done.textContent = "The celebration is here!";
      return false;
    }
    var s = Math.floor(diff / 1000);
    dEl.textContent = pad(Math.floor(s / 86400));
    hEl.textContent = pad(Math.floor(s % 86400 / 3600));
    mEl.textContent = pad(Math.floor(s % 3600 / 60));
    sEl.textContent = pad(s % 60);
    return true;
  }
  if (tick()) { var timer = setInterval(function(){ if (!tick()) clearInterval(timer); }, 1000); }

})();

(function(){
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  function side(i){ return i % 2 ? "sa-r" : "sa-l"; }
  function tag(sel, cls, gap){
    document.querySelectorAll(sel).forEach(function(el, i){
      el.classList.add("sa");
      var c = typeof cls === "function" ? cls(i) : cls; if (c) el.classList.add(c);
      el.style.setProperty("--sd", gap ? ((i % 6) * gap) + "s" : "0s");
    });
  }
  tag(".sec .eyebrow", "sa-blur");
  tag(".sec h2", "sa-blur");
  tag(".lead, .plain, .closing .msg, .dress .theme, .dress .note");
  tag(".card", side, .15);
  tag(".unit", "sa-pop", .12);
  tag(".sw", "sa-pop", .1);
  tag(".gift-item", "sa-pop", .12);
  tag(".show", "sa-pop");
  tag(".closing .love, .closing .family", "sa-blur");
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if (en.isIntersecting) { en.target.classList.add("sa-on"); io.unobserve(en.target); } });
  }, { threshold: .15, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".sa").forEach(function(el){ io.observe(el); });

  // scroll progress bar + gentle hero parallax
  var bar = document.createElement("div"); bar.className = "scroll-bar"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
  var corners = document.querySelectorAll(".hero .corner"), art = document.getElementById("heroArt"), busy = false;
  var mult = [.22, -.14, .38];
  function upd(){
    busy = false;
    var y = window.scrollY || 0, h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty("--p", h > 0 ? Math.min(1, y / h) : 0);
    if (y < window.innerHeight * 1.3) {
      corners.forEach(function(c, i){ c.style.translate = "0 " + (y * mult[i % 3]).toFixed(1) + "px"; });
      if (art) art.style.translate = "0 " + (y * .1).toFixed(1) + "px";
    }
  }
  window.addEventListener("scroll", function(){ if (!busy) { busy = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
})();

(function(){
  var NS="http://www.w3.org/2000/svg";
  function flower(cls){ var s=document.createElementNS(NS,"svg"); s.setAttribute("class",cls); s.setAttribute("aria-hidden","true"); s.innerHTML='<use href="#flower"/>'; return s; }
  var img=document.querySelector(".hero .photo");
  if(img){ var w=document.createElement("div"); w.className="photo-wrap"; img.parentNode.insertBefore(w,img); w.appendChild(img);
    ["a","b","c","d","e"].forEach(function(k){ w.appendChild(flower("pf pf-"+k)); }); }
  var fl=document.getElementById("flutter");
  if(fl && !fl.hidden && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)){
    for(var i=0;i<7;i++){ var d=flower("fd");
      d.style.setProperty("--px",(8+i*13)+"%"); d.style.setProperty("--sz",(16+(i%3)*5)+"px");
      d.style.setProperty("--d",(19+(i*5)%9)+"s"); d.style.setProperty("--l","-"+((i*4)%15)+"s"); d.style.setProperty("--sw",(i%2?50:-50)+"px");
      fl.appendChild(d); }
  }
})();

(function(){
  /* ---------- EXTRA PHOTOS: edit here ----------
     src     = your photo (a data: image, same as the slideshow). Leave "" to show a TEST placeholder.
     caption = the words under the photo. Add or remove nothing: keep 3 for a neat row. */
  var MORE = {
    eyebrow: "Our little girl",
    title: "Baby Pictures",
    photos: [
      { src: "image/Pic3.png", caption: "Me and my rainbow bestie 🧸" },   // <-- change picture + name of photo 1
      { src: "image/Pic2.png", caption: "Wait, I'm turning ONE?!" },   // <-- photo 2
      { src: "image/Pic1.png", caption: "Little Daisy, big smile 🌼" }    // <-- photo 3
    ]
  };

  /* new flower design on all 4 sides of the cover */

  /* floating daisies on the envelope */

  /* extra photo section, placed right after Sweet Moments */
  function ph(i){
    var hues = ["ffd6e5", "fff0a6", "ffc9dc"];
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'><rect width='300' height='400' fill='#" + hues[i % 3] + "'/><circle cx='150' cy='160' r='52' fill='#fffbf6' opacity='.85'/><path d='M50 400c8-90 55-130 100-130s92 40 100 130z' fill='#fffbf6' opacity='.85'/><text x='150' y='365' text-anchor='middle' font-family='Georgia,serif' font-size='20' letter-spacing='4' fill='#8f6f33'>TEST PHOTO</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  var sec = document.createElement("section");
  sec.className = "sec"; sec.id = "memories";
  var rv = document.createElement("div"); rv.className = "rv";
  var e = document.createElement("p"); e.className = "eyebrow"; e.textContent = MORE.eyebrow;
  var h = document.createElement("h2"); h.className = "script"; h.textContent = MORE.title;
  var g = document.createElement("div"); g.className = "trio";
  MORE.photos.forEach(function(p, i){
    var f = document.createElement("figure"), d = document.createElement("div"), im = document.createElement("img"), c = document.createElement("figcaption");
    d.className = "pic"; im.src = p.src || ph(i); im.alt = p.caption || ("Photo " + (i + 1)); im.loading = "lazy"; im.decoding = "async";
    c.textContent = p.caption || "";
    d.appendChild(im); f.appendChild(d); f.appendChild(c); g.appendChild(f);
  });
  rv.appendChild(e); rv.appendChild(h); rv.appendChild(g); sec.appendChild(rv);
  var gal = document.getElementById("gallery");
  if (gal && gal.parentNode) gal.parentNode.insertBefore(sec, gal.nextSibling);
})();

(function(){
  var R = Math.PI / 180, cnt = 0, G = ["#7fae7a", "#9cc690", "#6ea36a", "#8fbf88"];
  function f(n){ return n.toFixed(1); }
  function bud(x, y, r, tw){ cnt++; return '<circle' + (tw ? ' class="tw" style="--d:' + (-(cnt % 9) * .3).toFixed(1) + 's"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="#fbf8ee" stroke="#ddd2b4" stroke-width=".5"/>'; }
  function cluster(x, y, a, tw){
    var s = "";
    for (var k = -1; k <= 1; k++) { var an = (a + k * 38) * R, bx = x + 5 * Math.cos(an), by = y + 5 * Math.sin(an);
      s += '<path d="M' + f(x) + ' ' + f(y) + 'L' + f(bx) + ' ' + f(by) + '" stroke="#9aa07a" stroke-width=".6"/>' + bud(bx, by, 2.1 + (k === 0 ? .4 : 0), tw); }
    return s;
  }
  function sprig(x0, y0, deg, len, bend, tw){
    var a = deg * R, ex = x0 + len * Math.cos(a), ey = y0 + len * Math.sin(a), cx = (x0 + ex) / 2 - bend * Math.sin(a), cy = (y0 + ey) / 2 + bend * Math.cos(a);
    var s = '<path d="M' + f(x0) + ' ' + f(y0) + 'Q' + f(cx) + ' ' + f(cy) + ' ' + f(ex) + ' ' + f(ey) + '" fill="none" stroke="#9aa07a" stroke-width=".9"/>';
    [.35, .55, .75].forEach(function(t, i){
      var px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * ex, py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * ey;
      var ba = a + (i % 2 ? 1 : -1) * .75, bl = 16 + i * 3, bx = px + bl * Math.cos(ba), by = py + bl * Math.sin(ba);
      s += '<path d="M' + f(px) + ' ' + f(py) + 'L' + f(bx) + ' ' + f(by) + '" stroke="#9aa07a" stroke-width=".7"/>' + cluster(bx, by, ba / R, tw);
    });
    return s + cluster(ex, ey, deg, tw);
  }
  function lf(x, y, a, s, id){ return '<use href="#' + id + '" transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + s + ')"/>'; }
  function dz(x, y, w){ return '<use href="#daisy2" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '"/>'; }

  /* ---- shared drawings: realistic daisy, olive leaves ---- */
  var pet = "", i;
  for (i = 0; i < 5; i++) pet += '<ellipse cx="0" cy="-9.5" rx="6.2" ry="8" transform="rotate(' + (i * 72) + ')" fill="url(#pg)" stroke="#ecd9a8" stroke-width=".6"/>';
  var ctr = '<circle r="5" fill="url(#cg)" stroke="#e0a81f" stroke-width=".5"/><circle cx="-1.5" cy="-1.6" r="1.3" fill="#fff3b0" opacity=".8"/>';

  var e = sprig(62, 64, -140, 62, 6) + sprig(98, 64, -40, 62, -6) + sprig(80, 62, -90, 44, 4);
  [[58, 60, -165, .8, "lf2"], [102, 60, -15, .8, "lf3"], [66, 66, -125, .7, "lf3"], [94, 66, -55, .7, "lf2"]].forEach(function(l){ e += lf(l[0], l[1], l[2], l[3], l[4]); });
  [[57, 29, 46], [6, 34, 22], [132, 32, 22]].forEach(function(d){ e += dz(d[0], d[1], d[2]); });

  
  /* ---- 4 DIFFERENT corners + 4 DIFFERENT sides, following the reference ---- */
  function fern(x0, y0, deg, len){
    var a = deg * R, s = '<path d="M' + f(x0) + ' ' + f(y0) + 'L' + f(x0 + len * Math.cos(a)) + ' ' + f(y0 + len * Math.sin(a)) + '" stroke="#8c9f6c" stroke-width="1"/>';
    for (var d = 16; d < len; d += 13) { var px = x0 + d * Math.cos(a), py = y0 + d * Math.sin(a), sc = (.62 - .3 * d / len).toFixed(2);
      s += lf(px, py, deg + 48, sc, "lf4") + lf(px, py, deg - 48, sc, "lf4"); }
    return s + lf(x0 + len * Math.cos(a), y0 + len * Math.sin(a), deg, .35, "lf4");
  }
  function wrapC(g, k){ return ['<g>', '<g transform="translate(190 0) scale(-1 1)">', '<g transform="translate(0 190) scale(1 -1)">', '<g transform="translate(190 190) scale(-1 -1)">'][k] + g + '</g>'; }
  /* TL: one big daisy tucked in the corner, leaves, baby's breath cascading down */
  var TL = sprig(6, 64, 84, 125, 10) + sprig(24, 70, 68, 125, -9) + sprig(4, 40, 74, 150, 8) + sprig(60, 60, 40, 90, 6) +
    lf(80, 40, 20, 1, "lf2") + lf(30, 88, 85, .9, "lf3") + dz(-6, -10, 92) + dz(24, 118, 22);
  /* TR: no big daisy, only soft greenery and baby's breath */
  var TR = fern(4, 4, 24, 150) + fern(4, 4, 48, 140) + fern(4, 4, 72, 120) + sprig(4, 4, 36, 160, 10) + sprig(4, 4, 60, 150, -10) + sprig(4, 4, 12, 130, -8);
  /* BL: big daisy in the corner, big olive leaf, tall baby's breath rising on the left */
  var BL = sprig(10, 100, 80, 130, 8) + sprig(30, 92, 62, 120, -8) + sprig(4, 70, 88, 150, 6) + sprig(100, 20, 12, 90, 6) +
    lf(96, 34, 8, 1.1, "lf3") + lf(88, 70, 40, .9, "lf2") + dz(-4, -2, 104) + dz(118, 6, 24);
  /* BR: two big daisies up the edge, leaves toward the middle, buds on top */
  var BR = sprig(10, 150, 80, 40, 4) + sprig(60, 150, 55, 60, -6) + sprig(110, 30, 10, 70, 6) +
    lf(128, 70, 20, 1, "lf3") + lf(118, 28, 8, .9, "lf2") + lf(120, 110, 25, .8, "lf2") + dz(-8, 70, 96) + dz(50, 14, 82) + dz(140, 100, 22);
  /* sides: top = hanging gold ornament, bottom = daisy + sprigs, left = daisy duo, right = leafy fern + daisy */
  var eT = '<rect x="78.5" y="30" width="3" height="40" rx="1.5" fill="#d9a63a"/>' + lf(76, 46, -165, .5, "lf2") + lf(84, 46, -15, .5, "lf2") + lf(76, 56, -150, .45, "lf3") + lf(84, 56, -30, .45, "lf3") + dz(52, 34, 14) + dz(94, 34, 14);
  var eB = e;
  var eL = sprig(70, 66, -100, 40, 5) + sprig(92, 66, -70, 36, -5) + lf(66, 60, -150, .6, "lf3") + lf(98, 60, -30, .6, "lf2") + dz(40, 28, 24) + dz(76, 18, 30) + dz(112, 34, 16);
  var eR = fern(80, 68, -90, 50) + fern(60, 68, -120, 34) + sprig(100, 66, -50, 44, -5) + lf(70, 58, -170, .7, "lf2") + dz(94, 30, 28) + dz(40, 40, 16);

  var defs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  defs.setAttribute("width", "0"); defs.setAttribute("height", "0"); defs.setAttribute("style", "position:absolute"); defs.setAttribute("aria-hidden", "true");
  var syms = "";
  [["cTL", TL], ["cTR", TR], ["cBL", BL], ["cBR", BR]].forEach(function(o, k){ syms += '<symbol id="' + o[0] + '" viewBox="0 0 190 190">' + wrapC(o[1], k) + '</symbol>'; });
  [["eT", eT], ["eB", eB], ["eL", eL], ["eR", eR]].forEach(function(o){ syms += '<symbol id="' + o[0] + '" viewBox="0 0 160 70">' + o[1] + '</symbol>'; });
  defs.innerHTML = '<defs><path id="lfp" d="M0 0C9-8 24-8 34 0C24 8 9 8 0 0z"/>' +
    '<linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ece4d1"/></linearGradient>' +
    '<radialGradient id="cg" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffd75a"/><stop offset=".6" stop-color="#f0b81f"/><stop offset="1" stop-color="#d58a0d"/></radialGradient>' +
    '<g id="lf2"><path d="M0 0C8-9 26-10 40 0C26 10 8 9 0 0z" fill="#7f9c55" stroke="#62803f" stroke-width=".6"/><path d="M0 0C8-9 26-10 40 0C24-3 10-3 0 0z" fill="#9ab870" opacity=".7"/><path d="M1 0L35 0" stroke="#5f7d3e" stroke-width=".6"/></g>' +
    '<g id="lf3"><path d="M0 0C8-9 26-10 40 0C26 10 8 9 0 0z" fill="#6f8c48" stroke="#557336" stroke-width=".6"/><path d="M0 0C8-9 26-10 40 0C24-3 10-3 0 0z" fill="#8aa862" opacity=".7"/><path d="M1 0L35 0" stroke="#4f6c32" stroke-width=".6"/></g>' +
    '<g id="lf4"><path d="M0 0C8-8 26-8 40 0C26 8 8 8 0 0z" fill="#a9bf88" stroke="#8aa468" stroke-width=".5"/><path d="M1 0L36 0" stroke="#7f9860" stroke-width=".5"/></g>' +
    '<symbol id="daisy2" viewBox="-20 -20 40 40">' + pet + ctr + '</symbol>' + syms + '</defs>';
  document.body.appendChild(defs);

  
/* ---- cover text ---- */
  var top = document.getElementById("coverTop");
  if (top && !document.querySelector(".cv-div")) {
    var dv = document.createElement("div"); dv.className = "cv-div"; dv.setAttribute("aria-hidden", "true");
    dv.innerHTML = '<i></i><svg width="14" height="13" viewBox="0 0 12 11"><path d="M6 10.5C1 6.5 0 4.5 0 3a3 3 0 0 1 6-.5A3 3 0 0 1 12 3c0 1.5-1 3.5-6 7.5z" fill="#d9a63a"/></svg><i></i>';
    top.parentNode.insertBefore(dv, top.nextSibling);
  }

  /* ---- envelope: one big daisy that blooms petal by petal, then ripples; leaves sway; baby's breath twinkles ---- */
  function q(t, p0, c1, p1){ return (1 - t) * (1 - t) * p0 + 2 * (1 - t) * t * c1 + t * t * p1; }
  var s = '<svg viewBox="0 0 200 70" aria-hidden="true"><g transform="translate(100 34)">';
  [1, -1].forEach(function(side, si){
    s += '<g transform="scale(' + side + ' 1)"><g transform="translate(16 2)"><g class="sw" style="--d:' + (-si * 1.7) + 's">';
    [[-8, 42, 0], [18, 36, 1], [38, 30, 2], [-30, 34, 3]].forEach(function(l){ s += '<use href="#lfp" fill="' + G[l[2]] + '" stroke="#5f9560" stroke-width=".5" transform="rotate(' + l[0] + ') scale(' + (l[1] / 34) + ')"/>'; });
    s += '</g></g>';
    [[14, 0, 40, -6, 84, -26], [14, 2, 44, 8, 90, 12]].forEach(function(b, bi){
      s += '<path d="M' + b[0] + ' ' + b[1] + 'Q' + b[2] + ' ' + b[3] + ' ' + b[4] + ' ' + b[5] + '" fill="none" stroke="#8fb58a" stroke-width="1"/>';
      for (var j = 0; j < 7; j++) { var tt = .3 + j * .11, x = q(tt, b[0], b[2], b[4]), y = q(tt, b[1], b[3], b[5]), o = j % 2 ? 3 : -3;
        s += '<circle class="tw" style="--d:' + (-(j * .37 + bi * .9 + si * .5)).toFixed(2) + 's" cx="' + f(x) + '" cy="' + f(y + o) + '" r="2.1" fill="#fff" stroke="#e8dcc0" stroke-width=".5"/>'; }
    });
    s += '</g>';
  });
  s += '<g class="fb">';
  for (var p = 0; p < 5; p++) s += '<g transform="rotate(' + (p * 72) + ')"><ellipse class="pt" style="--i:' + (p * 3) + '" cx="0" cy="-14" rx="10" ry="12.5" fill="#fffaf0" stroke="#ecd9a8" stroke-width=".8"/></g>';
  s += '<circle class="ctr" r="8" fill="#f7c935" stroke="#e0a81f" stroke-width=".7"/><circle class="ctr" cx="-2" cy="-2" r="2" fill="#fff3b0" opacity=".85"/></g></g></svg>';
  var seal = document.querySelector(".env-seal");
  if (seal) seal.innerHTML = s;
})();


/* ---- soft pastel balls (like the cake topper) ---- */
(function(){
  function cluster(host, cls, balls){
    var d = document.createElement("div"); d.className = "balls " + cls; d.setAttribute("aria-hidden", "true");
    balls.forEach(function(b, i){
      var e = document.createElement("i"); e.className = "ball " + b[0];
      e.style.setProperty("--s", b[1] + "rem"); e.style.setProperty("--x", b[2] + "%"); e.style.setProperty("--y", b[3] + "%");
      e.style.setProperty("--t", (6 + i * 1.3) + "s"); e.style.setProperty("--dl", "-" + (i * 1.1) + "s");
      d.appendChild(e);
    });
    host.appendChild(d);
  }
  var hero = document.getElementById("hero"), closing = document.querySelector("#closing .rv");
  if (hero) {
    cluster(hero, "hl", [["yl", 3.4, 8, 12], ["pk", 2.6, 52, 46], ["cr", 2, 30, 66], ["pk", 1.3, 4, 62]]);
    cluster(hero, "hr", [["pk", 3, 40, 4], ["yl", 2.1, 14, 52], ["cr", 1.5, 70, 56]]);
  }
  if (closing) {
    cluster(closing, "cl", [["pk", 3.2, 6, 20], ["yl", 2.4, 46, 48], ["cr", 1.8, 24, 70]]);
    cluster(closing, "cr2", [["yl", 3.2, 40, 16], ["pk", 2.3, 8, 50], ["cr", 1.6, 62, 62]]);
  }
})();