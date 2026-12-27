// Shared navbar, dark mode, note search and form validation
const root = document.body.dataset.root;
const links = [['index.html','Home'],['html/about.html','About'],['html/notes.html','Notes'],['html/tools.html','Study tools'],['html/faq.html','FAQ'],['html/contact.html','Contact']];
document.getElementById('nav').innerHTML = '<nav>' + links.map(([u,t]) =>
  `<a href="${root+u}" ${location.pathname.endsWith(u) ? 'aria-current="page"' : ''}>${t}</a>`).join('') +
  '<button id="theme">Dark mode</button></nav>';
document.getElementById('theme').onclick = () => document.body.classList.toggle('dark');

document.getElementById('search')?.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('article').forEach(a => a.hidden = !a.textContent.toLowerCase().includes(q));
});

document.getElementById('form')?.addEventListener('submit', e => {
  e.preventDefault();
  const bad = [...e.target.querySelectorAll('input,textarea')].find(f => !f.checkValidity() || !f.value.trim());
  document.getElementById('status').textContent = bad
    ? `${bad.labels[0].textContent}: ${bad.validationMessage || 'please fill this in'}`
    : 'Your message looks good. Sending is not connected yet.';
  bad?.focus();
});
