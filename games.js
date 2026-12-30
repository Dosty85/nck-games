/* ===== Dračí kresby (vlastní) ===== */
const WING = 'M148 80C150 56 142 34 128 18 104 4 78 0 46 6 60 14 64 28 62 44 74 38 84 42 88 60 96 54 108 60 112 80z';
const flyer = (c, dark, belly) => `<g class="wing"><path fill="${dark}" transform="translate(30 4) rotate(9 148 80) scale(.98 .92)" d="${WING}"/></g>
<path fill="${c}" d="M4 112l-10-14 18 2C36 106 60 98 84 88c16-10 38-14 58-12 18 0 28-10 36-22 6-10 14-16 24-17l-4-13 13 11 5-9 3 12c9 2 15 7 21 13l-2 5-16 2c-9 0-16 0-22 5-8 12-16 32-38 38l2 12-9 4-4-13c-14 3-28 2-42 0l-4 13-9-1 1-14c-26 6-58 22-97 0z"/><path fill="${belly}" d="M92 100c30 4 58 4 76-6 14-8 22-24 30-34-4 16-12 34-34 40-22 6-48 4-72 0z"/><circle cx="215" cy="47" r="2.4" fill="#ffe08a"/>
<g class="wing"><path fill="${c}" d="${WING}"/><path fill="none" stroke="${dark}" stroke-width="2.5" stroke-linecap="round" d="M128 18L62 44M128 18L88 60M128 18L112 78M128 18Q84 2 48 6"/></g>`;
const dragonScene = () => `<svg viewBox="0 0 400 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0e3f49"/><stop offset=".5" stop-color="#2c7f7c"/><stop offset=".85" stop-color="#f1bd5f"/></linearGradient></defs>
<path fill="url(#sky)" d="M-900 0h2200v270H-900z"/><circle cx="292" cy="146" r="46" fill="#ffe3a1"/>
<path fill="#3f8884" d="M-900 190l120-50 110 40 130-70 120 60 130-50 110 50 60-30 70-34 60 50 70-24 60 34 90-60 110 70 130-60 120 50 110-60 130 70 70-30v110H-900z"/>
<path fill="#1f5d61" d="M-900 220l140-40 120 30 130-60 130 60 150-50 110 36 50-46 70 50 60-30 80 42 70-52 100 50 120-40 130 50 140-60 130 50 170-30v100H-900z"/>
<path fill="#0b2a31" d="M-900 246l200-30 200 24 200-30 200 22c60-30 90-34 140-20 50-16 100-20 150 0 60-16 110-10 160 14l200-30 200 34 200-30 250 30v60H-900z"/>
${[[92, '#d6473c', '#7c1f22'], [190, '#f5c65a', '#8f5d12'], [288, '#a985e0', '#4a3378']].map(([x, a, b]) => `<path fill="${b}" d="M${x - 22} 270c-2-28 8-42 22-42s24 14 22 42z"/><path fill="${a}" d="M${x - 14} 270c-1-20 5-30 14-30s15 10 14 30z"/>`).join('')}
<g transform="translate(168 62) scale(.86) rotate(-6 120 70)">${flyer('#0d333b', '#17505a', '#2a6d6f')}</g></svg>`;
/* Hlava draka: [tělo, tmavá, čumák, typ rohů]. Pět barev hráčů jako ve hře: červená, zelená, fialová, žlutá, modrá.
   Hra pro víc než 5 hráčů potřebuje přidat další a jejich názvy v i18n.js (dragon). */
const HEADS = [['#d9483b','#9c2a27','#f39a7c',0],['#4f9f48','#2b6a30','#c3e6ae',1],['#8f6bd0','#5b3f95','#cdb8f0',2],['#e8a92c','#a8700f','#fbe09a',3],['#3f7fc4','#24528a','#a9d0f2',4]];
const HORN = ['<path d="M34 26C24 20 20 10 26 1c4 9 12 13 20 19z"/>', '<path d="M34 26L28 0l17 19z"/>', '<path d="M36 26C30 18 22 16 14 6c6 2 10 3 13 4L25-1c8 7 14 12 20 20z"/>', '<path d="M33 27C20 26 11 17 13 6c8 8 18 7 30 13z"/>', '<path d="M30 32L20 14l14 10-1-18 9 14 4 2z"/>'];
const both = s => s + `<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
const face = n => { const [c, d, l, h] = HEADS[n % HEADS.length]; return `<svg class="face" viewBox="0 -3 100 100" aria-hidden="true"><g fill="${d}">${both('<path d="M26 58C10 56 2 44 1 26c6 5 10 7 15 8l-1-12c9 6 14 12 17 22z"/>')}</g><g fill="#f4e6c3">${both(HORN[h])}</g>
<path fill="${c}" d="M50 16c20 0 32 14 31 33-1 13-10 18-13 28-3 12-10 18-18 18s-15-6-18-18c-3-10-12-15-13-28-1-19 11-33 31-33z"/><path fill="${d}" opacity=".35" d="M50 16c20 0 32 14 31 33-1 13-10 18-13 28-3 12-10 18-18 18 14-22 16-52 0-79z"/>
<path fill="${d}" d="M50 18l6 8-6 9-6-9zM41 29l4 6-4 6-4-6zM59 29l4 6-4 6-4-6z"/><path fill="${l}" d="M50 62c11 0 17 6 16 15-1 10-8 16-16 16s-15-6-16-16c-1-9 5-15 16-15z"/>
${both(`<ellipse cx="35" cy="51" rx="9" ry="9.5" fill="#fff6d8"/><ellipse cx="37" cy="51.500" rx="3.600" ry="7.500" fill="#1b1a22"/><circle cx="38.500" cy="48" r="1.700" fill="#fff"/><path fill="${d}" d="M23 43c6-6 14-6 21 1l-1 3c-7-4-13-4-19-1z"/><ellipse cx="43.500" cy="71" rx="2.400" ry="3" fill="${d}"/>`)}<path fill="none" stroke="${d}" stroke-width="2.600" stroke-linecap="round" d="M40 81q10 8 20 0"/><path fill="#fff" d="M43 83l2 5 3-3.500z"/></svg>`; };
const egg = (k, c, d) => `<svg class="shell ${k}" viewBox="0 0 100 100" aria-hidden="true"><path fill="${c}" d="M50 6c22 0 36 34 36 54 0 24-16 36-36 36S14 84 14 60C14 40 28 6 50 6z"/><path fill="${d}" opacity=".55" d="M50 6c22 0 36 34 36 54 0 24-16 36-36 36 28-18 26-62 0-90z"/><g fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"><path d="M42 24q8 9 16 0M32 40q9 10 18 0q9 10 18 0M23 57q9 10 18 0q9 10 18 0q9 10 18 0M30 74q10 10 20 0q10 10 20 0"/></g></svg>`;
const cup = (c, d, cls) => `<svg class="${cls || ''}" viewBox="0 0 60 60" aria-hidden="true"><path fill="none" stroke="${d}" stroke-width="5" d="M16 12H6c0 14 6 20 14 21M44 12h10c0 14-6 20-14 21"/><path fill="${c}" d="M13 5h34c0 20-4 32-13 35v7h9v8H17v-8h9v-7C17 37 13 25 13 5z"/><path fill="${d}" opacity=".5" d="M34 5h13c0 20-4 32-13 35v7h9v8H32c4-16 4-34 2-50z"/><path fill="#fff" opacity=".55" d="M18 9h5c0 10 1 17 4 23-6-4-9-12-9-23z"/></svg>`;
const METAL = { 1: ['#ffd76a', '#a86f0d'], 2: ['#e6ebef', '#7c8892'], 3: ['#e9a26b', '#8a4a20'] };

/* ===== HRY: nová bodovací tabulka = nový záznam v tomto poli =====
   Běžný řádek: co se zapíše, to se přičte. raw: jen počet kusů, sám body nedává.
   from + per: dopočítaný řádek, sečte uvedené řádky a za každých per kusů dá 1 bod (dolů).
   group: nadpis skupiny řádků. tie: rozhoduje remízu, ukáže se až při remíze. theme: barvy, scene: obrázek. */
const GAMES = [{
  id: 'wyrmspan', old: 'na-kridlech-draku', max: 5, start: 4,
  name: { cs: 'Na křídlech draků', en: 'Wyrmspan' }, about: { cs: 'Wyrmspan · 1–5 hráčů', en: '1–5 players' },
  help: { cs: 'Do políčka jde psát i součet, třeba 6+3+4. Klepnutím na draka mu vybereš barvu, podržením přesuneš celý sloupec.', en: 'You can type a sum into any box, such as 6+3+4. Tap a dragon to pick its colour, hold it to move the whole column.' },
  scene: dragonScene,
  theme: { '--bg': '#0b2a31', '--surface': '#123a42', '--ink': '#f6f1e2', '--muted': '#a9c4c2', '--rule': '#1f515a', '--rule-strong': '#3a727a', '--accent': '#f5c65a', '--on-accent': '#1d1a10', '--field': '#0a252b' },
  rows: [
    { group: { cs: 'Body', en: 'Points' }, color: '#9c3230' },
    { id: 'guild', label: { cs: 'Dračí bratrstvo', en: 'Dragon Guild' } },
    { id: 'dragons', label: { cs: 'Karty draků', en: 'Dragon cards' }, hint: { cs: 'body', en: 'points' } },
    { id: 'end', label: { cs: 'Efekty na konci hry', en: 'End-game abilities' } },
    { group: { cs: 'Počty, 1 bod za kus', en: 'Counts, 1 point each' }, color: '#65498f' },
    { id: 'eggs', label: { cs: 'Vejce', en: 'Eggs' } },
    { id: 'cached', label: { cs: 'Uskladněné zdroje', en: 'Cached resources' } },
    { id: 'tucked', label: { cs: 'Zasunuté karty', en: 'Tucked cards' } },
    { group: { cs: 'Úkoly a mince', en: 'Objectives and coins' }, color: '#8a5c10' },
    { id: 'goals', label: { cs: 'Veřejné úkoly', en: 'Public objectives' }, hint: { cs: 'všechna 4 kola', en: 'all 4 rounds' } },
    { id: 'coins', label: { cs: 'Zbylé mince', en: 'Coins left' }, hint: { cs: '1 bod za kus', en: '1 point each' } },
    { group: { cs: 'Zbytky, 1 bod za 4 kusy dohromady', en: 'Leftovers, 1 point per 4 items in total' }, color: '#1f6b6b' },
    { id: 'hand', label: { cs: 'Karty v ruce', en: 'Cards in hand' }, raw: true },
    { id: 'left', label: { cs: 'Volné zdroje', en: 'Resources left' }, raw: true },
    { id: 'rest', label: { cs: 'Body za zbytky', en: 'Leftover points' }, from: ['hand', 'left'], per: 4 }
  ],
  tie: { id: 'tie', label: { cs: 'Vyložení draci', en: 'Visible dragons' }, hint: { cs: 'rozhodnou remízu', en: 'breaks the tie' } }
}];
