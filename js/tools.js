const $ = id => document.getElementById(id);

// Focus timer (uses the clock, so it stays accurate in background tabs)
let left = 1500, timer = null, end;
const show = () => $('time').textContent = `${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;
const stop = () => { clearInterval(timer); timer = null; $('start').textContent = 'Start'; };
$('start').onclick = () => {
  if (timer) return stop();
  if (!left) left = 1500;
  end = Date.now() + left*1000;
  $('start').textContent = 'Pause';
  timer = setInterval(() => { left = Math.max(0, Math.round((end-Date.now())/1000)); show(); if (!left) stop(); }, 250);
};
$('reset').onclick = () => { stop(); left = 1500; show(); };

// Quiz
document.querySelectorAll('.quiz button').forEach(b => b.onclick = () =>
  $('result').textContent = 'ok' in b.dataset ? 'Correct!' : 'Not quite, try again.');

// CGPA calculator with chart
let chart;
const addRow = () => $('rows').insertAdjacentHTML('beforeend',
  '<div class="row"><input class="s" type="number" min="0" max="10" step="0.01" placeholder="SGPA" aria-label="SGPA"><input class="c" type="number" min="1" placeholder="Credits" aria-label="Credits"></div>');
addRow();
$('add').onclick = addRow;
$('calc').onclick = () => {
  const data = [...document.querySelectorAll('.row')].map(r => [r.querySelector('.s'), r.querySelector('.c')]);
  if (data.some(([s,c]) => !s.value || !c.value || !s.checkValidity() || +c.value <= 0))
    return $('cgpa').textContent = 'Fill every row with SGPA 0 to 10 and positive credits.';
  const total = data.reduce((t,[,c]) => t + +c.value, 0);
  const points = data.reduce((t,[s,c]) => t + s.value * c.value, 0);
  $('cgpa').textContent = `CGPA: ${(points/total).toFixed(2)}`;
  if (!window.Chart) return;
  chart?.destroy();
  chart = new Chart($('chart'), {type:'bar', data:{labels:data.map((_,i) => `Sem ${i+1}`), datasets:[{label:'SGPA', data:data.map(([s]) => +s.value)}]}, options:{scales:{y:{min:0,max:10}}}});
};
