
// Mobile nav
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => nav.classList.toggle('open'));
}

// Tabs
document.querySelectorAll('[data-tabs]').forEach(group => {
  group.addEventListener('click', (e) => {
    if (!e.target.matches('.tab')) return;
    const btn = e.target;
    const id = btn.dataset.tab;
    btn.parentElement.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.timeline').forEach(t => t.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
  });
});

// Countdown
function startCountdown(el) {
  const startISO = el.getAttribute('data-start');
  const t0 = new Date(startISO).getTime();
  function tick() {
    const now = Date.now();
    const diff = Math.max(0, t0 - now);
    const dd = Math.floor(diff / (1000*60*60*24));
    const hh = Math.floor((diff / (1000*60*60)) % 24);
    const mm = Math.floor((diff / (1000*60)) % 60);
    const ss = Math.floor((diff / 1000) % 60);
    const pad = (n)=> String(n).padStart(2,'0');
    const set = (id,val)=>{ const el = document.getElementById(id); if(el) el.textContent = pad(val); };
    set('dd', dd); set('hh', hh); set('mm', mm); set('ss', ss);
  }
  tick(); setInterval(tick, 1000);
}
const cd = document.querySelector('.countdown'); if (cd) startCountdown(cd);

// Add to Calendar (ICS)
function makeICS({title, description='', location='', start, end}) {
  function fmt(d) {
    // to UTC-ish naive without tz: YYYYMMDDTHHMMSSZ
    const dt = new Date(d);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth()+1).padStart(2,'0');
    const dd = String(dt.getUTCDate()).padStart(2,'0');
    const hh = String(dt.getUTCHours()).padStart(2,'0');
    const mm = String(dt.getUTCMinutes()).padStart(2,'0');
    const ss = String(dt.getUTCSeconds()).padStart(2,'0');
    return `${y}${m}${dd}T${hh}${mm}${ss}Z`;
  }
  const uid = Math.random().toString(36).slice(2) + '@miningfuture.summit';
  const ics = [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mining Future Summit//EN','BEGIN:VEVENT',
    'UID:'+uid,
    'DTSTAMP:'+fmt(new Date()),
    'DTSTART:'+fmt(start),
    'DTEND:'+fmt(end),
    'SUMMARY:'+title.replace(/\n/g,' '),
    'DESCRIPTION:'+description.replace(/\n/g,' '),
    'LOCATION:'+location.replace(/\n/g,' '),
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
  return new Blob([ics], {type:'text/calendar'});
}
const addBtn = document.getElementById('addToCal');
if (addBtn) {
  addBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    const blob = makeICS({
      title: addBtn.dataset.title || 'Mining Future Summit',
      start: addBtn.dataset.start || '2025-11-14T09:00:00',
      end: addBtn.dataset.end || '2025-11-15T18:00:00',
      location: addBtn.dataset.location || 'Tucson Convention Center, 123 Summit Way, Tucson, AZ'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'mining-future-summit.ics'; a.click();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
  });
}

// Registration form (demo: prints JSON and shows alert). Replace with your endpoint.
const form = document.getElementById('regForm');
if (form) {
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('Registration data:', data);
    alert('Thanks for registering! Check your email for confirmation.');
    form.reset();
  });
}
