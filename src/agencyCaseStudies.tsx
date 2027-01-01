import type { CaseStudy, CsImage } from './components/CaseStudyTemplate';

/*
 * Projects designed through an agency. Every fact comes from the portfolio projects brief.
 * Names, scores and QR codes on the screens are sample data, and the photos are not event photos.
 */

const shot = (slug: string) => (name: string, alt: string, width = 3840, height = 2160): CsImage => ({ src: `/images/${slug}-${name}.webp`, alt, width, height });
const credit = 'Agency: PurpleGlo';
const facts = (client: string, role: string, tools: string) => [
  { label: 'Client', value: client },
  { label: 'Role', value: role },
  { label: 'Year', value: '2026' },
  { label: 'Tools', value: tools },
];
const light = { highlight: '#FAF8F5', cream: '#FFFFFF', tint: '#FAF8F5' };
const sample = 'Names and scores on the screens are sample data.';

const f1 = shot('adnoc-f1');
const liwa = shot('liwa-adnoc');
const sand = shot('messages-in-the-sand');
const run = shot('abu-dhabi-marathon');
export const adnoc: CaseStudy = {
  slug: 'adnoc',
  title: 'ADNOC',
  plain: true,
  tagline: 'Pump a tire. Pull a rope. Write in the sand. Plan a marathon. Four event projects, designed for the Abu Dhabi Grand Prix, the Liwa festival and the ADNOC Abu Dhabi Marathon.',
  theme: { primary: '#040A26', accent: '#0F4F96', soft: '#D6E9F7', ...light },
  roles: facts('ADNOC', 'UI/UX design', 'Figma'),
  credit,
  heroImage: shot('adnoc')('hero', 'A dark blue race car on a floodlit marina circuit at dusk, with the ADNOC logo in the sky.', 2688, 1400),
  screens: [
    {
      title: 'Seven challenges, one race weekend.',
      text: 'For ADNOC’s stand at the Formula 1 Etihad Airways Abu Dhabi Grand Prix 2026, I designed 64 screens across 12 experiences. Each game leads with one big number or one action.',
      items: [
        { title: 'Power Sprint', text: 'Up to four riders against a pro score of 1,400. Warm up for 30 seconds, then sprint for 20.', image: f1('power-sprint', 'Power Sprint result screen: You beat the pro, 900 points to every rider, over cyclists on a floodlit track.') },
        { title: 'Pressure Perfect', text: 'Pump the tire. Stop on the target.', image: f1('pressure-perfect', 'Pressure Perfect: 21.4 psi in large type, a Keep pumping pill, and a bar with the 23.0 psi target in green.') },
        { title: 'Torque Challenge', text: 'Keep the dot near the center line and hold the car through the turn.', image: f1('torque-challenge', 'Torque Challenge at the turn 5 hairpin: a green dot near the center line, with a map of the Yas Marina circuit.'), half: true },
        { title: 'Pit Strategy', text: 'Softs, hards or stay out. Read the race and make the call.', image: f1('pit-strategy', 'Pit Strategy asks Do you pit now? with three choices: pit for softs, pit for hards, or stay out.'), half: true },
        { title: 'Design to Drive', text: 'Kids see their own colored car join the others on the Yas Marina track.', image: f1('design-to-drive', 'Design to Drive: six colored cars with name tags on the Yas Marina track, seen from above.') },
      ],
      more: [
        { title: 'Brake Zone', text: 'Brake at the right moment before a corner.' },
        { title: 'Beat The Clock', text: 'React when the start lights go out.' },
      ],
      note: sample,
    },
    {
      title: 'One pass for every station.',
      text: 'Fans register with a selfie and get a QR pass on their phone. They scan it at each station, and Racing DNA, a results wall, turns their scores into a driver profile.',
      layout: 'side',
      items: [
        { title: 'Phone pass', text: 'Points, badges and challenges, with no app to install.', image: f1('motion-pass', 'The digital pass on a phone: 2,450 points, six badges, a list of challenges, and a Show my QR button.', 2160, 4680) },
        { title: 'Rewards Garage', text: 'The fan’s profile, ready to show the rewards team.', image: f1('rewards-garage', 'The Rewards Garage profile: 4,170 points, five of six badges, and the stations visited.', 2160, 3840) },
      ],
    },
    {
      title: 'The opponent looks you in the eye.',
      text: 'Two strength games for the Liwa festival: tug of war, and Al Mataraha, a traditional arm wrestling match. Players sign up on a kiosk, then the match moves to a big wall so the crowd can follow.',
      items: [
        { title: 'Tug of War', text: 'One player or a named team against the machine, with the pulling force shown live.', image: liwa('tug-of-war', 'Tug of War on the wall: five opponents pull a rope toward the player, with the team name and a total pulling force of 312 kg.') },
        { title: 'Al Mataraha', text: 'One player against a digital opponent.', image: liwa('mataraha-camp', 'Al Mataraha in the ADNOC Camp theme: an opponent grips the player’s hand across a table, with tents and road signs behind.'), half: true },
        { title: 'Team leaderboard', text: 'Shown in ADNOC Camp, the second of two complete themes.', image: liwa('leaderboard', 'Leaderboard in the ADNOC Camp theme: eight teams, with Team Falcon marked as you in fourth place.'), half: true },
      ],
      note: sample,
    },
    {
      title: 'Write on glass. Read it in sand.',
      text: 'Messages in the Sand is a digital guest book for the Liwa International Festival. Guests write with a finger on a tablet, and the same words appear in sand on a tall screen.',
      items: [
        { title: 'The tablet and the wall', text: 'Earlier messages fade back while the new one glows.', image: sand('hero', 'The tablet and the wall side by side: Make good memories is handwritten on the tablet, and the same words appear in sand on the tall screen.') },
        { title: 'Room to write', text: 'The writing area fills most of the tablet. Only two buttons sit below it.', image: sand('write', 'The writing screen: a handwritten message with a sun and a palm tree, and two buttons below.', 3840, 2400), half: true },
        { title: 'Something to keep', text: 'A QR code lets guests take their message with them.', image: sand('thanks', 'The thank you screen with a QR code labeled Take a copy with you.', 3840, 2400), half: true },
      ],
      note: 'The QR code and the messages are sample data.',
    },
    {
      title: 'Same content. Clearer steps.',
      text: 'The ADNOC Abu Dhabi Marathon kiosk builds a personal training plan. My review found a dead Next button, an expired offer date and a long disclaimer, so I redesigned all nine screens and kept the message.',
      items: [
        { title: 'Choose your race', text: 'The selected distance turns yellow.', image: run('race', 'Choose your race: five distance tiles with 5 km selected in yellow, over a blue Abu Dhabi skyline.') },
        { title: 'Before', text: 'The original loading screen, with a flat bar.', image: run('before', 'The original loading screen: 70 percent above a flat yellow progress bar.'), half: true },
        { title: 'After', text: 'A progress ring with the percentage in the center.', image: run('creating', 'The redesigned loading screen: a yellow progress ring with 70 percent in the center.'), half: true },
        { title: 'Component library', text: 'Buttons, fields, option cards and distance tiles, all built with auto layout.', image: run('components', 'The component library on a blue background, from buttons to checkboxes.', 4600, 854), strip: true },
      ],
      note: 'The data on the screens is sample data.',
    },
  ],
  ethos: {
    title: 'The choices that shaped it.',
    principles: [
      { title: 'One system for the F1 set', body: 'Early versions looked like separate products. I rebuilt them so every game shares the same buttons, instruction pills, countdown and result layout.' },
      { title: 'The real circuit', body: 'Wherever a track appears in the F1 games, it is the real shape of Yas Marina.' },
      { title: 'Two full themes for Liwa', body: 'I made midday dunes and ADNOC Camp as complete flows, so the client could compare them side by side.' },
      { title: 'Seven screens became four', body: 'In the sand guest book, writing and sharing happen on one screen, with no ink choices to slow people down.' },
    ],
  },
  designSystem: {
    title: 'Blue to act, yellow to score.',
    body: <p>In the F1 games, blue is for buttons, yellow is for points and highlights, and deep navy fades the images. Inter stands in for ADNOC Sans.</p>,
    tokens: { colors: [{ name: 'Blue', value: '#0075C9' }, { name: 'Yellow', value: '#FED10A' }, { name: 'Deep navy', value: '#040A26' }], font: 'Inter' },
  },
  stats: {
    title: 'The scope.',
    items: [
      { value: 64, unit: 'screens', label: 'For the Grand Prix, across 12 experiences' },
      { value: 27, unit: 'screens', label: 'For the strength games, in each of two themes' },
      { value: 9, unit: 'screens', label: 'Redesigned for the marathon' },
      { value: 4, unit: 'screens', label: 'For the sand guest book tablet' },
    ],
  },
  footerFacts: ['Client: ADNOC', credit, 'Messages in the Sand: for the Liwa International Festival'],
};

const aldar = shot('live-aldar');
export const liveAldar: CaseStudy = {
  slug: 'live-aldar',
  title: 'Live Aldar',
  plain: true,
  tagline: 'Race a jet ski. Chase the fastest lap of Yas Marina. Spin for a prize. I designed seven experiences for Aldar at the Abu Dhabi Grand Prix 2026, all opened by one QR pass.',
  theme: { primary: '#0E1B20', accent: '#1F7F8C', soft: '#DDF1F4', ...light },
  roles: facts('Aldar', 'UI/UX design', 'Figma'),
  credit,
  heroImage: aldar('hero', 'Three tall screens: the live leaderboard, the jet ski race with position, time and collected logos, and the prize wheel.'),
  screens: [
    {
      title: 'Race, match, win.',
      items: [
        { title: 'Sprint Bike', text: 'One rider, one lap of Yas Marina. A moving dot on the full track map shows progress at a glance.', image: aldar('sprint-bike', 'Sprint Bike race: lap time 00:41.27, speed 38 km/h, and a rider dot on a map of the Yas Marina circuit.') },
        { title: 'AI Dream Builder', text: 'Answer three lifestyle questions and meet the Aldar communities that fit you.', image: aldar('dream-builder', 'AI Dream Builder result titled Made for you: three communities with match scores, the best match first.') },
      ],
      more: [
        { title: 'Marsa Waterfront', text: 'A jet ski game played by stepping on floor tiles, with a Compete flow and a Collaborate flow.' },
        { title: 'Leaderboard and Rewards', text: 'A live ranking and a prize counter, in landscape and portrait.' },
      ],
      note: sample,
    },
    {
      title: 'One pass opens everything.',
      text: 'Register once, get a QR pass and send it by email. The same pass connects every experience.',
      layout: 'side',
      items: [
        { title: 'Activate your pass', text: 'Register once, then play.', image: aldar('pass', 'Activate your pass start screen over a marina, with a Tap to start button.', 2160, 3840) },
        { title: 'F1 AI Photo Booth', text: 'A three-question quiz, a pit crew role and a portrait to keep.', image: aldar('photo-booth', 'Photo booth result: a portrait of a pit crew member labeled Wheel gun operator, with a Print portrait button.', 1080, 1920) },
        { title: 'Spin the Wheel', text: 'Approach, spin, see the result and claim the prize.', image: aldar('spin-wheel', 'Tap to spin: a prize wheel with the Aldar logo in the center and a Spin button.', 2160, 3840) },
        { title: 'Leaderboard', text: 'The top three step forward. Everyone else stays easy to find.', image: aldar('leaderboard', 'Aldar leaderboard: the top three players on raised cards, with places four to ten in a list.', 2160, 3840) },
      ],
    },
  ],
  ethos: {
    title: 'The choices that shaped it.',
    principles: [
      { title: 'One screen per step', body: 'I followed the event deck step by step, with no added features.' },
      { title: 'Progress at a glance', body: 'The bike race shows the full track map with a moving rider dot.' },
      { title: 'Room for the game', body: 'The Aldar logo appears only on the first and last screens of a flow.' },
      { title: 'Two button styles', body: 'One primary and one secondary style run through all seven experiences.' },
    ],
  },
  designSystem: {
    title: 'Turquoise leads, yellow wins.',
    body: <p>A black base with glass panels. Turquoise is the main accent, yellow marks wins and rewards, and terracotta is for the start lights. Titles mix Poppins ExtraLight and Bold.</p>,
    tokens: { colors: [{ name: 'Turquoise', value: '#7AC9D4' }, { name: 'Yellow', value: '#FFD059' }, { name: 'Terracotta', value: '#F07E48' }], font: 'Poppins' },
  },
  stats: {
    title: 'The scope.',
    items: [
      { value: 43, unit: 'screens', label: 'Designed in Figma' },
      { value: 7, unit: 'experiences', label: 'From registration to rewards' },
      { value: 4, unit: 'sizes', label: 'Displays of 32, 55, 65 and 85 inches' },
    ],
  },
  footerFacts: ['Client: Aldar', credit, 'Designed in: Figma'],
};

const dm = shot('dubai-municipality');
export const dubaiMunicipality: CaseStudy = {
  slug: 'dubai-municipality',
  title: 'Dubai Municipality',
  plain: true,
  tagline: 'Travel through eight eras of Dubai. Take your photo in the old city. Then send an idea for its future to a giant LED wall. Three connected experiences for Dubai Municipality’s stand at GITEX 2026.',
  theme: { primary: '#1E212E', accent: '#0D1280', soft: '#E1E2F4', ...light },
  roles: facts('Dubai Municipality', 'UI/UX design', 'Figma'),
  credit,
  heroImage: dm('led-wall', 'Imagine Future Dubai on the LED wall: idea cards float over the Dubai skyline, with a QR code to share an idea.'),
  screens: [
    {
      title: 'Type an idea. See it on the skyline.',
      text: 'Visitors scan a QR code on the LED wall, pick a theme, write an idea and get an AI image of it. Once the team approves it, the idea joins the skyline on the wall.',
      items: [
        { title: 'Seven steps in English', text: 'Visitors see where their idea is at each step: sent, being checked, then on the big screen.', image: dm('phone-en', 'Seven phone screens in English, from the start screen to You’re on the big screen.', 4600, 1266), strip: true },
        { title: 'Seven steps in Arabic', text: 'The Arabic layouts are fully mirrored, not just translated.', image: dm('phone-ar', 'The same seven phone screens in Arabic, with mirrored layouts.', 4600, 1266), strip: true },
        { title: 'Team web app', text: 'Staff approve or reject ideas, edit titles and control what the big screen shows.', image: dm('web-app', 'The submissions page: a list of pending ideas on the left, and one idea with Reject and Approve buttons on the right.', 2880, 1800) },
      ],
      note: sample,
    },
    {
      title: 'Eight eras. Three walls. One touch.',
      text: 'The Time Portal (بوابة الزمن) is a touchscreen that controls a three-wall projection room. Visitors pick an era, from Saruq Al Hadid to today, and the film plays around them.',
      items: [
        { title: 'Choose your era', text: 'Eight eras on one timeline.', image: dm('portal-eras', 'Time Portal, Choose your era: eight numbered points with a photo and a name for each era.'), half: true },
        { title: 'Start your era', text: 'The Arabic version of the next step.', image: dm('portal-ar', 'Time Portal in Arabic: one era with its photo, a short description and a start button.'), half: true },
      ],
    },
    {
      title: 'Step into old Dubai.',
      text: 'Dubai Through Time is a photo booth kiosk. Visitors choose an era, take a photo, and AI places them in old Dubai. They save the picture with a QR code.',
      layout: 'side',
      items: [
        { title: 'Pick an era', text: 'Swipe to explore, then tap to choose.', image: dm('booth-eras', 'Photo booth, Choose your era: a large card for the 1960s creek trading days and a yellow button.', 2158, 3840) },
        { title: 'Keep the picture', text: 'The finished keepsake.', image: dm('keepsake', 'A keepsake: an AI-generated portrait on the Dubai creek, labeled 1960s, Creek trading days.', 2160, 3840) },
      ],
    },
  ],
  ethos: {
    title: 'The choices that shaped it.',
    principles: [
      { title: 'Two full languages', body: 'Every screen has its own English and Arabic version.' },
      { title: 'Nothing without approval', body: 'Nothing reaches the wall until the team approves it. Staff can also remove an idea that is already live.' },
      { title: 'Their own words', body: 'After client feedback, visitors write their own idea under a theme instead of choosing from a fixed list.' },
      { title: 'One look', body: 'The three experiences share one look, so the stand feels like a single product.' },
    ],
  },
  designSystem: {
    title: 'Yellow means go.',
    body: <p>Charcoal and midnight blue set the scene, and sunrise yellow is for actions. The colors come from the Dubai Municipality brand system, with Dubai Font in both languages.</p>,
    tokens: { colors: [{ name: 'Sunrise yellow', value: '#FFB313' }, { name: 'Midnight blue', value: '#0D1280' }, { name: 'Charcoal', value: '#1E212E' }], font: 'Dubai Font' },
  },
  footerFacts: ['Client: Dubai Municipality', credit, 'Designed in: Figma'],
};

const du = shot('duroor');
export const duroor: CaseStudy = {
  slug: 'duroor',
  title: 'Live by the Duroor',
  plain: true,
  tagline: 'The Duroor is the traditional Emirati star calendar. I turned it into a year you can play. Choose the life of a pearl diver, a fisherman or a date farmer, turn the wheel, and decide what to do at each stop.',
  theme: { primary: '#211F2B', accent: '#8A6426', soft: '#F3EBDA', ...light },
  roles: facts('Al Hosn', 'Game design, UI design and build', 'Figma, HTML, Claude, Vercel'),
  credit,
  live: { href: 'https://al-hosn-coral.vercel.app', label: 'Play the game' },
  heroImage: du('start', 'The start screen: an ivory and gold calendar wheel beside three lives to choose from, pearl diver, fisherman and date farmer.'),
  screens: [
    {
      title: 'Live a year, one turn at a time.',
      items: [
        { title: 'Enter a life', text: 'Each life has its own story, photos, colors and questions.', image: du('intro', 'An intro scene titled The Great Dive: pearl divers work on a wooden boat at sunrise.') },
        { title: 'Read the signs', text: 'Turn the wheel, read what the wind, sea, land and stars are doing, then answer before the timer ends.', image: du('question', 'A question in the pearl diver’s year: a merchant offers money for one more trip, with 43 seconds left and a clue about the sea.'), half: true },
        { title: 'Make the call', text: 'Every question comes from what the calendar says about that time of year.', image: du('right', 'The right answer in green: turn it down and keep the boat ashore, with a short reason.'), half: true },
        { title: 'See your year', text: 'The year replays with a final score.', image: du('result', 'The year result: 6 of 7 right calls, with each stop listed by season and date.') },
      ],
      more: [
        { title: 'The wheel', text: 'The full Duroor year, with four seasons, ten-day periods called ders, and the months around the edge.' },
        { title: 'Kiosk behavior', text: 'The year cycles while idle, and the game resets after two minutes without a touch.' },
      ],
    },
    {
      title: 'From a quiz to a life.',
      text: 'An early concept asked players to match a card to a season on a colored wheel. The final game keeps the wheel, calms it down and puts players inside the year.',
      items: [
        { title: 'Early concept', text: 'Ten cards, four colored seasons and a 12-second timer.', image: du('early-wheel', 'An early concept, The Duroor Wheel: a question card on the left and a wheel with four colored seasons on the right.', 3200, 1800), half: true },
        { title: 'Final game', text: 'An ivory and gold instrument, and a life to choose.', image: du('start', 'The final start screen: an ivory and gold wheel beside three lives to choose from.'), half: true },
      ],
    },
  ],
  ethos: {
    title: 'The choices that shaped it.',
    principles: [
      { title: 'Live it, don’t read it', body: 'The starting point was a dense calendar chart. I tested several game ideas before choosing one where players live the calendar.' },
      { title: 'A calmer wheel', body: 'The final wheel looks like an ivory and gold instrument. I dropped a multicolor version because it was hard on the eyes.' },
      { title: 'Two languages', body: 'Season and der names appear in English and Arabic.' },
      { title: 'Smoother play', body: 'I removed heavy visual effects so the game runs more smoothly.' },
    ],
  },
  designSystem: {
    title: 'Ivory and gold, under the stars.',
    body: <p>The wheel sits over night-sky and photo backgrounds. Fraunces is for headings and IBM Plex Sans Arabic is for text.</p>,
  },
  stats: {
    title: 'The scope.',
    items: [
      { value: 27, unit: 'screens', label: 'Designed in Figma' },
      { value: 3, unit: 'lives', label: 'Pearl diver, fisherman and date farmer' },
      { value: 7, unit: 'stops', label: 'In each life' },
    ],
  },
  footerFacts: ['Client: Al Hosn', credit, 'Built with: HTML'],
};

const a2 = shot('a2rl-stem');
/** One 1080 x 1920 kiosk screen */
const k = (name: string, alt: string) => a2(name, alt, 1080, 1920);
export const a2rlStem: CaseStudy = {
  slug: 'a2rl-stem',
  title: 'Path 2 A2RL STEM',
  plain: true,
  tagline: 'Tap a passport. Get a hello by name. Then open up a drone, a lunar rover or a race car and see how it works. I designed ten touchscreen flows for Path 2 A2RL, a STEM program for students and families.',
  theme: { primary: '#110F46', accent: '#C4000D', soft: '#E4E3F6', ...light },
  roles: facts('A2RL', 'UI/UX design and prototypes', 'Figma, HTML prototypes, Claude'),
  credit,
  heroImage: a2('hero', 'Start screens from the kiosks side by side: Vehicle Evolution, Meet the Drone, Meet the Rover, Meet the QCar and Meet the Underwater ROV.', 3840, 2000),
  screens: [
    {
      title: 'It starts with a passport.',
      text: 'Visitors register once and link a passport. Every kiosk after that reads the passport, so nobody types their name twice.',
      layout: 'flow',
      cover: a2('wall-registration', 'Wide welcome screen for the registration area with the Path 2 A2RL Students League logo.', 2876, 700),
      items: [
        { title: 'Welcome', text: 'One question and one button.', image: k('reg-welcome', 'Registration start screen with a race car and a start button.') },
        { title: 'About you', text: 'The fields change for students, visitors, teachers and parents.', image: k('reg-about', 'Tell us about yourself: a form with name, age, school, grade and contact fields filled in.') },
        { title: 'Interests', text: 'Competitions that do not fit the age group are dimmed.', image: k('reg-interests', 'Competitions of interest: eight cards for a high school student, with two dimmed.') },
        { title: 'Checked in', text: 'Tap the passport and the visitor is ready to explore.', image: k('reg-done', 'Link your passport: a large check mark and the words Visitor is checked in.') },
      ],
    },
    {
      title: 'One passport, every zone.',
      text: 'The passport links the whole visit. Visitors can explore the zones in any order, add a printed photo inside, and finish with stickers.',
      layout: 'flow',
      dark: true,
      cover: a2('passport', 'The printed passport, closed and open, with a photo on one page and a thank you message on the other.', 2059, 1544),
      items: [],
    },
    {
      title: 'Meet the drone.',
      text: 'What keeps a drone in the air? Visitors turn it around, look at the parts and read short facts.',
      layout: 'flow',
      cover: a2('wall-drone', 'Wide screen: Drone Challenge, discover the technology behind flight.', 2712, 1514),
      items: [
        { title: 'A hello by name', text: 'The same greeting opens every zone.', image: k('drone-hi', 'Hi Lea, welcome to the drone experience.') },
        { title: 'Three ways in', text: 'Parts, a 360 view or fun facts.', image: k('drone-menu', 'Choose what you want to explore: drone detail, 360 view and fun facts.') },
        { title: 'Turn it around', text: 'Spin the drone by hand, or let it rotate.', image: k('drone-360', 'Explore from every angle: a drone with reset and auto-rotate buttons.') },
        { title: 'Fun facts', text: 'Short enough to read standing up.', image: k('drone-facts', 'Drone fun facts screen.') },
      ],
    },
    {
      title: 'Take the QCar apart.',
      text: 'The QCar is a small self-driving car. I let visitors pull it open to see what is inside.',
      layout: 'flow',
      dark: true,
      cover: a2('wall-qcar', 'Wide screen: QCar Arena, discover the thinking behind the drive.', 2714, 1594),
      items: [
        { title: 'Start', text: 'The car runs off the edge, so it feels full size.', image: k('qcar-start', 'Meet the QCar start screen.') },
        { title: 'Features', text: 'Cameras, sensors and lights, each one a button.', image: k('qcar-features', 'QCar features screen.') },
        { title: 'Exploded view', text: 'One button separates the layers.', image: k('qcar-exploded', 'Explore from every angle: the QCar with its layers pulled apart.') },
        { title: 'Fun facts', text: 'The same pattern as the drone.', image: k('qcar-facts', 'QCar fun facts screen.') },
      ],
    },
    {
      title: 'From first kart to self-driving.',
      text: 'Vehicle Evolution covers four student competitions, JEVGP, EVGP, AEVGP and AGEVC, and a solar car. All five use one template, so they are easy to compare.',
      layout: 'flow',
      cover: a2('wall-evgp', 'Wide screen: EVGP, explore the power of electric efficiency.', 3286, 804),
      items: [
        { title: 'Start', text: 'Each vehicle gets its own opening screen.', image: k('ve-start', 'Vehicle Evolution start screen with the junior electric kart.') },
        { title: 'Details', text: 'Who can enter and how the race works.', image: k('ve-jevgp', 'Junior Electric Vehicle Grand Prix detail page.') },
        { title: 'Vehicle', text: 'Specs become a grid you can scan.', image: k('ve-agevc-vehicle', 'AGEVC vehicle tab: top speed, batteries, motors and safety in a two-column grid.') },
        { title: 'Skills', text: 'What a student learns by taking part.', image: k('ve-skills', 'JEVGP skills tab with expandable rows.') },
      ],
    },
    {
      title: 'Three ways into VEX.',
      text: 'VEX GO, IQ and V5 are three robotics competitions. Visitors pick one, then open the field, the rules or the ideas behind it.',
      layout: 'flow',
      dark: true,
      cover: a2('wall-vex', 'Wide screen: VEX Robotics. Design. Build. Code.', 2702, 1514),
      items: [
        { title: 'Pick a competition', text: 'Three cards with the key facts.', image: k('vex-menu', 'Choose your competition: VEX IQ, VEX V5 and VEX GO.') },
        { title: 'VEX GO', text: 'Four themed worlds to explore.', image: k('vex-go', 'VEX GO detail page.') },
        { title: 'VEX IQ', text: 'Two robots, one 60-second match.', image: k('vex-iq', 'VEX IQ Level Up page with the field and expandable rows.') },
        { title: 'VEX V5', text: 'Two against two, on a larger field.', image: k('vex-v5', 'VEX V5 detail page.') },
      ],
    },
    {
      title: 'A rover bound for the Moon.',
      text: 'Rashid Rover 2 was built in the UAE. The kiosk tells its story in short answers, and I documented the source of every line.',
      layout: 'flow',
      cover: a2('wall-rover', 'Wide screen: Rashid Rover 2, built in the UAE for lunar exploration.', 2714, 1588),
      items: [
        { title: 'Start', text: 'The rover first, words second.', image: k('rover-start', 'Meet the Rover start screen.') },
        { title: 'Choose a topic', text: 'The mission, the engineering or the far side.', image: k('rover-menu', 'Lunar rover topic menu.') },
        { title: 'The mission', text: 'One answer opens at a time.', image: k('rover-mission', 'Meet Rashid Rover 2 with expandable answers about the mission.') },
        { title: 'The far side', text: 'A point on the Moon marks the area.', image: k('rover-farside', 'Explore the far side: the Moon with a marked point and expandable answers.') },
      ],
    },
    {
      title: 'Below the surface.',
      text: 'The ROV is a robot piloted from above the water. This began as three sections. The content was short, so I made it one page.',
      layout: 'flow',
      dark: true,
      cover: a2('wall-rov', 'Wide screen: Underwater ROV, explore beneath the surface.', 2728, 1600),
      items: [
        { title: 'Start', text: 'Lights on, before a word is read.', image: k('rov-start', 'Meet the Underwater ROV start screen.') },
        { title: 'What it does', text: 'Six uses, from rescue to seafloor mapping.', image: k('rov-uses', 'Underwater ROV page with six expandable uses.') },
        { title: 'A goodbye by name', text: 'Then the kiosk resets for the next visitor.', image: k('rov-bye', 'Thank you, Lea. Returning to start in 12 seconds.') },
      ],
    },
    {
      title: 'Put yourself on the Moon.',
      text: 'The AI photo booth drops visitors into a scene. Photo and review started as two steps. They felt like one action, so I merged them.',
      layout: 'flow',
      items: [
        { title: 'Start', text: 'One line and one button.', image: k('booth-start', 'AI photo booth start screen.') },
        { title: 'Pick a scene', text: 'The Moon, underwater or behind the wheel.', image: k('booth-style', 'Select style: a Lunar Explorer scene in a carousel.') },
        { title: 'The print', text: 'A framed keepsake in the program colors.', image: a2('booth-print', 'Finished print: an AI-generated astronaut beside a lunar rover in a purple frame.', 965, 1448) },
      ],
      note: 'The people in these photos are AI-generated samples.',
    },
    {
      title: 'A photo for the passport.',
      text: 'A second, simpler booth prints a photo for the passport.',
      layout: 'flow',
      dark: true,
      items: [
        { title: 'Start', text: 'A camera lens fills the screen.', image: k('photo-start', 'Photo experience start screen with a large camera lens.') },
        { title: 'Choose a frame', text: 'Pick a look before the photo.', image: k('photo-style', 'Photo style selection screen.') },
        { title: 'Take it', text: 'One preview and one button.', image: k('photo-capture', 'Take photo: a sample portrait with a capture button.') },
        { title: 'Print or download', text: 'The QR code sends a copy to a phone.', image: k('photo-result', 'Printing your image: the framed photo with a QR code to download it.') },
      ],
      note: 'The person in these photos is an AI-generated sample.',
    },
    {
      title: 'Leave with stickers.',
      text: 'The last stop. Visitors scan the passport, choose up to four of eight stickers and print them for it.',
      layout: 'flow',
      items: [
        { title: 'Start', text: 'The rule is on the first screen.', image: k('sticker-start', 'Collect your stickers start screen: pick up to four.') },
        { title: 'Choose', text: 'Check marks show what is in the pack.', image: k('sticker-pick', 'Choose stickers: eight options with four selected.') },
        { title: 'Review', text: 'A last look before printing.', image: k('sticker-review', 'Sticker pack review screen.') },
        { title: 'Printing', text: 'Progress first, then a thank you.', image: k('sticker-done', 'Stickers are printing, with a progress bar.') },
      ],
    },
    {
      title: 'How the look was found.',
      text: 'Early directions put the photo in a frame. The final screens let the machine run off the edge, so it is the first thing you see.',
      layout: 'flow',
      dark: true,
      items: [
        { title: 'Drone, framed', text: 'A centered title over a boxed photo.', image: k('dir-1', 'Early drone direction with the photo in a frame.') },
        { title: 'Drone, full size', text: 'Closer, larger and off the edge.', image: k('dir-2', 'Drone direction with the drone running off the screen.') },
        { title: 'QCar, framed', text: 'The same idea on the second zone.', image: k('dir-1q', 'Early QCar direction with the photo in a frame.') },
        { title: 'QCar, full size', text: 'The direction the final kiosks follow.', image: k('dir-3', 'QCar direction with the car running off the screen.') },
      ],
    },
  ],
  ethos: {
    title: 'The decisions behind it.',
    principles: [
      { title: 'Learn one, know them all', body: 'Every zone starts the same way: tap the passport, get a hello, then explore. Back and forward sit in the same corner.' },
      { title: 'Sourced copy', body: 'The kiosks use only content the client supplied or official sources. I documented the source of each line for Lunar Rover and VEX.' },
      { title: 'One step, not two', body: 'I merged photo and review in the AI booth, because they felt like two steps for one action.' },
      { title: 'Short stays short', body: 'Underwater ROV went from three sections to a single page, since the content was short.' },
    ],
  },
  designSystem: {
    title: 'Navy, red and cut corners.',
    body: <p>Cards and buttons share one cut corner. Red marks the thing to tap or the answer that is open. Chakra Petch is for headings and IBM Plex Sans is for text.</p>,
    tokens: { colors: [{ name: 'Navy', value: '#110F46' }, { name: 'Red', value: '#F60010' }, { name: 'Slate', value: '#40406B' }], font: 'Chakra Petch' },
  },
  footerFacts: ['Client: A2RL', credit, 'Screens: 1080 × 1920'],
};

export const AGENCY_SLUGS = ['adnoc', 'live-aldar', 'dubai-municipality', 'duroor', 'a2rl-stem'] as const;

/** ADNOC sits in the featured grid; the rest follow in the order of "More projects" */
export const agencyCaseStudies: CaseStudy[] = [adnoc, liveAldar, dubaiMunicipality, duroor, a2rlStem];
