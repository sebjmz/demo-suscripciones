/* Demo kit · franja demo + panel "Por qué esto vende más". Sin backend, sin envíos reales. */
(function(){
  var SITE = "https://www.sebastianjimenez.cl/#demos";
  var WA = "56951134778";
  var DK = window.DK = {};
  DK.clp = function(n){ return "$" + Math.round(n).toLocaleString("es-CL"); };
  DK.usd = function(n){ return "US$" + (Math.round(n*100)/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}); };
  DK.wa = function(text){ return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text + " (Demo Web)"); };
  DK.esc = function(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); };
  var toastT;
  DK.toast = function(msg){
    var t = document.querySelector(".dk-toast");
    if(!t){ t = document.createElement("div"); t.className="dk-toast"; document.body.appendChild(t); }
    t.innerHTML = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove("show"); }, 3600);
  };
  function drawer(){
    var d = document.querySelector(".dk-drawer");
    if(d) return d;
    var shade = document.createElement("div"); shade.className="dk-shade";
    d = document.createElement("aside"); d.className="dk-drawer"; d.setAttribute("aria-label","Por qué esto vende más");
    d.innerHTML = '<header><strong>💡 Por qué esto vende más</strong><button type="button" aria-label="Cerrar">×</button></header><div class="dk-body"></div>'+
      '<div class="dk-foot">Esto es una demo con datos ficticios. ¿Lo quieres en tu negocio? <a href="'+SITE+'" target="_top">Conversemos →</a></div>';
    document.body.appendChild(shade); document.body.appendChild(d);
    function close(){ d.classList.remove("open"); shade.classList.remove("open"); }
    d.querySelector("header button").onclick = close; shade.onclick = close;
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") close(); });
    return d;
  }
  DK.why = function(key){
    var W = window.WHY || {}; var d = drawer(); var body = d.querySelector(".dk-body");
    var keys = Object.keys(W);
    // tips visibles primero
    var vis = keys.filter(function(k){ var el=document.querySelector('[data-why="'+k+'"]'); return el && el.offsetParent!==null; });
    var rest = keys.filter(function(k){ return vis.indexOf(k)<0; });
    var order = key ? [key].concat(vis.filter(function(k){return k!==key;})) : vis;
    var html = order.map(function(k){ var w=W[k]; if(!w) return ""; return '<div class="dk-tip'+(k===key?' hl':'')+'"><h4>'+w.t+'</h4><p>'+w.d+'</p></div>'; }).join("");
    if(rest.length && !key){ html += '<p style="font-size:.82rem;color:#7a7062;margin:.8rem 0 .4rem">En otras pantallas de esta demo:</p>' + rest.map(function(k){var w=W[k];return '<div class="dk-tip" style="opacity:.75"><h4>'+w.t+'</h4><p>'+w.d+'</p></div>';}).join(""); }
    body.innerHTML = html || "<p>Haz clic en los círculos <b>?</b> de la pantalla.</p>";
    body.scrollTop = 0;
    d.classList.add("open"); document.querySelector(".dk-shade").classList.add("open");
  };
  DK.scan = function(root){
    (root||document).querySelectorAll("[data-why]").forEach(function(el){
      var slot = el.querySelector(".why-slot") || el;
      if(slot.querySelector(":scope > .dk-dot")) return;
      var b = document.createElement("button"); b.type="button"; b.className="dk-dot"; b.textContent="?";
      b.title = "Por qué esto vende más"; b.setAttribute("aria-label","Por qué esto vende más");
      b.addEventListener("click",function(e){ e.preventDefault(); e.stopPropagation(); DK.why(el.getAttribute("data-why")); });
      slot.appendChild(b);
    });
  };
  document.addEventListener("DOMContentLoaded",function(){
    var a = document.createElement("a"); a.className="dk-banner"; a.href=SITE; a.target="_top"; a.id="demo-badge";
    a.innerHTML = 'Demo en vivo · así se vería este sistema en tu negocio. <b>Quiero uno →</b>';
    document.body.insertBefore(a, document.body.firstChild);
    var f = document.createElement("button"); f.type="button"; f.className="dk-fab"; f.textContent="💡 Por qué esto vende más";
    f.onclick = function(){ DK.why(null); };
    document.body.appendChild(f);
    DK.scan();
  });
})();
