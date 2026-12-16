'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const rupees = amount => amount == null ? 'MRP' : '₹' + amount.toLocaleString('en-IN');
const byId = new Map(dishes.map(item => [item.id, item]));
const picker = $('#picker');
const basket = $('#cart');
const storageKey = 'wok-and-wings.cart.v1';
const nav = $('#navigation');
const searchBox = $('#search');
const vegCheck = $('#veg');
const categoryBar = $('#categories');
const quantities = new Map();
let category = 'momos';
let note = '';
let toastTimeout;

function setNav(open) {
  nav.classList.toggle('open', open);
  const toggle = $('.nav-toggle');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', (open ? 'Close' : 'Open') + ' navigation');
  toggle.innerHTML = icon(open ? 'close' : 'menu');
}
function route() {
  const hash = location.hash.slice(1);
  const page = ['home','menu','about','visit','faq'].includes(hash) ? hash : 'home';
  const active = page === 'faq' ? 'visit' : page;
  document.body.dataset.page = active;
  document.body.classList.toggle('subpage', active !== 'home');
  const titles = {home:'Street Food in Ghevra Mor, Delhi', menu:'Food Menu', about:'About Us', visit:'Find Us & FAQs'};
  document.title = `Wok & Wings | ${titles[active]}`;
  for (const section of $$('main > section')) {
    section.hidden = active !== 'home' && section.id !== active && !(active === 'about' && section.id === 'visit');
  }
  for (const link of $$('a',nav)) {
    if (link.hash === '#' + active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  setNav(false);
  if (basket.open) basket.close();
  if (picker.open) picker.close();
  if (hash === 'main') $('#main').focus();
  if (page === 'faq') $('#faq').scrollIntoView();
  else window.scrollTo(0,0);
}
$('.nav-toggle').onclick = () => setNav(!nav.classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setNav(false);
    $('.nav-toggle').focus();
  }
});
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !event.target.closest('.nav-toggle')) setNav(false);
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (link.hash === '#main') {
    event.preventDefault();
    $('#main').focus();
    return;
  }
  if (link.hash === location.hash) {
    event.preventDefault();
    route();
  }
});
window.onhashchange = route;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('scroll', () => $('#header').classList.toggle('scrolled', window.scrollY > 6), {passive:true});
$('#year').textContent = new Date().getFullYear();

function notify(message) {
  const toast = $('#toast');
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2400);
}
function dietLabel(item) {
  return `<span role="img" class="diet ${item.veg ? '' : 'nonveg'}" aria-label="${item.veg ? 'Vegetarian' : 'Non-vegetarian'}"></span>`;
}
function dishRow(item) {
  const prices = item.options.map(([label, value]) =>
    value === null ? '<span>At MRP</span>' : `<span>${label} <b>${rupees(value)}</b></span>`).join('');
  return `<article class="dish">
    <div><div class="dish-name">${dietLabel(item)}${item.name}</div><div class="price">${prices}</div></div>
    <button class="add" data-product="${item.id}" aria-label="Add ${item.name}">Add ${icon('plus')}</button>
  </article>`;
}
function clean(text) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g,' ').replace(/momos/g,'momo').replace(/chili/g,'chilli').replace(/singapore/g,'singapoori').trim();
}
function renderMenu() {
  const query = clean(searchBox.value);
  const all = category === 'all' || !!query;
  const matches = dishes.filter(item => (all || category === item.category) &&
    (!vegCheck.checked || item.veg) && query.split(' ').every(word => clean(item.name + ' ' + item.categoryName).includes(word)));
  for (const button of $$('button',categoryBar)) {
    button.setAttribute('aria-pressed',String(!all && button.dataset.category === category));
    if (button.dataset.category === 'tandoori') {
      $('img',button).src = vegCheck.checked ? 'assets/paneer.webp' : 'assets/tandoori.webp';
    }
  }
  let html = '';
  if (all || vegCheck.checked) {
    html = `<div class="result-head"><span role="status">${matches.length} ${matches.length === 1 ? 'dish' : 'dishes'}${query ? ' found' : ''}</span><button type="button" class="text-link" data-reset>Reset menu</button></div>`;
  }
  if (!matches.length) {
    html += `<div class="empty">${icon('search')}<h3>No dishes found</h3><p>Try another search${vegCheck.checked ? ' or switch off Veg Only' : ''}.</p></div>`;
  }
  for (const [id,label] of categories) {
    const group = matches.filter(item => item.category === id);
    if (!group.length) continue;
    html += `<section class="result-group"><h3>${label}</h3><div class="results-grid">${group.map(dishRow).join('')}</div></section>`;
  }
  $('#results').innerHTML = html;
  $('#all-dishes').hidden = category === 'all' && !query && !vegCheck.checked;
}
function chooseCategory(id) {
  category = id;
  searchBox.value = '';
  renderMenu();
}
categoryBar.innerHTML = categories.map(([key,name]) =>
  `<button type="button" class="category" data-category="${key}" aria-pressed="false"><img src="assets/${key}.webp" width="150" height="150" alt="">${name}</button>`
).join('');
categoryBar.onclick = event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  chooseCategory(button.dataset.category);
  if (categoryBar.scrollWidth > categoryBar.clientWidth) {
    categoryBar.scrollTo({left:button.offsetLeft - categoryBar.offsetLeft - (categoryBar.clientWidth - button.clientWidth) / 2, behavior:'instant'});
  }
};
searchBox.oninput = renderMenu;
vegCheck.onchange = renderMenu;
$('#all-dishes').onclick = () => {
  vegCheck.checked = false;
  chooseCategory('all');
  if (location.hash !== '#menu') location.hash = 'menu';
  else window.scrollTo(0,0);
};
$('#results').onclick = event => {
  if (event.target.closest('[data-reset]')) {
    vegCheck.checked = false;
    chooseCategory('momos');
    categoryBar.scrollLeft = 0;
    searchBox.focus({preventScroll:true});
  }
};

// Store only dish identifiers and counts. Prices always come from the current menu.
const keyFor = (item, index) => item.id + ':' + index;
function readLine(key, count) {
  const [id, index] = key.split(':');
  const item = byId.get(id);
  if (!item || !/^[01]$/.test(index) || !item.options[index] || !Number.isInteger(count) || count < 1 || count > 99) return null;
  const [label,price] = item.options[index];
  return {item, key, label, count, price, amount:price === null ? null : price * count};
}
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) for (const pair of saved) {
    if (!Array.isArray(pair) || typeof pair[0] !== 'string') continue;
    const line = readLine(...pair);
    if (line) quantities.set(keyFor(line.item, Number(line.key.split(':')[1])),line.count);
  }
} catch { /* Browsers without storage can still order in this tab. */ }
function summary() {
  const lines = Array.from(quantities, ([key,count]) => readLine(key,count)).filter(Boolean);
  const count = lines.reduce((n,line) => n + line.count,0);
  const mrp = lines.some(line => line.price === null);
  const amount = lines.reduce((n,line) => n + (line.amount ?? 0),0);
  const total = amount ? rupees(amount) + (mrp ? ' + MRP' : '') : (mrp ? 'MRP' : '₹0');
  return {lines, count, total, mrp};
}
function updateCart() {
  const {count,total} = summary();
  if (!count) note = '';
  try { localStorage.setItem(storageKey, JSON.stringify([...quantities])); } catch {}
  $('#count').textContent = count;
  $('.cart-toggle').setAttribute('aria-label',`View cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  const mini = $('.mini-cart');
  mini.hidden = !count;
  document.body.classList.toggle('has-cart', !!count);
  mini.innerHTML = `${icon('bag')} View Cart (${count}) <b>${total}</b>`;
}
function stepper(count, name, max = 99) {
  return `<div class="steps"><button type="button" data-step="-1" aria-label="Decrease ${name}" ${count <= 1 ? 'disabled' : ''}>${icon('minus')}</button><b>${count}</b><button type="button" data-step="1" aria-label="Increase ${name}" ${count >= max ? 'disabled' : ''}>${icon('plus')}</button></div>`;
}
const closeButton = `<button type="button" class="close" aria-label="Close" data-close>${icon('close')}</button>`;
function pick(item) {
  let count = 1;
  picker.innerHTML = `<form><div class="panel-head"><h2 id="picker-title">Add to cart</h2>${closeButton}</div>
     <div class="dish-name">${dietLabel(item)}${item.name}</div>
     <fieldset><legend>${item.options.length === 1 ? 'Serving' : 'Choose your portion'}</legend>
       ${item.options.map(([label,price],i) => `<label class="option"><input type="radio" name="portion" value="${i}" ${i === 0 ? 'checked' : ''}>${price === null ? 'Cold drink' : label} <b>${rupees(price)}</b></label>`).join('')}
     </fieldset>
     ${item.options[0][1] === null ? '<p class="mrp">The price depends on the drink. Include your preference in the cart notes.</p>' : ''}
     <div class="picker-actions">${stepper(count,'quantity')}<button class="btn primary" type="submit"></button></div>
     <div role="status" class="limit"></div>
  </form>`;
  const select = () => Number($('input:checked',picker).value);
  function refresh() {
    const option = select();
    const value = item.options[option][1];
    const remaining = 99 - (quantities.get(keyFor(item,option)) || 0);
    count = Math.max(1,Math.min(remaining,count));
    $('.steps b',picker).textContent = count;
    $('[data-step="-1"]',picker).disabled = count <= 1;
    $('[data-step="1"]',picker).disabled = count >= remaining;
    const submit = $('button[type=submit]',picker);
    submit.disabled = !remaining;
    submit.textContent = 'Add · ' + rupees(value === null ? null : count * value);
    $('.limit',picker).textContent = remaining ? '' : 'Your cart already has 99 of this portion.';
  }
  $('form', picker).onchange = refresh;
  $('.steps',picker).onclick = event => {
    const step = event.target.closest('[data-step]');
    if (!step) return;
    count += Number(step.dataset.step);
    refresh();
  };
  $('form',picker).onsubmit = event => {
    event.preventDefault();
    const key = keyFor(item,select());
    quantities.set(key, Math.min(99, (quantities.get(key) || 0) + count));
    updateCart();
    picker.close();
    notify(`${count} × ${item.name} added`);
  };
  refresh();
  picker.showModal();
}
function requestText() {
  const {lines,total,mrp} = summary();
  return [
    'Hi Wok & Wings! Could I order these for pickup?',
    ...lines.map(l => `${l.count} × ${l.item.name}${l.price == null ? '' : ' (' + l.label + ')'} — ${rupees(l.amount)}`),
    (mrp ? 'Subtotal: ' : 'Total: ') + total,
    note.trim() && 'Note: ' + note.trim(),
    'Please confirm availability, final price and pickup time. Thank you!'
  ].filter(Boolean).join('\n');
}
function setLink() {
  const phone = '91' + cartDetails.phone.replace(/\D/g,'');
  $('#send-order').href = `https://wa.me/${phone}?text=${encodeURIComponent(requestText())}`;
}
function renderCart() {
  const {lines, total, mrp} = summary();
  const previousScroll = $('.cart-content',basket)?.scrollTop || 0;
  const head = `<div class="panel-head"><h2 id="cart-title">Your cart</h2>${closeButton}</div>`;
  if (!lines.length) {
    basket.innerHTML = head + `<div class="empty">${icon('bag')}<h3>Your cart is empty</h3><p>Choose a dish and portion to start a pickup order.</p><button class="btn primary" data-browse>Explore Menu</button></div>`;
    return;
  }
  basket.innerHTML = head + `<div class="cart-content">${lines.map(l => `<article class="line-item" data-key="${l.key}">
    <div class="line-caption"><div><div class="dish-name">${dietLabel(l.item)}${l.item.name}</div>
    <div class="price">${l.label} ${l.price == null ? '' : '· ' + rupees(l.price) + ' each'}</div></div>
    <strong>${rupees(l.amount)}</strong></div><div class="edit-qty">${stepper(l.count,l.item.name+' '+l.label)}<button type="button" class="remove" data-remove>Remove</button></div>
  </article>`).join('')}
  <button class="text-link" data-browse>Add more dishes</button>
  <label for="note" class="notes">Pickup notes (optional)</label><textarea id="note" placeholder="E.g. Less spicy, please" maxlength="300"></textarea></div>
  <div class="checkout"><div class="cart-sub"><span>${mrp ? 'Subtotal' : 'Total'}</span><span>${total}</span></div>
    <p>${mrp ? 'Cold drinks are charged at MRP. ' : ''}Send your request on WhatsApp and wait for the cart to confirm your pickup time.</p>
    <a id="send-order" target="_blank" rel="noopener" class="btn">${icon('whatsapp')}Order on WhatsApp</a>
    <div class="secondary"><button type="button" data-copy>${icon('copy')} Copy order</button><a href="tel:+919654779392">${icon('phone')}Call cart</a></div>
  </div>`;
  $('#note').value = note;
  $('#note').oninput = event => { note = event.target.value; setLink(); };
  setLink();
  $('.cart-content',basket).scrollTop = previousScroll;
}
basket.onclick = async event => {
  const action = event.target.closest('button');
  if (!action) return;
  if (action.hasAttribute('data-browse')) {
    basket.close();
    if (location.hash !== '#menu') location.hash = 'menu';
    else $('#menu').scrollIntoView();
  }
  if (action.hasAttribute('data-copy')) {
    try {
      await navigator.clipboard.writeText(requestText());
      action.innerHTML = icon('check') + ' Copied';
      setTimeout(() => {action.innerHTML = icon('copy') + ' Copy order';},2200);
    } catch {
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.value = requestText();
      field.setAttribute('aria-label','Order to copy');
      action.parentElement.replaceWith(field);
      field.select();
    }
  }
  const row = action.closest('[data-key]');
  if (!row) return;
  const key = row.dataset.key;
  if (action.hasAttribute('data-remove')) quantities.delete(key);
  else if (action.dataset.step) quantities.set(key,Math.max(1,Math.min(99,quantities.get(key)+Number(action.dataset.step))));
  updateCart();
  renderCart();
  if (action.dataset.step) $(`[data-key="${key}"] [data-step="${action.dataset.step}"]`,basket)?.focus({preventScroll:true});
};
document.addEventListener('click', event => {
  const action = event.target.closest('button');
  if (!action) return;
  if (action.hasAttribute('data-cart')) {
    renderCart();
    basket.showModal();
  }
  if (action.dataset.product && byId.has(action.dataset.product)) pick(byId.get(action.dataset.product));
  if (action.hasAttribute('data-close')) action.closest('dialog').close();
});
for (const modal of [basket,picker]) {
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}
renderMenu();
updateCart();
route();
