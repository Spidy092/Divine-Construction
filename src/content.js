import residential from './assets/residential.webp'
import corporate from './assets/corporate.webp'
import hospitality from './assets/hospitality.webp'
import common from './assets/common.webp'

export const navigation = [
  { label: 'Expertise', href: '#expertise' },
  { label: 'Our work', href: '#work' },
  { label: 'About', href: '#about' },
]

export const contact = {
  name: 'The Divine Interiors',
  email: 'connect@thedivineinteriors.in',
  phone: [
    { label: '+91 88673 33201', href: 'tel:+918867333201' },
    { label: '+91 96636 17538', href: 'tel:+919663617538' },
  ],
  address: '2nd Floor, 26 Kalpana Chawla Road, Bhoopsandra, New Extension, R.M.V. 2nd Stage, Bangalore 560094',
}

export const services = [
  {
    id: 'residential',
    title: 'Residential',
    description: 'Renovations, custom cabinetry, lighting and finishes for spaces that feel like home.',
    icon: 'home',
    image: residential,
    alt: 'Bedroom with timber wall panels and a circular illuminated feature',
    caption: 'Custom residential finishes',
  },
  {
    id: 'corporate',
    title: 'Corporate',
    description: 'Workplaces and reception areas with custom furniture, partitions and acoustic treatments.',
    icon: 'building',
    image: corporate,
    alt: 'Reception with timber slats, a planted wall and a softly lit counter',
    caption: 'Workplace reception',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description: 'Furniture, decorative lighting, flooring and acoustic finishes for guest-facing spaces.',
    icon: 'hospitality',
    image: hospitality,
    alt: 'Covered seating area with patterned wall panels and planting',
    caption: 'Covered lounge',
  },
  {
    id: 'common',
    title: 'Common areas',
    description: 'Lobbies, corridors and amenity spaces with coordinated lighting, furniture and finishes.',
    icon: 'layers',
    image: common,
    alt: 'Shared lobby with a stone reception desk and a fluted accent wall',
    caption: 'Shared lobby and circulation',
  },
]

export const testimonials = [
  {
    project: 'Office renovation',
    image: corporate,
    quote: 'We needed quiet places for calls without closing off the whole office. The new layout gives us both, and the daylight still reaches every desk.',
  },
  {
    project: 'Home interiors',
    image: residential,
    quote: 'The team asked where we drop our keys, how we cook and who visits on Sundays. Now even the smallest corners of our home feel like they belong to us.',
  },
  {
    project: 'Hospitality interiors',
    image: hospitality,
    quote: 'Moving the service counter opened up the entire dining room. Our staff can get around easily, and guests finally have space to linger by the windows.',
  },
]
