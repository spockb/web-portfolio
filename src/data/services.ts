export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  // 'job' is a service by the work done; 'format' is a page for one type of project.
  kind: 'job' | 'format';
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  // No public prices: every job gets a flat quote. This says what the quote covers.
  quotedPer: string;
  includes: string[];
  problems: { title: string; body: string }[];
  priceFactors: string[];
  faqs: Faq[];
  work: string[];
}

export const services: Service[] = [
  {
    slug: 'youtube-show-audio-post',
    kind: 'format',
    name: 'YouTube show audio post',
    short:
      'Dialogue editing, repair and the final mix for multi-mic YouTube shows, worked from your editor’s AAF or stems and delivered to YouTube loudness.',
    metaTitle: 'YouTube Show Dialogue Editing & Mixing',
    metaDescription:
      'Audio post for YouTube series: multi-lav dialogue editing and repair, final mix to picture at YouTube loudness. AAF preferred, stems welcome.',
    h1: 'Audio post for YouTube shows',
    intro:
      'Your editor cuts the picture. I take the AAF, or the stems, and make the show sound finished: every voice clear, the room under control, your music and effects sitting where they should, and a mix that holds up on phones, TVs and headphones. It goes back into the timeline in sync.',
    quotedPer: 'Quoted per episode or per season',
    includes: [
      'Worked from your editor’s AAF for the easiest handoff, or from stems and separate files',
      'Dialogue editing by hand, so only the right mics are open',
      'Repair on every mic: noise, clipping, wind and bad rooms',
      'Mismatched mics and levels matched between speakers and scenes',
      'The music and sound effects in your edit mixed to picture',
      'Light sound effects added where the cut needs them',
      'Final mix delivered to YouTube and streaming loudness specs, checked on small speakers',
      'Mix synced to your timeline, stems on request',
    ],
    problems: [
      {
        title: 'Four or more people, every mic hearing everyone',
        body: 'Lav mics on a group pick up each other. Left alone you get a hollow, phasey sound. Automatic tools cut words off or pump. I go through the conversation by hand and decide which mics stay open, so it sounds natural.',
      },
      {
        title: 'Big rooms and echo',
        body: 'Warehouses and large sets put reverb on every voice. I remove the room from the dialogue without leaving it thin or robotic.',
      },
      {
        title: 'Shoots that are loud, fast and outdoors',
        body: 'Wind, engines, crowds and people talking over each other at different volumes. I get each voice clear and even while keeping the energy of the moment.',
      },
    ],
    priceFactors: [
      'Runtime of the episode',
      'Number of microphones',
      'Recording conditions (room, wind, background noise)',
      'How much sound effects work is needed',
      'Episodes in the season',
      'Turnaround time',
    ],
    faqs: [
      {
        q: 'What should my editor send?',
        a: 'An AAF from Premiere, Resolve or whatever your editor cuts in, with each mic on its own track and handles on the clips, plus a reference video with burned-in timecode. I work straight from that, so the mix drops back into the timeline in sync. If an AAF is not possible, stems or separate WAV files per mic and a reference video work too. Send what you have and I will tell you the best way forward.',
      },
      {
        q: 'Can you add music and sound effects, or only mix what is there?',
        a: 'The episode mix covers the music and effects your editor has placed, plus light sound effects where the cut needs them. Fuller sound design, such as transitions, stingers and a sound palette for the show, and original music cues and themes are quoted separately.',
      },
      {
        q: 'What loudness do you deliver to?',
        a: 'For YouTube I deliver around -14 LUFS integrated with controlled true peaks, which is what the platform normalizes to. If the show also goes out on a streaming service or as an audio podcast, I deliver a separate master to that spec.',
      },
      {
        q: 'How fast is the turnaround?',
        a: 'It is scheduled around your edit and release date. For a weekly show we agree a delivery day, and rush is available when an episode comes in late.',
      },
      {
        q: 'Do you work with a show every week?',
        a: 'Yes. Most of my work is ongoing series. Recurring shows get a set delivery schedule and a lower per-episode rate.',
      },
    ],
    work: ['subjects', 'hot-laps'],
  },
  {
    slug: 'podcast-editing-mixing',
    kind: 'format',
    name: 'Podcast audio editing and mixing',
    short:
      'Clean, even, professional-sounding episodes delivered on schedule, for audio and video podcasts.',
    metaTitle: 'Podcast Audio Editing, Mixing & Mastering',
    metaDescription:
      'Podcast audio editing, mixing and mastering by an engineer with 250+ episodes for TMG Studios. Mic cleanup, noise removal and level matching.',
    h1: 'Podcast audio editing, mixing and mastering',
    intro:
      'I spent three years as the in-house engineer at TMG Studios mixing every show on the network, then kept going as a contractor. Your episode gets the same treatment: clean voices, consistent levels, and a master that meets platform specs every time.',
    quotedPer: 'Quoted per episode or per month',
    includes: [
      'Audio editing: mic bleed, bumps, coughs and clicks cleaned up',
      'Noise, hum and room cleanup',
      'Level matching between hosts and guests',
      'EQ and compression tuned to each voice',
      'Removal of clicks, plosives and harsh sibilance',
      'Intro, outro, music and ad breaks mixed in',
      'Master at podcast loudness (-16 LUFS stereo)',
      'WAV and MP3 delivery, ready to upload',
    ],
    problems: [
      {
        title: 'One host is loud, the guest is quiet',
        body: 'Listeners should never reach for the volume. I even out every speaker so the episode plays at one comfortable level.',
      },
      {
        title: 'Remote guests on bad connections',
        body: 'Laptop mics, echoey kitchens and call compression. I clean up what the recording gave you and match it to the host as closely as it will go.',
      },
      {
        title: 'Every episode sounds a bit different',
        body: 'I build a session template for your show so the sound stays consistent from episode to episode, whoever recorded it.',
      },
    ],
    priceFactors: [
      'Runtime of the episode',
      'Number of speakers and mics',
      'Condition of the recording',
      'Episodes per month',
    ],
    faqs: [
      {
        q: 'Do you edit content too?',
        a: 'No. I edit the audio, not the content: cleaning up each mic, removing noises and fixing levels. Deciding what stays in the episode and cutting it for length stays with you or your editor, and I work on the finished cut.',
      },
      {
        q: 'Can you handle a video podcast?',
        a: 'Yes. I prefer to work from your editor’s AAF, and stems or separate files work too. I deliver audio that lines up with your timeline, with a separate master for audio platforms if you publish in both places.',
      },
      {
        q: 'What format should I send?',
        a: 'One WAV file per speaker is best. If you recorded with Riverside, Zencastr or SquadCast, send the separate tracks they give you. A single mixed file also works, with less room for repair.',
      },
      {
        q: 'Do you offer monthly rates?',
        a: 'Yes. Any recurring show gets a lower per-episode rate than one-off episodes, and a fixed delivery day.',
      },
    ],
    work: ['tmg-studios'],
  },
  {
    slug: 'commercials-branded-content-short-films',
    kind: 'format',
    name: 'Commercials, branded content and short films',
    short:
      'Dialogue editing, repair, sound design, music and a final mix for spots, branded videos and short films, delivered to the spec you are given.',
    metaTitle: 'Audio Post for Commercials, Branded Content & Short Films',
    metaDescription:
      'Remote audio post for commercials, branded content and short films: dialogue editing and repair, sound design, original music and a final mix to spec.',
    h1: 'Audio post for commercials, branded content and short films',
    intro:
      'The same post audio I do for shows, on shorter and tighter projects: clean dialogue, sound design that carries the cut, music where it helps, and a final mix delivered to the spec your platform or client gives you. I prefer working from your editor’s AAF so it drops straight back into the timeline, and stems or separate files work too.',
    quotedPer: 'Quoted per project',
    includes: [
      'Dialogue editing and repair on every mic',
      'Sound design, ambience and transitions built to picture',
      'Original music when the project needs it, or your licensed tracks mixed under the dialogue',
      'Final mix to the loudness and file spec you are given',
      'Worked from your editor’s AAF or stems and delivered back in sync',
      'Stems and alternate versions on request',
    ],
    problems: [
      {
        title: 'Location audio that did not survive the shoot',
        body: 'Wind, traffic, a noisy venue or a mic that clipped. I repair it so the take you want to use is a take you can use.',
      },
      {
        title: 'A short with no sound world yet',
        body: 'Picture is locked and all you have is production dialogue. I build the ambiences, effects and transitions that make each scene feel real.',
      },
      {
        title: 'A delivery spec you have not seen before',
        body: 'Platforms, agencies and festivals each ask for their own loudness and file formats. Send me the spec and I deliver to it.',
      },
    ],
    priceFactors: [
      'Runtime',
      'Number of mics and condition of the location audio',
      'How much sound design is needed',
      'Whether original music is needed',
      'Number of versions and cutdowns',
      'Turnaround time',
    ],
    faqs: [
      {
        q: 'Do you do the music too?',
        a: 'Yes. I compose original music, including a score for an original short film for TMG Studios, and I also mix licensed tracks you supply. Usage of original music is agreed up front and written into the quote.',
      },
      {
        q: 'What should my editor send?',
        a: 'An AAF with each mic on its own track and handles on the clips, a reference video with burned-in timecode, and the delivery spec if you have one. If an AAF is not possible, stems or separate WAV files work too.',
      },
      {
        q: 'Can you mix cutdowns and alternate versions?',
        a: 'Yes. If your editor cuts shorter versions, I mix each one so it sounds finished rather than chopped from the long version. Tell me how many versions you need when you ask for a quote.',
      },
      {
        q: 'Do you work with agencies and production companies?',
        a: 'Yes. I work remotely with the editor and producer, share files through Frame.io, Dropbox or whatever the team already uses, and deliver on the schedule the job needs.',
      },
    ],
    work: ['company-lot', 'tmg-studios'],
  },
  {
    slug: 'dialogue-editing-repair',
    kind: 'job',
    name: 'Dialogue editing and repair',
    short:
      'Every mic cleaned and edited by hand: noise, clipping, wind, bad rooms and mismatched mics fixed, so the dialogue is clear before the mix starts.',
    metaTitle: 'Dialogue Editing & Audio Repair',
    metaDescription:
      'Dialogue editing and audio repair for YouTube shows and video: noise, clipping, wind, echo and mismatched mics fixed by hand. Send a clip for a free assessment.',
    h1: 'Dialogue editing and repair',
    intro:
      'Most dialogue problems start on the shoot: wind across a lav, a room that rings, a mic that clipped, two people on mics that sound nothing alike. I clean and edit every mic by hand so the voices are clear and even before the mix starts. I have worked with TMG Studios since 2018, and they still call me when a recording comes back broken.',
    quotedPer: 'Quoted per episode or per project',
    includes: [
      'Dialogue editing by hand: each mic opened and closed through the conversation, overlaps tidied',
      'Noise, hum and hiss removal',
      'Wind and handling noise removal',
      'De-reverb for bad rooms',
      'Repair of clipped and distorted peaks',
      'Mismatched mics matched so every speaker sounds like the same show',
      'Clothing rustle, lav bumps and clicks cleaned up',
      'A free, honest assessment of what is fixable before you commit',
    ],
    problems: [
      {
        title: 'Wind across the microphones',
        body: 'Low rumble and gusts that bury the voice. I separate speech from wind and rebuild what the gusts covered, as on an interview series filmed on a moving go-kart.',
      },
      {
        title: 'Bad rooms',
        body: 'Reverb makes dialogue tiring to listen to and hard to understand. De-reverb done carefully pulls the voice forward and keeps it human.',
      },
      {
        title: 'Mismatched mics',
        body: 'A lav on one guest, a camera mic on another, a different room after lunch. I match tone and level so the cut does not jump every time someone new speaks.',
      },
      {
        title: 'One-click AI cleanup made it worse',
        body: 'Automatic enhancers can leave voices watery or swallow the ends of words. I use the same class of tools by hand, a little at a time, and stop before the artifacts start.',
      },
    ],
    priceFactors: [
      'Length of the material',
      'How severe the problems are',
      'Number of mics',
      'Turnaround time',
    ],
    faqs: [
      {
        q: 'What is dialogue editing?',
        a: 'Going through each mic by hand: deciding which mic is open at each moment, removing bumps, clicks and noise, and tidying where people talk over each other. It is audio editing, not story editing. What stays in the cut is your editor’s call.',
      },
      {
        q: 'Can every recording be saved?',
        a: 'No, and I will tell you when it cannot. Heavy clipping across a whole take or a voice completely buried under music has limits. Send a sample first and I will tell you what to expect.',
      },
      {
        q: 'What do you use?',
        a: 'Mostly iZotope RX and Pro Tools, combined with manual editing. The tools matter less than knowing how far to push them before the voice stops sounding like a person.',
      },
      {
        q: 'Can you repair a single scene?',
        a: 'Yes. A single scene or interview is welcome, as well as a full episode or season.',
      },
      {
        q: 'How should I send the audio?',
        a: 'Send the original recordings or an AAF that points to them, not an export that has already been processed or compressed. Untouched files give the best results.',
      },
    ],
    work: ['hot-laps', 'subjects'],
  },
  {
    slug: 'mixing-mastering',
    kind: 'job',
    name: 'Final mix and mastering',
    short:
      'Voices, music and effects balanced to picture, then delivered to YouTube and streaming loudness specs and synced back into your timeline.',
    metaTitle: 'Audio Mixing & Mastering for Video',
    metaDescription:
      'Final mix and mastering for YouTube shows and video: dialogue, music and effects balanced to picture, delivered to YouTube and streaming loudness specs.',
    h1: 'Final mix and mastering',
    intro:
      'The dialogue is clean and the edit is locked. The mix is where it starts to sound like a show: every voice at the same comfortable level, music and effects supporting the moment instead of fighting it, and a final master at the loudness YouTube and streaming platforms expect.',
    quotedPer: 'Quoted per episode or per project',
    includes: [
      'Level matching between speakers, scenes and segments',
      'EQ and compression tuned to each voice',
      'Removal of clicks, plosives and harsh sibilance',
      'The music and sound effects in your edit balanced under the dialogue',
      'Light sound effects added where the cut needs them',
      'Master at YouTube and streaming loudness, checked on phones, earbuds and TV speakers',
      'Mix delivered in sync with your timeline, stems on request',
      'A separate podcast master if the show also goes out as audio',
    ],
    problems: [
      {
        title: 'It sounds homemade',
        body: 'The content is good and the audio gives it away: thin voices, uneven volume, music that is too loud or too quiet. A proper mix makes it sound like it was made on purpose.',
      },
      {
        title: 'Viewers keep adjusting the volume',
        body: 'Quiet passages, loud laughs, one speaker far from the mic. I even everything out so it plays at one comfortable level from start to finish.',
      },
      {
        title: 'Different platforms, different specs',
        body: 'YouTube, streaming services and podcast apps expect different loudness. I deliver to each spec so nothing gets turned down, squashed or rejected.',
      },
    ],
    priceFactors: [
      'Runtime',
      'Number of speakers and mics',
      'Condition of the recording',
      'How many music and effects tracks are in the edit',
      'Number of episodes',
    ],
    faqs: [
      {
        q: 'What is the difference between editing, mixing and mastering?',
        a: 'Dialogue editing is cleaning up the recording itself: deciding which mics are open, cutting out bumps and noises, tidying overlaps. Mixing is balancing the parts: each voice, the music, the effects. Mastering is the final pass so it is the right loudness and sounds good on phones, earbuds, TVs and speakers. For a show I usually do all three as one job.',
      },
      {
        q: 'Do you edit the content as well?',
        a: 'No. I edit the audio, not the content. Choosing what stays in, cutting for length and removing tangents stays with you or your editor, and I work on the finished cut.',
      },
      {
        q: 'What should my editor send?',
        a: 'An AAF of the locked cut with each mic, music track and effect on its own track, plus a reference video. I mix from that and send back audio that lines up with the timeline. Stems or separate files work too.',
      },
      {
        q: 'My recording has real problems. Is this the right service?',
        a: 'If there is heavy wind, echo, clipping or background noise, it needs dialogue repair before it can be mixed. Send a clip and I will tell you which it is. Repair and the mix can be quoted together as one price.',
      },
    ],
    work: ['subjects', 'tmg-studios'],
  },
  {
    slug: 'sound-design-music',
    kind: 'job',
    name: 'Sound design and original music',
    short:
      'Transitions, stingers, themes and music cues made for your show, from a producer with 200M+ streams.',
    metaTitle: 'Sound Design & Original Music for Shows',
    metaDescription:
      'Transitions, stingers, original themes, music cues and sound design for YouTube shows, podcasts, commercials and short films, from a producer with 200M+ streams.',
    h1: 'Sound design and original music',
    intro:
      'A show people recognize with their eyes closed. I build the transitions, stingers and sound palette that tie a show together, and write themes and cues so you are not picking through the same stock library as everyone else.',
    quotedPer: 'Quoted per package, separate from the mix',
    includes: [
      'Transitions, stingers and bumpers',
      'Original theme and intro music',
      'Music cues written for the show',
      'Background ambiences and beds',
      'Custom sound effects',
      'Scoring to picture for trailers, spots and short films',
      'Alternate lengths and stems for your editor',
    ],
    problems: [
      {
        title: 'Stock music that sounds like stock music',
        body: 'Library tracks turn up on a hundred other channels. An original theme is yours alone and can be cut into every length your editor needs.',
      },
      {
        title: 'A show with a world to build',
        body: 'For Company Lot I composed music, effects and ambiences to match a dystopian setting, and built retro sci-fi sound assets for the TMG Podcast brand.',
      },
      {
        title: 'Music and dialogue fighting each other',
        body: 'Because I mix dialogue for a living, I write music that leaves space for the voice.',
      },
    ],
    priceFactors: [
      'Number and length of pieces',
      'Scoring to picture versus standalone themes and cues',
      'Number of alternate versions and stems',
      'How the music will be used',
    ],
    faqs: [
      {
        q: 'Is this part of the episode mix?',
        a: 'No. The episode mix covers the music and effects your editor places, plus light effects where the cut needs them. A sound design package or original music is quoted on its own, and once it exists your editor can reuse it in every episode.',
      },
      {
        q: 'Who owns the music?',
        a: 'Usage is agreed up front and written into the quote. For most shows that means a license to use the music across your episodes and promotion without ongoing fees.',
      },
      {
        q: 'What styles do you write?',
        a: 'My production work runs from hip-hop to metal, and my show work from comedy podcast themes to dystopian sci-fi. Send references for what you have in mind.',
      },
      {
        q: 'Can you match the sound of an existing show?',
        a: 'I can write in the same spirit and energy as a reference without copying it, and I can extend an existing sound palette with new pieces that fit.',
      },
    ],
    work: ['company-lot', 'tmg-studios'],
  },
];

export const jobs = services.filter((s) => s.kind === 'job');
export const formats = services.filter((s) => s.kind === 'format');

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
