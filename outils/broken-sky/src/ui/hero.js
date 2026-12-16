// Création du héros : nom, peuple, classe (races.json, classes.json).
import {esc} from './hud.js';

const ICON = {cl_knight: '🛡️', cl_archer: '🏹', cl_mage: '✨', cl_mender: '🕯️', cl_skirmisher: '🗡️'};
const COLOURS = ['#40618e', '#7a3f2f', '#3f6b4a', '#6b3f6b', '#8a7240', '#2f2f3a'];

export function heroScreen(data) {
  return new Promise((done) => {
    const races = data.races.races.filter((r) => r.playable !== false);
    const classes = data.classes.classes;
    const pick = {race: races[0].id, cls: classes[0].id, sex: 'female', colour: COLOURS[0]};
    const box = document.createElement('div');
    box.id = 'heroScreen';
    box.innerHTML = `
      <h1>The Broken Sky</h1><p class="sub">Chapter 1: Dawnglade · make your hero</p>
      <div class="cols">
        <section><h3>People</h3><div class="choices races"></div><p class="about race"></p></section>
        <section><h3>Class</h3><div class="choices classes"></div><p class="about cls"></p></section>
        <section><h3>Name</h3><input id="heroName" maxlength="16" placeholder="Your hero's name" autocomplete="off">
          <h3>Body</h3><div class="choices sex"><button data-v="female" class="on">Woman</button><button data-v="male">Man</button></div>
          <h3>Colour</h3><div class="choices colours">${COLOURS.map((c, i) => `<button data-v="${c}" style="background:${c}" class="${i ? '' : 'on'}"></button>`).join('')}</div>
          <button id="heroGo">Enter Dawnglade</button></section>
      </div>`;
    document.body.appendChild(box);
    const q = (s) => box.querySelector(s);
    const fill = (sel, list, key, label) => {
      const c = q(sel);
      for (const x of list) {
        const b = document.createElement('button');
        b.innerHTML = label(x); b.dataset.v = x.id;
        b.onclick = () => { pick[key] = x.id; show(); };
        c.appendChild(b);
      }
    };
    fill('.races', races, 'race', (r) => esc(r.name));
    fill('.classes', classes, 'cls', (c) => `${ICON[c.id] || ''} ${esc(c.name)}`);
    for (const b of q('.sex').children) b.onclick = () => { pick.sex = b.dataset.v; show(); };
    for (const b of q('.colours').children) b.onclick = () => { pick.colour = b.dataset.v; show(); };
    const show = () => {
      for (const b of q('.races').children) b.classList.toggle('on', b.dataset.v === pick.race);
      for (const b of q('.classes').children) b.classList.toggle('on', b.dataset.v === pick.cls);
      for (const b of q('.sex').children) b.classList.toggle('on', b.dataset.v === pick.sex);
      for (const b of q('.colours').children) b.classList.toggle('on', b.dataset.v === pick.colour);
      const r = data.race[pick.race], c = data.class[pick.cls];
      q('.about.race').innerHTML = `${esc(r.fits || '')}<br><b>${esc(r.trait?.name || '')}</b>: ${esc(r.trait?.does || '')}`;
      q('.about.cls').innerHTML = `<i>${esc(c.role)} · ${esc(c.weapon)}</i><br>${esc(c.description)}`;
    };
    show();
    const names = data.names?.heroes || ['Aster', 'Brannoc', 'Ilse', 'Tamsin', 'Varro', 'Oriel'];
    q('#heroName').value = '';
    q('#heroGo').onclick = () => {
      let name = q('#heroName').value.trim().replace(/[^A-Za-zÀ-ÿ' -]/g, '');
      if (name.length < 2) name = names[(Math.random() * names.length) | 0];
      name = name[0].toUpperCase() + name.slice(1);
      box.remove();
      done({name, ...pick});
    };
  });
}
