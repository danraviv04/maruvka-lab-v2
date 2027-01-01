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
    bio: "Dr. Shai Naparstek is a Research Scientist and Lab Manager in our group. She received her PhD in Biology for her research on dolichol biosynthesis in halophilic archaea, and went on to postdoctoral research in the United States. Her current research focuses on DNA repair mechanisms and the effects of their perturbation in human cells, using genome editing, cell culture models, and molecular and cellular biology methods. This work complements the group's computational research on cancer evolution, early detection, and prevention, and helps us examine how genetic changes may contribute to cancer development. Shai planned and set up the experimental laboratory and manages its day-to-day operation. She leads the experimental work and takes real pleasure in guiding team members and seeing them develop as researchers.\n\nOutside the lab, Shai is a mother of two, which keeps her troubleshooting skills sharp. She loves cooking, good food, and music, preferably from well before her time. Weekends are for her children, whether that means a small nature trip or a cozy day at home.",
    image: '/team/shai_naparstek.webp',
  },
  {
    name: "Stav Naky",
    role: "PhD Student",
    bio: "I have a B.Sc. in Biotechnology from Tel-Hai College and worked as a bioinformatician at the Technion's Faculty of Medicine before joining the lab. I started here as an M.Sc. student and continued to a PhD. Outside the lab, I train in capoeira.",
    research: "I work in computational cancer genomics. I develop methods that learn about the molecular features of tumors from affordable DNA sequencing. In the long run, this kind of information could help match patients with the treatments that suit them.",
    image: '/team/stav_naky.webp',
  },
  {
    name: "Daniel Gurevich",
    role: "PhD Student",
    bio: "I have a B.Sc. in Biotechnology and Food Engineering from the Technion. I joined the lab in March 2020, completed my M.Sc. here and stayed for a PhD. I enjoy working where biology and data meet.",
    research: "I work at the meeting point of machine learning and cancer biology. I build computational models that look for patterns in large cancer datasets, to learn how tumors grow and what their growth can tell us about the disease.",
    image: '/team/daniel_gurevich.webp',
  },
  {
    name: "Gaia Frant",
    role: "PhD Student",
    bio: "I have a B.Sc. in Biotechnology and Food Engineering from the Technion. I am now a PhD student in the lab, where I combine biology with computational analysis.",
    research: "I study DNA repair, the systems that cells use to correct mistakes in their DNA. I analyze sequencing data from many types of cancer to learn what happens when these systems stop working properly.",
    image: '/team/gaia_frant.webp',
  },
  {
    name: "Roy Gurwicz",
    role: "PhD Student",
    bio: "I have an M.Sc. in Biology from the Technion, with a focus on computational biology, and joined the lab as a PhD student in May 2026. I have also managed a laboratory unit in a large pathology institute, close to the world of patient care. I enjoy turning complex biological data into clear answers.",
    research: "I work in computational biology and evolution. I use large genomic datasets to study how mutations build up over time, and what this can teach us about cancer.",
    image: '/team/roy_gurwicz.webp',
  },
  {
    name: "Avraham Kahan",
    role: "Research Assistant",
    bio: "My background is in electrical engineering, and I like efficient algorithms for modeling and analyzing biological systems. I also install and test software for the lab, and I consider finding new ways to break an installation a fun hobby.",
    research: "I develop the lab's software for analyzing cancer genomes, including MSMuTect, a tool that detects mutations in repetitive DNA. My work is about making these tools accurate, fast and useful for other researchers.",
    links: [{ label: 'MSMuTect on GitHub', href: 'https://github.com/MaruvkaLab/MSMuTect_4' }],
    image: '/team/avraham_kahan.webp',
  },
  {
    name: "Rotem Shalem",
    role: "Research Assistant",
    bio: "I have a passion for science.",
    research: "I am working to understand how cancer evolves.",
  },
  {
    name: "Dan Raviv",
    role: "M.Sc. Student",
    bio: "I studied Data and Decision Sciences at the Technion and am now an M.Sc. student, drawn to the meeting point of machine learning, biology and medicine. I have trained in judo since 2008, and I also enjoy computer games. I helped build this website.",
    research: "I work in computational biology, using machine learning and protein modeling. I develop tools that help make sense of the many mutations found in tumors.",
    image: '/team/dan_raviv.webp',
  },
  {
    name: "Eden Mor",
    role: "M.Sc. Student",
    bio: "I studied software engineering at the Technion's Faculty of Computer Science and am now an M.Sc. student. My connection to medicine goes back to my days as a volunteer with Magen David Adom, Israel's emergency medical service. I helped build this website.",
    research: "I work on deep learning for medicine. I train models on medical data to learn more about tumors and how they behave.",
  },
  {
    name: "Dan Scharf",
    role: "M.Sc. Student",
    bio: "My background is in Biotechnology and Food Engineering at the Technion, and I am now an M.Sc. student. I enjoy building things with a team: ours won second place in the on-campus Hult Prize competition, with an idea for a smart fridge camera that helps reduce food waste.",
    research: "I combine laboratory experiments with data analysis to study DNA repair. I look at how cells behave when their ability to repair DNA is impaired, and what this can teach us about cancer.",
    image: '/team/dan_scharf.webp',
  },
  {
    name: "Shahar Savir",
    role: "Undergraduate Researcher",
    bio: "I am an undergraduate student in Biotechnology and Food Engineering at the Technion. Bioinformatics interested me even before I started my degree. Outside the lab, I co-founded and co-lead the Technion branch of Nucleate, a community that connects students with the biotech industry.",
    research: "I work in computational structural biology. I use computer models of proteins to learn how mutations can change the way they work in cancer.",
    image: '/team/shahar_savir.webp',
  },
  {
    name: "Shahar Cohen",
    role: "Undergraduate Researcher",
    bio: "I am an undergraduate student in Biotechnology and Food Engineering at the Technion. Cancer and its genetics have always fascinated me. I played the piano for seven years and studied music in high school.",
    research: "I work on the experimental side of the lab. I use cells grown in culture to study how cells grow, and what this can teach us about cancer.",
    image: '/team/shahar_cohen.webp',
  },
  {
    name: "Omer Cohen",
    role: "Undergraduate Researcher",
    bio: "I am an undergraduate student in Biotechnology and Food Engineering at the Technion. I have a passion for science and for understanding how life works at the molecular level.",
    research: "I work on the interaction between proteins and DNA. I study how proteins recognize DNA, and what this can teach us about the mutations we see in cancer.",
    image: '/team/omer_cohen.webp',
  },
  {
    name: "Or Harnic",
    role: "Undergraduate Researcher",
    bio: "I am an undergraduate student in Biotechnology and Food Engineering at the Technion. I have a passion for science, especially for research that could one day help patients. I also volunteered for several years as a youth counselor.",
    research: "I work in cancer genomics, with a focus on blood cancer. My project is related to finding better ways to detect the disease and follow it over time.",
    image: '/team/or_harnic.webp',
  },
  {
    name: "Guy Gavriel",
    role: "Undergraduate Researcher",
    bio: "I am an undergraduate student at the Technion. I have a passion for science.",
    research: "I work in computational biology and evolution. I analyze protein sequences from many different species, to learn what evolution can teach us about how proteins work.",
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
