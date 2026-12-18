import agile from '../assets/studio/agile.webp';
import plentiful from '../assets/studio/plentiful.webp';
import slate from '../assets/studio/slate.webp';
import pets from '../assets/studio/pets.webp';
import detritus from '../assets/studio/detritus.webp';
import hydraw from '../assets/studio/hydraw.webp';

export const projects = [
  {
    name: 'AGILE / Stargasm',
    field: 'Music visuals',
    years: '2026',
    image: agile,
    alt: 'A trail of stars arcs above a glowing purple waveform.',
    story: [
      'Stargasm’s “Space Dance” runs 17 minutes and 6 seconds. I’m building AGILE to work out what happens on screen for every part of that song.',
      'One of the things I can put on the timeline is a spiral galaxy made up of 240,000 stars. I can hook the spin up to the bass and make the stars flash a little brighter with each kick drum hit.',
      'I added a restart marker to the Mac app so I can drop it just before a change in the music and try a few different ideas without hunting for the same beat every time.',
    ],
    description:
      'I’m building a tool to compose visuals in time with music. My first piece is set to all 17 minutes of Stargasm’s “Space Dance.”',
  },
  {
    name: 'Plentiful',
    field: 'Energy software',
    years: '2023 — 26',
    image: plentiful,
    alt: 'An illustrated city map with a handful of buildings picked out in lime.',
    story: [
      'Sometimes you’re looking at a whole neighborhood to figure out where energy upgrades make sense. Other times you’re looking for one building and all you have is the owner’s name.',
      'I worked with the Plentiful team on maps and building search. I added search by owner or address and a way to share a link that opens the map to the same area you’re looking at.',
      'I also worked on the quoting tools, from setting up pricing rules for different upgrades to showing how the quote breaks down.',
    ],
    description:
      'I worked with the team on maps, building search, and quoting tools that help people find where energy upgrades make sense.',
  },
  {
    name: 'Solid Slate',
    field: 'Live events',
    years: '2025 — 26',
    image: slate,
    alt: 'A cream and orange Solid Slate concert ticket.',
    story: [
      'Two bands want the same Friday night. The first has a hold on the room. The second is ready to book it. How long does the first band have to decide?',
      'That’s a hold challenge. I built the parts of Solid Slate that keep track of who’s in line for a date and let the venue set how much time a team gets to respond.',
      'I also worked on what happens when a confirmed show falls through. The venue can release the booking and work through the holds that were on standby.',
    ],
    description:
      'A show starts with a date. I built tools for venues to put dates on hold, coordinate with other teams, and confirm bookings.',
  },
  {
    name: 'PandaPets',
    field: 'Pet care',
    years: '2025 — 26',
    image: pets,
    alt: 'A cream dog with a black eye patch and an orange collar.',
    story: [
      'Say you walk two dogs who live in the same house. Each dog has its own feeding instructions, but at the end of the week you’re sending one bill.',
      'I built PandaPets to keep track of the day’s walks and visits. The feeding notes live with each pet, so you can check who gets what when you get back from a walk.',
      'I also worked on pricing visits by duration and billing by household. You can look up a family’s invoices, record a payment or use a credit they already have on file.',
    ],
    description:
      'I built a way to run a dog-walking business, from the day’s visits and feeding notes to household invoices and payments.',
  },
  {
    name: 'Detritus',
    field: 'Computer vision',
    years: '2025',
    image: detritus,
    alt: 'A crushed blue can on asphalt inside a detection box labeled CAN.',
    story: [
      'Take a picture of a crushed can on the sidewalk. The detector might find the can, put the box in the wrong place, or miss the bottle next to it.',
      'Detritus is my experiment in mapping litter with a phone. I built the part where you check the detector’s work. You can drag a box, resize it, change the label or draw in something it missed.',
      'The idea is to do that work once. The reviewed photo tells you what to put on the map and gives you a corrected example to train the detector on.',
    ],
    description:
      'A phone camera experiment for mapping litter. Take a picture, see what the detector picked up, and correct what it missed.',
  },
  {
    name: 'HyDraw',
    field: 'Design tools',
    years: '2026',
    image: hydraw,
    alt: 'A dimensioned blue linkage with two holes, a slot and editable points.',
    story: [
      'When I’m drawing, I want to be able to say, “Keep these two lines parallel,” then pick up the pen and keep drawing.',
      'HyDraw is a vector drawing app I’m prototyping for Mac and iPad. I built the geometry solver that figures out which points need to move when you change a measurement.',
      'Say you draw two lines and set their lengths equal. Change the length of one and the other follows. Save the drawing, come back to it later and that rule is still there.',
    ],
    description:
      'I’m prototyping a drawing app where I can sketch with the precision of CAD and style the same lines as vector art.',
  },
];

export const records = [
  {
    title: 'pseudoboss',
    artist: 'pseudoboss',
    year: '2016',
    url: 'https://pseudoboss.bandcamp.com/album/pseudoboss',
  },
  {
    title: 'To Sandra with Love',
    artist: 'Blue Ember',
    year: '2013',
    url: 'https://blueemberband.bandcamp.com/album/to-sandra-with-love',
  },
  {
    title: 'The Devastator',
    artist: 'Target For Tomorrow',
    year: '2011',
    url: 'https://targetfortomorrow.bandcamp.com/album/the-devastator',
  },
];
