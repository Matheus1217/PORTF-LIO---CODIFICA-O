// theme (persistente)
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme') || 'dark';
root.setAttribute('data-theme', saved);
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

// burger
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // fecha menu ao clicar link
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> menu.classList.remove('open')));
}

// ripple pos
document.querySelectorAll('.ripple').forEach(el=>{
  el.addEventListener('pointerdown', e=>{
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', (e.clientX - rect.left) + 'px');
    el.style.setProperty('--y', (e.clientY - rect.top) + 'px');
  });
});

// scroll reveal
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if (en.isIntersecting){ en.target.classList.add('show'); io.unobserve(en.target); }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// modal
const overlay = document.getElementById('modalOverlay');
const closeBtn = document.getElementById('modalClose');
document.querySelectorAll('[data-open-modal]').forEach(btn=>{
  btn.addEventListener('click', ()=> overlay.style.display='flex');
});
closeBtn.addEventListener('click', ()=> overlay.style.display='none');
overlay.addEventListener('click', (e)=> { if(e.target===overlay) overlay.style.display='none'; });

// form masks/validação
const f = document.getElementById('contactForm');
const tel = document.getElementById('telefone');
const msg = document.getElementById('mensagem');
const cnt = document.getElementById('count');
const year = document.getElementById('year');
year.textContent = new Date().getFullYear();

tel.addEventListener('input', e=>{
  let v = e.target.value.replace(/\D/g,'').slice(0,11);
  if (v.length >= 2) v = `(${v.slice(0,2)}) ` + v.slice(2);
  if (v.length >= 10) v = v.slice(0,10) + '-' + v.slice(10);
  e.target.value = v;
});
msg.addEventListener('input', e=>{
  const v = e.target.value.slice(0,300);
  e.target.value = v; cnt.textContent = v.length;
});

f.addEventListener('submit', e=>{
  e.preventDefault();
  const okNome = f.nome.value.trim().length >= 2;
  const okTel = /\(\d{2}\)\s\d{5}-\d{4}/.test(tel.value);
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value);
  const okMsg = f.mensagem.value.trim().length >= 10;

  f.querySelectorAll('.error').forEach(el=>el.style.display='none');
  if(!okNome) f.querySelector('#nome + .error').style.display='block';
  if(!okTel) f.querySelector('#telefone + .error').style.display='block';
  if(!okEmail) f.querySelector('#email + .error').style.display='block';
  if(!okMsg) f.querySelector('#mensagem + .muted + .error').style.display='block';
  if (okNome && okTel && okEmail && okMsg){
    alert('Mensagem enviada! (demo)');
    f.reset(); cnt.textContent = '0';
  }
});

// HEX progress (SVG polygon stroke animation diferente dos outros)
function setupHexProgress(){
  document.querySelectorAll('svg.hex').forEach(svg=>{
    const pct = Math.max(0, Math.min(100, parseInt(svg.dataset.pct,10) || 0));
    // comprimento aproximado do hexágono (6 lados iguais) — definimos dasharray=360 no CSS
    const dash = 360 - (360 * pct / 100);
    svg.querySelector('.hex-progress').style.strokeDashoffset = dash;
    svg.querySelector('.hex-pct').textContent = pct + '%';
  });
}
setupHexProgress();

// tilt leve (só na foto)
document.querySelectorAll('.tilt').forEach(el=>{
  let rAF;
  el.addEventListener('pointermove', e=>{
    const b = el.getBoundingClientRect();
    const rx = ((e.clientY - b.top) / b.height - .5) * 6;
    const ry = ((e.clientX - b.left) / b.width - .5) * -6;
    cancelAnimationFrame(rAF);
    rAF = requestAnimationFrame(()=> el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`);
  });
  el.addEventListener('pointerleave', ()=> el.style.transform='rotateX(0) rotateY(0)');
});
