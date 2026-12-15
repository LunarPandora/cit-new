/* Content for the editorial index port. Every fact and every link comes from
   CIT's published pages, the same source as the static study in
   docs/exploration/editorial-index. Nothing here is invented. */

export type NavLink = { label: string; href: string };

export type NavPart = {
  key: string;
  name: string;
  line: string;
  open: NavLink;
  links: NavLink[];
  also: string[];
};

export const navParts: NavPart[] = [
  {
    key: "about",
    name: "About",
    line: "Who CIT is, what it holds to, and where it is going.",
    open: { label: "Calvin in Brief", href: "https://calvin.ac.id/why/" },
    links: [
      { label: "Vision & Mission", href: "https://calvin.ac.id/vision-and-mission/" },
      { label: "More Than Education", href: "https://calvin.ac.id/?s=more+than+education" },
      { label: "Statement of Faith", href: "https://calvin.ac.id/statement-of-faith/" },
      { label: "Reformed Liberal Arts Curriculum (RLAC)", href: "https://calvin.ac.id/rlac-cit/" },
      { label: "Calvin Research Center", href: "https://crc.calvin.ac.id/" },
      { label: "Partnerships", href: "https://calvin.ac.id/?s=partnership" },
      { label: "Future of Calvin", href: "https://bsd.calvin.ac.id/" },
    ],
    also: ["academics", "life", "admissions"],
  },
  {
    key: "academics",
    name: "Academics",
    line: "Two schools, ten programme pages and one curriculum.",
    open: { label: "Explore Study Programs", href: "https://calvin.ac.id/undergraduate-program/" },
    links: [
      { label: "Other Programs", href: "https://calvin.ac.id/program-minor/" },
      { label: "Academic Calendar", href: "https://calvin.ac.id/academic-calendar/" },
      { label: "Faculty & Mentors", href: "https://calvin.ac.id/faculty/" },
    ],
    also: ["about", "admissions", "life"],
  },
  {
    key: "life",
    name: "Life at Calvin",
    line: "Dormitory, chapel, student life, and the rooms students use each day.",
    open: { label: "Student Life", href: "https://calvin.ac.id/life-at-calvin/" },
    links: [
      { label: "Spiritual Life", href: "https://calvin.ac.id/chapel/" },
      { label: "Dormitory Life", href: "https://calvin.ac.id/dormitory/" },
      { label: "Student Care", href: "https://calvin.ac.id/?s=student+care" },
      { label: "Career & Calling", href: "https://vocations.calvin.ac.id/" },
      { label: "Campus Spaces", href: "https://calvin.ac.id/facility-and-services/" },
    ],
    also: ["academics", "admissions", "about"],
  },
  {
    key: "admissions",
    name: "Admissions",
    line: "How to apply, what a year costs, and how to visit.",
    open: { label: "How to Apply", href: "https://calvin.ac.id/how-to-apply/" },
    links: [
      { label: "Tuition & Scholarships", href: "https://calvin.ac.id/tuition-fee/" },
      { label: "Referral Program", href: "https://calvin.ac.id/?s=referral+program" },
      { label: "Schedule a Visit", href: "https://cit.to/calvinvisit" },
      { label: "Admissions FAQ", href: "https://calvin.ac.id/faq/" },
      { label: "Apply Now", href: "https://apply.calvin.ac.id/" },
    ],
    also: ["about", "academics", "life"],
  },
  {
    key: "news",
    name: "News & Events",
    line: "What CIT has published, shown and celebrated.",
    open: { label: "News", href: "https://calvin.ac.id/news-events-2-3/" },
    links: [
      { label: "Events", href: "https://calvin.ac.id/news-events-2-2/" },
      { label: "Student Achievements", href: "https://calvin.ac.id/?s=student+achievements" },
      { label: "Gallery", href: "https://calvin.ac.id/gallery/" },
    ],
    also: ["life", "academics", "about"],
  },
  {
    key: "more",
    name: "More To Explore",
    line: "Further pages that CIT names, and its site search where no page exists yet.",
    open: { label: "Wonder Space", href: "https://calvin.ac.id/?s=wonder+space" },
    links: [
      { label: "The U Project", href: "https://calvin.ac.id/?s=u+project" },
      { label: "Your Next Chapter", href: "https://calvin.ac.id/?s=your+next+chapter" },
      { label: "Challenge Accepted!", href: "https://calvin.ac.id/?s=challenge+accepted" },
    ],
    also: ["admissions", "news", "life"],
  },
];

export type FinderPage = { label: string; href: string; part: string };

export const finderPages: FinderPage[] = navParts.flatMap((part) => [
  { label: part.open.label, href: part.open.href, part: part.name },
  ...part.links.map((link) => ({ label: link.label, href: link.href, part: part.name })),
]);

export const contents = [
  { id: "belief", label: "What CIT holds to" },
  { id: "learning", label: "How learning works" },
  { id: "research", label: "Research and inquiry" },
  { id: "life", label: "Life here" },
  { id: "voices", label: "What graduates say" },
  { id: "costs", label: "What a year costs" },
  { id: "future", label: "The future campus" },
  { id: "record", label: "The public record" },
];

export const beliefs = [
  {
    label: "Statement of Faith",
    note: "The institution's confession, in its own words.",
    href: "https://calvin.ac.id/statement-of-faith/",
    image: "/photos/ways/faith-chapel.jpg",
  },
  {
    label: "Reformed Liberal Arts Curriculum",
    note: "The curriculum's place in every programme.",
    href: "https://calvin.ac.id/rlac-cit/",
    image: "/photos/ways/rlac-columns.jpg",
  },
];

export const convictions = [
  {
    title: "We are challenged",
    body: "Christ's supremacy over everything challenges our presumed autonomous thinking.",
  },
  {
    title: "We are transformed",
    body: "Rooted in scriptures, our transformation begins. Knowledge & skills obtained are molded by the Word of God, allowing us to think God's thought after Him.",
  },
  {
    title: "We are equipped",
    body: "We are God's renewal agents in all aspects of lives. Our being, thinking, and doing will bring glory to God and God's shalom to the people around us.",
  },
  {
    title: "We are transforming",
    body: "We are equipped for excellency through our academics, research, internships, and social works engagements.",
  },
];

export const learningLinks = [
  {
    label: "Undergraduate Program",
    note: "All ten programmes, with their concentrations.",
    href: "https://calvin.ac.id/undergraduate-program/",
  },
  {
    label: "Academic Calendar",
    note: "Semester dates and the academic year.",
    href: "https://calvin.ac.id/academic-calendar/",
  },
  {
    label: "Program Minor",
    note: "A second field beside the degree.",
    href: "https://calvin.ac.id/program-minor/",
  },
];

export const learningFigures = [
  { figure: "39 credits", label: "in every programme", note: "About 27% of the total credits of a degree." },
  {
    figure: "Four parts",
    label: "from theology to mathematics",
    note: "Theology and philosophy; rhetoric and logic; art and society; mathematics and science.",
  },
  {
    figure: "Two schools",
    label: "Science and Engineering; Business, Management and Humanities",
    note: "Every programme is taught inside the same curriculum.",
  },
  {
    figure: "38 partners",
    label: "for student internships",
    note: "From BCA and Pertamina to Tsinghua and the Paul Scherrer Institute.",
  },
];

export type Programme = {
  code: string;
  name: string;
  note: string;
  noteLabel: "Concentrations" | "Concentration" | "Research";
  href: string;
  image: string;
};

export const schools: { name: string; count: string; programmes: Programme[] }[] = [
  {
    name: "School of Science and Engineering",
    count: "Eight programmes",
    programmes: [
      {
        code: "IBDA",
        name: "IT and Big Data Analytics",
        note: "Data Analytics, Cybersecurity",
        noteLabel: "Concentrations",
        href: "https://calvin.ac.id/ibda/",
        image: "/photos/programs/ibda.webp",
      },
      {
        code: "CDS",
        name: "Computer and Data Science",
        note: "Artificial Intelligence, Data Science",
        noteLabel: "Concentrations",
        href: "https://calvin.ac.id/cds/",
        image: "/photos/programs/cds.webp",
      },
      {
        code: "IRES",
        name: "Intelligent Robotics and Electronic Systems",
        note: "Robotics, Smart Industry",
        noteLabel: "Concentrations",
        href: "https://calvin.ac.id/ires/",
        image: "/photos/programs/ires.webp",
      },
      {
        code: "CFP",
        name: "Chemical and Food Processing",
        note: "Chemical Processing Technology, Food Processing Technology",
        noteLabel: "Concentrations",
        href: "https://calvin.ac.id/cfp/",
        image: "/photos/programs/cfp.webp",
      },
      {
        code: "BMS",
        name: "Biomedical Science",
        note: "Biomedicine, Industrial Biotechnology",
        noteLabel: "Concentrations",
        href: "https://calvin.ac.id/bms/",
        image: "/photos/programs/bms.webp",
      },
      {
        code: "CBIO",
        name: "Computational Biology",
        note: "AI in Medicine, BioAI",
        noteLabel: "Research",
        href: "https://calvin.ac.id/cbio/",
        image: "/photos/programs/cbio.webp",
      },
      {
        code: "SCCE",
        name: "Smart Construction and Civil Engineering",
        note: "Construction Management, Structural Engineering, Geotechnical Engineering",
        noteLabel: "Concentrations",
        href: "https://calvin.ac.id/scce/",
        image: "/photos/programs/scce.webp",
      },
      {
        code: "ASD",
        name: "Architecture and Sustainable Design",
        note: "Sustainable Architecture",
        noteLabel: "Concentration",
        href: "https://calvin.ac.id/asd/",
        image: "/photos/programs/asd.webp",
      },
    ],
  },
  {
    name: "School of Business, Management, and Humanities",
    count: "Two programmes",
    programmes: [
      {
        code: "DBI",
        name: "Digital Business and Innovation",
        note: "Business Analyst, Digital Marketing, Fintech",
        noteLabel: "Concentrations",
        href: "https://calvin.ac.id/dbi/",
        image: "/photos/programs/dbi.webp",
      },
      {
        code: "EMI",
        name: "Entrepreneurship Management and Innovation",
        note: "Corporate Entrepreneurship, Small and Medium Enterprise",
        noteLabel: "Concentrations",
        href: "https://calvin.ac.id/emi/",
        image: "/photos/programs/emi.webp",
      },
    ],
  },
];

export const researchGroups = [
  {
    name: "Artificial Intelligence",
    code: "AIRG",
    body: "AI architecture and algorithms for real-world use in IT, education and health. The group also supports other research, such as robotics, IoT, drug discovery and bioinformatics.",
    image: "/photos/research/ai.jpg",
    mark: "/images/research/ai.svg",
  },
  {
    name: "Quantum Computing",
    code: "QCRG",
    body: "Quantum algorithms that solve problems a classical computer cannot, plus quantum AI, quantum cryptography, simulation, scalability and error correction.",
    image: "/photos/research/qc.jpg",
    mark: "/images/research/qc.svg",
  },
  {
    name: "Robotics and Smart Zones",
    code: "RSZRG",
    body: "Smart zones that join robotics, AI, IoT, computer vision and digital simulation. The work covers real-time monitoring, autonomous systems and human-machine interaction.",
    image: "/photos/research/rsz.jpg",
    mark: "/images/research/rsz.svg",
  },
  {
    name: "Ventilator",
    code: "VRG",
    body: "Ventilators built with IoT and AI, from electronics, fluid dynamics, medicine and design. The group aims at national medical technology independence.",
    image: "/photos/research/vv.jpg",
    mark: "/images/research/vv.svg",
  },
  {
    name: "Drug Discovery",
    code: "DDRG",
    body: "New drugs from Indonesia's own plants, animals and microbes. Biotechnology, microbiology and AI search for bioactive compounds as drug candidates.",
    image: "/photos/research/dd.jpg",
    mark: "/images/research/dd.svg",
  },
];

export const lifeLinks = [
  {
    label: "Life at Calvin",
    note: "Dormitory, dining hall, chapel and cultural centre on one campus.",
    href: "https://calvin.ac.id/life-at-calvin/",
  },
  {
    label: "Dormitory",
    note: "Rooms on campus, WiFi, laundry and 24-hour security.",
    href: "https://calvin.ac.id/dormitory/",
  },
  {
    label: "Chapel",
    note: "The weekly gathering of the whole academic community.",
    href: "https://calvin.ac.id/chapel/",
  },
  {
    label: "Facilities and services",
    note: "Pilgrims Gym, the library and other campus facilities.",
    href: "https://calvin.ac.id/facility-and-services/",
  },
];

export const voices = [
  {
    quote:
      "CIT memperlengkapi saya dengan semangat juang yang besar untuk terus melakukan yang terbaik dalam setiap tanggung jawab yang Tuhan berikan. Melalui kelas teologi saya belajar mengapa saya harus berjuang dan melalui keteladanan dosen-dosen IBDA saya belajar bagaimana cara berjuang. Semangat juang ini terwujud dalam penelitian saya berkolaborasi dengan profesor dari US sehingga saya diizinkan menerima beasiswa penuh pada program PhD Computer Science di University of Illinois Chicago.",
    name: "Charis Hulu, S.Kom.",
    role: "IT and Big Data Analytics. Doctoral study in Computer Science, University of Illinois Chicago.",
    image: "/photos/alumnus-charis-portrait.jpg",
  },
  {
    quote:
      "Berkuliah di CIT menolong saya membangun fondasi iman Kristen yang kuat melalui mata kuliah Reformed Liberal Arts, chapel, serta komunitas, Disciples for Christ (KTB). Melalui pengalaman ini, saya diperlengkapi untuk memegang teguh iman dalam studi lanjut dan diingatkan untuk terus belajar serta melayani Tuhan.",
    name: "Samantha Kathleen Johannes, S.T.",
    role: "Chemical and Food Processing. Master's study in Food and Packaging Innovation, University of Melbourne.",
    image: "/photos/alumna-samantha-portrait.jpg",
  },
];

export const priceTable = {
  grades: ["Grade 1", "Grade 4", "Grade 7 (regular)"],
  rows: [
    { school: "Science and Engineering", prices: ["Rp15,600,000", "Rp18,200,000", "Rp26,000,000"] },
    { school: "Business, Management and Humanities", prices: ["Rp15,000,000", "Rp17,400,000", "Rp24,000,000"] },
  ],
};

export const calculatorProgrammes = [
  { label: "IT and Big Data Analytics", school: "se" },
  { label: "Computer and Data Science", school: "se" },
  { label: "Intelligent Robotics and Electronic Systems", school: "se" },
  { label: "Chemical and Food Processing", school: "se" },
  { label: "Biomedical Science", school: "se" },
  { label: "Computational Biology", school: "se" },
  { label: "Smart Construction and Civil Engineering", school: "se" },
  { label: "Architecture and Sustainable Design", school: "se" },
  { label: "Digital Business and Innovation", school: "bmh" },
  { label: "Entrepreneurship Management and Innovation", school: "bmh" },
] as const;

export const tuitionPrices: Record<"se" | "bmh", number[]> = {
  se: [15600000, 16900000, 17550000, 18200000, 20800000, 22750000, 26000000],
  bmh: [15000000, 16200000, 16800000, 17400000, 19800000, 21600000, 24000000],
};

export const costConstants = {
  creditPrice: 470000,
  creditsIncluded: 20,
  orientation: 4500000,
  dormitoryYear: 18120000,
};

export const recordStories = [
  {
    date: "Feb 5, 2026",
    title: "UKM Day 29 Januari 2026: Dari Programming hingga Seni Meracik Kopi",
    href: "https://calvin.ac.id/ukm-day-29-januari-2026-dari-programming-hingga-seni-meracik-kopi/",
  },
  {
    date: "Jan 20, 2026",
    title:
      "Apa Kata Alumni: Charis Christopher Hulu, Alumni CIT yang Memperoleh Beasiswa Penuh pada Program PhD Computer Science di University of Illinois Chicago",
    href: "https://calvin.ac.id/apa-kata-alumni-charis-christopher-hulu-alumni-cit-yang-memperoleh-beasiswa-penuh-pada-program-phd-computer-science-di-university-of-illinois-chicago/",
  },
  {
    date: "Jan 16, 2026",
    title: "Calvin 5K Run 2026: Berlari untuk Dukung Beasiswa Misi",
    href: "https://calvin.ac.id/calvin-5k-run-2026-berlari-untuk-dukung-beasiswa-misi/",
  },
  {
    date: "Jan 5, 2026",
    title:
      "Rancang Pabrik Metanol Bebas Karbon, Mahasiswa Prodi CFP CIT Raih Juara 1 pada REACTION 2025",
    href: "https://calvin.ac.id/rancang-pabrik-metanol-bebas-karbon-mahasiswa-prodi-cfp-cit-raih-juara-1-pada-reaction-2025/",
  },
];

export const instagramPosts = [
  {
    date: "13 Nov 2026",
    href: "https://www.instagram.com/calvinuni/p/DfrVM_mDsNc/",
    image: "/photos/instagram/13-nov-social-work.jpg",
    caption:
      "Setiap tindakan kasih dapat membawa perubahan bagi sesama. Melalui Program Kerja Sosial, mahasiswa belajar untuk peka terhadap kebutuhan di sekitar mereka dan mengambil bagian dalam menghadirkan dampak nyata.",
    alt: "An Instagram card headed Program Kerja Sosial, over a photograph of students working with a community.",
  },
  {
    date: "9 Nov 2026",
    href: "https://www.instagram.com/calvinuni/p/DfjErTtIJB1/",
    image: "/photos/instagram/hari-pahlawan-2026.jpg",
    caption:
      "Selamat Memperingati Hari Pahlawan Nasional 10 November 2026. Dengan semangat “Pahlawanku Teladanku: Melangkah Bersama, Melanjutkan Perjuangan,” marilah terus melanjutkan perjuangan melalui karya yang bertanggung jawab.",
    alt: "An Instagram card for Hari Pahlawan, with a photograph of a flag ceremony.",
  },
  {
    date: "8 Nov 2026",
    href: "https://www.instagram.com/calvinuni/p/DfgVeoLoLBs/",
    image: "/photos/instagram/pks-sasa-inti-2026.jpg",
    caption:
      "Segenap Sivitas Akademika Calvin Institute of Technology mengucap syukur atas penandatanganan Perjanjian Kerja Sama (PKS) antara Calvin Institute of Technology dengan PT SASA INTI di Jakarta pada Kamis, 5 November 2026.",
    alt: "An Instagram card for the signing of a partnership agreement between CIT and PT SASA INTI.",
  },
  {
    date: "4 Nov 2026",
    href: "https://www.instagram.com/calvinuni/p/DfUFgy7ICEk/",
    image: "/photos/instagram/bem-2027.jpg",
    caption:
      "Puji syukur kepada Tuhan atas terlaksananya Pemilihan Umum Ketua dan Wakil Ketua BEM Calvin Institute of Technology (CIT) Periode 2027 pada 4 November 2026.",
    alt: "An Instagram card announcing the elected student council for 2027.",
  },
  {
    date: "1 Nov 2026",
    href: "https://www.instagram.com/calvinuni/p/DfOL0K4GzDH/",
    image: "/photos/instagram/taiwan-visit-2026.jpg",
    caption:
      "Calvin Institute of Technology (CIT) bersyukur atas kesempatan untuk melakukan kunjungan institusional dan menjajaki peluang kemitraan dengan Ming Chi University of Technology (MCUT) dan Taipei Medical University (TMU) di Taiwan pada 27–28 Oktober 2026.",
    alt: "An Instagram card headed Institutional Visit and Partnership Discussion, over a photograph of six people in an office lobby.",
  },
  {
    date: "30 Oct 2026",
    href: "https://www.instagram.com/calvinuni/p/DfJdp-ViEDD/",
    image: "/photos/instagram/anniversary-8.jpg",
    caption:
      "Delapan tahun sudah Tuhan memimpin, menopang, dan membimbing setiap langkah kami untuk terus berdiri kokoh dan berjuang dalam “Fighting for the supremacy of Christ in higher education.”",
    alt: "An eighth anniversary poster headed Here We Stand, Still Standing, over a painting of Moses parting the sea.",
  },
];

export const footerExplore = [
  { label: "Why Calvin", href: "https://calvin.ac.id/why/" },
  { label: "Reformed Liberal Arts Curriculum", href: "https://calvin.ac.id/rlac-cit/" },
  { label: "Research and Publications", href: "https://lppm.calvin.ac.id/publikasi/" },
  { label: "News and Events", href: "https://calvin.ac.id/news-events-2-3/" },
  { label: "Partnership", href: "https://calvin.ac.id/?s=partnership" },
  { label: "Vocations at Calvin", href: "https://vocations.calvin.ac.id/" },
  { label: "Future of Calvin", href: "https://bsd.calvin.ac.id/" },
];

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/calvinuni/" },
  { label: "YouTube", href: "https://www.youtube.com/c/CalvinInstituteofTechnology" },
  { label: "Facebook", href: "https://www.facebook.com/calvinuniv" },
];

export const utilityGroups = [
  {
    key: "parents",
    label: "Parents",
    note: "Fees, visits and the questions families ask.",
    links: [
      { label: "What Parents Need to Know", href: "https://calvin.ac.id/admissions/" },
      { label: "Parent Stories", href: "https://calvin.ac.id/?s=parent" },
      { label: "Tuition & Scholarships", href: "https://calvin.ac.id/tuition-fee/" },
      { label: "Schedule a Visit", href: "https://cit.to/calvinvisit" },
      { label: "Parent FAQ", href: "https://calvin.ac.id/faq/" },
    ],
    footnote: "Where CIT publishes no page, the destination is its site search.",
  },
  {
    key: "alumni",
    label: "Alumni",
    note: "Stories, honours and events for graduates.",
    links: [
      { label: "Alumni Stories", href: "https://calvin.ac.id/?s=alumni" },
      { label: "Honor Graduates", href: "https://calvin.ac.id/?s=graduates" },
      { label: "Alumni Events", href: "https://calvin.ac.id/events/" },
    ],
    footnote: "Where CIT publishes no page, the destination is its site search.",
  },
  {
    key: "offices",
    label: "Offices",
    note: "The offices of the institution.",
    links: [
      { label: "Rectorate", href: "https://calvin.ac.id/rectorate/" },
      { label: "LPMI", href: "https://calvin.ac.id/?s=LPMI" },
      { label: "LPPM", href: "https://calvin.ac.id/lppm/" },
      { label: "PPKPT", href: "https://calvin.ac.id/?s=PPKPT" },
    ],
    footnote: "Where CIT publishes no page, the destination is its site search.",
  },
  {
    key: "helpful",
    label: "Helpful Links",
    note: "Library, calendar, vocations and contact.",
    links: [
      { label: "Library", href: "https://library.calvin.ac.id/" },
      { label: "Academic Calendar", href: "https://calvin.ac.id/academic-calendar/" },
      { label: "Vocations at Calvin", href: "https://calvin.ac.id/vocations/" },
      { label: "Contact Us", href: "https://cit.to/askcalvin" },
    ],
    footnote: "",
  },
];
