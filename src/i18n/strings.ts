// Every line of the site in English and Arabic, side by side: [English, Arabic].
// Course names, instructors, rooms and other data from bzu-course-catalog stay as Ritaj spells them.
//
// Plurals are objects of forms; {n} is the number. Arabic has six:
//   zero (0), one (1), two (2), few (3–10), many (11–99), other (100, 101, …)
// Words in {braces} are filled in by the page. Lines with HTML keep their tags in both languages.
// `js` groups are sent to the browser for the page's script; the rest is used when the page is built.

const n = {
  course: [{ one: '{n} course', other: '{n} courses' }, { zero: 'لا مساقات', one: 'مساق واحد', two: 'مساقان', few: '{n} مساقات', many: '{n} مساقًا', other: '{n} مساق' }],
  section: [{ one: '{n} section', other: '{n} sections' }, { zero: 'لا شعب', one: 'شعبة واحدة', two: 'شعبتان', few: '{n} شعب', many: '{n} شعبة', other: '{n} شعبة' }],
  instructor: [{ one: '{n} instructor', other: '{n} instructors' }, { zero: 'لا مدرّسين', one: 'مدرّس واحد', two: 'مدرّسان', few: '{n} مدرّسين', many: '{n} مدرّسًا', other: '{n} مدرّس' }],
  room: [{ one: '{n} room', other: '{n} rooms' }, { zero: 'لا قاعات', one: 'قاعة واحدة', two: 'قاعتان', few: '{n} قاعات', many: '{n} قاعة', other: '{n} قاعة' }],
  class: [{ one: '{n} class', other: '{n} classes' }, { zero: 'لا محاضرات', one: 'محاضرة واحدة', two: 'محاضرتان', few: '{n} محاضرات', many: '{n} محاضرة', other: '{n} محاضرة' }],
  day: [{ one: '{n} day', other: '{n} days' }, { zero: 'لا أيام', one: 'يوم واحد', two: 'يومان', few: '{n} أيام', many: '{n} يومًا', other: '{n} يوم' }],
  week: [{ one: '{n} week', other: '{n} weeks' }, { zero: 'لا أسابيع', one: 'أسبوع واحد', two: 'أسبوعان', few: '{n} أسابيع', many: '{n} أسبوعًا', other: '{n} أسبوع' }],
  date: [{ one: '{n} date', other: '{n} dates' }, { zero: 'لا مواعيد', one: 'موعد واحد', two: 'موعدان', few: '{n} مواعيد', many: '{n} موعدًا', other: '{n} موعد' }],
  lab: [{ one: '{n} lab', other: '{n} labs' }, { zero: 'لا مختبرات', one: 'مختبر واحد', two: 'مختبران', few: '{n} مختبرات', many: '{n} مختبرًا', other: '{n} مختبر' }],
  student: [{ one: '{n} student', other: '{n} students' }, { zero: 'لا طلبة', one: 'طالب واحد', two: 'طالبان', few: '{n} طلاب', many: '{n} طالبًا', other: '{n} طالب' }],
  view: [{ one: '{n} page view', other: '{n} page views' }, { zero: 'لا مشاهدات', one: 'مشاهدة واحدة', two: 'مشاهدتان', few: '{n} مشاهدات', many: '{n} مشاهدة', other: '{n} مشاهدة' }]
} as const;

export const site = {
  brandSub: ['Birzeit University', 'جامعة بيرزيت'],
  nav: {
    labs: ['Labs', 'المختبرات'],
    schedules: ['Schedules', 'الجداول'],
    timetable: ['Timetable', 'جدول التسجيل'],
    calendar: ['Calendar', 'التقويم'],
    stats: ['Insights', 'إحصاءات']
  },
  navLabel: ['Primary', 'القائمة الرئيسية'],
  theme: ['Dark theme', 'الوضع الداكن'],
  themeTitle: ['Toggle dark theme', 'تبديل الوضع الداكن'],
  // The switch names the other language, in that language
  other: ['العربية', 'English'],
  otherShort: ['ع', 'EN'],
  otherLabel: ['اعرض الصفحة بالعربية', 'Read this page in English'],
  dept: ['Electrical &amp; Computer Engineering, Birzeit University', 'دائرة الهندسة الكهربائية وهندسة الحاسوب، جامعة بيرزيت'],
  developedBy: ['Developed by', 'تطوير'],
  updated: ['Updated', 'آخر تحديث'],
  catalogLink: ['Data: bzu-course-catalog', 'البيانات: bzu-course-catalog'],
  ogLocale: ['en_US', 'ar_PS']
} as const;

// Shared by every page's script
export const common = {
  // Birzeit's week, Saturday first: day codes S U M T W R F as Ritaj writes them
  days: [
    { S: 'Sat', U: 'Sun', M: 'Mon', T: 'Tue', W: 'Wed', R: 'Thu', F: 'Fri' },
    { S: 'السبت', U: 'الأحد', M: 'الاثنين', T: 'الثلاثاء', W: 'الأربعاء', R: 'الخميس', F: 'الجمعة' }
  ],
  // The same week by JavaScript's numbering (0 is Sunday), for the analytics charts
  jsDays: [['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']],
  ...n,
  copyLink: ['Copy link', 'نسخ الرابط'],
  copied: ['Copied', 'تم النسخ'],
  copyFromBar: ['Copy it from the address bar', 'انسخه من شريط العنوان'],
  sec: ['Sec {n}', 'شعبة {n}'],
  checked: ['Checked {date} from Ritaj', 'آخر تحديث من ريتاج {date}'],
  lastChange: ['last change {date}', 'آخر تغيير {date}'],
  // ⌘K search (src/components/Jump.astro)
  jump: {
    search: ['Search', 'بحث'],
    label: ['Jump to a page, lab, course, instructor or room', 'ابحث عن صفحة، مختبر، مساق، مدرّس أو قاعة'],
    placeholder: ['Course, instructor, room or lab', 'مساق، مدرّس، قاعة أو مختبر'],
    results: ['Results', 'النتائج'],
    move: ['move', 'تنقّل'],
    open: ['open', 'فتح'],
    addCourse: ['add a course to your schedule', 'أضف المساق إلى جدولك'],
    loading: ['Loading the catalog…', 'جارٍ التحميل…'],
    failed: ['Courses, instructors and rooms could not load', 'تعذّر تحميل المساقات والمدرّسين والقاعات'],
    recent: ['Recent', 'فتحتها مؤخرًا'],
    goTo: ['Go to', 'انتقل إلى'],
    nothing: ['Nothing matches “{q}”', 'لا نتائج لـ «{q}»'],
    goPage: ['Go', 'انتقال'],
    goSchedule: ['Schedule', 'الجدول'],
    goOpen: ['Open', 'فتح'],
    kind: [
      { Page: 'Page', Lab: 'Lab', Course: 'Course', Instructor: 'Instructor', Room: 'Room' },
      { Page: 'صفحة', Lab: 'مختبر', Course: 'مساق', Instructor: 'مدرّس', Room: 'قاعة' }
    ],
    more: ['{list} and {n} more', '{list} و{n} غيرها'],
    classesWeek: [{ one: '{n} class a week', other: '{n} classes a week' }, { one: 'محاضرة واحدة أسبوعيًا', two: 'محاضرتان أسبوعيًا', few: '{n} محاضرات أسبوعيًا', many: '{n} محاضرة أسبوعيًا', other: '{n} محاضرة أسبوعيًا' }],
    pages: [
      [['Home', 'ECE Hub'], ['All labs', 'Every lab manual, with filters'], ['Weekly schedules', 'الجداول'], ['Timetable builder', 'جدول التسجيل'], ['Academic calendar', 'Holidays, deadlines, make-up days and exams'], ['Insights', 'How the lab sites are used']],
      [['الرئيسية', 'ECE Hub'], ['كل المختبرات', 'كل أدلة المختبرات في مكان واحد'], ['الجداول', 'جدول أي مدرّس أو مساق أو قاعة'], ['جدول التسجيل', 'كل الجداول الممكنة بلا تعارض'], ['التقويم الأكاديمي', 'العطل والمواعيد المهمة والتعويض والامتحانات'], ['إحصاءات', 'استخدام مواقع المختبرات بالأرقام']]
    ]
  },
  // Analytics charts (public/assets/widgets.js)
  w: {
    studentsViews: ['{date}: {s} visitors, {v} page views', '{date}: {s} زائر، {v} مشاهدة'],
    dailyLabel: ['Visitors per day from {a} to {b}; the busiest day was {peak} with {n} visitors.', 'عدد الزوار كل يوم من {a} إلى {b}؛ أعلى يوم {peak} بـ{n} زائر.'],
    peak: ['peak {n} · {date}', 'الأعلى {n} · {date}'],
    heatLabel: ['Experiment page views by weekday and hour; busiest {day} at {h}:00.', 'مشاهدات صفحات التجارب حسب اليوم والساعة؛ أكثر وقت {day} الساعة {h}:00.'],
    cellViews: ['{day} {h}:00 · {n} page views', '{day} {h}:00 · {n} مشاهدة'],
    byDayLabel: ['Experiment page views by weekday', 'مشاهدات صفحات التجارب حسب اليوم'],
    devices: [{ desktop: 'Desktop', mobile: 'Mobile', tablet: 'Tablet' }, { desktop: 'كمبيوتر', mobile: 'موبايل', tablet: 'تابلت' }],
    exp: ['Exp {n}', 'تجربة {n}'],
    students: ['{n} students', '{n} طالب'],
    teachingStarts: ['{date} teaching starts', 'بداية التدريس {date}'],
    exams: ['{a}–{b} exams', 'الامتحانات {a}–{b}'],
    startsIn: ['Teaching starts in {days}', 'يبدأ الفصل بعد {days}'],
    weeksLeft: ['{weeks} of teaching left', 'بقي {weeks} على نهاية التدريس'],
    lastWeek: ['Last week of teaching', 'آخر أسبوع تدريس'],
    toExams: ['{days} to exams', 'بقي {days} على الامتحانات'],
    examsUntil: ['Exams until {date}', 'الامتحانات حتى {date}'],
    daysLeft: ['{days} left', 'بقي {days}'],
    lastDay: ['last day', 'اليوم الأخير']
  },
  // The saved image of a week (public/assets/export.js)
  img: {
    timetable: ['Timetable', 'الجدول'],
    week: ['Week', 'الأسبوع']
  }
} as const;

export const home = {
  title: ['ECE Hub: labs, schedules and the calendar for Birzeit ECE', 'ECE Hub: المختبرات والجداول والتقويم لطلبة ECE في بيرزيت'],
  description: ['Lab manuals, room and course schedules, a timetable builder and the academic calendar for the Department of Electrical and Computer Engineering at Birzeit University.', 'أدلة المختبرات وجداول المساقات والقاعات وجدول التسجيل والتقويم الأكاديمي لدائرة الهندسة الكهربائية وهندسة الحاسوب في جامعة بيرزيت.'],
  ogImageAlt: ['ECE Hub, Birzeit University: lab manuals and schedules for ECE students.', 'ECE Hub، جامعة بيرزيت: أدلة المختبرات والجداول لطلبة الهندسة الكهربائية وهندسة الحاسوب.'],
  skip: ['Skip to the labs and schedules', 'انتقل إلى المختبرات والجداول'],
  h1: ['Everything ECE, one search away.', 'كل ما تحتاجه في ECE، ببحث واحد.'],
  sub: ['Lab manuals, room schedules and the academic calendar for Birzeit ECE.', 'أدلة المختبرات وجداول القاعات والتقويم الأكاديمي لطلبة ECE في بيرزيت.'],
  findLong: ['Search a lab, course, room or instructor', 'ابحث عن مختبر أو مساق أو قاعة أو مدرّس'],
  findShort: ['Labs, courses, rooms, people', 'مختبرات، مساقات، قاعات، مدرّسون'],
  tryWord: ['Try', 'جرّب'],
  orWord: ['or', 'أو'],
  continueTag: ['Continue', 'أكمل'],
  startLabel: ['Labs and schedules', 'المختبرات والجداول'],
  labsH: ['Labs', 'المختبرات'],
  weekH: ['Your week', 'أسبوعك'],
  experiments: [{ one: '{n} experiment', other: '{n} experiments' }, { one: 'تجربة واحدة', two: 'تجربتان', few: '{n} تجارب', many: '{n} تجربة', other: '{n} تجربة' }],
  start: ['Start', 'ابدأ'],
  tools: {
    schedules: [['Weekly schedules', 'Any course, room or instructor, and what runs there now.'], ['الجداول الأسبوعية', 'أي مساق أو قاعة أو مدرّس، وما يجري فيها الآن.']],
    timetable: [['Timetable builder', 'Fit next semester’s courses into a week with no overlaps.'], ['جدول التسجيل', 'رتّب مساقات الفصل القادم في أسبوع بلا تعارض.']],
    calendar: [['Academic calendar', 'Holidays, deadlines and exams, from Ritaj.'], ['التقويم الأكاديمي', 'العطل والمواعيد النهائية والامتحانات، من ريتاج.']]
  },
  everyH: ['In every lab site.', 'في كل موقع مختبر.'],
  // [title, one line] per feature, in the order of the icons in index.astro
  features: [
    [
      ['Board pinout', 'Opens over any page, so the datasheet stays closed.'],
      ['Register cards', 'Tap a register in the code for its bits and datasheet page.'],
      ['Pre-lab quiz', 'A few questions before each experiment, each with its why.'],
      ['Picks up where you left off', 'The lab and this page offer the experiment you were reading.'],
      ['Works offline', 'Install a lab once and it opens without internet.'],
      ['Code that pastes clean', 'No page numbers, broken quotes or wrapped lines.'],
      ['A setup guide per lab', 'Boards, tools and drivers, step by step.'],
      ['Fixed within a minute', 'A correction is live about a minute after it is pushed.']
    ],
    [
      ['مخطط أطراف اللوحة', 'يفتح فوق أي صفحة، فلا حاجة لفتح الداتاشيت.'],
      ['بطاقات المسجّلات', 'انقر على أي مسجّل في الكود لترى حقوله وصفحته في الداتاشيت.'],
      ['اختبار قبل المختبر', 'أسئلة قليلة قبل كل تجربة، مع شرح كل إجابة.'],
      ['يتذكر مكانك', 'الموقع وهذه الصفحة يعيدانك إلى آخر تجربة كنت تقرؤها.'],
      ['يعمل بدون إنترنت', 'ثبّت المختبر مرة واحدة ويفتح بدون إنترنت.'],
      ['كود يُنسخ كما هو', 'بدون أرقام صفحات أو علامات اقتباس معطوبة أو أسطر مكسورة.'],
      ['دليل إعداد لكل مختبر', 'اللوحات والأدوات والتعريفات، خطوة بخطوة.'],
      ['التصحيح خلال دقيقة', 'يظهر أي تصحيح على الموقع بعد دقيقة تقريبًا من رفعه.']
    ]
  ],
  closeH: ['Teaching a lab? Bring your manual.', 'تدرّس مختبرًا؟ أضف دليلك.'],
  closeP: ['Every manual here is open source and starts from the same template.', 'كل الأدلة هنا مفتوحة المصدر وتبدأ من القالب نفسه.'],
  template: ['Use the lab template', 'استخدم قالب المختبر'],
  howTo: ['How to contribute', 'كيف تساهم'],
  yourTimetable: ['Your timetable', 'جدولك'],
  allInsights: ['All insights', 'كل الإحصاءات'],
  semesterH: ['This semester.', 'هذا الفصل.'],
  countdownH: ['Countdown', 'العد التنازلي'],
  libraryH: ['The library', 'المكتبة'],
  insightsH: ['Insights', 'الإحصاءات'],
  beforeThen: ['Before then', 'قبل ذلك'],
  calendarLink: ['Academic calendar', 'التقويم الأكاديمي'],
  allLabs: ['All labs', 'كل المختبرات'],
  studentsTerm: ['visitors to the lab sites this semester', 'زائرًا لمواقع المختبرات هذا الفصل'],
  todayLabel: ['Your classes', 'محاضراتك'],
  report: ['Report a mistake', 'أبلغ عن خطأ'],
  contribute: ['Contribute', 'ساهم'],
  js: {
    continueExp: ['Continue Exp {n}', 'أكمل التجربة {n}'],
    continueLabel: ['Continue {code}: {title}', 'أكمل {code}: {title}'],
    lastExp: ['your last experiment', 'آخر تجربة فتحتها'],
    resumeText: ['{code}, Exp {n}: {title}', '{code}، التجربة {n}: {title}'],
    resumeTextShort: ['{code}, Exp {n}', '{code}، التجربة {n}'],
    now: ['Now', 'الآن'],
    nextDate: ['{when}: {title}', '{when}: {title}'],
    today: ['Today', 'اليوم'],
    tomorrow: ['Tomorrow', 'غدًا'],
    nowTag: ['Now', 'الآن'],
    inMin: [{ one: 'In {n} min', other: 'In {n} min' }, { other: 'بعد {n} دقيقة' }],
    inHour: ['In {h} h {n} min', 'بعد {h} س {n} د'],
    inHourExact: ['In {h} h', 'بعد {h} س'],
    types: { Lecture: ['Lecture', 'محاضرة'], Lab: ['Lab', 'مختبر'], Discussion: ['Discussion', 'نقاش'] },
    daysUntil: [{ one: 'day until', other: 'days until' }, { one: 'يوم حتى', two: 'يومان حتى', few: 'أيام حتى', many: 'يومًا حتى', other: 'يوم حتى' }],
    inDays: [{ one: 'in {n} day', other: 'in {n} days' }, { one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يومًا', other: 'بعد {n} يوم' }],
    manuals: [{ one: 'lab manual', other: 'lab manuals' }, { one: 'دليل مختبر', two: 'دليلا مختبر', few: 'أدلة مختبرات', many: 'دليل مختبر', other: 'دليل مختبر' }],
    experimentsN: [{ one: 'experiment', other: 'experiments' }, { one: 'تجربة', two: 'تجربتان', few: 'تجارب', many: 'تجربة', other: 'تجربة' }],
    listings: [{ one: 'code listing to copy', other: 'code listings to copy' }, { one: 'مقطع كود للنسخ', two: 'مقطعا كود للنسخ', few: 'مقاطع كود للنسخ', many: 'مقطع كود للنسخ', other: 'مقطع كود للنسخ' }],
    pagesOpened: ['{n} experiment pages opened', '{n} صفحة تجربة فُتحت']
  }
} as const;

// The 404 page (404.html, which GitHub Pages serves for any address it doesn't have)
export const notFound = {
  title: ['Page not found · ECE Hub', 'الصفحة غير موجودة · ECE Hub'],
  description: ['This address isn’t on ECE Hub.', 'هذا العنوان غير موجود على ECE Hub.'],
  h1: ['This page isn’t here.', 'هذه الصفحة غير موجودة.'],
  sub: ['The link may be old or mistyped. Search for what you wanted, or open a lab.', 'ربما الرابط قديم أو فيه خطأ. ابحث عمّا تريد، أو افتح مختبرًا.'],
  find: ['Search a lab, course, room or instructor', 'ابحث عن مختبر أو مساق أو قاعة أو مدرّس'],
  findFor: ['Search for “{q}”', 'ابحث عن «{q}»'],
  labsH: ['Labs', 'المختبرات'],
  home: ['Go to the home page', 'إلى الصفحة الرئيسية']
} as const;

export const schedules = {
  title: ['Weekly schedules · ECE Hub', 'الجداول · ECE Hub'],
  description: ['Weekly schedules for every department at Birzeit University: browse by instructor, course or room, filtered by faculty and department. Updated daily from Ritaj.', 'جداول جامعة بيرزيت حسب المدرّس أو المساق أو القاعة، من ريتاج.'],
  ogDescription: ['Browse Birzeit University schedules by department, instructor, course or room. Updated daily from Ritaj.', 'جداول جامعة بيرزيت حسب المدرّس أو المساق أو القاعة، من ريتاج.'],
  skip: ['Skip to the schedule', 'انتقل إلى الجدول'],
  h1: ['Weekly schedules', 'الجداول'],
  lede: ['The teaching week of any instructor, course or room at Birzeit University, read from Ritaj every day. Planning your semester? <a href="/timetable/">Build your timetable</a>.', 'جدول أي مدرّس أو مساق أو قاعة، من ريتاج.'],
  browseBy: ['Browse by', 'اعرض حسب'],
  views: { instructor: ['Instructors', 'المدرّسون'], course: ['Courses', 'المساقات'], room: ['Rooms', 'القاعات'] },
  semester: ['Semester', 'الفصل'],
  department: ['Department', 'الدائرة'],
  loading: ['Loading…', 'جارٍ التحميل…'],
  shareTitle: ['A link that opens this week', 'رابط يفتح هذا الأسبوع'],
  png: ['Save image', 'حفظ كصورة'],
  pngTitle: ['An image of this week and its sections', 'صورة للجدول مع الشعب'],
  print: ['Print', 'طباعة'],
  schedule: ['Schedule', 'الجدول'],
  loadingSchedule: ['Loading the schedule…', 'جارٍ تحميل الجدول…'],
  day: ['Day', 'اليوم'],
  js: {
    noun: [
      { instructor: ['instructor', 'instructors'], course: ['course', 'courses'], room: ['room', 'rooms'] },
      { instructor: ['المدرّس', 'المدرّسين'], course: ['المساق', 'المساقات'], room: ['القاعة', 'القاعات'] }
    ],
    viewTitle: [{ instructor: 'Instructor', course: 'Course', room: 'Room' }, { instructor: 'المدرّس', course: 'المساق', room: 'القاعة' }],
    count: [{ instructor: n.instructor[0], course: n.course[0], room: n.room[0] }, { instructor: n.instructor[1], course: n.course[1], room: n.room[1] }],
    other: ['Other', 'أخرى'],
    otherRooms: ['Rooms not on the list', 'قاعات ليست في القائمة'],
    noMatch: ['No {what} match “{q}”', 'لا نتائج تطابق «{q}»'],
    loadFail: ['Couldn’t load the schedule. Check your connection and reload.', 'تعذّر تحميل الجدول. تحقّق من اتصالك وأعد تحميل الصفحة.'],
    allDepts: ['All departments', 'كل الدوائر'],
    allOf: ['All of {name}', 'كل {name}'],
    university: ['University', 'الجامعة'],
    notUnder: ['Courses not under a department', 'مساقات لا تتبع دائرة'],
    prefixes: [{ one: '{n} prefix', other: '{n} prefixes' }, { one: 'بادئة واحدة', two: 'بادئتان', few: '{n} بادئات', many: '{n} بادئة', other: '{n} بادئة' }],
    facts: [{ courses: 'courses', instructors: 'instructors', rooms: 'rooms on campus' }, { courses: 'المساقات', instructors: 'المدرّسون', rooms: 'القاعات' }],
    cols: [
      { code: 'Course', name: 'Title', sec: 'Section', days: 'Days', time: 'Time', enr: 'Enrolled', instructor: 'Instructor', room: 'Room', instRoom: 'Instructor · Room' },
      { code: 'المساق', name: 'اسم المساق', sec: 'الشعبة', days: 'الأيام', time: 'الوقت', enr: 'المسجّلون', instructor: 'المدرّس', room: 'القاعة', instRoom: 'المدرّس · القاعة' }
    ],
    nothingTerm: ['Nothing this semester', 'لا شيء هذا الفصل'],
    noClassesDept: ['No classes for this department this semester.', 'لا محاضرات لهذه الدائرة هذا الفصل.'],
    searchWhat: ['Search {what}', 'ابحث في {what}'],
    hint: [{ instructor: 'Search by name', course: 'Search by code or title', room: 'Search by room or building' }, { instructor: 'ابحث بالاسم', course: 'ابحث بالرمز أو العنوان', room: 'ابحث بالقاعة أو المبنى' }],
    noClassesDay: ['No classes on this day.', 'لا محاضرات في هذا اليوم.'],
    meetings: [{ one: '{n} meeting a week', other: '{n} meetings a week' }, { zero: 'لا محاضرات', one: 'محاضرة واحدة أسبوعيًا', two: 'محاضرتان أسبوعيًا', few: '{n} محاضرات أسبوعيًا', many: '{n} محاضرة أسبوعيًا', other: '{n} محاضرة أسبوعيًا' }],
    classesStart: ['Classes start {date}', 'تبدأ المحاضرات {date}'],
    teachingEnded: ['Teaching ended {date}', 'انتهى التدريس {date}'],
    examsUntil: ['exams run until {date}', 'الامتحانات حتى {date}'],
    today: ['today', 'اليوم'],
    tomorrow: ['tomorrow', 'غدًا'],
    inTime: ['(in {t})', '(بعد {t})'],
    min: ['{n} min', '{n} د'],
    hours: ['{n} h', '{n} س'],
    inUse: ['In use now', 'مشغولة الآن'],
    teachingNow: ['Teaching now', 'يدرّس الآن'],
    until: ['until {t}', 'حتى {t}'],
    thenFree: ['then free {a}–{b}', 'ثم فارغة {a}–{b}'],
    thenAt: ['then {code} at {t}', 'ثم {code} الساعة {t}'],
    thenFreeDay: ['then free for the rest of the day', 'ثم فارغة بقية اليوم'],
    next: ['next', 'التالي'],
    freeNow: ['Free now', 'فارغة الآن'],
    restOfDay: ['for the rest of the day', 'بقية اليوم'],
    notTeaching: ['Not teaching now', 'لا يدرّس الآن'],
    now: ['Now', 'الآن']
  }
} as const;

export const timetable = {
  title: ['Timetable builder · ECE Hub', 'جدول التسجيل · ECE Hub'],
  description: ['Pick your Birzeit University courses and get every timetable with no overlapping classes: filter by start and end time and days off, then add it to your calendar. Updated daily from Ritaj.', 'أضف مساقاتك واعرض كل الجداول الممكنة بلا تعارض، من ريتاج.'],
  ogDescription: ['Pick your courses and get every timetable with no overlapping classes for the semester at Birzeit University.', 'أضف مساقاتك واعرض كل الجداول الممكنة بلا تعارض.'],
  skip: ['Skip to the timetable', 'انتقل إلى الجدول'],
  h1: ['Timetable builder', 'جدول التسجيل'],
  lede: ['Add the courses you plan to take and get every combination of sections with no overlapping classes, best first. To look up one instructor, course or room, use the <a href="/schedules/">weekly schedules</a>.', 'أضف مساقاتك واعرض كل الجداول الممكنة بلا تعارض.'],
  semester: ['Semester', 'الفصل'],
  start: ['Add the courses you plan to take', 'أضف مساقاتك'],
  addCourse: ['Add a course', 'أضف مساقًا'],
  placeholder: ['Course code or name, like ENCS4110', 'رمز المساق أو اسمه، مثل ENCS4110'],
  matching: ['Matching courses', 'المساقات المطابقة'],
  yourCourses: ['Your courses', 'مساقاتك'],
  loadingCourses: ['Loading the courses…', 'جارٍ تحميل المساقات…'],
  filters: ['Filters', 'الفلاتر'],
  reset: ['reset', 'مسح'],
  after: ['No classes before', 'لا محاضرات قبل'],
  before: ['No classes after', 'لا محاضرات بعد'],
  daysFree: ['Days I want free', 'أيام بدون دوام'],
  showFirst: ['Show first', 'الترتيب'],
  sort: { days: ['Fewest days on campus', 'أقل أيام دوام'], gaps: ['Shortest gaps between classes', 'أقل فراغات بين المحاضرات'], late: ['Latest start', 'بداية متأخرة'], early: ['Earliest finish', 'نهاية مبكرة'] },
  prevLabel: ['Previous timetable', 'الجدول السابق'],
  prev: ['Prev', 'السابق'],
  nextLabel: ['Next timetable', 'الجدول التالي'],
  next: ['Next', 'التالي'],
  ics: ['Add to calendar', 'أضف إلى التقويم'],
  png: ['Save image', 'حفظ كصورة'],
  pngTitle: ['An image of this week and its sections', 'صورة للجدول مع الشعب'],
  print: ['Print', 'طباعة'],
  pin: ['Pin to home', 'ثبّت في الرئيسية'],
  pinTitle: ['Show this timetable’s classes on the home page', 'اعرض محاضرات هذا الجدول في الصفحة الرئيسية'],
  timetable: ['Timetable', 'الجدول'],
  loadingSchedule: ['Loading the schedule…', 'جارٍ تحميل الجدول…'],
  day: ['Day', 'اليوم'],
  cols: [['Course', 'Title', 'Section', 'Days', 'Time', 'Room', 'Instructor'], ['المساق', 'العنوان', 'الشعبة', 'الأيام', 'الوقت', 'القاعة', 'المدرّس']],
  js: {
    pin: ['Pin to home', 'ثبّت في الرئيسية'],
    pinned: ['Pinned to home', 'مثبّت في الرئيسية'],
    noFixedTime: ['No fixed time', 'بلا وقت محدد'],
    facts: [{ courses: 'courses', sections: 'sections' }, { courses: 'المساقات', sections: 'الشعب' }],
    checkedNote: ['Checked {date} from Ritaj. Sections and rooms can change until registration closes, so confirm on Ritaj before you register.', 'من ريتاج، {date}. تأكد من ريتاج قبل التسجيل.'],
    loadCourses: ['Couldn’t load the courses. Check your connection and reload.', 'تعذّر تحميل المساقات. تحقّق من اتصالك وأعد تحميل الصفحة.'],
    loadSchedule: ['Couldn’t load the schedule. Check your connection and reload.', 'تعذّر تحميل الجدول. تحقّق من اتصالك وأعد تحميل الصفحة.'],
    anyTime: ['Any time', 'أي وقت'],
    noSectionFits: ['No section of {list} fits your filters. Loosen a filter or switch a section back on.', 'لا شعبة من {list} تناسب الفلاتر.'],
    and: [' and ', ' و'],
    listSep: [', ', '، '],
    pairsOverlap: ['{pairs} overlap in every section that fits your filters. Drop one, loosen a filter or switch a section back on.', '{pairs} تتعارض. احذف أحدها أو خفّف الفلاتر.'],
    cantFit: ['These courses can’t all fit in one week without overlapping. Drop a course, loosen a filter or switch a section back on.', 'لا يوجد جدول بلا تعارض. احذف مساقًا أو خفّف الفلاتر.'],
    noCourses: ['No courses yet. Start with step 1 above: type a course code or part of its name.', 'لا مساقات. اكتب رمز مساق في الأعلى.'],
    enrolled: ['{n} enrolled', '{n} مسجّل'],
    on: ['{a} of {b} on', '{a} من {b} مفعّلة'],
    remove: ['Remove {code}', 'احذف {code}'],
    noneFits: ['No timetable fits', 'لا يوجد جدول مناسب'],
    addToStart: ['Add a course to start', 'أضف مساقًا للبدء'],
    appearsHere: ['Your week appears here once you add a course. Add them all and step through the options with Prev and Next, or the ← → keys.', 'أضف مساقًا لعرض الجدول.'],
    appearsShort: ['Your week appears here once you add a course.', 'أضف مساقًا لعرض الجدول.'],
    count: ['Timetable <b>{a}</b> of <b>{n}</b>', 'الجدول <b>{a}</b> من <b>{n}</b>'],
    onCampus: ['<b>{days}</b> on campus', '<b>{days}</b> دوام'],
    startsAt: ['starts <b>{t}</b> at the earliest', 'أول محاضرة <b>{t}</b>'],
    endsAt: ['ends <b>{t}</b> at the latest', 'آخر محاضرة تنتهي <b>{t}</b>'],
    gaps: ['<b>{t}</b> of gaps a week', '<b>{t}</b> فراغ أسبوعيًا'],
    noGaps: ['<b>no</b> gaps a week', '<b>بدون</b> فراغات'],
    loose: ['<b>{secs}</b> with no fixed time', '<b>{secs}</b> بلا وقت محدد'],
    capped: ['showing the first {n} found; add filters to narrow them', 'نعرض أول {n} جدول فقط؛ أضف فلاتر لتقليلها'],
    noneFixed: ['None of these sections has a fixed time.', 'لا يوجد وقت محدد لأي من هذه الشعب.'],
    min: ['{n} min', '{n} د'],
    hours: ['{n} h', '{n} س'],
    timetableN: ['Timetable {n}', 'الجدول {n}'],
    noClassesDay: ['No classes on this day.', 'لا محاضرات في هذا اليوم.'],
    sec: ['sec', 'شعبة'],
    noCourseMatch: ['No course this semester matches “{q}”.', 'لا يوجد مساق هذا الفصل يطابق «{q}».'],
    myTimetable: ['My timetable', 'جدولي']
  }
} as const;

export const calendar = {
  title: ['Academic calendar · ECE Hub', 'التقويم الأكاديمي · ECE Hub'],
  description: ["Birzeit University's academic calendar: holidays, add/drop and withdrawal deadlines, make-up days and exam periods for every semester, from Ritaj, checked daily. Add it to your own calendar.", 'التقويم الأكاديمي لجامعة بيرزيت: العطل والمواعيد والامتحانات، من ريتاج.'],
  ogDescription: ["Holidays, deadlines, make-up days and exams at Birzeit University, from Ritaj's academic calendar.", 'العطل والمواعيد والامتحانات، من ريتاج.'],
  skip: ['Skip to the dates', 'انتقل إلى المواعيد'],
  h1: ['Academic calendar', 'التقويم الأكاديمي'],
  lede: ["Holidays, deadlines, make-up days and exams for every semester at Birzeit University, from Ritaj's academic calendar and checked every day. To plan your classes, use the <a href=\"/timetable/\">timetable builder</a>.", 'العطل والمواعيد والامتحانات، من التقويم الأكاديمي على ريتاج.'],
  show: ['Show', 'اعرض'],
  kinds: { all: ['All dates', 'كل المواعيد'], holiday: ['Days off', 'العطل'], deadline: ['Deadlines', 'مواعيد نهائية'], exams: ['Exams', 'الامتحانات'], swap: ['Make-up days', 'أيام التعويض'] },
  year: ['Academic year', 'العام الأكاديمي'],
  semester: ['Semester', 'الفصل'],
  file: ['Academic calendar', 'التقويم الأكاديمي'],
  loading: ['Loading the calendar…', 'جارٍ تحميل التقويم…'],
  next: ['Next on the calendar', 'القادم'],
  afterThat: ['After that', 'وبعدها'],
  subscribe: ['Subscribe in my calendar app', 'اشترك في التقويم على جهازي'],
  ics: ['Download these dates once', 'نزّل هذه المواعيد مرة واحدة'],
  subNote: ['Subscribing keeps every date in your calendar as Ritaj changes it. On Google Calendar, <a href="https://calendar.google.com/calendar/r?cid=webcal://birzeit.me/calendar/birzeit.ics" target="_blank" rel="noopener">add it there</a>.', 'الاشتراك يُبقي المواعيد محدّثة في تقويمك كما تتغير على ريتاج. على تقويم Google، <a href="https://calendar.google.com/calendar/r?cid=webcal://birzeit.me/calendar/birzeit.ics" target="_blank" rel="noopener">أضفه من هنا</a>.'],
  staff: ['Include dates for academic staff', 'اعرض مواعيد الهيئة التدريسية'],
  js: {
    kind: [
      { holiday: 'Day off', deadline: 'Deadline', exams: 'Exams', term: 'Teaching', swap: 'Make-up day', remote: 'Online teaching', staff: 'Staff', ceremony: 'Ceremony', other: '' },
      { holiday: 'عطلة', deadline: 'آخر موعد', exams: 'امتحانات', term: 'تدريس', swap: 'يوم تعويض', remote: 'تعليم عن بُعد', staff: 'الهيئة التدريسية', ceremony: 'حفل', other: '' }
    ],
    sem: [{ 1: 'First semester', 2: 'Second semester', 3: 'Summer session' }, { 1: 'الفصل الأول', 2: 'الفصل الثاني', 3: 'الفصل الصيفي' }],
    until: ['until {date}', 'حتى {date}'],
    today: ['today', 'اليوم'],
    tomorrow: ['tomorrow', 'غدًا'],
    inDays: ['in {days}', 'بعد {days}'],
    expected: ['expected', 'متوقع'],
    nothingMore: ['Nothing more this year. Open the earlier dates above to see the ones already gone.', 'لا مواعيد أخرى هذا العام.'],
    weekN: ['Week {n}', 'الأسبوع {n}'],
    weekOf: ['Week {n} of {of}', 'الأسبوع {n} من {of}'],
    finals: ['Finals', 'النهائيات'],
    finalsOn: ['finals {a} – {b}', 'النهائيات {a} – {b}'],
    startsOn: ['Teaching starts {date}', 'يبدأ التدريس {date}'],
    over: ['Semester over', 'انتهى الفصل'],
    lastWeek: ['last week of teaching', 'آخر أسبوع تدريس'],
    weeksLeft: [{ one: '{n} teaching week left', other: '{n} teaching weeks left' }, { one: 'بقي أسبوع تدريس واحد', two: 'بقي أسبوعا تدريس', few: 'بقيت {n} أسابيع تدريس', many: 'بقي {n} أسبوعًا للتدريس', other: 'بقي {n} أسبوع تدريس' }],
    teachingWeeks: [{ one: '{n} teaching week', other: '{n} teaching weeks' }, { one: 'أسبوع تدريس واحد', two: 'أسبوعا تدريس', few: '{n} أسابيع تدريس', many: '{n} أسبوعًا للتدريس', other: '{n} أسبوع تدريس' }],
    earlier: [{ one: '{n} earlier date', other: '{n} earlier dates' }, { one: 'موعد سابق واحد', two: 'موعدان سابقان', few: '{n} مواعيد سابقة', many: '{n} موعدًا سابقًا', other: '{n} موعد سابق' }],
    hideEarlier: ['Hide earlier dates', 'أخفِ المواعيد السابقة'],
    noneKind: ['No dates of this kind.', 'لا مواعيد من هذا النوع.'],
    todayRow: ['Today · {date}', 'اليوم · {date}'],
    todayBig: ['Today', 'اليوم'],
    toGo: [{ one: 'day<br>to go', other: 'days<br>to go' }, { one: 'يوم<br>متبقٍّ', two: 'يومان<br>متبقيان', few: 'أيام<br>متبقية', many: 'يومًا<br>متبقيًا', other: 'يوم<br>متبقٍّ' }],
    allSems: ['All semesters', 'كل الفصول'],
    facts: [{ year: 'academic year', holidays: 'holidays', swaps: 'make-up days', deadlines: 'deadlines' }, { year: 'العام الأكاديمي', holidays: 'العطل', swaps: 'أيام التعويض', deadlines: 'مواعيد نهائية' }],
    src: ['From Ritaj’s <a href="{url}" target="_blank" rel="noopener">public academic calendar</a>. Dates marked expected depend on the moon and can move by a day.', 'من <a href="{url}" target="_blank" rel="noopener">التقويم الأكاديمي على ريتاج</a>. المواعيد «المتوقعة» قد تتغير يومًا.'],
    updated: ['Last change {date} · checked against Ritaj every day', 'آخر تغيير {date} · نتحقق من ريتاج كل يوم'],
    loadFail: ['Couldn’t load the calendar. Check your connection and reload.', 'تعذّر تحميل التقويم. تحقّق من اتصالك وأعد تحميل الصفحة.']
  }
} as const;

export const labs = {
  title: ['All labs · ECE Hub', 'كل المختبرات · ECE Hub'],
  description: ['Every lab of the Department of Electrical & Computer Engineering at Birzeit University: filter by hardware or software, language and year, and open the manual, the PDF or the setup guide.', 'كل مختبرات دائرة الهندسة الكهربائية وهندسة الحاسوب في جامعة بيرزيت.'],
  ogDescription: ['Every ECE lab at Birzeit University, with filters for type, language and year.', 'كل مختبرات ECE في جامعة بيرزيت.'],
  skip: ['Skip to the labs', 'انتقل إلى المختبرات'],
  h1: ['All labs', 'كل المختبرات'],
  lede: ['Every lab manual on ECE Hub. Filter by type, language or year, or search for a board or a topic such as PWM or SQLite.', 'كل أدلة المختبرات. ابحث بالرمز أو اللوحة أو الموضوع.'],
  placeholder: ['Search codes, boards, topics', 'ابحث برمز المساق أو اللوحة أو الموضوع'],
  searchLabel: ['Search labs', 'ابحث في المختبرات'],
  type: ['Type', 'النوع'],
  language: ['Language', 'اللغة'],
  year: ['Year', 'السنة'],
  clear: ['clear filters', 'مسح الفلاتر'],
  loading: ['Loading the labs…', 'جارٍ تحميل المختبرات…'],
  invite: ['Teaching a lab? <b>Bring your manual</b>', '<b>إضافة مختبر</b>'],
  js: {
    year: [{ 1: '1st year', 2: '2nd year', 3: '3rd year', other: '{n}th year' }, { 1: 'السنة الأولى', 2: 'السنة الثانية', 3: 'السنة الثالثة', 4: 'السنة الرابعة', 5: 'السنة الخامسة', other: 'السنة {n}' }],
    kinds: [{}, { Hardware: 'هاردوير', Software: 'سوفتوير' }],
    loadFail: ['Couldn’t load the labs. Check your connection and reload.', 'تعذّر تحميل المختبرات. تحقّق من اتصالك وأعد تحميل الصفحة.'],
    allTypes: ['All types', 'كل الأنواع'],
    allLangs: ['All languages', 'كل اللغات'],
    allYears: ['All years', 'كل السنوات'],
    labsFact: [{ one: 'lab', other: 'labs' }, { other: 'المختبرات' }],
    facts: [{ experiments: 'experiments', listings: 'code listings' }, { experiments: 'التجارب', listings: 'مقاطع الكود' }],
    of: ['{a} of {b}', '{a} من {b}'],
    noMatch: ['No lab matches. Try fewer words, or clear the filters.', 'لا يوجد مختبر مطابق. جرّب كلمات أقل أو امسح الفلاتر.'],
    spec: [{ type: 'Type', lang: 'Language', year: 'Year', experiments: 'Experiments' }, { type: 'النوع', lang: 'اللغة', year: 'السنة', experiments: 'التجارب' }],
    start: ['Start', 'ابدأ'],
    startLab: ['Start the {code} lab', 'ابدأ مختبر {code}'],
    pdfLabel: ['{code} manual PDF', 'دليل {code} بصيغة PDF'],
    setup: ['Setup', 'الإعداد'],
    setupLabel: ['{code} setup guide', 'دليل إعداد {code}']
  }
} as const;

export const stats = {
  title: ['Insights · ECE Hub', 'إحصاءات · ECE Hub'],
  description: ['How Birzeit University ECE lab sites are read this semester: visitors, experiment pages opened, students on Ritaj, and each lab experiment by experiment. Updated daily.', 'استخدام مواقع المختبرات هذا الفصل.'],
  ogDescription: ['How the ECE lab sites are read this semester. Updated daily.', 'استخدام مواقع المختبرات هذا الفصل.'],
  skip: ['Skip to the insights', 'انتقل إلى الإحصاءات'],
  h1: ['Insights', 'إحصاءات'],
  lede: ['How the lab sites are read this semester, and the department’s courses on Ritaj. Counted again every day.', 'استخدام مواقع المختبرات هذا الفصل، ومساقات الدائرة على ريتاج. يُحدَّث يوميًا.'],
  loading: ['Loading the numbers…', 'جارٍ تحميل الأرقام…'],
  kpi: {
    visitors: ['visitors', 'زائر'],
    visitorsHow: ['unique browsers, so one student on a laptop and a phone counts twice', 'متصفحات مختلفة، فالطالب على لابتوب وموبايل يُحسب مرتين'],
    views: ['experiment pages opened', 'صفحة تجربة فُتحت'],
    viewsHow: ['experiment pages only, across the four labs', 'صفحات التجارب فقط، في المختبرات الأربعة'],
    enrolled: ['students in the lab courses', 'طالبًا في مساقات المختبرات'],
    enrolledHow: ['enrolled on Ritaj', 'المسجلون على ريتاج'],
    phone: ['on a phone or tablet', 'من موبايل أو تابلت']
  },
  perDay: ['Visitors per day', 'الزوار يوميًا'],
  deptH: ['ECE this semester.', 'الدائرة هذا الفصل.'],
  dept: {
    courses: ['courses', 'مساقًا'],
    sections: ['sections', 'شعبة'],
    seats: ['course enrollments', 'تسجيلًا في المساقات'],
    instructors: ['instructors', 'مدرّسًا']
  },
  biggest: ['Biggest courses', 'أكبر المساقات'],
  biggestNote: ['students enrolled', 'الطلبة المسجلون'],
  rooms: ['Busiest rooms', 'أكثر القاعات استخدامًا'],
  roomsNote: ['hours of ECE classes a week', 'ساعات محاضرات الدائرة أسبوعيًا'],
  dataLink: ['Data: stats.json', 'البيانات: stats.json'],
  js: {
    unavailable: ['The visitor numbers aren’t available right now.', 'أرقام الزوار غير متاحة حاليًا.'],
    teachingWeek: ['teaching week', 'الأسبوع الدراسي'],
    countedFrom: ['counted from', 'بداية العدّ'],
    lastCounted: ['last counted', 'آخر حساب'],
    enrolledIn: ['enrolled on Ritaj, {term}', 'المسجلون على ريتاج، {term}'],
    ofVisitors: ['{n} visitors', '{n} زائر'],
    range: ['{a} to {b}', 'من {a} إلى {b}'],
    deptSub: ['ENCS, ENEE and MSCE courses on Ritaj in {term}, against {prev}.', 'مساقات ENCS وENEE وMSCE على ريتاج في {term}، مقارنة بـ{prev}.'],
    deptSubOne: ['ENCS, ENEE and MSCE courses on Ritaj in {term}.', 'مساقات ENCS وENEE وMSCE على ريتاج في {term}.'],
    up: ['{n} more than last semester', 'أكثر بـ{n} من الفصل الماضي'],
    down: ['{n} fewer than last semester', 'أقل بـ{n} من الفصل الماضي'],
    same: ['the same as last semester', 'كما في الفصل الماضي'],
    roomSub: [{ one: '{n} class a week', other: '{n} classes a week' }, { one: 'محاضرة واحدة أسبوعيًا', two: 'محاضرتان أسبوعيًا', few: '{n} محاضرات أسبوعيًا', many: '{n} محاضرة أسبوعيًا', other: '{n} محاضرة أسبوعيًا' }],
    hours: ['{n} h', '{n} س'],
    began: ['Analytics on the lab sites began on {a} (ENCS5101 on 3 Nov 2026); teaching started on {b}. ', 'بدأت الإحصاءات على مواقع المختبرات في {a} (ENCS5101 في 3 نوفمبر 2026)، وبدأ التدريس في {b}. '],
    foot: ['Visitors are unique browsers as Google Analytics counts them: a student on two devices counts twice, and anyone outside the course who opens a lab counts too, so visitors can be many more than enrolled students. Pages opened count experiment pages only.', 'الزوار متصفحات مختلفة حسب Google Analytics: الطالب على جهازين يُحسب مرتين، ويُحسب أيضًا أي شخص من خارج المساق يفتح الموقع، لذلك قد يفوق عدد الزوار عدد المسجلين بكثير. الصفحات المفتوحة لصفحات التجارب فقط.'],
    loadFail: ['Couldn’t load the numbers. Check your connection and reload.', 'تعذّر تحميل الأرقام. تحقّق من اتصالك وأعد تحميل الصفحة.']
  }
} as const;
