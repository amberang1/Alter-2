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
function originalCover(w) {
  const motifs = {
    terrace:
      '<rect x="37" y="24" width="286" height="158" fill="#e9e0cc"/><rect x="51" y="38" width="258" height="122" fill="#aebda8"/><path d="M137 38v122m86-122v122M51 99h258" stroke="#f5ecda" stroke-width="5"/><path d="M0 166h360v54H0z" fill="#a3947b"/><ellipse cx="186" cy="177" rx="99" ry="22" fill="#e5d7bd"/><path d="M175 179v41m23-41v41" stroke="#51483d" stroke-width="5"/><rect x="152" y="149" width="27" height="19" rx="2" fill="#fbf3e1"/><path d="M180 151q16 0 8 11h-8" fill="none" stroke="#fbf3e1" stroke-width="3"/><path d="M229 159q-28-27-21-49 22 10 21 49m2 0q7-40 29-46 2 23-29 46m0-2q-3-51 10-63 14 20-10 63" fill="#596d54"/><path d="M219 157h25l-5 16h-15z" fill="#a36a55"/>',
    studio:
      '<rect x="25" y="19" width="310" height="170" fill="#e9decd"/><rect x="44" y="34" width="111" height="106" fill="#a7b8be"/><path d="M99 34v106M44 86h111" stroke="#f4eada" stroke-width="5"/><rect x="179" y="39" width="113" height="65" fill="#c4c9a8"/><rect x="193" y="52" width="32" height="38" fill="#ebd9be"/><rect x="239" y="51" width="35" height="39" fill="#9d6959"/><path d="M0 154h360v66H0z" fill="#a99077"/><path d="M39 142h282l-20 42H59z" fill="#d6bda0"/><rect x="75" y="151" width="76" height="22" fill="#f5eee0"/><rect x="168" y="149" width="47" height="24" fill="#74866e"/><rect x="229" y="149" width="40" height="22" fill="#af765f"/>',
    street:
      '<rect y="20" width="360" height="158" fill="#cdd3c8"/><rect x="20" y="44" width="95" height="134" fill="#c9ac8e"/><rect x="125" y="29" width="100" height="149" fill="#e8dfcd"/><rect x="235" y="56" width="105" height="122" fill="#bd8e77"/><path d="M35 63h25v32H35zm37 0h25v32H72zm67-16h30v34h-30zm41 0h30v34h-30zm73 24h28v31h-28zm39 0h28v31h-28z" fill="#65786f"/><path d="M43 116h47v62H43zm106-10h51v72h-51zm110 11h55v61h-55z" fill="#68766d"/><path d="M17 111h100l-10 18H27zM235 111h105l-10 18h-85z" fill="#eee0c7"/><path d="M0 178h360v42H0z" fill="#b7b1a0"/><path d="M0 195h360" stroke="#e7ded0" stroke-width="3"/>',
    dinner:
      '<rect x="35" y="25" width="290" height="160" fill="#b5a99d"/><rect x="58" y="38" width="244" height="99" fill="#68786d"/><path d="M180 38v99M58 85h244" stroke="#dcd0b8" stroke-width="4"/><path d="M0 164h360v56H0z" fill="#8f7366"/><ellipse cx="180" cy="169" rx="135" ry="30" fill="#e7d9c7"/><ellipse cx="112" cy="171" rx="33" ry="13" fill="#f8f2e7"/><ellipse cx="245" cy="171" rx="33" ry="13" fill="#f8f2e7"/><path d="M171 108h8v55h-8z" fill="#f6e3bb"/><path d="M175 110q-10-13 0-25 9 13 0 25" fill="#d49c52"/>',
    books:
      '<rect x="35" y="20" width="290" height="180" fill="#d1bb99"/><path d="M52 43h256v8H52zm0 68h256v8H52zm0 67h256v8H52z" fill="#655547"/>' +
      Array.from(
        { length: 18 },
        (_, i) =>
          '<rect x="' +
          (60 + (i % 9) * 27) +
          '" y="' +
          (i < 9 ? 54 : 122) +
          '" width="' +
          (16 + (i % 4) * 2) +
          '" height="' +
          (48 - (i % 3) * 7) +
          '" fill="' +
          ['#6e806e', '#a66e58', '#eee1c6', '#8c9ca9', '#c5a46f'][i % 5] +
          '"/>',
      ).join(''),
  };
  const color = /^#[0-9a-f]{6}$/i.test(w.color || '') ? w.color : '#DDE4D5';
  return (
    '<div class="cover"><svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="360" height="220" fill="' +
    color +
    '"/>' +
    (motifs[w.art] || motifs.terrace) +
    '</svg></div>'
  );
}
