// One place for business facts. Change them here and every page updates.

export const site = {
  name: 'Garrett Spach',
  brand: 'Garrett Spach Audio Post',
  descriptor: 'Audio Post',
  url: 'https://garrettspach.com',
  email: 'garrettspach@gmail.com',
  linkedin: 'https://www.linkedin.com/in/garrettspach/',
  spotify: 'https://open.spotify.com/artist/45eOANIj1vvkt8olH7Zh71',
  location: 'Remote, United States',
  tagline: 'Dialogue editing, mixing and sound design for YouTube shows',
  description:
    'Remote audio post for YouTube shows: dialogue editing and repair, final mix and sound design. AAF preferred, stems welcome. 250+ episodes, 200M+ views.',
  // No fixed turnaround is promised. Delivery is scheduled per show.
  schedule: 'Delivery is scheduled around your edit and release date, with rush available.',
  revisions:
    'Yes. Send your notes and I will keep revising until you are happy with how it sounds. That covers changes to the work we agreed on. New material or a re-cut of the edit is quoted separately.',
};

export const stats = [
  { value: '250+', label: 'episodes engineered' },
  { value: '200M+', label: 'views and downloads' },
];

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/about/', label: 'About' },
];

export const tools = ['Pro Tools', 'iZotope RX', 'Ableton Live', 'Reaper', 'Adobe Audition'];

export const process = [
  {
    title: 'Send what you have',
    body: 'An AAF and a reference video from your editor is ideal. Stems, separate WAV files or one mixed file work too. For a quote, a sample episode or a single scene is enough.',
  },
  {
    title: 'Get a flat quote',
    body: 'I listen, tell you what is fixable, and send one price per episode or for the season. No hourly billing.',
  },
  {
    title: 'Edit, repair and mix',
    body: 'Dialogue editing and repair on every mic, then the final mix with your music and effects. Delivery is scheduled around your edit and release date.',
  },
  {
    title: 'Back into the timeline',
    body: 'The mix drops into the edit in sync, at YouTube and streaming loudness, with stems if you need them. Send notes and I revise until you are happy with it.',
  },
];

// Placeholders are shown in development only and are left out of production
// builds, so nothing fake can go live by accident. Replace with real quotes
// and set placeholder to false.
export const testimonials = [
  {
    quote: 'Placeholder. A short quote from Noel Miller about the audio before and after, and what the handoff is like.',
    name: 'Noel Miller',
    role: 'Creator, Subjects and Hot Laps',
    placeholder: true,
  },
  {
    quote: 'Placeholder. A short quote from a producer or editor at TMG Studios about turnaround and reliability.',
    name: 'Name',
    role: 'Producer, TMG Studios',
    placeholder: true,
  },
];

// Put files in public/audio/ and fill in before/after paths, e.g.
// before: '/audio/hotlaps-wind-before.mp3'. Entries without both files are
// shown in development only.
export const beforeAfter = [
  {
    title: 'Wind on a moving go-kart',
    source: 'Hot Laps',
    note: 'Lavalier mics at speed, constant wind and engine noise.',
    before: '',
    after: '',
  },
  {
    title: 'Big room, lots of reverb',
    source: 'Subjects',
    note: 'A group of guests in a large space, every mic hearing every voice.',
    before: '',
    after: '',
  },
  {
    title: 'Loud, hectic room',
    source: 'Subjects',
    note: 'Overlapping speakers at very different volumes.',
    before: '',
    after: '',
  },
];

export const homeFaqs = [
  {
    q: 'What kinds of projects do you take?',
    a: 'Mostly YouTube shows and series: I am currently doing all of the post audio on Subjects, Noel Miller’s new series. I also take on commercials, branded content, short films and podcasts.',
  },
  {
    q: 'What files do you need?',
    a: 'An AAF from Premiere, Resolve or whatever your editor cuts in, plus a reference video, is the easiest for everyone: I work straight from it and the audio fits back into the timeline without re-syncing or extra exports. If that is not possible, stems, separate WAV files per mic or even one mixed file work. Send what you have and I will tell you the best way forward.',
  },
  {
    q: 'Do you edit the content, or only the audio?',
    a: 'Only the audio. Dialogue editing means cleaning up each mic, removing bumps, clicks and noise, and tidying people talking over each other. Choosing what stays in and cutting for length stays with you or your editor.',
  },
  {
    q: 'Can you fix audio that was recorded badly?',
    a: 'Usually, yes. Noise, clipping, wind, bad rooms and mismatched mics are all things I repair regularly. Send a clip and I will listen for free and tell you honestly what will improve before you pay for anything.',
  },
  {
    q: 'Do you do sound design and music?',
    a: 'Yes. The episode mix includes the music and effects your editor has placed, plus light sound effects where the cut needs them. Transitions, stingers, a sound palette for the show and original music cues and themes are quoted separately.',
  },
  {
    q: 'How fast is the turnaround?',
    a: 'Fast, and scheduled around your edit and release date. For a weekly show we agree a delivery day. Rush is available when the schedule allows, so mention your deadline when you get in touch.',
  },
  {
    q: 'How does pricing work?',
    a: 'You get a flat quote per episode or for the season, based on runtime, number of mics and the condition of the recording. Recurring work gets a lower per-episode rate than one-off projects. There is no hourly billing.',
  },
  {
    q: 'Do you work remotely?',
    a: 'Yes, everything is remote. You send files by Frame.io, Dropbox, Google Drive or whatever your team already uses, and I deliver the same way. I am based in the United States and work with clients anywhere.',
  },
];
