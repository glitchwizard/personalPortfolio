import marshmallowRaised from '../assets/marshmallow/27787681364_2d7602e31b_b.jpg';
import marshmallowOutstretched from '../assets/marshmallow/27787687814_2705122ca0_b.jpg';

import streetLevel from '../assets/marshmallow/27345369955_c0f3866456_c.jpg';
import giant from '../assets/marshmallow/36040109975_4741b32b94_b.jpg';
import aboveCrowd from '../assets/marshmallow/cef7jpve7vu8i6hwis2s.jpg';
import fullFloat from '../assets/marshmallow/gettyimages-540681182.jpg';
import closeUp from '../assets/marshmallow/maxresdefault.jpg';

export const photos = [
  {
    src: marshmallowRaised,
    alt: 'Marshmallow towers over the Shanghai Disneyland crowd with one hand raised beside his face.',
    label: 'Hand raised',
    time: '00:00',
    source: 'https://www.flickr.com/photos/frikitiki/27787681364/',
  },
  {
    src: marshmallowOutstretched,
    alt: 'Four seconds later, Marshmallow leans forward with both arms outstretched.',
    label: 'Arms out',
    time: '00:04',
    source: 'https://www.flickr.com/photos/frikitiki/27787687814/',
  },
];

export const streetPhoto = {
  src: streetLevel,
  width: 800,
  height: 600,
  view: 'Street level',
  credit: 'John Pasden',
  alt: 'Marshmallow reaches toward spectators with umbrellas along the parade route.',
  source: 'https://www.flickr.com/photos/jpasden/27345369955/',
};

// Original album https://imgur.com/a/J8Ud4s5
export const archive = [
  streetPhoto,
  {
    src: giant,
    width: 1024,
    height: 683,
    view: 'Marshmallow Giant',
    credit: 'Jared Beaney',
    alt: 'Blue and violet light catches the ice on Marshmallow’s raised hand and shoulders.',
    source: 'https://www.flickr.com/photos/jaredbeaney/36040109975/',
  },
  {
    src: aboveCrowd,
    width: 1120,
    height: 1991,
    view: 'Above the crowd',
    credit: 'Dom Johnson',
    alt: 'Seen from behind a crowd under the trees, Marshmallow stretches both arms wide.',
    source: 'https://imgur.com/8kiIoD5',
  },
  {
    src: fullFloat,
    width: 780,
    height: 520,
    view: 'The full float',
    credit: 'Getty Images',
    alt: 'A head-on view shows Marshmallow from his fingertips down to the snow-covered float base.',
    source: 'https://imgur.com/CxoEzC2',
  },
  {
    src: closeUp,
    width: 1280,
    height: 720,
    view: 'Close-up',
    credit: 'Parade still',
    alt: 'A performer in blue holds a metal bar beside the float and Marshmallow’s icy knees.',
    source: 'https://imgur.com/YQPF18K',
  },
];
