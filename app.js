'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const nav = $('#navigation');
const searchBox = $('#search');
const vegCheck = $('#veg');
const categoryBar = $('#categories');
let category = 'all';

function setNav(open) {
  nav.classList.toggle('open', open);
  const toggle = $('.nav-toggle');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', (open ? 'Close' : 'Open') + ' navigation');
  toggle.innerHTML = icon(open ? 'close' : 'menu');
}
function route() {
  const hash = location.hash.slice(1);
  const page = ['home','menu','about','visit','faq','feedback'].includes(hash) ? hash : 'home';
  const active = page === 'faq' ? 'visit' : page;
  document.body.dataset.page = active;
  document.body.classList.toggle('subpage', active !== 'home');
  const titles = {home:'Street Food in Ghevra Mor, Delhi', menu:'Food Menu', about:'About Us', visit:'Find Us & FAQs', feedback:'Feedback'};
  document.title = `Wok & Wings | ${titles[active]}`;
  for (const section of $$('main > section')) {
    section.hidden = active !== 'home' && section.id !== active && !(active === 'about' && section.id === 'visit');
  }
  for (const link of $$('a',nav)) {
    if (link.hash === '#' + active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  setNav(false);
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

// Menu search looks across all categories. Picking a category starts a fresh search.
function words(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/momos/g,'momo')
    .replace(/chili/g,'chilli').replace(/singapore/g,'singapoori');
}
function entry(dish) {
  const diet = dish.veg ? 'Vegetarian' : 'Non-vegetarian';
  const prices = dish.portions.map(([size, price]) => `
    <div class="portion">
      ${price === null ? '' : `<span>${size}</span>`}
      <b>${price === null ? 'MRP' : '₹'+price}</b>
    </div>`).join('');
  return `<article class="dish">
    <div class="dish-header">
      <span class="diet ${dish.veg ? '' : 'nonveg'}" role="img" aria-label="${diet}"></span>
      <h4>${dish.name}</h4><span class="leader"></span>
      <div class="prices">${prices}</div>
    </div>
    <p>${dish.description}</p>
  </article>`;
}

categoryBar.innerHTML = [['all','All dishes'],...categories].map(([id,label]) =>
  `<button class="category" type="button" data-category="${id}">${label}</button>`
).join('');

function renderMenu() {
  const query = words(searchBox.value);
  const selected = query ? 'all' : category;
  const matches = dishes.filter(dish => (selected === 'all' || dish.category === selected) &&
    (!vegCheck.checked || dish.veg) &&
    query.split(' ').every(word => words(dish.name+' '+dish.categoryName).includes(word)));
  for (const button of $$('button',categoryBar)) {
    button.setAttribute('aria-pressed',String(button.dataset.category === selected));
  }
  $('#match-count').innerHTML = query || vegCheck.checked ?
    `<span>${matches.length} ${matches.length === 1 ? 'dish' : 'dishes'} found</span><button class="reset" type="button">Clear filters</button>` : '';
  $('#results').innerHTML = matches.length ? categories.map(([id,label]) => {
    const group = matches.filter(item=>item.category===id);
    if (!group.length) return '';
    return `<section class="course" aria-labelledby="course-${id}">
      <h3 id="course-${id}"><span>${id === 'tandoori' ? 'Tandoori Dishes' : label}</span></h3>
      <div class="dishes">${group.map(entry).join('')}</div>
    </section>`;
  }).join('') : '<p class="no-dishes">Try another dish name or clear the filters to see the full menu.</p>';
}
categoryBar.addEventListener('click',event => {
  const button=event.target.closest('button');
  if (!button) return;
  category=button.dataset.category;
  searchBox.value='';
  renderMenu();
});
searchBox.oninput=renderMenu;
vegCheck.onchange=renderMenu;
$('#match-count').onclick=event=>{
  if(!event.target.closest('.reset')) return;
  category='all';
  searchBox.value='';
  vegCheck.checked=false;
  renderMenu();
  searchBox.focus({preventScroll:true});
};

const feedback = $('#review');
const stars = $$('.stars label',feedback);
const getRating = () => Number(feedback.elements.rating.value);
function drawStars(value) {
  stars.forEach((star,i)=>star.classList.toggle('lit',i<value));
}
stars.forEach((label,i)=>{
  label.addEventListener('pointerenter',()=>drawStars(i+1));
});
$('.stars',feedback).addEventListener('pointerleave',()=>drawStars(getRating()));
function showRating() {
  const rating=getRating();
  drawStars(rating);
  $('#rating-value').textContent = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'][rating];
}
feedback.addEventListener('change',showRating);
feedback.addEventListener('submit',()=>{
  const comments=$('#comments').value.trim();
  $('#message').value=['Wok & Wings feedback', 'Rating: '+getRating()+'/5', comments].filter(Boolean).join('\n');
});
feedback.addEventListener('formdata',event=>event.formData.delete('rating'));
showRating();
renderMenu();
route();

// Keep the photo, handwritten caption and starting price together.
function startSpecials() {
  const showcase = $('.showcase');
  const frames = $$('.special', showcase);
  const price = $('.seal', showcase);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let visible = false;
  let timer;

  function show(next) {
    const frame = frames[next];
    const dish = dishes.find(item => item.name === frame.dataset.dish);
    if (!dish) return;
    const amount = '₹' + dish.portions[0][1];
    frames[index].setAttribute('aria-hidden', 'true');
    frame.setAttribute('aria-hidden', 'false');
    $('strong', price).textContent = amount;
    price.setAttribute('aria-label', 'See the menu, ' + dish.name + ' from ' + amount);
    index = next;
  }
  function advance() {
    for (let step = 1; step < frames.length; step++) {
      const next = (index + step) % frames.length;
      const image = $('img', frames[next]);
      if (image.complete && image.naturalWidth > 0) {
        show(next);
        break;
      }
    }
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (!document.hidden && visible && !motion.matches) {
      timer = setTimeout(advance, 4800);
    }
  }
  price.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    const dish = dishes.find(item => item.name === frames[index].dataset.dish);
    if (dish) {
      category = dish.category;
      searchBox.value = '';
      renderMenu();
    }
  });
  show(0);
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    watch.observe(showcase);
  } else {
    visible = true;
    schedule();
  }
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', schedule);
}
startSpecials();
