(function(){
  "use strict";
  function initFilters(){
    const buttons=[...document.querySelectorAll("[data-filter]")];
    const cards=[...document.querySelectorAll(".article-card[data-group]")];
    if(!buttons.length||!cards.length)return;
    buttons.forEach(btn=>btn.addEventListener("click",()=>{
      const filter=btn.dataset.filter;
      buttons.forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn));});
      cards.forEach(card=>{card.hidden=filter!=="all"&&card.dataset.group!==filter;});
    }));
    buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===0)));
  }
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initFilters):initFilters();
})();
