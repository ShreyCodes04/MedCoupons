export type Coupon = {
  id: number;
  platform: string;
  course: string;
  discount: string;
  code: string;
  link: string;
  featured?: boolean;
  expiry?: string;
  tag: string;
  blurb: string;
};

export const coupons: Coupon[] = [
  {
    id: 1,
    platform: "Unacademy",
    course: "NEET UG Rank Booster",
    discount: "40% OFF",
    code: "MED40",
    link: "https://www.unacademy.com/",
    featured: true,
    expiry: "April 30, 2026",
    tag: "Top Pick",
    blurb: "Structured live classes and rapid revision for aspirants targeting a top rank.",
  },
  {
    id: 2,
    platform: "PhysicsWallah",
    course: "NEET Crash Course",
    discount: "50% OFF",
    code: "PW50",
    link: "https://www.pw.live/",
    featured: true,
    expiry: "May 12, 2026",
    tag: "High Value",
    blurb: "Condensed prep with concept drills, tests, and bilingual support.",
  },
  {
    id: 3,
    platform: "Allen",
    course: "NEET Test Series Pro",
    discount: "35% OFF",
    code: "ALLEN35",
    link: "https://www.allen.ac.in/",
    featured: true,
    expiry: "June 1, 2026",
    tag: "Exam Ready",
    blurb: "Simulation-heavy test pack built around the latest NEET pattern.",
  },
  {
    id: 4,
    platform: "Aakash",
    course: "MBBS Foundation Plus",
    discount: "30% OFF",
    code: "AK30",
    link: "https://www.aakash.ac.in/",
    featured: true,
    expiry: "April 18, 2026",
    tag: "Mentored",
    blurb: "Foundation batches with mentor support, doubt clearing, and practice sheets.",
  },
  {
    id: 5,
    platform: "Unacademy",
    course: "NEET Biology Sprint",
    discount: "25% OFF",
    code: "BIO25",
    link: "https://www.unacademy.com/",
    expiry: "May 7, 2026",
    tag: "Biology",
    blurb: "Fast-paced biology revision for students optimizing last-mile retention.",
  },
  {
    id: 6,
    platform: "PhysicsWallah",
    course: "NEET Complete Revision Batch",
    discount: "45% OFF",
    code: "REV45",
    link: "https://www.pw.live/",
    expiry: "June 10, 2026",
    tag: "Revision",
    blurb: "Full-syllabus revision with short concept videos and practice sessions.",
  },
  {
    id: 7,
    platform: "Allen",
    course: "NEET Physics Mastery",
    discount: "20% OFF",
    code: "PHY20",
    link: "https://www.allen.ac.in/",
    expiry: "May 25, 2026",
    tag: "Physics",
    blurb: "Physics-heavy preparation track with problem-solving intensives.",
  },
  {
    id: 8,
    platform: "Aakash",
    course: "NEET Chemistry Score Pack",
    discount: "28% OFF",
    code: "CHEM28",
    link: "https://www.aakash.ac.in/",
    expiry: "April 29, 2026",
    tag: "Chemistry",
    blurb: "High-yield chemistry modules targeting scoring chapters and mocks.",
  },
  {
    id: 9,
    platform: "PrepLadder",
    course: "Medical Entrance Smart Prep",
    discount: "18% OFF",
    code: "MEDSTART",
    link: "https://www.prepladder.com/",
    expiry: "May 30, 2026",
    tag: "Starter",
    blurb: "Smart study planning and concept refreshers for disciplined preparation.",
  }
];
