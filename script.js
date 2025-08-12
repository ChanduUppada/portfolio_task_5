// ===== Helper functions =====
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => scope.querySelectorAll(selector);

// ===== Theme Toggle =====
const themeKey = 'apex_theme';
function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}
function initThemeToggle() {
  const savedTheme = localStorage.getItem(themeKey) || 'light';
  applyTheme(savedTheme);

  $$('[id^=themeToggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(themeKey, next);
    });
  });
}

// ===== Mobile Navigation =====
function initNavToggle() {
  $$('[id^=navToggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = btn.closest('header').querySelector('.main-nav');
      nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
  });

  document.addEventListener('click', e => {
    if (e.target.classList.contains('nav-link')) {
      $('.main-nav.open')?.classList.remove('open');
    }
  });
}

// ===== Footer Year =====
function setFooterYear() {
  $$('span[id^=year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

// ===== Project Data =====
const PROJECTS = [
  { title: 'Responsive Portfolio Website', type: 'web', img: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg', desc: 'Multi-page personal portfolio with dark mode.', url: '#' },
  { title: 'Product Filter & To-Do App', type: 'tool', img: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg', desc: 'Interactive product listing and persistent to-do list.', url: '#' },
  { title: 'Landing Page UI', type: 'ui', img: 'https://images.pexels.com/photos/6476587/pexels-photo-6476587.jpeg', desc: 'Modern landing page with smooth scroll animations.', url: '#' },
  { title: 'Weather App', type: 'web', img: 'https://images.pexels.com/photos/238118/pexels-photo-238118.jpeg', desc: 'Weather forecast app fetching live data from an API.', url: '#' }
];

// ===== Render Projects =====
function renderProjects(container, filter = 'all') {
  if (!container) return;
  let filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.type === filter);
  container.innerHTML = filtered.map(p => `
    <article class="project-card" data-type="${p.type}">
      <img src="${p.img}?auto=compress&cs=tinysrgb&w=800" alt="${p.title}" loading="lazy">
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <p class="meta"><span>${p.type}</span></p>
    </article>
  `).join('');
}

function initProjects() {
  const grid = $('#projectsGrid') || $('#projectsList');
  if (grid) {
    renderProjects(grid);
    const filterSelect = $('#projectFilter');
    if (filterSelect) {
      filterSelect.addEventListener('change', () => {
        renderProjects(grid, filterSelect.value);
      });
    }
  }
}

// ===== Product Data =====
const PRODUCTS = [
  { name: 'Z40 Pro Earbuds', category: 'audio', price: 29.99, rating: 4.5, img: 'https://images.pexels.com/photos/3394669/pexels-photo-3394669.jpeg' },
  { name: 'Fast Charger', category: 'electronics', price: 12.99, rating: 4.2, img: 'https://images.pexels.com/photos/4790269/pexels-photo-4790269.jpeg' },
  { name: 'Canvas Cap', category: 'accessories', price: 9.99, rating: 4.0, img: 'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg' },
  { name: 'Bluetooth Speaker', category: 'audio', price: 45.00, rating: 4.7, img: 'https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg' }
];

// ===== Render Products =====
function renderProducts(list) {
  const grid = $('#productsGrid');
  if (!grid) return;
  grid.innerHTML = list.map(p => `
    <article class="product-card" data-category="${p.category}">
      <img src="${p.img}?auto=compress&cs=tinysrgb&w=800" alt="${p.name}" loading="lazy">
      <h4>${p.name}</h4>
      <p class="meta"><span>₹${p.price}</span> <span>⭐ ${p.rating}</span></p>
      <p class="meta">${p.category}</p>
      <div style="margin:12px;">
        <button class="btn">Buy</button>
      </div>
    </article>
  `).join('');
}

function initProducts() {
  if (!$('#productsGrid')) return;
  renderProducts(PRODUCTS);

  const search = $('#searchInput');
  const category = $('#categorySelect');
  const sort = $('#sortSelect');

  function updateProducts() {
    let filtered = [...PRODUCTS];
    if (category.value !== 'all') {
      filtered = filtered.filter(p => p.category === category.value);
    }
    if (search.value.trim()) {
      const q = search.value.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q));
    }
    if (sort.value === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sort.value === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sort.value === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);

    renderProducts(filtered);
  }

  [search, category, sort].forEach(el => {
    if (el) el.addEventListener('input', updateProducts);
  });
}

// ===== To-Do App =====
const TODO_KEY = 'apex_todos';
function getTodos() {
  return JSON.parse(localStorage.getItem(TODO_KEY) || '[]');
}
function saveTodos(todos) {
  localStorage.setItem(TODO_KEY, JSON.stringify(todos));
}
function renderTodos() {
  const list = $('#todoList');
  if (!list) return;
  const todos = getTodos();
  list.innerHTML = todos.map((t, i) => `
    <li>${t} <button data-index="${i}">✕</button></li>
  `).join('');
}
function initTodo() {
  const input = $('#todoInput');
  const addBtn = $('#addTodo');
  const list = $('#todoList');
  if (!input || !addBtn || !list) return;

  addBtn.addEventListener('click', () => {
    const val = input.value.trim();
    if (!val) return;
    const todos = getTodos();
    todos.push(val);
    saveTodos(todos);
    input.value = '';
    renderTodos();
  });

  list.addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON') {
      const idx = e.target.dataset.index;
      const todos = getTodos();
      todos.splice(idx, 1);
      saveTodos(todos);
      renderTodos();
    }
  });

  renderTodos();
}

// ===== Carousel =====
function initCarousel() {
  const images = [
    'D:/portfolio_task-5/images/img1.jpg',
    'D:/portfolio_task-5/images/img2.jpeg',
    'D:/portfolio_task-5/images/img1.jpg'
  ];
  let index = 0;
  const imgEl = $('#carouselImage');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');

  if (!imgEl || !prevBtn || !nextBtn) return;

  function showImage() {
    imgEl.src = `${images[index]}?auto=compress&cs=tinysrgb&w=1000`;
  }

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + images.length) % images.length;
    showImage();
  });
  nextBtn.addEventListener('click', () => {
    index = (index + 1) % images.length;
    showImage();
  });

  showImage();
}

// ===== Joke API =====
function initJokes() {
  const btn = $('#jokeBtn');
  const out = $('#jokeText');
  if (!btn || !out) return;

  btn.addEventListener('click', async () => {
    out.textContent = 'Loading...';
    try {
      const res = await fetch('https://v2.jokeapi.dev/joke/Any?type=single');
      const data = await res.json();
      out.textContent = data.joke || 'No joke found.';
    } catch (err) {
      out.textContent = 'Failed to fetch joke.';
    }
  });
}

// ===== Init Everything =====
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavToggle();
  setFooterYear();
  initProjects();
  initProducts();
  initTodo();
  initCarousel();
  initJokes();
});
