import{a as e,c as t,d as n,f as r,l as i,n as a,o,r as s,s as c,t as l,u}from"./cart.B8KYll1G.js";var d=document.querySelector(`[data-cart]`),f=d.querySelector(`.cart__panel`),p=d.querySelector(`[data-cart-body]`),m=d.querySelector(`[data-cart-foot]`),h=d.querySelector(`[data-cart-total]`),g=d.querySelector(`#cart-title`),_=s(),v=null,y=()=>{let r=t(),i=n(r);if(g.textContent=i?`Кошик · ${i}`:`Кошик`,document.querySelectorAll(`[data-cart-count]`).forEach(e=>{e.textContent=String(i),e.hidden=i===0}),!i){p.innerHTML=`<div class="cart__empty"><p class="display">Тут поки порожньо</p><p>Оберіть дріпи чи купаж — і повертайтесь.</p></div>`,m.hidden=!0;return}m.hidden=!1,h.textContent=o(u(r,_));let a=Math.max(0,2-i),s=a?`<p>Додайте ще <b>${a} ${a===1?`одиницю`:`одиниці`}</b> — доставка безкоштовна</p>`:`<p>Доставка <b>безкоштовна</b> — у кошику вже ${i} одиниці</p>`,c=Math.min(100,i/2*100),d=r.lines.map(t=>{let n=_[t.id];if(!n)return``;let r=n.variants[t.variant],i=n.grindable?`<div class="line__grind-label">Помел</div><div class="line__grind" role="radiogroup" aria-label="Помел: ${e(n.name)}">${l.map(e=>`<button type="button" class="chip${e===t.grind?` is-on`:``}" role="radio" aria-checked="${e===t.grind}" data-grind="${e}" data-key="${t.key}">${e}</button>`).join(``)}</div>`:``;return`<div class="line">
          <div class="line__img"><img src="${n.img}" alt="" width="96" height="96" /></div>
          <div class="line__info">
            <div class="line__top"><h3>${e(n.name)}</h3>
              <button type="button" class="line__del" data-del="${t.key}" aria-label="Видалити: ${e(n.name)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"></path></svg></button>
            </div>
            <div class="line__variant">${e(r.label)}</div>
            ${i}
            <div class="line__row">
              <span class="stepper">
                <button type="button" data-step="-1" data-key="${t.key}" aria-label="Менше">−</button>
                <span aria-live="polite">${t.qty}</span>
                <button type="button" data-step="1" data-key="${t.key}" aria-label="Більше">+</button>
              </span>
              <b class="display line__price">${o(r.price*t.qty)}</b>
            </div>
          </div>
        </div>`}).join(``),f=new Set(r.lines.map(e=>e.id)),v=Object.values(_).filter(e=>e.id.startsWith(`drip-`)&&!f.has(e.id)).slice(0,2).map(t=>`<button type="button" class="up" data-up="${t.id}" aria-label="Додати: ${e(t.name)}">
          <img src="${t.img}" alt="" width="52" height="52" />
          <span class="up__text">${e(t.name.replace(`Дріп-кава `,`Дріп `))}<span>${e(t.variants[0].label)} · ${o(t.variants[0].price)}</span></span>
          <span class="up__plus" aria-hidden="true">+</span></button>`).join(``);p.innerHTML=`
      <div class="ship">${s}<div class="ship__bar"><i style="width:${c}%"></i></div></div>
      ${d}
      <label class="gift"><input type="checkbox" data-new-client ${r.newClient?`checked`:``} /><span>Я новий клієнт — 100 г кави в подарунок</span></label>
      ${v?`<div class="ups"><h4>${a?`Додайте другу одиницю — і доставка безкоштовна`:`Може, ще щось?`}</h4><div class="ups__list">${v}</div></div>`:``}`},b=e=>{v=e??document.activeElement,y(),d.hidden=!1,document.documentElement.classList.add(`cart-open`),requestAnimationFrame(()=>d.classList.add(`is-open`)),f.focus()},x=()=>{d.classList.remove(`is-open`),document.documentElement.classList.remove(`cart-open`),setTimeout(()=>d.hidden=!0,300),v?.focus()};document.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-add]`);if(n){e.preventDefault();let t=_[n.dataset.add],r=n.dataset.packGroup,i=r?document.querySelector(`input[name="${r}"]:checked`):null;t&&a(t,i?Number(i.value):0),b(n)}else t.closest(`[data-cart-open]`)&&(e.preventDefault(),b(t.closest(`[data-cart-open]`)))}),d.addEventListener(`click`,e=>{let n=e.target;if(n.closest(`[data-cart-close]`))return x();let i=n.closest(`[data-step]`);if(i){let e=t().lines.find(e=>e.key===i.dataset.key);e&&r(e.key,{qty:e.qty+Number(i.dataset.step)});return}let o=n.closest(`[data-del]`);if(o)return r(o.dataset.del,{qty:0});let s=n.closest(`[data-grind]`);if(s)return r(s.dataset.key,{grind:s.dataset.grind});let c=n.closest(`[data-up]`);c&&_[c.dataset.up]&&a(_[c.dataset.up])}),d.addEventListener(`change`,e=>{let t=e.target;t.matches(`[data-new-client]`)&&i(t.checked)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!d.hidden&&x()}),c(y),y();