// The academic calendar as a feed calendar apps subscribe to (webcal://birzeit.me/calendar/birzeit.ics).
// It is built from bzu-course-catalog's calendar.json with the site, and the deploy runs every day, so a
// subscribed calendar follows Ritaj. Every academic year in the file, all-day events, without the dates
// for academic staff. If the file can't be read the build fails, so the live feed is never emptied.
import { createHash } from 'node:crypto';

type Ev = { date: string; end?: string; kind: string; title?: string; ar?: string; term?: string; expected?: boolean };

const SRC = 'https://raw.githubusercontent.com/mabushelbaia/bzu-course-catalog/main/data/calendar.json';

// iCalendar text: escape \ ; , and newlines, and fold lines at 75 bytes (Arabic is 2 bytes a letter)
const text = (s: string) => s.replace(/[\;,]/g, (c) => '\\' + c).replace(/\r?\n/g, '\\n');
function fold(line: string): string {
  const out: string[] = [];
  let cur = '', bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}
const ymd = (iso: string, plus = 0) => {
  const d = new Date(iso + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + plus);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
};

export async function GET() {
  const res = await fetch(SRC);
  if (!res.ok) throw new Error(`calendar.json: ${res.status}`);
  const cal = (await res.json()) as { updated_at: string; years: Record<string, { events: Ev[] }> };
  const stamp = cal.updated_at.replace(/[-:]/g, '').replace(/\.\d+/, '').slice(0, 15) + 'Z';
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ECE Hub//Birzeit academic calendar//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:Birzeit academic calendar', 'X-WR-CALDESC:Holidays\\, deadlines\\, make-up days and exams from Ritaj. birzeit.me/calendar/',
    'X-WR-TIMEZONE:Asia/Hebron', 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H'
  ];
  let n = 0;
  for (const year of Object.keys(cal.years)) {
    for (const e of cal.years[year].events) {
      if (e.kind === 'staff') continue;
      const title = (e.title || e.ar || '').trim();
      if (!title) continue;
      // The same event keeps its UID from day to day, so apps update it in place instead of adding a copy
      const uid = createHash('sha1').update([e.date, e.kind, title, e.term || ''].join('|')).digest('hex').slice(0, 16);
      lines.push(
        'BEGIN:VEVENT', `UID:${uid}@birzeit.me`, `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${ymd(e.date)}`, `DTEND;VALUE=DATE:${ymd(e.end || e.date, 1)}`,
        'SUMMARY:' + text(title + (e.expected ? ' (expected)' : '')),
        ...(e.ar ? ['DESCRIPTION:' + text(e.ar)] : []),
        'CATEGORIES:' + text(e.kind), 'TRANSP:TRANSPARENT', 'END:VEVENT'
      );
      n++;
    }
  }
  if (!n) throw new Error('calendar.json has no events');
  lines.push('END:VCALENDAR');
  return new Response(lines.map(fold).join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
}
