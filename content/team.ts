export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  /** Short, deliberately general description of the member's research. */
  research?: string;
  image?: string;
  links?: { label: string; href: string }[];
};

export const principalInvestigator: TeamMember = {
  name: 'Yosef Maruvka',
  role: 'Principal Investigator',
  bio:
    'We build statistical and computational methods to understand cancer evolution, detect disease earlier, and improve prevention.',
  image: '/team/yosef_maruvka.webp',
  links: [
    { label: 'Technion profile', href: 'https://biotech.technion.ac.il/en/member/maruvka/' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=q8BKwrYAAAAJ&hl=en' },
  ],
};

// Current members, following the lab's mailing list. Members without an
// image are shown with their initials.
export const team: TeamMember[] = [
  {
    name: "Shai Naparstek, PhD",
    role: "Lab Manager",
    image: '/team/shai_naparstek.webp',
  },
  {
    name: "Stav Naky",
    role: "PhD Student",
    image: '/team/stav_naky.webp',
  },
  {
    name: "Daniel Gurevich",
    role: "PhD Student",
    image: '/team/daniel_gurevich.webp',
  },
  {
    name: "Gaia Frant",
    role: "PhD Student",
    image: '/team/gaia_frant.webp',
  },
  {
    name: "Roy Gurwicz",
    role: "PhD Student",
    image: '/team/roy_gurwicz.webp',
  },
  {
    name: "Avraham Kahan",
    role: "Research Assistant",
    links: [{ label: 'MSMuTect on GitHub', href: 'https://github.com/MaruvkaLab/MSMuTect_4' }],
    image: '/team/avraham_kahan.webp',
  },
  {
    name: "Dan Raviv",
    role: "M.Sc. Student",
    image: '/team/dan_raviv.webp',
  },
  {
    name: "Eden Mor",
    role: "M.Sc. Student",
  },
  {
    name: "Dan Scharf",
    role: "M.Sc. Student",
    image: '/team/dan_scharf.webp',
  },
  {
    name: "Shahar Savir",
    role: "Undergraduate Researcher",
    image: '/team/shahar_savir.webp',
  },
  {
    name: "Shahar Cohen",
    role: "Undergraduate Researcher",
    image: '/team/shahar_cohen.webp',
  },
  {
    name: "Omer Cohen",
    role: "Undergraduate Researcher",
    image: '/team/omer_cohen.webp',
  },
  {
    name: "Or Harnic",
    role: "Undergraduate Researcher",
    image: '/team/or_harnic.webp',
  },
  {
    name: "Guy Gavriel",
    role: "Undergraduate Researcher",
    image: '/team/guy_gavriel.webp',
  },
];

// The Alumni section on /team stays hidden while this list is empty.
export const alumni: TeamMember[] = [
  {
    name: "Hagay Ladany",
    role: "Former PhD Student",
    image: '/team/hagay_ladany.webp',
  },
  {
    name: "Jorge Cano Nistal",
    role: "Former PhD Student",
    image: '/team/jorge_cano_nistal.webp',
  },
  {
    name: "Hala Kassis",
    role: "Former Lab Manager",
    image: '/team/hala_kassis.webp',
  },
  {
    name: "Alon Ravid",
    role: "Former M.Sc. Student",
    image: '/team/alon_ravid.webp',
  },
  {
    name: "Dana Dayan",
    role: "Former M.Sc. Student",
    image: '/team/dana_dayan.webp',
  },
  {
    name: "Chen Sharon Yagol",
    role: "Former M.Sc. Student",
    image: '/team/chen_sharon_yagol.webp',
  },
  {
    name: "Guy Shani",
    role: "Former M.Sc. Student",
    image: '/team/guy_shani.webp',
  },
  {
    name: "Sahar (Haozhen Hong)",
    role: "Former M.Sc. Student, 2021–2023",
    image: '/team/haozhen_hong.webp',
  },
  {
    name: "Ofek (Yu Lin)",
    role: "Former M.Sc. Student",
    image: '/team/yu_lin.webp',
  },
  {
    name: "Shir Geisler",
    role: "Former Research Assistant",
    image: '/team/shir_geisler.webp',
  },
  {
    name: "Gavriel Hannuna",
    role: "Former Research Assistant, 2021–2022",
    image: '/team/gavriel_hannuna.webp',
  },
  {
    name: "Shahar Sukeri",
    role: "Former Undergraduate Researcher",
    image: '/team/shahar_sukeri.webp',
  },
  {
    name: "Noa Giladi",
    role: "Former Undergraduate Researcher",
  },
  {
    name: "Or Shalom",
    role: "Former Research Assistant",
  },
  {
    name: "Betzalel Evans",
    role: "International Summer Intern, 2021",
    image: '/team/betzalel_evans.webp',
  },
];
