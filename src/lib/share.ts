// Share pages: /s/course/encs4110/, /s/room/masri207/, /s/instructor/<name>/. A schedule's own link
// (/schedules/?view=room&q=Masri207) is the same page for every choice, so a chat app's preview could only
// say "Weekly schedules". These small pages, built for the semester under way, carry the choice's own title
// and summary for the preview, and send a visitor straight on to the schedule. "Copy link" on the
// schedules page hands them out for the semester under way: every room, and the department's courses and
// instructors. The schedules page's script makes the same slugs; keep the two in step.

const DATA = 'https://raw.githubusercontent.com/mabushelbaia/bzu-course-catalog/main/data/';
export const ECE_PREFIXES = ['ENCS', 'ENEE', 'MSCE'];
const DAY_ORDER = ['S', 'U', 'M', 'T', 'W', 'R'];
const DAY_NAME: Record<string, string> = { S: 'Sat', U: 'Sun', M: 'Mon', T: 'Tue', W: 'Wed', R: 'Thu' };

export const slug = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export type View = 'course' | 'room' | 'instructor';
export interface Share { view: View; slug: string; q: string; title: string; description: string }

type Meeting = { day: string; start?: string; end?: string; room?: string };
type Section = { type: string; number: string; instructor?: string; instructors?: string[]; meetings: Meeting[] };
type Course = { code: string; prefix: string; name: string; sections: Section[] };
type Row = { code: string; sec: string; insts: string[]; day: string; start: string; end: string; room: string };

const people = (s: Section) => (s.instructors ?? String(s.instructor || '').split(/\s*,\s*/)).filter((x) => x && x !== 'TBA');
const titleCase = (s: string) => s.toLowerCase().replace(/(^|[\s(\-/])([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/\b(And|Of|In|For|To|The|With)\b/g, (w) => w.toLowerCase()).replace(/^./, (c) => c.toUpperCase()).replace(/\bIi\b/g, 'II').replace(/\bIii\b/g, 'III');
const list = (xs: string[], max = 3) => xs.length <= max ? xs.join(', ') : xs.slice(0, max).join(', ') + ' and ' + (xs.length - max) + ' more';
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : /s$/.test(w) ? 'es' : 's'}`;

// "Sun, Tue, Thu, 08:00–12:50"
function when(rows: Row[]): string {
  const days = DAY_ORDER.filter((d) => rows.some((r) => r.day === d)).map((d) => DAY_NAME[d]);
  const from = rows.map((r) => r.start).sort()[0], to = rows.map((r) => r.end).sort().reverse()[0];
  return `${days.join(', ')}, ${from}–${to}`;
}

export async function shares(): Promise<Share[]> {
  try {
    const idx = await (await fetch(DATA + 'index.json')).json();
    const term: string = idx.current?.term;
    if (!term) return [];
    const d = await (await fetch(DATA + term + '.json')).json();
    const sem: string = d.name;
    const rows: Row[] = [], names: Record<string, string> = {};
    (d.courses as Course[]).forEach((c) => {
      names[c.code] = titleCase(c.name);
      c.sections.forEach((s) => s.meetings.forEach((m) => {
        if (m.start && m.end && DAY_NAME[m.day]) rows.push({ code: c.code, sec: s.number, insts: people(s), day: m.day, start: m.start, end: m.end, room: m.room || 'TBA' });
      }));
    });
    const ece = (code: string) => ECE_PREFIXES.includes(code.slice(0, 4));
    const out: Share[] = [];
    const uniq = (xs: string[]) => [...new Set(xs)].sort((a, b) => a.localeCompare(b));

    uniq(rows.filter((r) => ece(r.code)).map((r) => r.code)).forEach((code) => {
      const mine = rows.filter((r) => r.code === code);
      const secs = new Set(mine.map((r) => r.sec)).size, rooms = uniq(mine.map((r) => r.room).filter((x) => x !== 'TBA'));
      const insts = uniq(mine.flatMap((r) => r.insts));
      out.push({ view: 'course', slug: slug(code), q: code, title: `${code} ${names[code]}: weekly schedule`,
        description: `${sem}: ${plural(secs, 'section')}${insts.length ? ` with ${list(insts.map(short), 2)}` : ''}, ${when(mine)}${rooms.length ? `, in ${list(rooms)}` : ''}.` });
    });
    uniq(rows.map((r) => r.room).filter((x) => x !== 'TBA')).forEach((room) => {
      const mine = rows.filter((r) => r.room === room);
      out.push({ view: 'room', slug: slug(room), q: room, title: `Room ${room}: weekly schedule`,
        description: `${sem}: ${plural(mine.length, 'class')} a week, ${when(mine)}. Courses: ${list(uniq(mine.map((r) => r.code)), 4)}.` });
    });
    uniq(rows.filter((r) => ece(r.code)).flatMap((r) => r.insts)).forEach((who) => {
      const mine = rows.filter((r) => r.insts.includes(who));
      out.push({ view: 'instructor', slug: slug(who), q: who, title: `${who}: weekly schedule`,
        description: `${sem}: teaches ${list(uniq(mine.map((r) => r.code)), 4)}, ${plural(mine.length, 'class')} a week, ${when(mine)}.` });
    });
    // Two names that make the same slug would share a page: leave both out (Copy link then gives the long link)
    const seen: Record<string, number> = {};
    out.forEach((x) => { seen[x.view + '/' + x.slug] = (seen[x.view + '/' + x.slug] || 0) + 1; });
    return out.filter((x) => x.slug && seen[x.view + '/' + x.slug] === 1);
  } catch (e) {
    console.warn('share pages: the course catalog could not be read, building none', e);
    return [];
  }
}

function short(n: string) { const p = n.split(' '); return p.length > 2 ? p[0] + ' ' + p[p.length - 1] : n; }
