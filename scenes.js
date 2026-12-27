// Small, time-aware paper landscapes. Each instance owns its SVG paint IDs.
let sceneId = 0;
function cover(w, slot = phase()) {
  const n = ++sceneId,
    key = w.template || w.id;
  const [sky, haze, back, front, light] = [
    ['#becfc5', '#ffe1af', '#a1b498', '#526e60', '#fff7cc'],
    ['#96bfcc', '#ffedc9', '#9eae84', '#446354', '#fff6d2'],
    ['#91b7c1', '#ffda9a', '#94a981', '#466459', '#ffefba'],
    ['#b195a0', '#ffbe80', '#897e80', '#414e50', '#ffdd9a'],
    ['#1c3148', '#797d94', '#4b586c', '#253d46', '#fff4c9'],
  ][slot];
  const night = slot === 4,
    city = ['creative', 'founder', 'love'].includes(key),
    sun = [426, 342, 196, 151, 402][slot];
  const many = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');
  const towers = many(19, (i) => {
    const h = 35 + ((i * 57) % 76),
      x = i * 34,
      y = 190 - h;
    return `<path fill="${i % 2 ? back : front}" opacity=".84" d="M${x} 201V${y}h37V201z"/>${many(4, (j) => `<path fill="${night && i % 3 !== 0 ? light : haze}" opacity=".65" d="M${x + 6 + (j % 2) * 14} ${y + 7 + 14 * Math.floor(j / 2)}h7v8h-7z"/>`)}`;
  });
  const tree = (x, y, s) =>
    `<g transform="translate(${x},${y}) scale(${s})" fill="${front}"><path d="M0 0q-6-63 0-115L4 0z"/><ellipse cy="-83" rx="13" ry="66"/></g>`;
  const foliage = many(
    30,
    (i) =>
      `<ellipse fill="${i % 3 ? front : back}" cx="${i * 22}" cy="${186 + ((i * 37) % 23)}" rx="${16 + (i % 11)}" ry="${16 + (i % 13)}"/>`,
  );
  const plant = `<g transform="translate(486 194)"><g stroke="#344634" stroke-width="2" fill="none"><path d="M0 0q-4-57-49-87M0 0q8-60 67-97M0 0l5-106"/></g>${many(12, (i) => `<ellipse cx="${[-38, -24, -6, 8, 29, 48][i % 6]}" cy="${-72 + (i % 4) * 12 - Math.floor(i / 6) * 26}" rx="8" ry="22" transform="rotate(${i % 2 ? -43 : 51} ${[-38, -24, -6, 8, 29, 48][i % 6]} ${-72 + (i % 4) * 12 - Math.floor(i / 6) * 26})" fill="${['#364d3e', '#798459', '#586d49'][i % 3]}"/>`)}<path fill="#bc6848" d="M-32-9h64l-8 47h-48z"/><path fill="#da8860" d="M-35-14h70v10h-70z"/></g>`;
  const cup = (x, y, c) =>
    `<g transform="translate(${x} ${y})"><ellipse rx="51" ry="8" fill="#674f41" opacity=".32"/><path d="M20-35q34-5 17 15l-15 5" stroke="${c}" fill="none" stroke-width="6"/><path d="M-24-40h48q1 38-14 38h-20q-15 0-14-38" fill="${c}"/><ellipse cy="-40" rx="24" ry="5" fill="${c}"/><ellipse cy="-39" rx="21" ry="3" fill="#6c4632"/></g>`;
  const books = `<g transform="translate(148 226) rotate(-4)">${many(3, (i) => `<rect x="${i * 9}" y="${-i * 14}" width="127" height="14" rx="2" fill="${['#374f51', '#b85d41', '#ddb061'][i]}"/><path d="M${i * 9 + 75} ${7 - i * 14}h50" stroke="#f4ddaf" stroke-width="9"/>`)}</g>`;
  const cat = `<g fill="#303635"><path d="M130 235q-9-52 41-68l-4-27 20 14 20-3 13-17 5 36q2 15-14 24l8 41z"/><path d="M154 227q-39 18-72-1t-42 1" fill="none" stroke="#303635" stroke-width="11" stroke-linecap="round"/></g>`;
  const props =
    {
      free: cup(163, 231, '#fff0d7') + plant,
      founder: books + cup(407, 221, '#384d4b'),
      lucky: cat + plant,
      love: cup(206, 222, '#f7e9d5') + cup(360, 239, '#b3523e') + plant,
      creative: books + plant + cup(343, 235, '#dd9a49'),
      unbothered: cat + books.replace('148 226', '312 224'),
    }[key] || plant + cup(155, 225, '#e9b572');
  return `<div class="cover"><svg viewBox="0 0 600 260" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="sky${n}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".7" stop-color="${haze}"/></linearGradient>
 <filter id="grain${n}"><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="3" stitchTiles="stitch"/></filter></defs>
 <rect width="600" height="260" fill="url(#sky${n})"/>
 <circle cx="${sun}" cy="${slot === 3 ? 91 : 57}" r="${night ? 21 : 35}" fill="${light}"/>
 ${night ? many(32, (i) => `<circle cx="${(i * 139 + i * i * 7) % 592}" cy="${(i * i * 7 + i * 83) % 110}" r="${0.5 + (i % 2)}" fill="#fff6da"/>`) : `<path d="M40 68q82-23 135-10t69 3q-64 17-204 7M387 83q97-26 205 0Z" opacity=".32" fill="#fff8e0"/><path d="M259 54q6-2 12 4 5-8 14-8m7-11q6-1 9 3 5-6 11-6" stroke="#485044" stroke-width="2" fill="none"/>`}
 <path d="M0 98Q102 70 189 117T387 95Q480 65 600 119V210H0Z" fill="${back}"/>
 ${city ? towers : `<path d="M0 158Q150 83 280 130T600 94V205H0Z" fill="${front}"/><path d="M0 144H600V208H0Z" fill="${sky}"/>${many(10, (i) => `<path d="M${sun - 40 + ((i * 23) % 60)} ${148 + i * 4}h${18 + ((i * 13) % 30)}" stroke="${light}" stroke-width="2" opacity=".7"/>`)}${tree(46, 183, 0.95)}${tree(79, 192, 0.66)}${tree(556, 188, 1.14)}`}
 ${foliage}<path d="M0 198h600v62H0z" fill="${night ? '#876253' : '#dbad7e'}"/><path d="M0 198h600v6H0z" fill="#ffdeb0" opacity=".55"/>
 <path d="M96 0h14v204l50 56H77l19-56zM505 0h10v204l45 56h-50l-5-56z" fill="#342d29" opacity=".23"/>
 <path d="M93 0h12v198H93zM504 0h12v198h-12z" fill="${night ? '#25303a' : '#fff1d6'}"/>
 ${props}<rect width="100%" height="100%" filter="url(#grain${n})" opacity=".19" style="mix-blend-mode:multiply"/></svg></div>`;
}
