
(function(){
  "use strict";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var nav = document.querySelector(".nav");
  function onScroll(){
    if(!nav) return;
    if(window.scrollY > 10) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, {passive:true});

  var burger = document.querySelector(".nav-burger");
  var menu = document.querySelector(".mobile-menu");
  if(burger && menu){
    function toggle(open){
      menu.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.innerHTML = open ? '<i class="ri-close-line"></i>' : '<i class="ri-menu-line"></i>';
    }
    burger.addEventListener("click", function(){ toggle(!menu.classList.contains("open")); });
    menu.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ toggle(false); }); });
    document.addEventListener("keydown", function(e){ if(e.key === "Escape") toggle(false); });
  }

  var reveals = document.querySelectorAll(".reveal");
  if(reduced || !("IntersectionObserver" in window)){
    reveals.forEach(function(el){ el.classList.add("in"); });
  }else{
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, {threshold:.12, rootMargin:"0px 0px -8% 0px"});
    reveals.forEach(function(el){ io.observe(el); });
  }

  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el){
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var start = null, dur = 1300;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1-p, 3);
      var val = target * eased;
      el.textContent = decimals ? val.toFixed(decimals) : Math.round(val);
      if(p < 1) requestAnimationFrame(step);
      else el.textContent = decimals ? target.toFixed(decimals) : target;
    }
    requestAnimationFrame(step);
  }
  if(counters.length){
    if(reduced || !("IntersectionObserver" in window)){
      counters.forEach(function(el){ el.textContent = el.getAttribute("data-count"); });
    }else{
      var co = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){ animateCount(entry.target); co.unobserve(entry.target); }
        });
      }, {threshold:.6});
      counters.forEach(function(el){ co.observe(el); });
    }
  }

  document.querySelectorAll(".faq-item").forEach(function(item){
    var q = item.querySelector(".faq-q");
    if(!q) return;
    q.addEventListener("click", function(){
      item.classList.toggle("open");
      q.setAttribute("aria-expanded", item.classList.contains("open") ? "true" : "false");
    });
  });

  var year = document.querySelector("[data-year]");
  if(year) year.textContent = new Date().getFullYear();

  var form = document.getElementById("demoForm");
  if(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var ok = document.getElementById("formOk");
      var err = document.getElementById("formErr");
      var submit = document.getElementById("formSubmit");
      var data = new FormData(form);
      var nom = (data.get("nom") || "").trim();
      var commune = (data.get("commune") || "").trim();
      var email = (data.get("email") || "").trim();
      if(!nom || !commune || !email){ form.reportValidity(); return; }

      var fullMessage =
        "Demande de démonstration GéoClic Alerte\n" +
        "Nom : " + nom + "\n" +
        "Fonction : " + (data.get("fonction") || "—") + "\n" +
        "Commune : " + commune + "\n" +
        "Téléphone : " + (data.get("tel") || "—") + "\n\n" +
        (data.get("message") || "(aucun message)");

      var payload = {
        nom: nom,
        email: email,
        collectivite: commune,
        objet: "Démo GéoClic Alerte",
        message: fullMessage,
        website: (data.get("website") || "")
      };

      if(submit){ submit.disabled = true; submit.textContent = "Envoi en cours…"; }
      fetch("/api/public/contact", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(payload)
      }).then(function(r){
        if(r.ok){
          if(ok) ok.classList.add("show");
          if(err) err.classList.remove("show");
          form.reset();
        }else{ throw new Error("bad status"); }
      }).catch(function(){
        if(ok) ok.classList.remove("show");
        if(err) err.classList.add("show");
      }).finally(function(){
        if(submit){ submit.disabled = false; submit.textContent = "Envoyer ma demande de démo"; }
      });
    });
  }
})();
