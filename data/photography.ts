export const photoCategories = [
  'ALL',
  'PORTRAITS',
  'EDITORIAL',
  'FASHION',
  'LIFESTYLE',
  'BEHIND THE SCENES',
] as const

export type PhotoCategory = Exclude<(typeof photoCategories)[number], 'ALL'>

export type Photo = {
  id: string
  src: string
  alt: string
  caption: string
  category: PhotoCategory
  /** Controls the tile shape in the asymmetric grid. */
  shape: 'tall' | 'wide' | 'square' | 'large'
}

/** To replace photos: drop files into /public/images/archive and update src/alt below. */
export const photos: Photo[] = [
  {
    id: 'IMG_001',
    src: '/images/archive/portrait-01.png',
    alt: 'Close-up portrait lit with magenta and blue neon',
    caption: 'NEON STUDY',
    category: 'PORTRAITS',
    shape: 'tall',
  },
  {
    id: 'IMG_002',
    src: '/images/archive/fashion-01.png',
    alt: 'Man in techwear walking under neon signs on a wet Mumbai street',
    caption: 'AFTER HOURS',
    category: 'FASHION',
    shape: 'wide',
  },
  {
    id: 'IMG_003',
    src: '/images/archive/editorial-01.png',
    alt: 'Black and white portrait in a blazer against a concrete wall',
    caption: 'CONCRETE',
    category: 'EDITORIAL',
    shape: 'tall',
  },
  {
    id: 'IMG_004',
    src: '/images/archive/lifestyle-01.png',
    alt: 'Sitting on the Marine Drive sea wall at blue hour',
    caption: 'MARINE DRIVE',
    category: 'LIFESTYLE',
    shape: 'wide',
  },
  {
    id: 'IMG_005',
    src: '/images/archive/bts-01.png',
    alt: 'Photographer holding a camera in a dark studio',
    caption: 'ON SET',
    category: 'BEHIND THE SCENES',
    shape: 'tall',
  },
  {
    id: 'IMG_006',
    src: '/images/archive/portrait-02.png',
    alt: 'Profile silhouette with electric blue rim light',
    caption: 'RIM LIGHT',
    category: 'PORTRAITS',
    shape: 'tall',
  },
  {
    id: 'IMG_007',
    src: '/images/archive/editorial-02.png',
    alt: 'Face lit by the glow of several CRT monitors',
    caption: 'SIGNAL',
    category: 'EDITORIAL',
    shape: 'large',
  },
]
