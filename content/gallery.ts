export type GalleryPhoto = {
  image: string;
  caption?: string;
  /** Which part of the photo the thumbnail keeps, as a CSS object-position. Default: center. */
  position?: string;
};

export type GalleryEvent = {
  id: string;
  title: string;
  date?: string;
  description?: string;
  category: 'lab' | 'research' | 'events' | 'figures';
  photos: GalleryPhoto[];
};

// Photos are grouped by event and shown in this order (newest first).
// Image files live in public/gallery.
export const galleryEvents: GalleryEvent[] = [
  {
    id: 'ilanit-2026',
    title: 'ILANIT 2026 Conference',
    date: 'February 25, 2026',
    category: 'events',
    photos: [
      { image: '/gallery/ilanit-2026-talk.webp', caption: "Stav Naky's talk" },
      { image: '/gallery/ilanit-2026-title-slide.webp', caption: 'Opening slide' },
    ],
  },
  {
    id: 'hanukkah-2024',
    title: 'Hanukkah in the lab',
    date: 'December 25, 2024',
    category: 'events',
    photos: [
      { image: '/gallery/hanukkah-2024-group.webp' },
      { image: '/gallery/hanukkah-2024-chat.webp' },
    ],
  },
  {
    id: 'graduation-2024',
    title: 'Graduation celebration',
    date: 'September 18, 2024',
    category: 'events',
    photos: [
      { image: '/gallery/graduation-2024-gown.webp', position: '50% 0%' },
      { image: '/gallery/graduation-2024-reception.webp' },
    ],
  },
  {
    id: 'cancer-genome-conference-2024',
    title: 'Cancer Genome Structure and Dynamics Conference',
    date: 'July 18, 2024',
    category: 'events',
    photos: [
      { image: '/gallery/cancer-genome-conference-2024-posters.webp', caption: 'Poster session' },
    ],
  },
  {
    id: 'rosh-hashanah-2023',
    title: 'Rosh Hashanah toast',
    date: 'September 10, 2023',
    category: 'events',
    photos: [{ image: '/gallery/rosh-hashanah-2023.webp', position: '50% 30%' }],
  },
  {
    id: 'graduation-2023',
    title: 'Graduation celebration',
    date: 'June 19, 2023',
    category: 'events',
    photos: [{ image: '/gallery/graduation-2023.webp', position: '50% 0%' }],
  },
  {
    id: 'purim-2023',
    title: 'Purim in the lab',
    date: 'March 2, 2023',
    category: 'events',
    photos: [
      { image: '/gallery/purim-2023-gifts.webp' },
      { image: '/gallery/purim-2023-group.webp' },
    ],
  },
  {
    id: 'ilanit-2023',
    title: 'ILANIT 2023 Conference, Eilat',
    date: 'February 20–22, 2023',
    category: 'events',
    photos: [
      { image: '/gallery/ilanit-2023-evening.webp', caption: 'Evening reception' },
      { image: '/gallery/ilanit-2023-digital-poster.webp', position: '50% 22%', caption: 'Digital poster session' },
      { image: '/gallery/ilanit-2023-poster.webp', position: '0% 50%', caption: 'Poster session' },
      { image: '/gallery/ilanit-2023-dinner.webp', caption: 'Dinner' },
    ],
  },
  {
    id: 'genomics-conference-2022',
    title: 'Computational and Cancer Genomics Conference',
    date: 'December 14–15, 2022',
    category: 'events',
    photos: [{ image: '/gallery/genomics-conference-2022.webp' }],
  },
  {
    id: 'lab-day-2022',
    title: 'A day in the lab',
    date: 'September 2022',
    category: 'events',
    photos: [
      { image: '/gallery/lab-group-2022.webp', caption: 'Lab group' },
      { image: '/gallery/guy-and-jorge-2022.webp', caption: 'Guy and Jorge' },
    ],
  },
  {
    id: 'two-years-2022',
    title: 'Two years to the lab!',
    date: 'March 6, 2022',
    category: 'events',
    photos: [{ image: '/gallery/two-years-2022.webp' }],
  },
  {
    id: 'hanukkah-2021',
    title: 'Hanukkah in the lab',
    date: 'November 29, 2021',
    category: 'events',
    photos: [{ image: '/gallery/hanukkah-2021.webp' }],
  },
  {
    id: 'faculty-research-day-2021',
    title: 'Faculty Research Day / World Food Day',
    date: 'October 2021',
    category: 'events',
    photos: [{ image: '/gallery/faculty-research-day-2021.webp' }],
  },
  {
    id: 'lab-meeting-2021',
    title: 'Lab meeting',
    date: 'April 2021',
    category: 'events',
    photos: [
      { image: '/gallery/lab-meeting-2021.webp' },
      { image: '/gallery/lab-meeting-mingling-2021.webp', caption: 'Eating and mingling' },
    ],
  },
  {
    id: 'summer-party',
    title: 'Summer party at the Technion',
    category: 'events',
    photos: [
      { image: '/gallery/summer-party-group.webp', position: '50% 0%' },
      { image: '/gallery/summer-party-jorge-daniel-gaia.webp', caption: 'Jorge, Daniel and Gaia' },
    ],
  },
  {
    id: 'campus',
    title: 'Our campus',
    category: 'lab',
    photos: [
      { image: '/gallery/emerson-building.webp', caption: 'Emerson Building' },
      { image: '/gallery/technion-aerial.webp', caption: 'Technion aerial view' },
    ],
  },
];

// Add 'research' (Research Figures) or 'figures' (Published Figures) here
// once there are images in those categories.
export const categories = [
  { value: 'all', label: 'All' },
  { value: 'events', label: 'Events & People' },
  { value: 'lab', label: 'Lab & Campus' },
] as const;

// Flat list used by the previous gallery page; removed once the new page is in place.
export const galleryItems = galleryEvents.flatMap((event) =>
  event.photos.map((photo) => ({
    id: photo.image,
    title: event.title,
    description: photo.caption,
    image: photo.image,
    category: event.category,
    date: event.date,
  })),
);
