import agile from '../assets/studio/agile.webp';
import plentiful from '../assets/studio/plentiful.webp';
import slate from '../assets/studio/slate.webp';
import pets from '../assets/studio/pets.webp';
import detritus from '../assets/studio/detritus.webp';
import wordmark from '../assets/studio/vectorcraft/wordmark.svg';
import VectorCraftVideos from './VectorCraftVideos';
import agileScreen from '../assets/studio/screens/agile.webp';
import plentifulScreen from '../assets/studio/screens/plentiful.webp';
import plentifulMobile from '../assets/studio/screens/plentiful-mobile.webp';
import slateScreen from '../assets/studio/screens/slate.webp';
import slateMobile from '../assets/studio/screens/slate-mobile.webp';
import petsScreen from '../assets/studio/screens/pets.webp';
import petsMobile from '../assets/studio/screens/pets-mobile.webp';
import detritusScreen from '../assets/studio/screens/detritus.webp';

export const projects = [
  {
    name: 'AGILE',
    field: 'Music visuals',
    years: '2026',
    cover: agile,
    screenshot: {
      src: agileScreen,
      width: 2115,
      height: 1350,
      alt: 'AGILE’s Space Dance demo timeline with the Galaxy clip selected and a spiral galaxy in the preview.',
    },
    story: [
      'I’m building AGILE, a Mac app for composing visuals to music. I can lay out a song on a timeline and decide which parts of the music drive what you see.',
      'Stargasm is a music project I worked on. I’m going to use “Space Dance,” a 17-minute track from that project, as my guinea pig.',
      'In this demo, I’ve got a spiral galaxy made up of 240,000 stars. I can tie the spin to the bass line and make the stars flash a little brighter with each kick drum hit.',
      'I added a restart marker so I can try a few different ideas at the same spot without hunting for that beat every time.',
    ],
    description:
      'I’m building a Mac app to compose visuals in time with music. I’ll try it out with “Space Dance” by Stargasm, a music project I worked on.',
  },
  {
    name: 'Plentiful',
    field: 'Energy software',
    years: '2023 — 26',
    cover: plentiful,
    mobileScreenshot: { srcSet: plentifulMobile, width: 1028, height: 1864 },
    screenshot: {
      src: plentifulScreen,
      width: 1619,
      height: 1257,
      alt: 'Plentiful’s quote summary comparing three example prices before and after incentives.',
    },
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
    cover: slate,
    mobileScreenshot: { srcSet: slateMobile, width: 1072, height: 2056 },
    screenshot: {
      src: slateScreen,
      width: 2258,
      height: 1558,
      alt: 'Solid Slate showing a hold challenge and a response deadline for a sample concert.',
    },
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
    cover: pets,
    mobileScreenshot: { srcSet: petsMobile, width: 1060, height: 2360 },
    screenshot: {
      src: petsScreen,
      width: 2048,
      height: 1435,
      alt: 'John Smith’s PandaPets household with a 45-minute walk scheduled for Doggy and Kitty.',
    },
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
    // Sample photo in the review screen (CC0)
    // https://commons.wikimedia.org/wiki/File:Empty_Carling_Black_Label_can_in_dead_leaves,_Quebec_City.jpg
    cover: detritus,
    screenshot: {
      src: detritusScreen,
      width: 960,
      height: 1680,
      alt: 'A can marked by hand in the Detritus photo review screen, with controls to adjust the box and label.',
    },
    story: [
      'Take a picture of a crushed can on the sidewalk. The detector might find the can, put the box in the wrong place, or miss the bottle next to it.',
      'Detritus is my experiment in mapping litter with a phone. I built the part where you check the detector’s work. You can drag a box, resize it, change the label or draw in something it missed.',
      'The idea is to do that work once. The reviewed photo tells you what to put on the map and gives you a corrected example to train the detector on.',
    ],
    description:
      'A phone camera experiment for mapping litter. Take a picture, see what the detector picked up, and correct what it missed.',
  },
  {
    name: 'VectorCraft',
    field: 'Parametric modeling',
    years: '2026',
    cover: wordmark,
    coverFit: 'contain',
    Visual: VectorCraftVideos,
    contribution: {
      url: 'https://github.com/storytold/vectorcraft/pull/14885',
      label: 'View pull request #14885',
    },
    story: [
      'I built and submitted parametric modeling tools for VectorCraft. You can link parts of a drawing together, define measurements with formulas, and have the artwork update as you make changes.',
      'In my Glitchwizard wordmark, I linked the cyan stroke under the Z to the pink one under the R. When I change one number, both strokes grow from 79 to 99 points.',
      'Equal length is one of 19 geometric relations in my submission. I also added 12 dimension types, including distance, angle, and arc length.',
    ],
    description:
      'I submitted parametric modeling tools for VectorCraft. Link two strokes in a drawing, change the length of one, and the other follows.',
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
