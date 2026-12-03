// Cybersecurity Domain Map — canvas, layout/animation, detail panel, search.
// Data comes from data-1.js … data-4.js (window.CYBER).
(function () {
  "use strict";
  var DATA = window.CYBER || [];
  var LEVELS = ["Overview", "Domain", "Area", "Topic", "Subtopic", "Detail"];
  var CHILD_WORD = ["domains", "areas", "topics", "subtopics", "details", "details"];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DUR = reduceMotion ? 0 : 560;
  var CAM_DUR = reduceMotion ? 0 : 650;
  var KNOB = 10;
  var nodes = new Map();
  var all = [];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(x) { return Array.isArray(x) ? { n: x[0], d: x[1], k: x[2] } : x; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  // ---------- Model ----------
  function build(raw, parent, idx, depth) {
    var node = norm(raw);
    node.parent = parent; node.depth = depth;
    node.code = depth === 1 ? node.a : parent.code + "." + (idx + 1);
    node.id = node.code.toLowerCase().replace(/\./g, "-");
    node.domain = depth === 1 ? node : parent.domain;
    node.k = (node.k || []).map(function (c, i) { return build(c, node, i, depth + 1); });
    node.size = node.k.reduce(function (s, c) { return s + 1 + c.size; }, 0);
    node.hay = [node.code, node.n, node.d].concat(node.r || [], node.c || []).join(" ").toLowerCase();
    nodes.set(node.id, node); all.push(node);
    return node;
  }
  var root = {
    id: "root", depth: 0, code: "", parent: null, n: "Cybersecurity",
    d: "A practitioner's map of the field: sixteen domains as the industry divides the work, broken down into areas, topics, and subtopics. Each entry says what it covers, which roles work there, the certifications that apply, and a good place to start."
  };
  root.k = DATA.map(function (c, i) {
    var d = build(c, root, i, 1);
    d.hue = Math.round((i * 137.508 + 250) % 360);
    return d;
  });
  root.size = root.k.reduce(function (s, c) { return s + 1 + c.size; }, 0);
  root.domain = root; root.hue = 255;
  nodes.set("root", root);

  var counts = [0, 0, 0, 0, 0, 0];
  all.forEach(function (n) { counts[n.depth]++; });
  var statsText = counts[1] + " domains · " + counts[2] + " areas · " + (counts[3] + counts[4] + counts[5]) + " topics";
  document.getElementById("stats").textContent = statsText;
  var everyNode = [root].concat(all);

  // ---------- Expansion state ----------
  var expanded = new Set([root]);
  function isOpen(n) { return n.k.length > 0 && expanded.has(n); }
  function visibleList() {
    var out = [];
    (function walk(n) { out.push(n); if (isOpen(n)) n.k.forEach(walk); })(root);
    return out;
  }

  // ---------- DOM ----------
  var stage = document.getElementById("stage");
  var world = document.getElementById("world");
  var linksSvg = document.getElementById("links");
  var nodesEl = document.getElementById("nodes");
  var SVGNS = "http://www.w3.org/2000/svg";
  // Focusing a node can make the browser scroll the clipped stage; the camera owns position, so undo it.
  stage.addEventListener("scroll", function () { stage.scrollTop = 0; stage.scrollLeft = 0; });

  function ensureEl(n) {
    if (n.el) return;
    var el = document.createElement("div");
    el.className = "node d" + n.depth;
    el.dataset.id = n.id;
    el.setAttribute("role", "treeitem");
    el.setAttribute("aria-level", n.depth + 1);
    el.setAttribute("aria-label", n.n);
    el.tabIndex = -1;
    el.style.setProperty("--h", n.domain.hue);
    var inner;
    if (n.depth === 0) inner = '<span class="glow"></span><span class="nm">' + esc(n.n) + '</span><span class="cd">' + esc(statsText) + "</span>";
    else if (n.depth === 1) inner = '<span class="cd">' + esc(n.code) + " · " + n.k.length + " areas</span><span class=\"nm\">" + esc(n.n) + "</span>";
    else inner = '<span class="dot"></span><span class="nm">' + esc(n.n) + "</span>";
    el.innerHTML = '<div class="pill">' + inner + (n.k.length ? '<span class="knob" aria-hidden="true">' + n.k.length + "</span>" : "") + "</div>";
    if (n.k.length) el.setAttribute("aria-expanded", "false");
    nodesEl.appendChild(el);
    n.el = el;
    if (n.parent) {
      var p = document.createElementNS(SVGNS, "path");
      p.style.setProperty("--h", n.domain.hue);
      p.setAttribute("class", n.depth >= 1 ? "dom" : "");
      p.style.display = "none";
      linksSvg.appendChild(p);
      n.link = p;
    }
    n.w = 0; n.h = 0; n.measured = false;
    n.cx = 0; n.cy = 0; n.co = 0; n.cs = 1;
  }

  // ---------- Layout ----------
  var GAP = [80, 70, 60, 54, 50, 50];
  var SLOT_PAD = [0, 8, 10, 7, 6, 6];
  var GROUP_GAP = 12;
  function computeLayout(vis) {
    var colW = [];
    vis.forEach(function (n) { colW[n.depth] = Math.max(colW[n.depth] || 0, n.w); });
    var colX = [0];
    for (var d = 1; d < colW.length; d++) colX[d] = colX[d - 1] + colW[d - 1] + KNOB + GAP[d - 1];
    var cursor = 0, lastParent = null;
    (function place(n) {
      if (isOpen(n)) {
        n.k.forEach(place);
        n.ty = (n.k[0].ty + n.k[n.k.length - 1].ty) / 2;
      } else {
        if (lastParent && n.parent !== lastParent) cursor += GROUP_GAP;
        var slot = n.h + SLOT_PAD[n.depth];
        n.ty = cursor + slot / 2; cursor += slot; lastParent = n.parent;
      }
      n.tx = colX[n.depth];
    })(root);
  }

  // ---------- Camera ----------
  var cam = { x: 40, y: 40, k: 1 };
  var camFrom = null, camTo = null, camT0 = 0;
  var pct = document.getElementById("pct");
  function applyCam() {
    world.style.transform = "translate(" + cam.x + "px," + cam.y + "px) scale(" + cam.k + ")";
    var g = 26 * cam.k;
    if (g < 9) g *= Math.ceil(9 / g);
    stage.style.backgroundSize = g + "px " + g + "px";
    stage.style.backgroundPosition = cam.x + "px " + cam.y + "px";
    pct.textContent = Math.round(cam.k * 100) + "%";
  }
  function panelShown() { return !isPhone() && !detail.classList.contains("hidden"); }
  function viewRect() {
    var w = stage.clientWidth, h = stage.clientHeight;
    var right = panelShown() ? detail.offsetWidth + 32 : 0;
    var bottom = isPhone() ? 70 : 0;
    return { w: Math.max(160, w - right), h: Math.max(160, h - bottom) };
  }
  function moveCam(target, instant) {
    target.k = clamp(target.k, 0.12, 2);
    if (instant || CAM_DUR === 0) { camTo = null; cam = target; applyCam(); return; }
    camFrom = { x: cam.x, y: cam.y, k: cam.k }; camTo = target; camT0 = performance.now();
    kick();
  }
  function camTarget() { return camTo || cam; }
  function boxOf(list) {
    var b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    list.forEach(function (n) {
      b.x0 = Math.min(b.x0, n.tx); b.x1 = Math.max(b.x1, n.tx + n.w + (n.k.length ? KNOB * 2 : 0));
      b.y0 = Math.min(b.y0, n.ty - n.h / 2); b.y1 = Math.max(b.y1, n.ty + n.h / 2);
    });
    return b;
  }
  function fitBox(b, minK, maxK) {
    var v = viewRect(), m = 40;
    var k = clamp(Math.min((v.w - 2 * m) / (b.x1 - b.x0), (v.h - 2 * m) / (b.y1 - b.y0)), minK, maxK);
    return { k: k, x: (v.w - (b.x1 - b.x0) * k) / 2 - b.x0 * k, y: (v.h - (b.y1 - b.y0) * k) / 2 - b.y0 * k };
  }
  function fitAll(instant) {
    var t = fitBox(boxOf(visibleList()), 0.12, 1.15);
    // On phones, fit the width and let a tall tree run off the bottom; drag to see the rest.
    if (isPhone() && visibleList().length < 60) {
      var b = boxOf(visibleList()), v = viewRect();
      var k = clamp((v.w - 32) / (b.x1 - b.x0), 0.45, 1.15);
      t = { k: k, x: 16 - b.x0 * k, y: (b.y1 - b.y0) * k > v.h - 32 ? 16 - b.y0 * k : (v.h - (b.y1 - b.y0) * k) / 2 - b.y0 * k };
    }
    moveCam(t, instant);
  }
  // Keep a node (and its open children) in view, panning as little as possible.
  function focusOn(n, opts) {
    opts = opts || {};
    var list = [n];
    if (isOpen(n)) list = list.concat(n.k);
    if (opts.branch) list = visibleList().filter(function (x) { return x === n || isAncestor(n, x); });
    var b = boxOf(list), v = viewRect(), m = isPhone() ? 20 : 48;
    var t = camTarget(), k = t.k;
    var need = Math.min((v.w - 2 * m) / (b.x1 - b.x0), (v.h - 2 * m) / (b.y1 - b.y0));
    if (need < k) k = Math.max(need, opts.minK || (isPhone() ? 0.8 : 0.55));
    if (opts.zoomIn) k = clamp(need, 0.6, 1);
    // Start from the current view rescaled about the viewport centre, then shift only as far as needed.
    var bx = (t.x - v.w / 2) * (k / t.k) + v.w / 2;
    var by = (t.y - v.h / 2) * (k / t.k) + v.h / 2;
    function shift(lo, hi, base, view) {
      if (lo + base < m) return m - lo;
      if (hi + base > view - m) return view - m - hi;
      return base;
    }
    var nx = (b.x1 - b.x0) * k > v.w - 2 * m ? m - b.x0 * k : shift(b.x0 * k, b.x1 * k, bx, v.w);
    var ny = (b.y1 - b.y0) * k > v.h - 2 * m ? v.h / 2 - n.ty * k : shift(b.y0 * k, b.y1 * k, by, v.h);
    moveCam({ x: nx, y: ny, k: k });
  }
  function zoomAt(f, sx, sy) {
    var t = camTarget();
    var k = clamp(t.k * f, 0.12, 2); f = k / t.k;
    moveCam({ k: k, x: sx - (sx - t.x) * f, y: sy - (sy - t.y) * f });
  }
  function isAncestor(a, n) { for (var p = n.parent; p; p = p.parent) if (p === a) return true; return false; }

  // ---------- Animation ----------
  var live = new Set();
  var t0 = 0, raf = 0, animating = false;
  function relayout(opts) {
    opts = opts || {};
    var vis = visibleList(), visSet = new Set(vis);
    vis.forEach(function (n) { ensureEl(n); n.el.style.display = "block"; if (n.link) n.link.style.display = ""; });
    vis.forEach(function (n) { if (!n.measured) { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; n.measured = true; } });
    computeLayout(vis);
    var entering = new Map();
    vis.forEach(function (n) {
      if (!live.has(n)) {
        var p = n.parent;
        n.cx = p ? p.cx + p.w * p.cs : n.tx; n.cy = p ? p.cy : n.ty; n.co = 0; n.cs = 0.4;
        var i = entering.get(p) || 0; entering.set(p, i + 1);
        n.delay = opts.instant ? 0 : Math.min(i, 24) * 16;
      } else n.delay = 0;
      n.fx = n.cx; n.fy = n.cy; n.fo = n.co; n.fs = n.cs;
      n.gx = n.tx; n.gy = n.ty; n.go = 1; n.gs = 1; n.exit = false;
      n.el.setAttribute("aria-hidden", "false");
      if (n.k.length) { n.el.setAttribute("aria-expanded", String(isOpen(n))); n.el.classList.toggle("open", isOpen(n)); }
    });
    live.forEach(function (n) {
      if (visSet.has(n)) return;
      var a = n.parent; while (a && !visSet.has(a)) a = a.parent;
      n.fx = n.cx; n.fy = n.cy; n.fo = n.co; n.fs = n.cs;
      n.gx = a.tx + a.w; n.gy = a.ty; n.go = 0; n.gs = 0.4; n.exit = true; n.delay = 0;
      n.el.setAttribute("aria-hidden", "true");
    });
    vis.forEach(function (n) { live.add(n); });
    t0 = performance.now();
    if (opts.instant || DUR === 0) { finishAll(); draw(); return; }
    kick();
  }
  function finishAll() {
    live.forEach(function (n) { n.cx = n.gx; n.cy = n.gy; n.co = n.go; n.cs = n.gs; });
    sweep();
  }
  function sweep() {
    live.forEach(function (n) {
      if (n.exit) { n.el.style.display = "none"; if (n.link) n.link.style.display = "none"; live.delete(n); }
    });
  }
  // Restart the loop if a requested frame never arrived (e.g. the tab was backgrounded mid-animation).
  var lastTick = 0;
  function kick() {
    var now = performance.now();
    if (animating && now - lastTick < 250) return;
    cancelAnimationFrame(raf);
    animating = true; lastTick = now;
    raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    lastTick = performance.now();
    var busy = false;
    live.forEach(function (n) {
      var t = DUR ? clamp((now - t0 - n.delay) / DUR, 0, 1) : 1;
      if (t < 1) busy = true;
      var e = ease(t);
      n.cx = n.fx + (n.gx - n.fx) * e; n.cy = n.fy + (n.gy - n.fy) * e;
      n.co = n.fo + (n.go - n.fo) * e; n.cs = n.fs + (n.gs - n.fs) * e;
    });
    if (camTo) {
      var ct = clamp((now - camT0) / CAM_DUR, 0, 1), ce = ease(ct);
      cam = { x: camFrom.x + (camTo.x - camFrom.x) * ce, y: camFrom.y + (camTo.y - camFrom.y) * ce, k: camFrom.k + (camTo.k - camFrom.k) * ce };
      applyCam();
      if (ct < 1) busy = true; else camTo = null;
    }
    draw();
    if (busy) raf = requestAnimationFrame(frame);
    else { animating = false; sweep(); }
  }
  function draw() {
    live.forEach(function (n) {
      n.el.style.transform = "translate(" + n.cx.toFixed(1) + "px," + (n.cy - n.h / 2).toFixed(1) + "px) scale(" + n.cs.toFixed(3) + ")";
      n.el.style.opacity = n.co.toFixed(3);
      if (n.link) {
        var p = n.parent;
        var x1 = p.cx + (p.w + KNOB) * p.cs, y1 = p.cy, x2 = n.cx, y2 = n.cy, mx = (x1 + x2) / 2;
        n.link.setAttribute("d", "M" + x1.toFixed(1) + " " + y1.toFixed(1) + "C" + mx.toFixed(1) + " " + y1.toFixed(1) + " " + mx.toFixed(1) + " " + y2.toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1));
        n.link.style.opacity = n.co.toFixed(3);
      }
    });
  }

  // ---------- Selection & detail ----------
  var detail = document.getElementById("detail");
  var showPanelBtn = document.getElementById("showPanel");
  var peek = document.getElementById("peek");
  var scrim = document.getElementById("scrim");
  var phoneMq = window.matchMedia("(max-width: 760px)");
  function isPhone() { return phoneMq.matches; }
  var current = null;
  var focused = root;

  function inherit(node, key) {
    for (var n = node; n && n.depth > 0; n = n.parent) if (n[key] && n[key].length) return { v: n[key], from: n };
    return null;
  }
  function fromLine(hit, node) {
    if (!hit || hit.from === node) return "";
    return '<p class="from">From <button type="button" data-go="' + hit.from.id + '">' + esc(hit.from.n) + "</button></p>";
  }
  function startHtml(s) {
    // Only ever link out to http(s) URLs, so a bad data entry can't become a javascript: link.
    if (Array.isArray(s)) return /^https?:\/\//i.test(s[1])
      ? '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(s[0]) + " ↗</a>"
      : esc(s[0]);
    return esc(s);
  }
  function kidRows(list) {
    return '<ol class="kids">' + list.map(function (c) {
      return '<li><button type="button" class="kid" data-go="' + c.id + '">' +
        '<span class="k-name">' + esc(c.n) + "</span>" +
        (c.k.length ? '<span class="k-count">' + c.k.length + " " + CHILD_WORD[c.depth] + "</span>" : "<span></span>") +
        '<span class="k-desc">' + esc(c.d || "") + "</span></button></li>";
    }).join("") + "</ol>";
  }
  var PANEL_BTNS = '<div class="panel-btns"><button type="button" class="icon-btn hide-panel" data-act="hide" aria-label="Hide details" title="Hide details"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M5 2l5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
    '<button type="button" class="icon-btn" data-act="close" id="sheetClose" aria-label="Close details" style="display:var(--close-d,none)"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button></div>';

  function renderRoot() {
    detail.style.setProperty("--h", 255);
    detail.innerHTML = '<div class="inner">' + PANEL_BTNS +
      '<div class="meta"><span class="lvl">Overview</span><span>' + esc(statsText) + "</span></div>" +
      "<h2>The field at a glance</h2>" +
      '<p class="desc">' + esc(root.d) + "</p>" +
      '<div class="domain-grid">' + root.k.map(function (d) {
        return '<button type="button" class="dcard" style="--h:' + d.hue + '" data-go="' + d.id + '">' +
          '<span class="cd">' + esc(d.code) + "</span>" +
          '<span class="nm">' + esc(d.n) + "</span>" +
          '<span class="ct">' + d.k.length + " areas · " + (d.size - d.k.length) + " topics</span></button>";
      }).join("") + "</div>" +
      '<p class="legend">Click any node on the canvas to grow its branch; the number on a node is how many entries sit directly beneath it. Codes like SOC.2.1 give every entry a stable address, and deeper entries inherit roles and certifications from the nearest area above. Domains are tagged with the NIST CSF 2.0 functions they mostly serve.</p>' +
      '<p class="note">Organized as a practitioner map, with NIST CSF 2.0, the NICE Workforce Framework, and the CyBOK knowledge areas as reference points. Content reflects the field as of mid-2026. Certifications, tools, and regulations change quickly, so check current details before you spend time or money on one.</p></div>';
  }

  function hasGrandkids(n) { return n.k.some(function (c) { return c.k.length; }); }
  function renderNode(node) {
    var dom = node.domain;
    detail.style.setProperty("--h", dom.hue);
    var chain = [];
    for (var n = node.parent; n; n = n.parent) chain.unshift(n);
    var crumbs = '<nav class="crumbs" aria-label="Breadcrumb">' + chain.map(function (c) {
      return '<button type="button" data-go="' + c.id + '">' + esc(c.depth === 0 ? "Map" : c.n) + "</button>";
    }).join('<span class="sep">/</span>') + "</nav>";
    var meta = '<div class="meta" style="--hc: oklch(var(--dl) var(--dc) ' + dom.hue + ')"><span class="dot"></span><span>' + esc(node.code) +
      '</span><span class="lvl">' + LEVELS[node.depth] + "</span>" +
      (node.k.length ? "<span>" + node.k.length + " " + CHILD_WORD[node.depth] + "</span>" : "") + "</div>";
    var actions = "";
    if (node.k.length) {
      actions = '<div class="actions"><button type="button" class="btn" data-act="toggle">' + (isOpen(node) ? "Collapse branch" : "Open branch") + "</button>" +
        (hasGrandkids(node) ? '<button type="button" class="btn" data-act="expandBranch">Expand everything below</button>' : "") + "</div>";
    }
    var roles = inherit(node, "r"), certs = inherit(node, "c"), start = inherit(node, "s");
    var facts = '<div class="facts">' +
      "<section><h3>Roles</h3>" + (roles ? '<div class="chips">' + roles.v.map(function (r) { return '<span class="chip">' + esc(r) + "</span>"; }).join("") + "</div>" + fromLine(roles, node) : '<p class="none">None listed.</p>') + "</section>" +
      "<section><h3>Certifications</h3>" + (certs ? '<div class="chips">' + certs.v.map(function (c) { return '<span class="chip cert">' + esc(c) + "</span>"; }).join("") + "</div>" + fromLine(certs, node) : '<p class="none">None listed.</p>') + "</section>" +
      "<section><h3>Start here</h3>" + (start ? '<p class="start">' + startHtml(start.v) + "</p>" + fromLine(start, node) : '<p class="none">None listed.</p>') + "</section>" +
      "</div>";
    var inside;
    if (node.k.length) {
      inside = '<section class="inside"><h3>Inside ' + esc(node.n) + '<span class="n">' + node.k.length + "</span></h3>" + kidRows(node.k) + "</section>";
    } else {
      var sibs = node.parent.k.filter(function (s) { return s !== node; });
      inside = sibs.length ? '<section class="inside"><h3>Also in ' + esc(node.parent.n) + '<span class="n">' + sibs.length + "</span></h3>" + kidRows(sibs) + "</section>" : "";
    }
    var csf = node.depth === 1 && node.f ? '<div class="csf-row"><span class="lab">NIST CSF 2.0</span>' +
      node.f.map(function (f) { return '<span class="csf ' + f.toLowerCase() + '">' + esc(f) + "</span>"; }).join("") + "</div>" : "";
    detail.innerHTML = '<div class="inner">' + PANEL_BTNS + crumbs + meta + "<h2>" + esc(node.n) + "</h2>" + csf +
      '<p class="desc">' + esc(node.d || "") + "</p>" + actions + facts + inside + "</div>";
  }

  function markPath() {
    everyNode.forEach(function (n) {
      if (!n.el) return;
      n.el.classList.toggle("sel", n === current);
      n.el.setAttribute("aria-selected", String(n === current));
      if (n.link) {
        var hot = current && (n === current || isAncestor(n, current));
        n.link.classList.toggle("hot", !!hot);
        n.link.classList.toggle("flow", !!hot && n === current);
      }
    });
  }
  function render() { if (current === root) renderRoot(); else renderNode(current); detail.scrollTop = 0; }

  function select(node, opts) {
    opts = opts || {};
    current = node;
    render();
    markPath();
    try {
      if (node === root) history.replaceState(null, "", location.pathname + location.search);
      else history.replaceState(null, "", "#" + node.id);
    } catch (e) { /* hash routing is a convenience */ }
    updatePhone(opts.openSheet);
  }

  // Open every ancestor so a node is on the canvas.
  function reveal(node, openSelf) {
    for (var p = node.parent; p; p = p.parent) expanded.add(p);
    if (openSelf && node.k.length) expanded.add(node);
  }
  function go(node, opts) {
    opts = opts || {};
    reveal(node, opts.openSelf);
    relayout({ instant: opts.instant });
    select(node, opts);
    setFocus(node, false);
    focusOn(node, { zoomIn: opts.zoomIn });
  }
  function toggle(node) {
    if (!node.k.length) return;
    if (node === root && isOpen(root)) { focusOn(root); return; }
    if (isOpen(node)) {
      expanded.delete(node);
      relayout();
      focusOn(node);
    } else {
      expanded.add(node);
      relayout();
      focusOn(node);
    }
    if (current === node) render();
  }

  // ---------- Panel / phone sheet ----------
  function setPanel(show) {
    detail.classList.toggle("hidden", !show);
    showPanelBtn.hidden = show;
  }
  function openSheet(on) {
    detail.classList.toggle("open", on);
    scrim.classList.toggle("on", on);
    peek.hidden = on || !current || current === root || !isPhone();
  }
  function updatePhone(wantOpen) {
    detail.style.setProperty("--close-d", isPhone() ? "inline-flex" : "none");
    if (!isPhone()) { detail.classList.remove("open"); scrim.classList.remove("on"); peek.hidden = true; return; }
    document.getElementById("peekCode").textContent = current.code || "";
    document.getElementById("peekName").textContent = current === root ? "" : current.n;
    document.getElementById("peekDot").style.setProperty("--hc", "oklch(var(--dl) var(--dc) " + current.domain.hue + ")");
    openSheet(!!wantOpen && current !== root);
  }
  peek.addEventListener("click", function () { openSheet(true); });
  scrim.addEventListener("click", function () { openSheet(false); });
  phoneMq.addEventListener("change", function () { updatePhone(false); });
  showPanelBtn.addEventListener("click", function () { setPanel(true); });

  detail.addEventListener("click", function (e) {
    var act = e.target.closest("[data-act]");
    if (act) {
      var a = act.dataset.act;
      if (a === "close") openSheet(false);
      else if (a === "hide") setPanel(false);
      else if (a === "toggle") toggle(current);
      else if (a === "expandBranch") {
        (function openAll(n) { if (n.k.length) { expanded.add(n); n.k.forEach(openAll); } })(current);
        reveal(current);
        relayout();
        render();
        focusOn(current, { branch: true, minK: 0.3 });
        if (isPhone()) openSheet(false);
      }
      return;
    }
    var g = e.target.closest("[data-go]");
    if (!g) return;
    var node = nodes.get(g.dataset.go);
    go(node, { openSelf: true, openSheet: isPhone() && !node.k.length });
  });

  // ---------- Canvas pointer: pan, pinch, click ----------
  var pointers = new Map();
  var drag = null, suppressClick = false;
  var hint = document.getElementById("hint");
  function dismissHint() { hint.classList.add("gone"); }
  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest(".zoom, .detail, .show-panel")) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, moved: false, id: e.pointerId };
    else if (pointers.size === 2) {
      var pts = Array.from(pointers.values());
      drag = { pinch: true, d: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), k: cam.k, cx: cam.x, cy: cam.y,
        mx: (pts[0].x + pts[1].x) / 2, my: (pts[0].y + pts[1].y) / 2, moved: true };
      stage.classList.add("panning");
    }
  });
  window.addEventListener("pointermove", function (e) {
    if (!pointers.has(e.pointerId) || !drag) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    var r = stage.getBoundingClientRect();
    if (drag.pinch && pointers.size >= 2) {
      var pts = Array.from(pointers.values());
      var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      var mx = (pts[0].x + pts[1].x) / 2, my = (pts[0].y + pts[1].y) / 2;
      var k = clamp(drag.k * d / drag.d, 0.12, 2), f = k / drag.k;
      var ax = drag.mx - r.left, ay = drag.my - r.top;
      camTo = null;
      cam = { k: k, x: ax - (ax - drag.cx) * f + (mx - drag.mx), y: ay - (ay - drag.cy) * f + (my - drag.my) };
      applyCam(); hideTip(); dismissHint();
      return;
    }
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) { drag.moved = true; stage.classList.add("panning"); hideTip(); dismissHint(); }
    camTo = null;
    cam = { k: cam.k, x: drag.cx + dx, y: drag.cy + dy };
    applyCam();
  });
  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (drag && drag.moved) suppressClick = true;
    if (pointers.size === 0) { drag = null; stage.classList.remove("panning"); setTimeout(function () { suppressClick = false; }, 0); }
    else if (pointers.size === 1) {
      var p = Array.from(pointers.values())[0];
      drag = { x: p.x, y: p.y, cx: cam.x, cy: cam.y, moved: true };
    }
  }
  window.addEventListener("pointerup", endPointer);
  window.addEventListener("pointercancel", endPointer);
  stage.addEventListener("wheel", function (e) {
    if (e.target.closest(".detail")) return;
    e.preventDefault();
    hideTip(); dismissHint();
    var r = stage.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) {
      camTo = null;
      var k = clamp(cam.k * Math.exp(-e.deltaY * 0.01), 0.12, 2), f = k / cam.k;
      var sx = e.clientX - r.left, sy = e.clientY - r.top;
      cam = { k: k, x: sx - (sx - cam.x) * f, y: sy - (sy - cam.y) * f };
    } else {
      camTo = null;
      cam = { k: cam.k, x: cam.x - e.deltaX, y: cam.y - e.deltaY };
    }
    applyCam();
  }, { passive: false });

  nodesEl.addEventListener("click", function (e) {
    if (suppressClick) return;
    var el = e.target.closest(".node");
    if (!el) return;
    dismissHint(); hideTip();
    var node = nodes.get(el.dataset.id);
    setFocus(node, true);
    if (e.target.closest(".knob")) { toggle(node); return; }
    if (node.k.length && (!isOpen(node) || current === node)) {
      if (current !== node) select(node, {});
      toggle(node);
      if (isPhone()) updatePhone(false);
    } else {
      select(node, { openSheet: !node.k.length });
      focusOn(node);
    }
  });

  // ---------- Hover tooltip ----------
  var tip = document.getElementById("tip");
  var tipTimer = 0;
  function hideTip() { clearTimeout(tipTimer); tip.classList.remove("on"); }
  nodesEl.addEventListener("pointerover", function (e) {
    if (e.pointerType !== "mouse" || drag) return;
    var el = e.target.closest(".node");
    if (!el) return;
    var node = nodes.get(el.dataset.id);
    if (!node || node === root) return;
    clearTimeout(tipTimer);
    tipTimer = setTimeout(function () {
      var r = el.querySelector(".pill").getBoundingClientRect();
      tip.innerHTML = "<b>" + esc(node.code) + " · " + LEVELS[node.depth] + (node.k.length ? " · " + node.k.length + " " + CHILD_WORD[node.depth] : "") + "</b>" + esc(node.d || "");
      tip.classList.add("on");
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      var left = clamp(r.left, 8, window.innerWidth - tw - 8);
      var top = r.bottom + 10;
      if (top + th > window.innerHeight - 8) top = r.top - th - 10;
      tip.style.left = left + "px"; tip.style.top = top + "px";
    }, 380);
  });
  nodesEl.addEventListener("pointerout", function (e) {
    var el = e.target.closest(".node");
    if (el && !el.contains(e.relatedTarget)) hideTip();
  });

  // ---------- Keyboard ----------
  function setFocus(node, doFocus) {
    if (!node || !node.el) return;
    if (focused && focused.el) focused.el.tabIndex = -1;
    focused = node;
    node.el.tabIndex = 0;
    if (doFocus) node.el.focus({ preventScroll: true });
  }
  nodesEl.addEventListener("keydown", function (e) {
    var el = e.target.closest(".node");
    if (!el) return;
    var node = nodes.get(el.dataset.id), vis = visibleList(), i = vis.indexOf(node), next = null;
    switch (e.key) {
      case "ArrowDown": next = vis[i + 1]; break;
      case "ArrowUp": next = vis[i - 1]; break;
      case "ArrowRight":
        if (node.k.length && !isOpen(node)) { toggle(node); return e.preventDefault(); }
        if (node.k.length) next = node.k[0];
        break;
      case "ArrowLeft":
        if (node.k.length && isOpen(node) && node !== root) { toggle(node); return e.preventDefault(); }
        next = node.parent;
        break;
      case "Home": next = vis[0]; break;
      case "End": next = vis[vis.length - 1]; break;
      case "Enter": case " ":
        select(node, { openSheet: true }); focusOn(node); break;
      default: return;
    }
    e.preventDefault();
    if (next) { setFocus(next, true); focusOn(next); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && detail.classList.contains("open")) openSheet(false);
    if (e.target.closest && e.target.closest("input, .detail")) return;
    if (e.key === "+" || e.key === "=") zoomCenter(1.25);
    else if (e.key === "-" || e.key === "_") zoomCenter(0.8);
    else if (e.key === "0") fitAll();
  });

  // ---------- Zoom buttons ----------
  function zoomCenter(f) { var v = viewRect(); zoomAt(f, v.w / 2, v.h / 2); }
  document.getElementById("zoomIn").addEventListener("click", function () { zoomCenter(1.25); });
  document.getElementById("zoomOut").addEventListener("click", function () { zoomCenter(0.8); });
  document.getElementById("fit").addEventListener("click", function () { fitAll(); });

  // ---------- Expand / collapse all ----------
  document.getElementById("expandAll").addEventListener("click", function () {
    all.forEach(function (n) { if (n.k.length) expanded.add(n); });
    relayout();
    if (current) render();
    fitAll();
  });
  document.getElementById("collapseAll").addEventListener("click", function () {
    expanded = new Set([root]);
    relayout();
    if (current) render();
    fitAll();
  });

  // ---------- Search ----------
  var q = document.getElementById("q");
  var resultsEl = document.getElementById("results");
  var timer = 0, hits = [], active = -1;
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function highlight(text, re) {
    var out = "", last = 0;
    text.replace(re, function (m, off) { out += esc(text.slice(last, off)) + "<mark>" + esc(m) + "</mark>"; last = off + m.length; return m; });
    return out + esc(text.slice(last));
  }
  function pathOf(n) { var parts = []; for (var p = n.parent; p && p.depth > 0; p = p.parent) parts.unshift(p.n); return parts.join(" / ") || "Domain"; }
  function closeResults() { resultsEl.hidden = true; q.setAttribute("aria-expanded", "false"); }
  function clearMatches() { everyNode.forEach(function (n) { if (n.el) n.el.classList.remove("match"); }); world.classList.remove("searching"); }
  function markMatches() {
    var set = new Set(hits);
    everyNode.forEach(function (n) { if (n.el) n.el.classList.toggle("match", set.has(n)); });
    world.classList.toggle("searching", hits.length > 0);
  }
  function runSearch() {
    var raw = q.value.trim().toLowerCase();
    if (!raw) { hits = []; clearMatches(); closeResults(); return; }
    var tokens = raw.split(/\s+/);
    var re = new RegExp(tokens.map(escRe).join("|"), "gi");
    hits = all.filter(function (n) { return tokens.every(function (t) { return n.hay.indexOf(t) !== -1; }); });
    active = hits.length ? 0 : -1;
    var shown = hits.slice(0, 40);
    resultsEl.innerHTML = hits.length
      ? '<div class="r-head"><span>' + hits.length + (hits.length === 1 ? " match" : " matches") + '</span><button type="button" class="btn" data-act="showAll">Show all on map</button></div>' +
        '<ul class="r-list" role="listbox" aria-label="Search results">' + shown.map(function (n, i) {
          return '<li><button type="button" class="r-item" role="option" id="opt-' + i + '" aria-selected="' + (i === 0) + '" data-go="' + n.id + '" style="--hc: oklch(var(--dl) var(--dc) ' + n.domain.hue + ')">' +
            '<span class="dot"></span><span class="r-name">' + highlight(n.n, re) + '</span><span class="r-path">' + esc(n.code + " · " + pathOf(n)) + "</span></button></li>";
        }).join("") + "</ul>" + (hits.length > shown.length ? '<p class="r-more">Showing 40 of ' + hits.length + ". Add a word to narrow it.</p>" : "")
      : '<p class="r-none">No matches for “' + esc(q.value.trim()) + '”. Try a shorter word or a role title.</p>';
    resultsEl.hidden = false;
    q.setAttribute("aria-expanded", "true");
    markMatches();
  }
  function setActive(i) {
    var items = resultsEl.querySelectorAll(".r-item");
    if (!items.length) return;
    active = (i + items.length) % items.length;
    items.forEach(function (it, j) { it.setAttribute("aria-selected", String(j === active)); });
    items[active].scrollIntoView({ block: "nearest" });
    q.setAttribute("aria-activedescendant", items[active].id);
  }
  function showAllMatches() {
    hits.forEach(function (n) { reveal(n); });
    relayout();
    closeResults();
    var b = boxOf(hits);
    moveCam(fitBox(b, 0.2, 1));
  }
  q.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(runSearch, 110); });
  q.addEventListener("focus", function () { if (q.value.trim()) runSearch(); });
  q.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { q.value = ""; runSearch(); q.blur(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Enter") {
      var items = resultsEl.querySelectorAll(".r-item");
      if (items[active]) items[active].click();
    }
  });
  resultsEl.addEventListener("click", function (e) {
    if (e.target.closest('[data-act="showAll"]')) { showAllMatches(); return; }
    var g = e.target.closest("[data-go]");
    if (!g) return;
    closeResults();
    go(nodes.get(g.dataset.go), { zoomIn: true, openSheet: isPhone() });
  });
  document.addEventListener("pointerdown", function (e) {
    if (!e.target.closest(".search")) closeResults();
  });

  // ---------- Boot ----------
  function fromHash() {
    var id = (location.hash || "").slice(1);
    if (id && id !== "root" && nodes.has(id)) {
      var node = nodes.get(id);
      if (node === current) return true;
      go(node, { openSelf: true, zoomIn: true });
      return true;
    }
    return false;
  }
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("resize", function () { if (current) focusOn(current); });

  // Start with the root alone, then let the domains fan out from it.
  expanded = new Set();
  relayout({ instant: true });
  fitAll(true);
  if (!fromHash()) {
    select(root);
    setTimeout(function () {
      if (expanded.size) return;
      expanded.add(root);
      relayout();
      fitAll();
    }, reduceMotion ? 0 : 220);
  }
  setTimeout(dismissHint, 9000);

  // Webfonts change label widths: re-measure once they arrive.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      everyNode.forEach(function (n) { n.measured = false; });
      var vis = visibleList();
      vis.forEach(function (n) { if (n.el) { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; n.measured = true; } });
      relayout();
      if (current === root) fitAll(); else if (current) focusOn(current);
    });
  }

})();
