'use strict';
const $ = (id) => document.getElementById(id);
const paths = {
  Today: 'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
  'Other Life': 'M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2zM9 18h6M8 7h8',
  Identities: 'M12 12a4 4 0 1 1 .01 0M4 21a8 7 0 0 1 16 0',
  settings:
    'M4 7h7m4 0h5M4 17h3m4 0h9M15 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  down: 'm6 9 6 6 6-6',
  right: 'm9 5 7 7-7 7',
  back: 'm10 5-7 7 7 7M3 12h18',
  listen: 'M3 15v-4a9 9 0 0 1 18 0v4M3 14h4v6H5a2 2 0 0 1-2-2zm18 0h-4v6h2a2 2 0 0 0 2-2z',
  next: 'M21 10A9 9 0 1 0 20 16M21 4v6h-6',
  save: 'M6 3h12v18l-6-4-6 4z',
  message: 'M4 4h16q2 0 2 2v10q0 2-2 2H9l-5 3v-3q-2 0-2-2V6q0-2 2-2ZM7 9h10m-10 4h6',
  plus: 'M4 12h16M12 4v16',
  tick: 'm4 12 5 5 11-11',
};
const icon = (k) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
$('settings').innerHTML = icon('settings');
let view = 'Today',
  tab = 'Messages',
  slot = phase(),
  detail = '',
  busy = false,
  playing = null,
  sample = '',
  lens = '',
  output = '',
  draft = '',
  origin = '',
  sourceId = '',
  editing = false;
const todayLabel = () =>
  new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' });
const action = (act, label, ico, css = 'bare') =>
  `<button class="${css}" data-act="${act}">${icon(ico)}${esc(label)}</button>`;
const tabs = (list, selected, attr) =>
  `<div class="tabs">${list.map((x) => `<button data-${attr}="${x}" aria-pressed="${x === selected}">${x}</button>`).join('')}</div>`;
const heading = (title) =>
  `<div class="row"><h2>${esc(title)}</h2>${btn('Close', 'close', 'link')}</div>`;
function stopAudio() {
  if (playing) {
    playing = null;
    window.speechSynthesis.cancel();
    updateAudio();
  }
}
function updateAudio() {
  document
    .querySelectorAll('[data-act=listen]')
    .forEach((b) => (b.innerHTML = icon('listen') + (playing ? 'Stop' : 'Listen')));
}
function speak(text) {
  if (playing) return stopAudio();
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance)
    return toast('This browser doesn’t support reading aloud.');
  const utterance = new SpeechSynthesisUtterance(text);
  playing = utterance;
  utterance.lang = 'en-US';
  utterance.rate = 0.93;
  utterance.onend = utterance.onerror = (e) => {
    if (playing !== utterance) return;
    playing = null;
    updateAudio();
    if (e.error) toast('Couldn’t play this voice. Check your device’s speech settings.');
  };
  updateAudio();
  window.speechSynthesis.speak(utterance);
}
function go(next) {
  stopAudio();
  close();
  $('toast').hidden = true;
  view = next;
  render();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}
function enter(id) {
  state.active = id;
  slot = phase();
  dayFor(current());
  save();
  tab = 'Messages';
  go('Today');
}
function render() {
  const w = current();
  $('date').textContent = todayLabel();
  const active = ['Saved', 'Profile'].includes(view)
    ? 'Identities'
    : view === 'Situation'
      ? 'Today'
      : view;
  $('nav').hidden = !w && view === 'Today';
  $('nav').innerHTML = ['Today', 'Other Life', 'Identities']
    .map(
      (x) =>
        `<button data-view="${x}" ${x === active ? 'aria-current="page"' : ''}>${icon(x)}${x}</button>`,
    )
    .join('');
  main.innerHTML = {
    Today: () => (w ? today(w) : welcome()),
    Identities: identities,
    'Other Life': () => (w ? world(w) : welcome()),
    Profile: profile,
    Saved: saved,
    Situation: situation,
  }[view]();
  if (storageError)
    main.insertAdjacentHTML(
      'afterbegin',
      '<p role="alert">Storage unavailable. Changes may disappear when you leave.</p>',
    );
}
function lifeRow(w, info = false) {
  return `<div class="life"><button data-life="${esc(w.id)}">${cover(w, { free: 1, love: 3, unbothered: 4, creative: 0, founder: 2, lucky: 3 }[w.template || w.id] ?? 1)}<span><strong>${esc(w.name)}</strong><small>${esc(w.tag)}</small></span>${info ? '' : icon('right')}</button>${info ? `<button class="link" data-profile="${esc(w.id)}" aria-label="About ${esc(w.name)}">Details</button>` : ''}</div>`;
}
function welcome() {
  return `<div class="opening"><h1>Who are you today?</h1><p>Choose a life to step into for a while.</p></div><div class="grid">${all()
    .map((w) => lifeRow(w))
    .join('')}</div>${action('create', 'Create your own', 'plus', 'full')}`;
}
function controls(w, body) {
  const kept = state.archive.some(
    (x) => (x.identityId ? x.identityId === w.id : x.identity === w.name) && x.body === body,
  );
  return `<div class="controls">${action('listen', playing ? 'Stop' : 'Listen', 'listen')}${view === 'Today' ? action('another', 'Another moment', 'next') : ''}${action(kept ? 'saved' : 'keep', kept ? 'Saved' : 'Save', kept ? 'tick' : 'save')}</div>`;
}
function today(w) {
  const t = scene(w, slot),
    m = inbox(w)[0];
  return `<div class="hero-title"><h1><button class="bare" data-act="switch">${esc(w.name)}${icon('down')}</button></h1></div>
 <div class="today"><article>${cover(w, slot)}
 <button class="period bare" data-act="time">${phases[slot]}${icon('down')}</button>
 <p class="thought">${esc(t)}</p>${controls(w, t)}</article>
 <aside><button class="letter" data-act="messages"><span class="eyebrow">${icon('message')}${esc(m.sender)}</span><span>${esc(m.text)}</span>${icon('right')}</button>
 <button class="prompt" data-act="situation"><small>In real life</small><strong>How would I handle this?</strong>${icon('right')}</button>
 <details class="borrow"><summary>Try it in your day</summary><p>${esc(w.day[slot < 2 ? 0 : slot === 2 ? 1 : 2])}</p></details></aside></div>`;
}
function identities() {
  return `<div class="row"><h1>Identities</h1>${action('saved', 'Saved', 'save')}</div>${action('create', 'Create your own', 'plus', 'primary full')}<div class="grid">${[...state.custom, ...base].map((w) => lifeRow(w, true)).join('')}</div>`;
}
const fields = {
  home: 'Home',
  work: 'Work and everyday life',
  people: 'People',
  money: 'Money',
  style: 'Personal style',
};
function profile() {
  const w = get(detail),
    custom = state.custom.includes(w);
  return `<div class="stack narrow">${action('identities', 'Identities', 'back')}${cover(w)}<h1>${esc(w.name)}</h1>${prose(w.bio)}${btn(w === current() ? 'Return to Today' : 'Step into this life', 'enter', 'primary')}
 <details><summary>More about this life</summary>${Object.entries({ ...fields, focus: 'On my mind' })
   .filter(([k]) => w[k])
   .map(([k, v]) => `<h3>${v}</h3><p>${esc(w[k])}</p>`)
   .join('')}</details>
 ${custom ? btn('Edit identity', 'edit') : ''}${btn('Make a copy', 'copy')}${btn(state.saved.includes(w.id) ? 'Remove from saved' : 'Save identity', 'favorite', 'link')}</div>`;
}
function saved() {
  return `<div class="stack narrow">${action('identities', 'Identities', 'back')}<h1>Saved</h1>${state.saved
    .map(get)
    .filter(Boolean)
    .map((w) => lifeRow(w, true))
    .join('')}<h2>Moments</h2>${
    state.archive.length
      ? state.archive
          .slice()
          .reverse()
          .map(
            (x) =>
              `<details><summary>${esc(x.identity)} · ${esc(x.title)}</summary>${prose(x.body)}<button class="link" data-remove="${esc(x.id)}">Remove</button></details>`,
          )
          .join('')
      : '<p>Tap Save on a moment you’d like to keep.</p>'
  }</div>`;
}
function create(source, edit = false) {
  sourceId = source?.id || '';
  editing = edit;
  openModal(`<div class="stack">${heading(edit ? 'Edit identity' : 'Who would you like to be?')}<form class="stack" id="createform">
 <label>Describe an ordinary day<textarea required name="description" maxlength="4000" placeholder="I run a little studio, live near the sea and have time to take Mum to lunch.">${esc(source?.bio)}</textarea></label>
 <label>Name (optional)<input name="name" maxlength="80" placeholder="My other life" value="${esc(source ? source.name + (edit ? '' : ' · copy') : '')}"></label>
 ${source ? '' : `<label>Borrow moments from<select name="starter">${base.map((w) => `<option value="${w.id}">${esc(w.name)}</option>`).join('')}</select></label>`}
 <details><summary>Fine-tune the details</summary>${Object.entries(fields)
   .map(
     ([k, t]) =>
       `<label>${t}<textarea name="${k}" maxlength="4000">${esc(source?.[k])}</textarea></label>`,
   )
   .join('')}</details>
 <small>${edit ? 'Editing keeps your existing moments and conversations.' : 'Your description becomes your profile. Written moments and messages come from the life you choose.'}</small>
 <button class="primary" type="submit" value="manual">${edit ? 'Save changes' : 'Save and preview'}</button>
 ${apiKey ? '<button type="submit" value="ai">Generate new moments with AI</button>' : ''}</form></div>`);
}
function world(w) {
  const r = record(w);
  let body = '';
  if (tab === 'Messages') {
    const messages = inbox(w);
    body = messages
      .map((m, i) => {
        const replies = r.replies.filter(
          (x) =>
            x.key === m.key ||
            (!x.key &&
              x.sender === m.sender &&
              messages.find((a) => a.sender === m.sender && !a.reply) === m),
        );
        return `<article class="message"><div class="row"><b>${esc(m.sender)}</b><small>${m.age == null ? '' : m.age === 0 ? 'Today' : m.age === 1 ? 'Yesterday' : m.age + ' days ago'}</small></div><p>${esc(m.text)}</p>
 ${replies.map((x) => `<p class="bubble">${esc(x.text)}</p><p>${esc(x.answer)}</p>`).join('')}
 ${m.reply && !replies.length ? `<button data-quick="${i}" data-key="${esc(m.key)}" class="quick">Reply “${esc(m.reply)}”</button>` : ''}
 ${apiKey ? `<button data-reply="${i}" class="link">Write a reply · AI</button>` : ''}</article>`;
      })
      .join('');
    const past = r.replies.filter(
      (x) => !messages.some((m) => (x.key ? m.key === x.key : m.sender === x.sender)),
    );
    if (past.length)
      body +=
        '<details><summary>Earlier replies</summary>' +
        past
          .map((x) => `<h3>${esc(x.sender)}</h3><p class="bubble">${esc(x.text)}</p>${prose(x.answer)}`)
          .join('') +
        '</details>';
  } else if (tab === 'Calendar') {
    body = calendar(w)
      .map(([t, v]) => `<div class="event"><small>${esc(t)}</small>${prose(v)}</div>`)
      .join('');
  } else if (tab === 'Photos') {
    body =
      '<small>Imagined camera roll · illustrated memories</small><div class="photos">' +
      [...updates(w).map((x) => x.photo), ...w.photos]
        .map(
          (s, i) =>
            `<figure>${i < updates(w).length ? cover(w, (updates(w).length - 1 - i) % 5) : originalCover({ ...w, art: [w.art, 'books', 'street'][i % 3] })}<figcaption>${esc(s)}</figcaption></figure>`,
        )
        .join('') +
      '</div>';
  } else if (tab === 'Notes') {
    body =
      action('note', 'Add a note', 'plus', 'full') +
      [...r.notes.slice().reverse(), ...w.notes]
        .map((t) => `<div class="message">${prose(t)}</div>`)
        .join('');
  } else
    body =
      '<p>Find a soundtrack on Spotify.</p>' +
      music(w)
        .map(
          (t) =>
            `<a target="_blank" rel="noopener noreferrer" href="https://open.spotify.com/search/${encodeURIComponent(t)}">${esc(t)} ↗</a>`,
        )
        .join('');
  return `<div class="narrow stack"><h1>Other Life</h1><small>${esc(w.name)} · Fictional phone</small>
 ${tabs(['Messages', 'Calendar', 'Photos', 'Notes', 'Music'], tab, 'tab')}${apiKey && ['Messages', 'Calendar'].includes(tab) ? btn('Refresh ' + tab.toLowerCase() + ' · AI', 'refresh', 'link') : ''}${body}</div>`;
}
const examples = {
  work: 'A last-minute request at work',
  money: 'Something I want to buy',
  social: 'An invitation from friends',
  other: 'A decision I’m unsure about',
};
function situation() {
  const w = get(lens);
  return `<div class="stack narrow">${action('home', 'Today', 'back')}<h1>How would I handle this?</h1>
 <button class="switcher" data-act="lens">${esc(w.name)}${icon('down')}</button>
 ${
   output
     ? `<small>${esc(sample ? examples[sample] : draft)}</small>${
         sample
           ? output
               .split('\n\n')
               .map(
                 (v, i) =>
                   `<div><h3>${['What I’d think', 'What I’d say', 'What I’d do'][i]}</h3>${prose(v)}</div>`,
               )
               .join('')
           : prose(output)
       }
 ${controls(w, output)}${btn('Try another identity', 'lens', 'primary')}${btn('Start over', 'reset', 'link')}`
     : `${apiKey ? `<form id="situationform" class="stack"><label>What’s happening?<textarea required maxlength="2500" name="text" placeholder="I’m about to walk into a room full of people I don’t know…">${esc(draft)}</textarea></label><button type="submit" class="primary">See it differently · AI</button></form>` : ''}
 <p>Choose a written example.</p>${Object.entries(examples)
   .map(([k, label]) => `<button class="choice" data-sample="${k}">${label}${icon('right')}</button>`)
   .join('')}
 ${apiKey ? '' : btn('Use my own situation · Connect AI', 'settings', 'link')}`
 }</div>`;
}
function chooseLens(id) {
  if (sample) {
    lens = id;
    output = get(id).situations[sample].join('\n\n');
    go('Situation');
  } else if (output && draft && apiKey) personalise(id);
  else {
    lens = id;
    output = '';
    go('Situation');
  }
}
function personalise(id) {
  request(async () => {
    const t = await generate(
      'Identity: ' +
        lore(get(id)) +
        '\nSituation or plans: ' +
        draft +
        '\nFor a dilemma, give a brief first-person thought, exact words and a next action. For ordinary activities or a schedule, write a first-person moment that fits around the plans. Use their voice and avoid general advice. Maximum 120 words.',
    );
    lens = id;
    output = t;
    sample = '';
    go('Situation');
  });
}
async function request(fn) {
  if (busy) return;
  modal.querySelectorAll('.error').forEach((x) => x.remove());
  busy = true;
  document.body.setAttribute('aria-busy', 'true');
  const host = modal.open ? modal : main;
  const status = document.createElement('p');
  status.className = 'status';
  status.setAttribute('role', 'status');
  status.textContent = 'Imagining…';
  host.prepend(status);
  try {
    await fn();
  } catch (e) {
    if (modal.open) {
      status.textContent = e.message;
      modal.scrollTop = 0;
      status.className = 'error';
    } else toast(e.message);
  } finally {
    if (status.className === 'status') status.remove();
    busy = false;
    document.body.removeAttribute('aria-busy');
  }
}
function switcher(compare) {
  if (compare && $('situationform')) draft = $('situationform').elements.text.value;
  openModal(
    heading(compare ? 'Try another identity' : 'Change identity') +
      all()
        .map(
          (w) =>
            `<button class="choice" data-${compare ? 'lens' : 'life'}="${esc(w.id)}">${esc(w.name)}${w.id === (compare ? lens : state.active) ? icon('tick') : ''}</button>`,
        )
        .join('') +
      (compare ? '' : btn('About this identity', 'about', 'link')),
  );
}
function reply(index) {
  const m = inbox(current())[index];
  openModal(
    heading(m.sender) +
      prose(m.text) +
      `<form id="replyform" class="stack"><input type="hidden" name="key" value="${esc(m.key)}"><label>Fictional reply<textarea name="reply" maxlength="1500" required></textarea></label><button type="submit" class="primary">Reply · AI</button></form>`,
  );
}
function refreshWorld(w) {
  const r = record(w),
    messages = tab === 'Messages';
  request(async () => {
    const result = await generate(
      'Identity: ' +
        lore(w) +
        '\nExisting fictional messages and plans: ' +
        JSON.stringify([inbox(w).map((m) => [m.sender, m.text]), calendar(w)]) +
        '\nWrite four new, compatible ' +
        (messages
          ? 'messages from existing contacts'
          : 'calendar entries for the day without repeating the linked event') +
        '. Return JSON {"items":[["' +
        (messages ? 'sender","message' : 'time","activity') +
        '"], ...]}',
      true,
    );
    r[messages ? 'messages' : 'calendar'] = pairs(result.items);
    save();
    render();
  });
}
function rerender() {
  stopAudio();
  close();
  render();
}
function initiate() {
  draft = '';
  sample = '';
  output = '';
  lens = current().id;
  go('Situation');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (busy) {
    e.preventDefault();
    return;
  }
  const d = b.dataset,
    w = current();
  if (d.view) {
    if (d.view === 'Today') slot = phase();
    return go(d.view);
  }
  if (d.life) return enter(d.life);
  if (d.profile) {
    detail = d.profile;
    return go('Profile');
  }
  if (d.tab) {
    tab = d.tab;
    return go('Other Life');
  }
  if (d.slot != null) {
    slot = Number(d.slot);
    return rerender();
  }
  if (d.sample) {
    sample = d.sample;
    return chooseLens(lens);
  }
  if (d.lens) {
    close();
    return chooseLens(d.lens);
  }
  if (d.reply != null) return reply(+d.reply);
  if (d.quick != null) {
    const m = inbox(w).find((item) => item.key === d.key);
    if (!m?.reply) return;
    record(w).replies.push({ key: m.key, sender: m.sender, text: m.reply, answer: m.answer });
    save();
    return render();
  }
  if (d.remove) {
    state.archive = state.archive.filter((x) => x.id !== d.remove);
    save();
    return render();
  }
  if (!d.act) return;
  e.preventDefault();
  const target = view === 'Situation' ? get(lens) : w;
  switch (d.act) {
    case 'home':
      slot = phase();
      go('Today');
      break;
    case 'close':
      close();
      break;
    case 'switch':
      switcher(false);
      break;
    case 'time':
      openModal(
        heading('Time of day') +
          phases
            .map(
              (t, i) =>
                `<button class="choice" data-slot="${i}">${t}${i === phase() ? ' · Now' : ''}${i === slot ? icon('tick') : ''}</button>`,
            )
            .join(''),
      );
      break;
    case 'another':
      nextScene(w, slot);
      rerender();
      break;
    case 'listen':
      speak(view === 'Situation' ? output : scene(w, slot));
      break;
    case 'keep':
      if (view === 'Situation') saveItem(target, 'Perspective', output);
      else saveItem(w, phases[slot], scene(w, slot));
      render();
      break;
    case 'messages':
      tab = 'Messages';
      go('Other Life');
      break;
    case 'situation':
    case 'reset':
      initiate();
      break;
    case 'lens':
      switcher(true);
      break;
    case 'about':
      detail = w.id;
      go('Profile');
      break;
    case 'enter':
      enter(detail);
      break;
    case 'create':
      create();
      break;
    case 'copy':
      create(get(detail));
      break;
    case 'edit':
      create(get(detail), true);
      break;
    case 'favorite':
      state.saved = state.saved.includes(detail)
        ? state.saved.filter((x) => x !== detail)
        : [...state.saved, detail];
      save();
      render();
      break;
    case 'saved':
      go('Saved');
      break;
    case 'identities':
      go('Identities');
      break;
    case 'settings':
      if ($('situationform')) draft = $('situationform').elements.text.value;
      stopAudio();
      settings();
      break;
    case 'disconnect':
      apiKey = '';
      close();
      render();
      break;
    case 'export':
      download();
      break;
    case 'refresh':
      refreshWorld(w);
      break;
    case 'note':
      openModal(
        heading('A note') +
          '<form id="noteform" class="stack"><label>In this life<textarea name="note" required maxlength="2000"></textarea></label><button class="primary" type="submit">Save</button></form>',
      );
      break;
  }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (busy) return;
  const f = new FormData(e.target),
    w = current();
  switch (e.target.id) {
    case 'settingsform':
      apiKey = f.get('key').trim() || apiKey;
      model = f.get('model').trim();
      if (!apiKey) {
        e.target.elements.key.focus();
        return;
      }
      close();
      render();
      toast('AI enabled for this session.');
      break;
    case 'createform': {
      if (!f.get('description').trim()) {
        e.target.elements.description.focus();
        return;
      }
      const life = newLife(f, get(sourceId || f.get('starter')), editing);
      const finish = (x) => {
        state.custom = state.custom.filter((y) => y.id !== x.id);
        state.custom.unshift(x);
        detail = x.id;
        save();
        go('Profile');
      };
      if (e.submitter?.value === 'ai') request(async () => finish(await imagine(life)));
      else finish(life);
      break;
    }
    case 'situationform':
      draft = f.get('text').trim();
      if (draft) personalise(lens);
      break;
    case 'noteform':
      if (f.get('note').trim()) {
        record(w).notes.push(f.get('note').trim());
        save();
        rerender();
      }
      break;
    case 'replyform': {
      const m = inbox(w).find((x) => x.key === f.get('key')),
        text = f.get('reply').trim(),
        r = record(w);
      if (!m || !text) return;
      request(async () => {
        const answer = await generate(
          'Identity: ' +
            lore(w) +
            '\nFictional contact: ' +
            m.sender +
            '\nTheir message: ' +
            m.text +
            '\nEarlier exchanges: ' +
            JSON.stringify(r.replies.filter((x) => x.sender === m.sender).slice(-6)) +
            '\nMy reply: ' +
            text +
            '\nWrite only their next message in 1–3 conversational sentences.',
        );
        r.replies.push({ sender: m.sender, key: m.key, text, answer });
        save();
        rerender();
      });
      break;
    }
  }
});
modal.addEventListener('cancel', (e) => {
  if (busy) e.preventDefault();
});
let lastTime = dayNumber() * 10 + phase();
function syncTime() {
  const now = dayNumber() * 10 + phase();
  if (
    now !== lastTime &&
    !busy &&
    !modal.open &&
    !document.hidden &&
    ['Today', 'Other Life'].includes(view)
  ) {
    lastTime = now;
    slot = phase();
    rerender();
  }
}
setInterval(syncTime, 60000);
document.addEventListener('visibilitychange', syncTime);
render();
if (location.protocol === 'https:' && 'serviceWorker' in navigator)
  navigator.serviceWorker.register('./sw.js').catch(() => toast('Offline mode unavailable.'));
