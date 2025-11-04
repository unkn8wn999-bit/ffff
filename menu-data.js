// Utilidad simple para parsear CSV (sin comas escapadas complejas)
function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = lines.shift().split(',').map(h => h.trim());
  return lines.map(line => {
    const values = line.split(',').map(v => v.trim());
    const row = {};
    headers.forEach((h, i) => {
      row[h] = values[i] ?? '';
    });
    return row;
  });
}

function groupByCategory(rows) {
  const groups = new Map();
  rows.forEach(r => {
    const active = (r['Activo'] || r['activo'] || '').toString().toLowerCase();
    if (active === 'false') return;
    const cat = r['Categoría'] || r['Categoria'] || r['categoria'] || 'Otros';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(r);
  });
  return groups;
}

function safeHtml(text) {
  return (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function createDishItem(dish) {
  const title = safeHtml(dish['Título'] || dish['Titulo'] || dish['title'] || '');
  const price = safeHtml(dish['Precio'] || dish['price'] || '');
  const desc = safeHtml(dish['Descripción'] || dish['Descripcion'] || dish['description'] || '');
  const unit = safeHtml(dish['Unidad'] || dish['unidad'] || '');
  const allergens = safeHtml(dish['Alergenos'] || dish['Alérgenos'] || dish['alergenos'] || '');

  const item = document.createElement('div');
  item.className = 'menuRow';

  const header = document.createElement('div');
  header.className = 'menuRow__header';
  const h3 = document.createElement('h3');
  h3.className = 'menuRow__title';
  h3.textContent = title;
  const dots = document.createElement('span');
  dots.className = 'menuRow__dots';
  const priceWrap = document.createElement('div');
  priceWrap.className = 'menuRow__price';
  priceWrap.textContent = price;
  if (unit) {
    const unitEl = document.createElement('span');
    unitEl.className = 'menuRow__unit';
    unitEl.textContent = ` ${unit}`;
    priceWrap.appendChild(unitEl);
  }
  header.appendChild(h3);
  header.appendChild(dots);
  header.appendChild(priceWrap);
  item.appendChild(header);

  if (desc) {
    const p = document.createElement('p');
    p.className = 'menuRow__desc';
    p.textContent = desc;
    item.appendChild(p);
  }
  if (allergens) {
    const a = document.createElement('p');
    a.className = 'menuRow__meta';
    a.textContent = allergens;
    item.appendChild(a);
  }

  return item;
}

function renderMenu(rows) {
  const container = document.getElementById('menuContent');
  if (!container) return;
  container.innerHTML = '';

  // Orden de categorías si existe
  const groups = groupByCategory(rows);
  const categories = Array.from(groups.keys());
  categories.sort((a, b) => {
    const getOrder = cat => {
      const sample = (groups.get(cat) || [])[0] || {};
      const raw = sample['OrdenCategoría'] || sample['OrdenCategoria'] || sample['ordenCategoria'] || '';
      const n = Number(raw);
      return Number.isFinite(n) ? n : Number.POSITIVE_INFINITY;
    };
    return getOrder(a) - getOrder(b);
  });

  categories.forEach(cat => {
    const section = document.createElement('section');
    section.setAttribute('data-aos', 'fade-up');
    const wrap = document.createElement('div');
    wrap.className = 'container';

    const title = document.createElement('h2');
    title.className = 'dishGrid__title';
    title.textContent = cat;

    const grid = document.createElement('div');
    grid.className = 'dishGrid__wrapper';

    const items = groups.get(cat) || [];
    items.sort((x, y) => {
      const ox = Number(x['OrdenPlato'] || x['ordenPlato'] || '');
      const oy = Number(y['OrdenPlato'] || y['ordenPlato'] || '');
      if (Number.isFinite(ox) && Number.isFinite(oy)) return ox - oy;
      const tx = (x['Título'] || x['Titulo'] || '').toString();
      const ty = (y['Título'] || y['Titulo'] || '').toString();
      return tx.localeCompare(ty);
    });

    items.forEach(dish => grid.appendChild(createDishItem(dish)));

    wrap.appendChild(title);
    wrap.appendChild(grid);
    section.appendChild(wrap);
    container.appendChild(section);
  });
}

async function loadMenu() {
  try {
    const url = window.MENU_CSV_URL || '';
    if (!url) return;
    const res = await fetch(url, { cache: 'no-store' });
    const text = await res.text();
    const rows = parseCsv(text);
    renderMenu(rows);
    if (window.AOS && typeof window.AOS.refreshHard === 'function') {
      window.AOS.refreshHard();
    }
  } catch (e) {
    console.error('Error cargando menú:', e);
  }
}

document.addEventListener('DOMContentLoaded', loadMenu);


