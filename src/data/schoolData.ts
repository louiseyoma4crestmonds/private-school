export type StageId = 'nursery' | 'ks1' | 'ks2';

export interface CurriculumPillar {
  number: string;
  title: string;
  description: string;
}

export interface DailyScheduleItem {
  time: string;
  activity: string;
  notes: string;
}

export interface CurriculumStage {
  id: StageId;
  label: string;
  ageRange: string;
  ratio: string;
  classSize: string;
  headline: string;
  overview: string;
  image: string;
  imageAlt: string;
  pillars: CurriculumPillar[];
  dailyRhythm: DailyScheduleItem[];
}

export interface CampusSpace {
  id: string;
  title: string;
  subtitle: string;
  capacity: string;
  surfaceArea: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  isBlueprint?: boolean;
  spanWide?: boolean;
}

export interface TermDateRow {
  term: string;
  starts: string;
  halfTerm: string;
  ends: string;
  insetDays: string;
}

export interface AdmissionsStep {
  number: string;
  title: string;
  timeframe: string;
  summary: string;
}

export interface FeeOption {
  stageId: StageId;
  stageName: string;
  ageGroup: string;
  schedules: {
    id: 'morning' | 'core' | 'extended';
    label: string;
    hours: string;
    termFee: number;
    includes: string;
  }[];
  fundingNote?: string;
}

export interface ParentTestimonial {
  quote: string;
  parentName: string;
  roleDetail: string;
  outcome: string;
}

export type NewsCategory = 'All' | 'Open Mornings' | 'Academic' | 'Community';

export interface NewsItem {
  id: string;
  category: Exclude<NewsCategory, 'All'>;
  date: string;
  location: string;
  title: string;
  summary: string;
  body: string[];
  isOpenMorning?: boolean;
  tourDateValue?: string;
}

export const SCHOOL_IMAGES = {
  heroClassroom: '/src/assets/images/hero_primary_classroom_1796556828323.jpg',
  nurseryStudio: '/src/assets/images/nursery_sensory_studio_1796556828768.jpg',
  woodlandSchool: '/src/assets/images/woodland_forest_school_1796556829404.jpg',
  readingLibrary: '/src/assets/images/school_reading_library_1796556829120.jpg',
  headteacherPortrait: '/src/assets/images/headteacher_portrait_1796556830294.jpg',
};

export const KEY_FACTS = [
  {
    value: '8 : 1',
    label: 'Nursery Staff Ratio',
    detail: 'Dedicated early-years specialists',
  },
  {
    value: '18 Max',
    label: 'Primary Class Size',
    detail: 'Two teachers per Key Stage 1 room',
  },
  {
    value: '07:45 – 18:00',
    label: 'Wrap-Around Care',
    detail: 'Breakfast club and twilight studio',
  },
  {
    value: '3.5 Acres',
    label: 'Woodland Campus',
    detail: 'Weekly Forest School for every child',
  },
];

export const CURRICULUM_STAGES: CurriculumStage[] = [
  {
    id: 'nursery',
    label: 'Nursery (Ages 3–4)',
    ageRange: 'Ages 3 to 4 · Early Years Foundation Stage',
    ratio: '1 : 8 adult-to-child ratio',
    classSize: '16 children per studio',
    headline: 'Unhurried mornings built around language, sensory craft, and outdoor play.',
    overview:
      'In our sunlit Nursery studios, children develop early phonological awareness, number sense, and emotional self-regulation through tactile wooden apparatus, shared storytelling, and daily garden exploration.',
    image: SCHOOL_IMAGES.nurseryStudio,
    imageAlt: 'Young nursery children painting at wooden easels and sorting natural wooden blocks with a teacher',
    pillars: [
      {
        number: '01.',
        title: 'Phonics & Rich Storytelling',
        description:
          'Daily small-group sound games, nursery rhymes, and picture-book dialogues establish confident spoken vocabulary before formal reading begins.',
      },
      {
        number: '02.',
        title: 'Tactile Number & Pattern Sense',
        description:
          'Children weigh, sort, count, and build with natural timber blocks, clay, and botanical collections to grasp quantity intuitively.',
      },
      {
        number: '03.',
        title: 'Garden & Woodland Independence',
        description:
          'Waterproofs go on every morning as children tend raised vegetable beds, balance on log trails, and build collaborative shelters.',
      },
    ],
    dailyRhythm: [
      { time: '08:30', activity: 'Welcome & Sensory Table', notes: 'Clay, wooden sorting trays, quiet reading corners' },
      { time: '09:30', activity: 'Morning Circle & Sound Play', notes: 'Songs, rhythm games, weather observation' },
      { time: '10:15', activity: 'Woodland & Garden Discovery', notes: 'Outdoor climbing, mud kitchen, seed planting' },
      { time: '11:45', activity: 'Hot Family-Style Lunch', notes: 'Freshly cooked seasonal menu in the dining hall' },
      { time: '13:00', activity: 'Rest, Music & Atelier Craft', notes: 'Watercolor painting, storytelling, quiet rest' },
      { time: '15:15', activity: 'Home Time or Twilight Care', notes: 'Handover with key worker or extended tea' },
    ],
  },
  {
    id: 'ks1',
    label: 'Reception & KS1 (Ages 4–7)',
    ageRange: 'Ages 4 to 7 · Reception, Year 1 & Year 2',
    ratio: '1 : 9 adult-to-child ratio',
    classSize: '18 children maximum',
    headline: 'Fluent early reading and joyful mathematical thinking without anxiety.',
    overview:
      'Our Reception and Key Stage 1 classrooms balance structured systematic phonics and concrete mathematics with unhurried afternoons of nature study, music ensemble, and visual art.',
    image: SCHOOL_IMAGES.heroClassroom,
    imageAlt: 'Primary school pupils reading picture books and working with colorful wooden math blocks at a birch table',
    pillars: [
      {
        number: '01.',
        title: 'Systematic Phonics & Paired Reading',
        description:
          'Daily 25-minute phonics ateliers paired with one-to-one reading sessions ensure 96% of Year 2 pupils read fluently above age expectations.',
      },
      {
        number: '02.',
        title: 'Concrete-to-Pictorial Mathematics',
        description:
          'Pupils master place value, fractions, and mental arithmetic using physical bead frames and bar models before moving to abstract notation.',
      },
      {
        number: '03.',
        title: 'Weekly Woodland Natural History',
        description:
          'Every Tuesday and Thursday afternoon takes place in our oak woodland, connecting seasonal ecology directly to classroom writing.',
      },
    ],
    dailyRhythm: [
      { time: '08:30', activity: 'Morning Reading & Phonics', notes: 'Paired book talk and decodable fluency groups' },
      { time: '09:30', activity: 'Mathematics Workshop', notes: 'Manipulative problem solving and number fluency' },
      { time: '10:45', activity: 'Orchard Break & Fresh Fruit', notes: 'Outdoor play across adventure lawns' },
      { time: '11:15', activity: 'Composition & Topic Inquiry', notes: 'Handwriting, history narratives, and geography' },
      { time: '12:15', activity: 'Dining Hall Lunch & Lawn Play', notes: 'Mixed-age tables with teachers' },
      { time: '13:30', activity: 'Woodland, Music or Studio Art', notes: 'Specialist teaching in outdoor or studio spaces' },
    ],
  },
  {
    id: 'ks2',
    label: 'KS2 Primary (Ages 7–11)',
    ageRange: 'Ages 7 to 11 · Year 3 through Year 6',
    ratio: '1 : 12 specialist teaching ratio',
    classSize: '18 children maximum',
    headline: 'Independent scholarship, clear written voice, and serene Year 7 readiness.',
    overview:
      'Upper primary pupils work with subject specialists in literature, mathematics, laboratory science, French, and chamber music—developing intellectual stamina and poise for senior school entry.',
    image: SCHOOL_IMAGES.readingLibrary,
    imageAlt: 'Upper primary students reading quietly on tiered oak steps inside the sunlit timber school library',
    pillars: [
      {
        number: '01.',
        title: 'Seminar Literature & Rhetoric',
        description:
          'Pupils read complete novels, debate ethical questions around Harkness-style tables, and craft structured essays and speeches.',
      },
      {
        number: '02.',
        title: 'Mastery Maths & Practical Science',
        description:
          'Dedicated science lab investigations and multi-step mathematical reasoning prepare pupils effortlessly for independent middle school assessments.',
      },
      {
        number: '03.',
        title: 'Leadership, Sport & Chamber Music',
        description:
          'Every Year 5 and Year 6 pupil mentors a Reception reading buddy, joins weekly fixtures, and performs in seasonal concerts.',
      },
    ],
    dailyRhythm: [
      { time: '08:25', activity: 'Tutor Registration & Prep Review', notes: 'Organisational check-in and independent reading' },
      { time: '08:50', activity: 'English Literature & Rhetoric', notes: 'Novel study, grammar craft, and seminar debate' },
      { time: '10:05', activity: 'Mastery Mathematics', notes: 'Arithmetic fluency and non-routine problem sets' },
      { time: '11:30', activity: 'Laboratory Science & Languages', notes: 'Practical experiments and conversational French' },
      { time: '12:45', activity: 'Lunch & Library Society', notes: 'Chess club, choir rehearsal, or orchard cricket' },
      { time: '14:00', activity: 'Humanities, Computing & Sport', notes: 'Athletics coaching, woodland ecology, or drama' },
    ],
  },
];

export const CAMPUS_SPACES: CampusSpace[] = [
  {
    id: 'library',
    title: 'The Timber Atrium & Reading Library',
    subtitle: 'Central Campus · 4,800 Curated Volumes',
    capacity: 'Up to 36 pupils',
    surfaceArea: '240 sq m sunlit pavilion',
    description:
      'Constructed in cross-laminated Douglas fir with tiered oak amphitheater seating, our library sits at the physical heart of the school. Every class visits twice weekly for guided research and quiet independent reading.',
    highlights: [
      '4,800 fiction, non-fiction, and dual-language volumes curated by our full-time school librarian',
      'Acoustic timber baffles and natural north-facing clerestory windows for calm concentration',
      'Weekly author mornings and Year 6 reading mentorship sessions',
    ],
    image: SCHOOL_IMAGES.readingLibrary,
    imageAlt: 'Sunlit timber school library with curved birch bookshelves and tiered oak seating steps',
    spanWide: true,
  },
  {
    id: 'woodland',
    title: 'Oak Woodland Classroom',
    subtitle: 'North Meadow · 3.5 Acres',
    capacity: '18 pupils per forest session',
    surfaceArea: '1.4 hectares enclosed woodland',
    description:
      'A fenced, mature oak and silver birch woodland behind the main building featuring a log storytelling circle, botanical pond dipping deck, and weatherproof tool shed.',
    highlights: [
      'Led by Level 3 qualified Forest School practitioners alongside class teachers',
      'Year-round pond ecology, seasonal bird counts, and natural woodwork',
      'Full wet-weather drying room inside the north porch',
    ],
    image: SCHOOL_IMAGES.woodlandSchool,
    imageAlt: 'Primary school children in forest green raincoats examining moss and ferns around a log circle',
  },
  {
    id: 'nursery-wing',
    title: 'Early Years Discovery Studios',
    subtitle: 'Garden Wing · Ground Level',
    capacity: '16 children per room',
    surfaceArea: 'Direct flow to walled sensory garden',
    description:
      'Designed specifically for ages 3 and 4 with low birch joinery, child-height sinks, natural wool rugs, and direct sliding doors opening onto a covered timber veranda and sand garden.',
    highlights: [
      'Zero plastic fluorescent clutter—materials chosen for tactile warmth and durability',
      'Dedicated sleep and quiet story alcove for younger Nursery pupils',
      'Secure biometric gate entry and dedicated buggy shelter',
    ],
    image: SCHOOL_IMAGES.nurseryStudio,
    imageAlt: 'Sunlit nursery room with low oak shelves, watercolor easels, and wooden sorting trays',
  },
  {
    id: 'pavilion',
    title: 'Science, Music & Art Pavilion',
    subtitle: 'East Courtyard · Specialist Wing',
    capacity: '18 pupils per studio',
    surfaceArea: '3 specialist laboratories & practice rooms',
    description:
      'Our purpose-built East Courtyard wing houses a Key Stage 2 science laboratory with child-scaled workbenches, a ceramics kiln studio, and sound-isolated instrumental practice rooms.',
    highlights: [
      'Dedicated wet lab for Year 3–6 microscopy, circuits, and chemistry investigations',
      'Kiln-fired pottery studio, printmaking press, and north-lit drawing tables',
      'Three acoustic practice rooms for violin, piano, cello, and woodwind tuition',
    ],
    isBlueprint: true,
  },
];

export const TERM_DATES_2026_2027: TermDateRow[] = [
  {
    term: 'Autumn Term 2026',
    starts: 'Thu 03 Sep 2026',
    halfTerm: 'Mon 19 Oct – Fri 30 Oct',
    ends: 'Fri 11 Dec 2026 (12:00)',
    insetDays: '01–02 Sep 2026',
  },
  {
    term: 'Spring Term 2027',
    starts: 'Wed 06 Jan 2027',
    halfTerm: 'Mon 15 Feb – Fri 19 Feb',
    ends: 'Thu 25 Mar 2027 (12:00)',
    insetDays: '04–05 Jan 2027',
  },
  {
    term: 'Summer Term 2027',
    starts: 'Tue 20 Apr 2027',
    halfTerm: 'Mon 31 May – Fri 04 Jun',
    ends: 'Fri 09 Jul 2027 (12:00)',
    insetDays: '19 Apr 2027',
  },
];

export const ADMISSIONS_STEPS: AdmissionsStep[] = [
  {
    number: '01.',
    title: 'Attend an Open Morning or Private Tour',
    timeframe: '12–18 months prior (or in-year)',
    summary:
      'Meet our Headteacher, walk the classrooms during normal teaching hours, and explore the woodland grounds with your family.',
  },
  {
    number: '02.',
    title: 'Registration & Gentle Play Morning',
    timeframe: 'Autumn & Spring before entry',
    summary:
      'Nursery and Reception applicants join a relaxed 45-minute small-group play session. Year 1–6 pupils spend a morning with their future class.',
  },
  {
    number: '03.',
    title: 'Offer of Place & Settling-In Plan',
    timeframe: 'Confirmed within 10 school days',
    summary:
      'Every new family receives a personal home-visit option for Nursery and two transitional stay-and-play mornings in June.',
  },
];

export const FEE_SCHEDULES: FeeOption[] = [
  {
    stageId: 'nursery',
    stageName: 'Nursery',
    ageGroup: 'Ages 3 to 4',
    fundingNote: 'Colorado Universal Preschool (UPK) funding accepted against core morning sessions.',
    schedules: [
      {
        id: 'morning',
        label: 'Mornings Only',
        hours: '08:30 – 12:30',
        termFee: 3450,
        includes: 'Includes morning phonics, Forest School, and hot family lunch',
      },
      {
        id: 'core',
        label: 'Core School Day',
        hours: '08:30 – 15:30',
        termFee: 4920,
        includes: 'Includes hot lunch, afternoon atelier, music, and all materials',
      },
      {
        id: 'extended',
        label: 'Extended Day',
        hours: '07:45 – 18:00',
        termFee: 5680,
        includes: 'Includes breakfast club, hot lunch, twilight tea, and care until 18:00',
      },
    ],
  },
  {
    stageId: 'ks1',
    stageName: 'Reception & KS1',
    ageGroup: 'Ages 4 to 7 (Reception – Year 2)',
    schedules: [
      {
        id: 'core',
        label: 'Core School Day',
        hours: '08:30 – 15:30',
        termFee: 5890,
        includes: 'Includes hot organic lunch, books, Forest School kit, and swimming',
      },
      {
        id: 'extended',
        label: 'Extended Day',
        hours: '07:45 – 18:00',
        termFee: 6640,
        includes: 'Includes breakfast club, after-school clubs, supervised tea, and care',
      },
    ],
  },
  {
    stageId: 'ks2',
    stageName: 'KS2 Primary',
    ageGroup: 'Ages 7 to 11 (Year 3 – Year 6)',
    schedules: [
      {
        id: 'core',
        label: 'Core School Day',
        hours: '08:25 – 15:45',
        termFee: 6350,
        includes: 'Includes hot lunch, specialist lab/music tuition, and sports fixtures',
      },
      {
        id: 'extended',
        label: 'Extended Day',
        hours: '07:45 – 18:00',
        termFee: 7050,
        includes: 'Includes breakfast club, prep supervision, enrichment clubs, and tea',
      },
    ],
  },
];

export const PARENT_TESTIMONIALS: ParentTestimonial[] = [
  {
    quote:
      'Before joining Alderbrook Nursery, our daughter was hesitant in noisy rooms. Within half a term, the calm wooden studios and 8:1 warmth drew out her voice—she now comes home reciting poetry and naming oak trees.',
    parentName: 'Hannah & David Patel',
    roleDetail: 'Parents of Maya (Reception) and Leo (Year 3)',
    outcome: 'Confident transition from Nursery to Reception reading fluency',
  },
  {
    quote:
      'Our son needed space to think deeply without rushing. In Year 5, his teacher spotted his curiosity for geometry and paired classroom mastery with practical woodland carpentry—he received offers from all three senior schools we applied to.',
    parentName: 'Dr. Claire Beaumont',
    roleDetail: 'Parent of Oliver (Year 6 Leaver, 2026)',
    outcome: 'Independent middle school placement with zero external tutoring pressure',
  },
  {
    quote:
      'Knowing wrap-around care runs seamlessly from 07:45 to 18:00 with the very same teaching assistants means both of us can work full-time without our children ever feeling hurried out the door.',
    parentName: 'Samuel Okafor',
    roleDetail: 'Parent of Tobi (Year 2)',
    outcome: 'Consistent family routine with freshly cooked meals & prep clubs',
  },
];

export const ACADEMIC_OUTCOMES = [
  {
    metric: '96%',
    context: 'of Year 2 pupils meet or exceed age-related reading fluency benchmarks (2025–2026 cohort)',
  },
  {
    metric: '100%',
    context: 'of Year 6 leavers placed at their first- or second-choice senior schools over the past 5 years',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'open-morning-may',
    category: 'Open Mornings',
    date: '14 May 2026',
    location: 'Main Hall & Woodland',
    title: 'Summer Term Whole-School Open Morning',
    summary:
      'Meet Headteacher Eleanor Vance, observe live morning lessons across Nursery to Year 6, and walk the oak woodland.',
    body: [
      'Our Summer Term Open Morning offers prospective families an unhurried look at Alderbrook during a regular teaching morning. Arrival begins at 09:15 in the Timber Atrium with fresh coffee and pastries.',
      'At 09:30, Eleanor Vance gives a short welcome address before Year 6 student guides lead small family groups through Nursery studios, Key Stage 1 phonics workshops, and our North Meadow Forest School.',
      'Teaching staff and our Admissions Registrar remain available until 11:30 to answer individual questions regarding Nursery funding, mid-year transfers, and wrap-around care.',
    ],
    isOpenMorning: true,
    tourDateValue: 'Thu 14 May 2026 · 09:15 Open Morning',
  },
  {
    id: 'woodland-award',
    category: 'Academic',
    date: '28 Apr 2026',
    location: 'North Meadow',
    title: 'Year 4 Botanical Survey Published in National Primary Science Journal',
    summary:
      'Following six months of pond invertebrate logging, our Year 4 cohort contributed baseline biodiversity records.',
    body: [
      'Working alongside visiting ecologists from Colorado Parks & Wildlife, Year 4 pupils mapped 34 native plant species and tracked seasonal amphibian recovery across our 3.5-acre woodland pond.',
      'Pupils presented their illustrated field journals and bar-chart findings to parents in the Timber Atrium before submitting their dataset to the National School Nature Registry.',
    ],
  },
  {
    id: 'chamber-concert',
    category: 'Community',
    date: '19 Jun 2026',
    location: 'Timber Atrium',
    title: 'Midsummer Strings & Woodland Choir Evening',
    summary:
      'An acoustic afternoon concert featuring Reception percussion, Year 3 recorders, and the Upper School String Ensemble.',
    body: [
      'Families are warmly invited to the Timber Atrium from 16:00 on Friday 19 June for our annual Midsummer Concert. Every class from Nursery through Year 6 performs a short piece prepared during curriculum music lessons.',
      'Refreshments prepared by our school kitchen will be served on the orchard lawn following the final ensemble piece.',
    ],
  },
  {
    id: 'nursery-open-morning',
    category: 'Open Mornings',
    date: '04 Jun 2026',
    location: 'Early Years Wing',
    title: 'Early Years Nursery & Reception Stay-and-Play Morning',
    summary:
      'Designed specifically for families considering September 2026 or January 2027 entry into Nursery and Reception.',
    body: [
      'Young children are warmly welcome to join our Nursery practitioners at the clay table, water channels, and story rug while parents speak with our Head of Early Years.',
      'Places are limited to 12 families per morning so the studio atmosphere remains peaceful and uncrowded.',
    ],
    isOpenMorning: true,
    tourDateValue: 'Thu 04 Jun 2026 · 09:30 Early Years Morning',
  },
];
