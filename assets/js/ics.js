
// Secondary ICS helper for the register page "Add Event (.ics)" button
(function(){
  function fmt(d) {
    const dt = new Date(d);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth()+1).padStart(2,'0');
    const dd = String(dt.getUTCDate()).padStart(2,'0');
    const hh = String(dt.getUTCHours()).padStart(2,'0');
    const mm = String(dt.getUTCMinutes()).padStart(2,'0');
    const ss = String(dt.getUTCSeconds()).padStart(2,'0');
    return `${y}${m}${dd}T${hh}${mm}${ss}Z`;
  }
  function makeICS({title, description='', location='', start, end}) {
    const uid = Math.random().toString(36).slice(2) + '@miningfuture.summit';
    const ics = [
      'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mining Future Summit//EN','BEGIN:VEVENT',
      'UID:'+uid, 'DTSTAMP:'+fmt(new Date()), 'DTSTART:'+fmt(start), 'DTEND:'+fmt(end),
      'SUMMARY:'+title.replace(/\n/g,' '), 'DESCRIPTION:'+description.replace(/\n/g,' '),
      'LOCATION:'+location.replace(/\n/g,' '),
      'END:VEVENT','END:VCALENDAR'
    ].join('\r\n');
    return new Blob([ics], {type:'text/calendar'});
  }
  const btn = document.getElementById('downloadICS');
  if (btn) {
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      const blob = makeICS({
        title: 'Mining Future Summit',
        start: '2025-11-14T09:00:00',
        end: '2025-11-15T18:00:00',
        location: 'Tucson Convention Center, 123 Summit Way, Tucson, AZ'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'mining-future-summit.ics'; a.click();
      setTimeout(()=>URL.revokeObjectURL(url), 1000);
    });
  }
})();
