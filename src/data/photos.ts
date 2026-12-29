export interface PhotoData {
  key: string
  file: string
  objectPosition: string
  alt: string
}

export const photos: Record<string, PhotoData> = {
  hero: {
    key: 'hero',
    file: 'match hero v2.jpeg',
    objectPosition: '70% 50%',
    alt: 'Iced matcha latte beside a matcha croissant on a sunny counter',
  },
  brisa: {
    key: 'brisa',
    file: 'matcha_glass.jpeg',
    objectPosition: '50% 60%',
    alt: 'The Brisa, a tall iced matcha latte',
  },
  pairing: {
    key: 'pairing',
    file: 'matcha + pastry.jpeg',
    objectPosition: '55% 50%',
    alt: 'A hand reaching for a pastry next to an iced matcha, seen from above',
  },
  'bakery-case': {
    key: 'bakery-case',
    file: 'pastries.jpeg',
    objectPosition: '50% 60%',
    alt: 'A bakery case filled with matcha pastries',
  },
  seasons: {
    key: 'seasons',
    file: 'matcha_varietes.jpeg',
    objectPosition: '50% 75%',
    alt: 'Three matcha drinks in a row: one hot, one iced with mango, one iced with strawberry',
  },
  'ube-nube': {
    key: 'ube-nube',
    file: 'matcha_ube.jpeg',
    objectPosition: '50% 60%',
    alt: 'The Ube Nube, an iced drink with purple ube, green matcha and a cloud of white foam',
  },
  'pastelito-verde': {
    key: 'pastelito-verde',
    file: 'pastry.jpeg',
    objectPosition: '50% 60%',
    alt: 'A flaky pastry cut open to show its guava filling',
  },
  whisk: {
    key: 'whisk',
    file: 'matcha_made.jpeg',
    objectPosition: '50% 50%',
    alt: 'Matcha being whisked in a wide ceramic bowl',
  },
  'new-shop': {
    key: 'new-shop',
    file: 'cafe exterior.jpeg',
    objectPosition: '50% 50%',
    alt: 'A small cafe with a green awning on a leafy street',
  },
  retail: {
    key: 'retail',
    file: 'retail.jpeg',
    objectPosition: '50% 50%',
    alt: 'A green tea tin, a bamboo whisk and scoop, and an open gift box on pale wood',
  },
  hojicha: {
    key: 'hojicha',
    file: 'coffee.jpeg',
    objectPosition: '50% 55%',
    alt: 'A roasted hojicha latte in a ceramic cup beside a bowl of tea leaves',
  },
}

export function getPhoto(key: string): PhotoData | undefined {
  return photos[key]
}

export function getPhotoUrl(key: string): string {
  const photo = photos[key]
  if (!photo) return ''
  return `/images/${encodeURIComponent(photo.file)}`
}
