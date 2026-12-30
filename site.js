{
  const $ = id => document.getElementById(id);
  const el = (tag, text, props) => Object.assign(document.createElement(tag), text == null ? {} : { textContent: text }, props);
  const V = VENUE;

  // Event types: name, advice, Unsplash photo id, description of the photo
  const kinds = [
    ['Wedding or engagement', 'Decide early if the ceremony and reception share one room. If they do, plan time to turn the seating around, and somewhere for guests to wait.', '1763553113332-800519753e40', 'Round tables in white linen behind a bank of fresh flowers'],
    ['Meeting or conference', 'Count the breakout groups as well as the delegates. Ask about the projector, the microphones, and what happens when the lights go off.', '1758691736591-5bf31a5d0dea', 'Colleagues listening to a presentation in a bright meeting room'],
    ['Party, birthday or outdooring', 'Smaller parties feel better in part of a hall than lost in all of it. Leave open floor for the children and for the dancing.', '1758272134263-a658a0d94c2d', 'Friends sharing drinks and snacks around a table'],
    ['Funeral or thanksgiving', 'Numbers are hard to know in advance, so plan for more than you expect. Keep shaded seats near the front for elders and family.', '1755707115835-e26673d877c5', 'White roses and a white gerbera'],
    ['Concert or show', 'Work out the stage size and power load with your sound team first. The number of people who can stand depends on what is left.', '1524368535928-5b5e00ddc76b', 'A crowd with raised hands in front of a lit stage'],
    ['Religious or community meeting', 'Think about where people leave their shoes, wash and pray, and whether you need separate seating. Long programmes need water and breaks.', '1678669940162-8402b18c699e', 'Rows of white chairs in a bright room'],
  ];
  for (const [name, tip, pic, alt] of kinds) {
    const a = el('article'), img = el('img', null, { loading: 'lazy', alt, src: `https://images.unsplash.com/photo-${pic}?w=800&h=534&q=60&auto=format&fit=crop` }), b = el('button', 'Ask about this', { type: 'button', ariaLabel: `Ask about a date: ${name}` });
    b.onclick = () => { $('kind').value = name; write(); go(); };
    a.append(img, el('h3', name), el('p', tip), b); $('kinds').append(a);
    $('kind').append(el('option', name));
  }
  $('kind').append(el('option', 'Something else'));
  const go = () => { $('enquire').scrollIntoView(); $('name').focus({ preventScroll: true }); };

  // Seating planner. m2 = floor area per guest, a general planning average.
  const layouts = {
    'Round tables': { m2: 1.5, per: 10, w: 46, h: 46, one: 'table', draw: n => `<circle r="12" fill="#ff8f70"/>` + Array.from({ length: n }, (_, i) => { const a = i / 10 * 2 * Math.PI; return `<circle cx="${17.5 * Math.cos(a)}" cy="${17.5 * Math.sin(a)}" r="3.6"/>`; }).join('') },
    'Rows of chairs': { m2: .9, per: 10, w: 108, h: 15, one: 'row of ten', many: 'rows of ten', draw: n => Array.from({ length: n }, (_, i) => `<rect x="${-49 + i * 10}" y="-4" width="8" height="8" rx="2"/>`).join('') },
    'Desks': { m2: 1.8, per: 3, w: 44, h: 26, one: 'desk', draw: n => `<rect x="-18" y="-9" width="36" height="7" fill="#ff8f70"/>` + Array.from({ length: n }, (_, i) => `<circle cx="${-12 + i * 12}" cy="4" r="3.8"/>`).join('') },
    'Standing': { m2: .7, per: 1, w: 10, h: 10, draw: () => `<circle r="3.6"/>` },
  };
  const opts = (box, type, names, on) => names.forEach((n, i) => {
    const l = el('label'), c = el('input', null, { type, name: box, value: n, id: `${box}-${i}`, checked: type === 'radio' && !i, onchange: on });
    l.append(c, el('span', n)); $(box).append(l);
  });
  const layout = () => document.querySelector('[name=layouts]:checked').value;
  let planned = '';
  const plan = () => {
    const g = +$('guests').value, name = layout(), L = layouts[name], units = Math.ceil(g / L.per);
    $('gout').textContent = g;
    const W = 610, H = 340;
    // the column count that lets everything be drawn largest
    let best = { s: 0 };
    for (let c = 1; c <= units; c++) { const r = Math.ceil(units / c), s = Math.min(W / (c * L.w), H / (r * L.h), 2.2); if (s > best.s + 1e-6) best = { s, c, r }; }
    const { s, c, r } = best;
    let out = '';
    for (let i = 0; i < units; i++) {
      const row = Math.floor(i / c), inRow = Math.min(c, units - row * c), jog = name === 'Standing' && row % 2 ? 1.6 : 0;
      out += `<g transform="translate(${((i % c) - (inRow - 1) / 2) * L.w + jog} ${(row - (r - 1) / 2) * L.h})">${L.draw(Math.min(L.per, g - i * L.per))}</g>`;
    }
    $('floor').innerHTML = `<path d="M6 6H674V474H6Z" fill="#1b2270"/><path d="M284 474H6V6H674V474H396" fill="none" stroke="#fff" stroke-width="8"/><rect x="200" y="22" width="280" height="54" fill="#c81e5b"/><text x="340" y="56" text-anchor="middle" fill="#fff" font-size="19" font-weight="600">Stage</text><g fill="#fff" transform="translate(340 272) scale(${s})">${out}</g>`;
    const m2 = Math.round(g * L.m2 / 10) * 10, u = L.one ? `${units} ${units === 1 ? L.one : L.many || L.one + 's'}, ` : '';
    $('result').textContent = `${u}${u ? 'a' : 'A'}bout ${m2} square metres of floor, plus the stage.`;
    $('floor').setAttribute('aria-label', `Seating plan: ${g} guests, ${name.toLowerCase()}`);
  };
  opts('layouts', 'radio', Object.keys(layouts), plan);
  $('guests').oninput = plan;
  $('planner').onsubmit = e => e.preventDefault();
  $('use').onclick = () => { $('count').value = $('guests').value; planned = layout(); write(); go(); };

  // Seasons
  const seasons = [
    ['Harmattan', '#b0566f', 'December to February. Dry, dusty and hazy, with cool nights. Good for evening events; cover food and white fabric.'],
    ['Hot months', '#c81e5b', 'March and April. The hottest part of the year. Start early or late, and plan plenty of water and shade.'],
    ['Rains', '#262e8a', 'May to October, heaviest around August and September. Keep the main programme under a roof.'],
    ['Clear and dry', '#8a4a1f', 'November. The rains have ended and the dust has not fully set in. A good month for using outdoor space.'],
  ];
  const heights = [120, 120, 170, 170, 95, 125, 155, 200, 200, 110, 140, 120], which = [0, 0, 1, 1, 2, 2, 2, 2, 2, 2, 3, 0];
  'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').forEach((m, i) => { const d = el('div', m); d.style.cssText = `height:${which[i] === 2 ? heights[i] : 110}px;background:${seasons[which[i]][1]}`; $('year').append(d); });
  for (const [n, c, t] of seasons) { const d = el('div'), dt = el('dt', n); dt.style.setProperty('--c', c); d.append(dt, el('dd', t)); $('seasons').append(d); }

  // Contact facts
  const fact = (label, value, href) => {
    const d = el('div'), dd = el('dd');
    if (value) dd.append(href ? el('a', value, { href }) : value); else { dd.textContent = 'To be added'; dd.className = 'todo'; }
    d.append(el('dt', label), dd); $('facts').append(d);
  };
  const tel = V.phone.replace(/[^\d+]/g, '');
  fact('Address', V.address ? V.address + ', Wa' : '', V.mapLink);
  fact('Phone', V.phone, V.demo ? '' : 'tel:' + tel);
  if (V.email) fact('Email', V.email, V.demo ? '' : 'mailto:' + V.email);
  fact('Visiting hours', V.hours);
  fact('Capacity', V.capacity);
  for (const [n, u] of [['Facebook', V.facebook], ['Instagram', V.instagram]]) if (u) $('social').append(el('a', n, { href: u }));

  for (const [title, stops] of [
    ['From Accra and Kumasi', ['Kumasi', 'Techiman', 'Bole', 'Sawla', 'Wa']],
    ['From Tamale', ['Tamale', 'Fufulso', 'Damongo', 'Sawla', 'Wa']],
    ['From Hamile and the Burkina Faso border', ['Hamile', 'Lawra', 'Nadowli', 'Wa']],
  ]) { const d = el('div'), ol = el('ol'); stops.forEach(s => ol.append(el('li', s))); d.append(el('h3', title), ol); $('routes').append(d); }

  if (V.mainPhoto) { const m = $('main-photo'); m.srcset = ''; m.src = V.mainPhoto; m.alt = "Legends' Den"; $('stock').textContent = ''; }
  if (V.demo) { $('stock').textContent = ''; $('credit').textContent = 'Demo website. Photos are stock images from Unsplash, and contact details, hours and capacity are samples.'; }
  if (V.photos.length) {
    $('gallery').hidden = false;
    for (const p of V.photos) { const f = el('figure'); f.append(el('img', null, { src: p.file, alt: p.caption || '', loading: 'lazy' }), el('figcaption', p.caption)); $('photos').append(f); }
  }

  // Enquiry
  const now = new Date(), pad = n => String(n).padStart(2, '0');
  $('date').min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const val = id => $(id).value.trim();
  const message = () => {
    const needs = [...document.querySelectorAll('[name=needs]:checked')].map(c => c.value.toLowerCase());
    const [y, m, d] = val('date').split('-').map(Number);
    const day = y ? new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';
    return [
      'Hello Legends\' Den, I would like to ask about a date.', '',
      `Event: ${val('kind')}`,
      `Date: ${day || 'not fixed yet'} (${val('days').toLowerCase()})`,
      !!val('count') && `Guests: about ${val('count')}${planned ? `, ${planned.toLowerCase()}` : ''}`,
      needs.length && `Please tell me about: ${needs.join(', ')}`,
      !!val('note') && `Note: ${val('note')}`,
      !!(val('name') || val('tel')) && `\n${[val('name'), val('tel')].filter(Boolean).join(', ')}`,
    ].filter(x => x || x === '').join('\n').trim();
  };
  const write = () => { $('msg').textContent = message(); };
  opts('needs', 'checkbox', ['Price', 'Catering', 'Decoration', 'Sound system', 'Projector', 'Backup power', 'Canopies', 'Parking', 'A visit first'], write);
  $('form').oninput = write;
  $('form').onsubmit = e => e.preventDefault();
  const ok = () => $('form').reportValidity();
  const demo = how => { if (V.demo) $('status').textContent = `Demo: this would open ${how} with the message above, addressed to the venue.`; return V.demo; };
  $('wa').onclick = () => { if (ok() && !demo('WhatsApp')) window.open(`https://wa.me/${V.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message())}`, '_blank', 'noopener'); };
  $('mail').hidden = !V.email;
  $('mail').onclick = () => { if (ok() && !demo('email')) location.href = `mailto:${V.email}?subject=${encodeURIComponent('Date enquiry: ' + val('kind'))}&body=${encodeURIComponent(message())}`; };
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText(message()); $('status').textContent = 'Message copied.'; }
    catch { getSelection().selectAllChildren($('msg')); $('status').textContent = 'Message selected. Copy it from here.'; }
  };
  if (!V.whatsapp) $('status').textContent = 'Our WhatsApp number is to be added. For now you choose the contact.';
  plan(); write();
}
