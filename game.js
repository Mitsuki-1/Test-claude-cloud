const KEY = 'clicker-save-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
const s = Object.assign({ score: 0, auto: 0, mult: 0 }, saved);
const $ = id => document.getElementById(id);
const autoPrice = () => Math.floor(15 * 1.15 ** s.auto);
const multPrice = () => Math.floor(50 * 1.6 ** s.mult);
const perClick = () => 1 + s.mult;
const fmt = n => Math.floor(n).toLocaleString('ru-RU');

function render() {
  $('score').textContent = fmt(s.score);
  $('cps').textContent = s.auto;
  $('perClick').textContent = perClick();
  $('autoCount').textContent = s.auto;
  $('multCount').textContent = s.mult;
  $('autoPrice').textContent = fmt(autoPrice());
  $('multPrice').textContent = fmt(multPrice());
  $('buyAuto').disabled = s.score < autoPrice();
  $('buyMult').disabled = s.score < multPrice();
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

$('big').addEventListener('pointerdown', e => {
  s.score += perClick();
  const p = document.createElement('div');
  p.className = 'pop'; p.textContent = '+' + perClick();
  p.style.left = e.clientX - 10 + 'px'; p.style.top = e.clientY - 20 + 'px';
  document.body.appendChild(p); setTimeout(() => p.remove(), 700);
  render();
});
$('buyAuto').onclick = () => { if (s.score >= autoPrice()) { s.score -= autoPrice(); s.auto++; render(); save(); } };
$('buyMult').onclick = () => { if (s.score >= multPrice()) { s.score -= multPrice(); s.mult++; render(); save(); } };
let armed = false;
$('reset').onclick = () => {
  if (!armed) { armed = true; $('reset').textContent = 'Точно? Нажми ещё раз'; setTimeout(() => { armed = false; $('reset').textContent = 'Сбросить прогресс'; }, 3000); return; }
  armed = false; $('reset').textContent = 'Сбросить прогресс';
  s.score = 0; s.auto = 0; s.mult = 0; render(); save();
};

setInterval(() => { s.score += s.auto / 10; render(); }, 100);
setInterval(save, 2000);
window.addEventListener('beforeunload', save);
render();
