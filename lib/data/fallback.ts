// Shown only when the database cannot be reached, so visitors never see an empty site.
// Copied from scripts/seed.ts.

export const fallbackTournaments = [
  {
    title: "Mullai Chess Championship 2026",
    description: "Mullaitivu District Chess Event, organized by Magical Knight Chess Academy.",
    date: "2026-08-16",
    time: "7:30 AM",
    venue: "Mu/Venavil Sri Muruganantha Viddiyalayam",
    entryFee: "Rs. 500/- (+Rs. 300/- late fee after 12 Aug 2026)",
    status: "completed",
    featured: false,
    registrationOpen: false,
    registrationFormId: "",
    ageCategories: [
      "Under 6 Boys", "Under 6 Girls",
      "Under 8 Boys", "Under 8 Girls",
      "Under 10 Boys", "Under 10 Girls",
      "Under 12 Boys", "Under 12 Girls",
      "Under 14 Boys", "Under 14 Girls",
      "Over 14 Boys", "Over 14 Girls",
      "Parents Event",
    ],
    prizes: "Champion, 1st & 2nd Runner-up: Trophy + Medal + Certificate. 4th & 5th Place: Trophy + Medal + Certificate. 6th-15th Place: Medal + Certificate. Certificates for all participants.",
    logo: "/images/MCC26.png",
    pdfUrl: "/pdf/mullai-chess-championship-2026.pdf",
    whatsappLink: "",
    registrationLink: "/register/mullai-chess-championship-2026",
    venueMapLink: "",
  },
  {
    title: "Magical Knight Classic Chess Tournament 2026",
    description: "Northern Province Players Only. Organized by MKCA.",
    date: "2026-04-08",
    time: "8:30 AM",
    venue: "Kilinochchi Maha Vidyalayam",
    entryFee: "Rs. 1000/-",
    status: "completed",
    featured: false,
    registrationOpen: false,
    ageCategories: ["Under 6", "Under 8", "Under 10", "Under 12", "Under 14", "Above 14"],
    prizes: "195 winners across all categories",
    logo: "",
    pdfUrl: "/pdf/magical-knight-classic-chess-tournament-2026.pdf",
    whatsappLink: "https://chat.whatsapp.com/FDmyZ3aIyO6JkM67TVJZ6t?mode=gi_t",
    registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSfVslF3X-SlvlaXh2MDXf9yGmlXu-yPIR23mtNhusEAguwq5Q/viewform?usp=header",
    venueMapLink: "https://maps.app.goo.gl/dcpZejA6bcFdtbQq5",
  },
  {
    title: "Mullai Chess Championship 2025",
    description: "Organized by Magical Knight Chess Academy",
    date: "2025-09-27",
    time: "8:00 AM",
    venue: "Puthukkudiyiruppu Central College Auditorium",
    entryFee: "400-600 LKR",
    status: "completed",
    featured: false,
    registrationOpen: false,
    ageCategories: ["Under 6", "Under 8", "Under 10", "Under 12", "Under 14", "Over 14"],
    prizes: "180 Total Prizes",
    logo: "",
    pdfUrl: "/pdf/Mullai_Chess_Championship_2025_Updated.pdf",
    whatsappLink: "",
    registrationLink: "",
    venueMapLink: "",
  },
  {
    title: "2nd Rapid Championship",
    description: "Open Tournament",
    date: "2025-07-10",
    time: "9:00 AM",
    venue: "MKCA, Kilinochchi",
    entryFee: "LKR 300.00",
    status: "completed",
    featured: false,
    registrationOpen: false,
    ageCategories: [],
    prizes: "",
    logo: "",
    pdfUrl: "",
    whatsappLink: "",
    registrationLink: "",
    venueMapLink: "",
  },
];

export const fallbackBlogs = [
  {
    title: "Opening Ceremony — June 2025",
    slug: "opening-ceremony-june-2025",
    content: `<p>MKCA marked the start of a new season with its <strong>Opening Ceremony</strong> in June 2025, bringing together students, coaches, and parents to celebrate the academy's growing chess community.</p>
<img src="/images/gallery/opening-ceremony/IMG-20250608-WA0158.jpg" alt="Opening Ceremony 1" />
<img src="/images/gallery/opening-ceremony/IMG-20250608-WA0161.jpg" alt="Opening Ceremony 2" />
<img src="/images/gallery/opening-ceremony/IMG-20250608-WA0169.jpg" alt="Opening Ceremony 3" />`,
    excerpt: "A look back at MKCA's Opening Ceremony, celebrating the start of a new chess season in Kilinochchi.",
    category: "Academy News",
    image: "/images/gallery/opening-ceremony/IMG-20250608-WA0158.jpg",
    author: "MKCA Admin",
    published: true,
  },
  {
    title: "Rapid Chess Tournament — June 2025",
    slug: "rapid-chess-tournament-june-2025",
    content: `<p>Players from across the academy tested their speed and precision at the <strong>Rapid Chess Tournament</strong> held in June 2025, with fast-paced games and closely fought finishes throughout the day.</p>
<img src="/images/gallery/rapid-tournament-2025/IMG-20250608-WA0039.jpg" alt="Rapid Chess Tournament 1" />
<img src="/images/gallery/rapid-tournament-2025/IMG-20250608-WA0050.jpg" alt="Rapid Chess Tournament 2" />
<img src="/images/gallery/rapid-tournament-2025/IMG-20250608-WA0109.jpg" alt="Rapid Chess Tournament 3" />`,
    excerpt: "Highlights from the Rapid Chess Tournament — fast games and sharp competition at MKCA.",
    category: "Tournament",
    image: "/images/gallery/rapid-tournament-2025/IMG-20250608-WA0039.jpg",
    author: "MKCA Admin",
    published: true,
  },
  {
    title: "Northern Provincial Team Chess Tournament 2025 — Kilinochchi Girls Team Champions",
    slug: "northern-provincial-team-chess-tournament-2025-kilinochchi-girls-team-champions",
    content: `<p>The <strong>Kilinochchi Girls Team</strong>, trained by Magical Knight Chess Academy, were crowned champions of the <strong>Northern Provincial Team Chess Tournament 2025</strong> held in June 2025 — a proud milestone for the academy and for girls' chess in the Northern Province.</p>
<img src="/images/gallery/girls-championship-2025/img-1.jpg" alt="Northern Provincial Team Chess Tournament 2025" />
<img src="/images/gallery/girls-championship-2025/img-2.jpg" alt="Northern Provincial Team Chess Tournament 2025" />
<img src="/images/gallery/girls-championship-2025/img-3.jpg" alt="Northern Provincial Team Chess Tournament 2025" />
<img src="/images/gallery/girls-championship-2025/img-4.jpg" alt="Northern Provincial Team Chess Tournament 2025" />`,
    excerpt: "The Kilinochchi Girls Team, coached by MKCA, won the Northern Provincial Team Chess Tournament 2025.",
    category: "Academy News",
    image: "/images/gallery/girls-championship-2025/img-1.jpg",
    author: "MKCA Admin",
    published: true,
  },
  {
    title: "Mullai Chess Championship 2025",
    slug: "mullai-chess-championship-2025",
    content: `<p><strong>Magical Knight Chess Academy (MKCA)</strong> proudly hosted the Mullai Chess Championship 2025, a milestone for the growth of chess in Mullaitivu District.</p>
<p>Over <strong>350+</strong> talented players took part in the championship, with <strong>4+</strong> media outlets providing live coverage of the event.</p>
<h3>Media Coverage</h3>
<video src="/blog/mcc25/mediaclip/MullaiMedia.mp4" controls></video>
<video src="/blog/mcc25/mediaclip/DanNews.mp4" controls></video>
<h3>Event Gallery</h3>
<img src="/blog/mcc25/image1.jpg" alt="Mullai Chess Championship 2025" />
<img src="/blog/mcc25/image2.jpg" alt="Mullai Chess Championship 2025" />
<img src="/blog/mcc25/image3.jpg" alt="Mullai Chess Championship 2025" />
<img src="/blog/mcc25/image4.jpg" alt="Mullai Chess Championship 2025" />
<img src="/blog/mcc25/image5.jpg" alt="Mullai Chess Championship 2025" />
<img src="/blog/mcc25/image6.jpg" alt="Mullai Chess Championship 2025" />`,
    excerpt: "350+ players competed and 4+ media outlets covered the Mullai Chess Championship 2025 — a milestone for chess in Mullaitivu District.",
    category: "Tournament",
    image: "/blog/mcc25/mcc25.webp",
    author: "MKCA Admin",
    published: true,
  },
  {
    title: "Magical Knight Classic 2026 — Event Recap",
    slug: "magical-knight-classic-2026-event-recap",
    content: `<p><strong>Magical Knight Classic 2026</strong>, the exclusive provincial-level chess tournament for Northern Province players, was successfully organized by Magical Knight Chess Academy (MKCA) on <strong>08 April 2026</strong> at Kilinochchi Maha Vidyalayam.</p>
<p>The tournament featured categories for Under 6, 8, 10, 12, 14, and Above 14 age groups (Boys/Girls), along with a special chess event for parents — 14 age divisions in total.</p>
<p>A total of <strong>195 winners</strong> (15 from each age group) were awarded trophies, medals, and certificates, with every participant receiving a certificate of participation.</p>`,
    excerpt: "A recap of the Magical Knight Classic 2026 chess tournament — 195 winners across 14 age categories at Kilinochchi Maha Vidyalayam.",
    category: "Tournament",
    image: "/images/mkc26-logo.png",
    author: "MKCA Admin",
    published: true,
  },
  {
    title: "Magical Knight 10+10 Rapid Blast 2026",
    slug: "magical-knight-10-10-rapid-blast-2026-a-day-of-chess-competition-community",
    content: `<p>The <strong>Magical Knight 10+10 Rapid Blast</strong> was held at the Co-op Hall, Kilinochchi on 26 September 2026.</p>
<img src="/images/blog/rapid-blast-2026/01-tournament-hall.jpeg" alt="The tournament hall during play" />
<img src="/images/blog/rapid-blast-2026/30-trophy-display.jpeg" alt="Trophies ready for the prize-giving" />
<img src="/images/blog/rapid-blast-2026/36-event-stage-and-hall.jpeg" alt="The stage and hall" />`,
    excerpt: "Photos from the 10+10 Rapid Blast at the Co-op Hall, Kilinochchi.",
    category: "Tournament",
    image: "/images/blog/rapid-blast-2026/cover-stage.png",
    author: "MKCA Admin",
    published: true,
  },
];
