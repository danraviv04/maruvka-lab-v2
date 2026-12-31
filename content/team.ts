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
  },
  {
    name: "Eden Mor",
    role: "M.Sc. Student",
  },
  {
    name: "Dan Scharf",
    role: "Undergraduate Student",
  },
  {
    name: "Shahar Savir",
    role: "Undergraduate Student",
  },
  {
    name: "Shahar Cohen",
    role: "Project Student",
  },
  {
    name: "Omer Cohen",
    role: "Project Student",
  },
  {
    name: "Or Harnic",
    role: "Project Student",
  },
  {
    name: "Guy Gavriel",
    role: "Project Student",
  },
];

// The Alumni section on /team stays hidden while this list is empty.
export const alumni: TeamMember[] = [
  {
    name: "Alon Ravid",
    role: "M.Sc. Graduate",
  },
  {
    name: "Noa Giladi",
    role: "Project Student",
  },
  {
    name: "Or Shalom",
    role: "Student Assistant",
  },
];
