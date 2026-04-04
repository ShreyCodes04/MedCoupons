import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import cerebellumLogo from "../Cerebellum.png";
import prepLadderLogo from "../Prepladder.png";
import pwMedEdLogo from "../pwmeded.png";
import pwMedEdBdsLogo from "../PW MEDED BDS.jpg";
import {
  ArrowDown,
  Brain,
  Check,
  ChevronDown,
  ClipboardList,
  CalendarCheck,
  Copy,
  ExternalLink,
  FileText,
  Flame,
  GraduationCap,
  Building2,
  Layers3,
  Layers,
  Hospital,
  Stethoscope,
  BookUser,
  HeartPulse,
  Microscope,
  NotebookText,
  BookOpen,
  FileStack,
  MessageSquareText,
  MessageCircle,
  ListChecks,
  ShieldCheck,
  PhoneCall,
  Pill,
  Sparkle,
  Timer,
  Target,
  TestTube,
  Video,
  Sparkles,
  Zap,
} from "lucide-react";

const homeFaqs = [
  {
    question: "Are these coupons verified?",
    answer:
      "Each coupon is curated before publishing. Availability can still change on partner platforms, so you should confirm the discount at checkout.",
  },
  {
    question: "Do they expire?",
    answer:
      "Yes. Most offers are time-bound or limited to specific batches, which is why each card includes an expiry reference when available.",
  },
  {
    question: "How often are they updated?",
    answer:
      "This static site is designed for quick updates through a single data file, so new offers can be published as soon as they are available.",
  },
  {
    question: "Do they work for all courses?",
    answer:
      "Not always. Some codes apply only to selected NEET, crash, or revision batches. Open the course link to confirm eligibility.",
  },
];

const cerebellumFaqs = [
  {
    question: "Which Coupon code will provide me the best benifits for Mission 3.0?",
    answer:
      "The best coupon code currently is DRGHOSH. It applies the maximum discount on the Mission 3.0 Complete Pack, which includes all 19 subjects.",
  },
  {
    question: "Does this code work for Dr. Zainab Vora's BTR?",
    answer:
      "No, Cerebellum does not supports any code discount for BTR plans. So no code is valid for Dr. Zainab Vora's BTR rapid revision course and individual subject packs. You can use DRGHOSH code for NEET PG and FMGE plans.",
  },
  {
    question: "Does this code work for FMGE Mission 200+?",
    answer:
      "Absolutely. The referral code DRGHOSH works specifically for the Mission 200+ FMGE pack to help students clear the screening exam.",
  },
  {
    question: "How do I apply the Cerebellum referral code?",
    answer:
      "1. Download the Cerebellum Academy app or visit the website. 2. Select your desired plan such as Mission 3.0 or Mission 200+. 3. Tap on 'Have a Coupon Code?'. 4. Enter DRGHOSH and click Apply.",
  },
  {
    question: "Is Cerebellum cheaper than Marrow with a coupon?",
    answer:
      "Generally, Cerebellum is more affordable than Marrow Plan C. Using code DRGHOSH further reduces the price, making Mission 3.0 one of the most value-for-money courses available.",
  },
];

const heroCards = [
  {
    id: 1,
    platform: "Cerebellum",
    title: "Cerebellum Unacademy Coupon code",
    description: "Structured live classes and rapid revision for aspirants targeting a top rank.",
    code: "DRGHOSH",
  },
  {
    id: 2,
    platform: "PrepLadder",
    title: "PrepLadder Coupon code",
    description: "Get all the Prep you Need for your Medical PG Exam.",
    code: "DRGHOSH",
  },
  {
    id: 3,
    platform: "PW MedEd",
    title: "MedEd Coupon Code",
    description:
      '"One Plan" covering all 19 medical subjects for  NEET PG, FMGE, INI-CET, and NExT.',
    code: "MEDLIVE",
  },
] as const;

const platformCards = [
  {
    id: 1,
    logo: cerebellumLogo,
    name: "Cerebellum Academy",
    description: "Mission 3.0, BTR, Mission 300+ and other packs.",
    link: "#/platform/cerebellum",
  },
  {
    id: 2,
    logo: prepLadderLogo,
    name: "PrepLadder",
    description: "MBBS plans, NEET PG Elite Plan, FMGE Plans and other plans.",
    link: "#/platform/prepladder",
  },
  {
    id: 3,
    logo: pwMedEdLogo,
    name: "PW MedEd",
    description: "Single Plan that covers all 19 subjects with live and recorded lectures.",
    link: "#/platform/pwmeded",
  },
  {
    id: 4,
    logo: pwMedEdBdsLogo,
    name: "PW MedED BDS",
    description:
      "Covers core BDS curriculum topics including Dental Anatomy, Oral Histology, Dental Materials, and Oral Pathology.",
    link: "#/platform/pwmeded-bds",
  },
] as const;

const cerebellumPlans = [
  {
    slug: "mission-3",
    icon: Brain,
    title: "Mission 3.0",
    subtitle: "Complete NEET PG Pack",
  },
  {
    slug: "btr-zainab-vora",
    icon: Zap,
    title: "BTR - Zainab Vora",
    subtitle: "Rapid Revision",
  },
  {
    slug: "mission-200",
    icon: GraduationCap,
    title: "Mission 200+",
    subtitle: "FMGE Screening Pack",
  },
  {
    slug: "prof-packs",
    icon: Layers3,
    title: "Prof Packs",
    subtitle: "1st, 2nd, 3rd & Final Year",
  },
  {
    slug: "subject-packs",
    icon: Pill,
    title: "Subject Packs",
    subtitle: "Pharma (GRG) & Patho",
  },
  {
    slug: "exam-discussion",
    icon: ClipboardList,
    title: "Exam & Discussion",
    subtitle: "Test Series Plan",
  },
] as const;

const mission3Includes = [
  {
    title: "Complete Access to entire Premium Content in the App",
    description:
      "Main Videos in English & Hinglish, Quick Revision Videos in English & Hinglish, Full Access to Flashcards, BTR Online by Dr. Zainab Vora - complete access.",
  },
  {
    title: "Live Classes",
    description:
      "Live Classes for time course completion along with Mission Work Books integrated with Live Main Lectures (Available on extra chargeable basis).",
  },
  {
    title: "Marathon Series",
    description:
      "Quick revision of all 19 subjects in just 7 - 8 days before exam.",
  },
  {
    title: "Daily MCQ Practice",
    description: "Late Night PYQ Marathon. Mid-day Modules.",
  },
] as const;

const mission3Pricing = [
  {
    validity: "3 Months",
    appOld: "₹39,999",
    appPrice: "₹20,999",
    notesOld: "₹45,000",
    notesPrice: "₹25,589",
    noteTag: "Q. Revision",
  },
  {
    validity: "6 Months",
    appOld: "₹47,499",
    appPrice: "₹24,999",
    notesOld: "₹50,000",
    notesPrice: "₹29,589",
    noteTag: "Q. Revision",
  },
  {
    validity: "6 Months (Main Notes)",
    appOld: "₹47,499",
    appPrice: "₹24,999",
    notesOld: "₹65,999",
    notesPrice: "₹33,489",
    noteTag: "Main Notes",
  },
  {
    validity: "12 Months",
    appOld: "₹49,999",
    appPrice: "₹33,999",
    notesOld: "₹69,000",
    notesPrice: "₹38,649",
    noteTag: "Q. Revision",
  },
  {
    validity: "12 Months (Main Notes)",
    appOld: "₹49,999",
    appPrice: "₹33,999",
    notesOld: "₹67,999",
    notesPrice: "₹42,489",
    noteTag: "Main Notes",
  },
  {
    validity: "18 Months",
    appOld: "₹54,999",
    appPrice: "₹37,999",
    notesOld: "₹69,999",
    notesPrice: "₹46,489",
    noteTag: "Main Notes",
  },
  {
    validity: "24 Months",
    appOld: "₹64,999",
    appPrice: "₹41,999",
    notesOld: "₹74,998",
    notesPrice: "₹50,489",
    noteTag: "Main Notes",
  },
  {
    validity: "36 Months",
    appOld: "₹70,998",
    appPrice: "₹47,999",
    notesOld: "₹84,998",
    notesPrice: "₹56,489",
    noteTag: "Main Notes",
  },
  {
    validity: "48 Months",
    appOld: "₹79,998",
    appPrice: "₹53,999",
    notesOld: "₹89,998",
    notesPrice: "₹62,489",
    noteTag: "Main Notes",
  },
  {
    validity: "60 Months",
    appOld: "₹84,998",
    appPrice: "₹55,999",
    notesOld: "₹94,998",
    notesPrice: "₹64,489",
    noteTag: "Main Notes",
  },
] as const;

const mission3Faculty = [
  "Dr. Gobind Rai Garg (Pharma)",
  "Dr. Vivek Jain (PSM)",
  "Dr. Zainab Vora (Radiology)",
  "Dr. Sparsh Gupta (Pathology)",
  "Dr. Apurv Mehra (Ortho)",
  "Dr. Praveen Tripathi (Psychiatry)",
  "Dr. Dilip Kumar (Medicine)",
] as const;

const mission3Faqs = [
  {
    question: "What is the difference between QR and Main Notes?",
    answer:
      "QR (Quick Revision) Notes are concise summaries best for last-minute revision. Main Notes are detailed, comprehensive notes covering the entire syllabus deeply.",
  },
  {
    question: "Does this pack include BTR?",
    answer:
      "Yes. The Mission 3.0 pack typically includes access to Dr. Zainab Vora's BTR videos, making it a complete package.",
  },
  {
    question: "Is the Hard Copy included?",
    answer:
      "Yes. If you select the 'With Notes' option, the printed books are delivered to your address. The 'Without Notes' option only includes the app subscription.",
  },
] as const;

const mission200Benefits = [
  {
    title: "Daily Live Lectures",
    description:
      "Entire FMGE syllabus covered through live lectures by the legendary teachers at Cerebellum.",
    icon: Sparkle,
  },
  {
    title: "FMGE Exam Pattern Focus",
    description:
      "All live lectures are specially curated for FMGE students targeting FMGE 2026 exam.",
    icon: Target,
  },
  {
    title: "Two Revision Sessions",
    description:
      "Exclusive FMGE syllabus live revision sessions for high-yield consolidation.",
    icon: Flame,
  },
  {
    title: "Subject-wise Live E & D",
    description: "Dedicated live E & D sessions across subjects.",
    icon: NotebookText,
  },
  {
    title: "Marathon Series",
    description: "Quick revision of all 19 subjects in just 7 days.",
    icon: Zap,
  },
  {
    title: "Grand Tests",
    description: "Regular monthly GTs to simulate exam preparation.",
    icon: TestTube,
  },
  {
    title: "BTR Online Sessions",
    description: "BTR Online sessions by Dr. Zainab Vora.",
    icon: Sparkles,
  },
  {
    title: "Late Night PYQs Marathon",
    description: "Focused PYQ marathons for targeted exam readiness.",
    icon: Layers3,
  },
  {
    title: "Cerebellum Flashcards (Codons)",
    description: "High-yield flashcards with active recall & spaced repetitions.",
    icon: ClipboardList,
  },
] as const;

const mission200Pricing = [
  {
    validity: "3 Months",
    appOld: "₹39,999",
    appPrice: "₹20,999",
    notesOld: "₹45,000",
    notesPrice: "₹25,589",
    noteTag: "Q. Revision",
  },
  {
    validity: "6 Months",
    appOld: "₹47,499",
    appPrice: "₹24,999",
    notesOld: "₹50,000",
    notesPrice: "₹29,589",
    noteTag: "Q. Revision",
  },
  {
    validity: "6 Months (Main Notes)",
    appOld: "₹47,499",
    appPrice: "₹24,999",
    notesOld: "₹65,999",
    notesPrice: "₹33,489",
    noteTag: "Main Notes",
  },
  {
    validity: "12 Months",
    appOld: "₹49,999",
    appPrice: "₹33,999",
    notesOld: "₹69,000",
    notesPrice: "₹38,649",
    noteTag: "Q. Revision",
  },
  {
    validity: "12 Months (Main Notes)",
    appOld: "₹49,999",
    appPrice: "₹33,999",
    notesOld: "₹67,999",
    notesPrice: "₹42,489",
    noteTag: "Main Notes",
  },
  {
    validity: "18 Months",
    appOld: "₹54,999",
    appPrice: "₹37,999",
    notesOld: "₹69,999",
    notesPrice: "₹46,489",
    noteTag: "Main Notes",
  },
  {
    validity: "24 Months",
    appOld: "₹64,999",
    appPrice: "₹41,999",
    notesOld: "₹74,998",
    notesPrice: "₹50,489",
    noteTag: "Main Notes",
  },
  {
    validity: "36 Months",
    appOld: "₹70,998",
    appPrice: "₹47,999",
    notesOld: "₹84,998",
    notesPrice: "₹56,489",
    noteTag: "Main Notes",
  },
  {
    validity: "48 Months",
    appOld: "₹79,998",
    appPrice: "₹53,999",
    notesOld: "₹89,998",
    notesPrice: "₹62,489",
    noteTag: "Main Notes",
  },
  {
    validity: "60 Months",
    appOld: "₹84,998",
    appPrice: "₹55,999",
    notesOld: "₹94,998",
    notesPrice: "₹64,489",
    noteTag: "Main Notes",
  },
] as const;

const mission200Faqs = [
  {
    question: "Is Mission 200+ suitable for FMGE 2026?",
    answer:
      "Yes. The plan is structured around FMGE 2026 with live lectures and exam-pattern focused revisions.",
  },
  {
    question: "Does this include BTR Online sessions?",
    answer:
      "Yes. BTR Online sessions by Dr. Zainab Vora are included as part of the plan.",
  },
  {
    question: "Are notes included in all plans?",
    answer:
      "No. Notes are included only in the App + Notes options. App Only plans include the online subscription.",
  },
] as const;

const profPackHighlights = [
  {
    title: "All Prof Subjects Covered",
    description: "Cover all First & Second, Third and Final Year subjects.",
    icon: Layers3,
  },
  {
    title: "Live & Recorded Lectures",
    description: "Live and recorded lectures for concept-first learning.",
    icon: Video,
  },
  {
    title: "In-App Notes",
    description: "In-app notes for quick reference and revision.",
    icon: NotebookText,
  },
  {
    title: "Hard Copy Notes",
    description: "Hard copy notes available at additional cost.",
    icon: FileText,
  },
  {
    title: "Legendary Faculty Guidance",
    description: "Guidance from the legendary Cerebellum faculty.",
    icon: Sparkles,
  },
  {
    title: "Faculty-Reviewed MCQs",
    description: "MCQs prepared & reviewed by Cerebellum faculty.",
    icon: ClipboardList,
  },
  {
    title: "NEET PG/INI CET/FMGE Focus",
    description: "Get to know topics important for NEET PG/INI CET or FMGE.",
    icon: Target,
  },
] as const;

const profPackPricing = [
  {
    plan: "First Prof Pack",
    subtitle: "Anat, Biochem, Physio",
    appOld: "₹6,998",
    appPrice: "₹4,998",
    notesOld: "₹8,497",
    notesPrice: "₹6,597",
    noteTag: "Hard Copy",
  },
  {
    plan: "Second Prof Pack",
    subtitle: "Pharma, Patho, Micro",
    appOld: "₹8,502",
    appPrice: "₹6,502",
    notesOld: "₹10,001",
    notesPrice: "₹8,101",
    noteTag: "Hard Copy",
  },
  {
    plan: "Combined Prof (1 & 2)",
    subtitle: "1st + 2nd Year Subjects",
    appOld: "₹12,997",
    appPrice: "₹10,997",
    notesOld: "₹15,999",
    notesPrice: "₹13,299",
    noteTag: "Hard Copy",
  },
  {
    plan: "Third Prof Pack",
    subtitle: "PSM, ENT, Ophtha, FMT",
    appOld: "₹15,000",
    appPrice: "₹9,499",
    notesOld: "₹17,000",
    notesPrice: "₹10,599",
    noteTag: "Hard Copy",
  },
  {
    plan: "Final Prof Pack",
    subtitle: "Med, Surg, OBG, Paeds+",
    appOld: "₹18,000",
    appPrice: "₹12,999",
    notesOld: "₹20,000",
    notesPrice: "₹16,199",
    noteTag: "Hard Copy",
  },
  {
    plan: "Combined Prof (3 & 4)",
    subtitle: "3rd + Final Year Subjects",
    appOld: "₹40,000",
    appPrice: "₹20,000",
    notesOld: "₹50,000",
    notesPrice: "₹25,301",
    noteTag: "Hard Copy",
  },
] as const;

const profPackMentors = [
  "Dr. Shrikant Verma (Anat)",
  "Dr. Ankur Jain (Biochem)",
  "Dr. Smily Pruthi (Biochem)",
  "Dr. Pooja Nigade (Physio)",
  "Dr. Gobind Rai Garg (Pharma)",
  "Dr. Sparsh Gupta (Patho)",
  "Dr. Priyanka Sachdev (Micro/Patho)",
  "Dr. Devyani Puri (Micro)",
  "Dr. Vivek Jain (PSM)",
] as const;

const profPackFaqs = [
  {
    question: "Does Prof Pack include notes?",
    answer: "Yes, App + Notes plans include hard copy notes. App Only plans are digital-only.",
  },
  {
    question: "Are these packs suitable for NEET PG/INI CET prep?",
    answer: "Yes, the curriculum highlights topics important for NEET PG/INI CET or FMGE.",
  },
  {
    question: "Can I buy combined packs?",
    answer: "Yes, Combined Prof packs bundle multiple years at a lower price.",
  },
] as const;

const pathologyBenefits = [
  {
    title: "Live Classes with Dr. Sparsh Gupta",
    description:
      "Interact in real-time, ask questions, and get conceptual clarity from the mentor himself.",
    icon: MessageSquareText,
  },
  {
    title: "Access to Recorded Classes",
    description:
      "Revisit any lecture anytime for revision, note-making, or catching up on missed sessions.",
    icon: Video,
  },
  {
    title: "High-Yield Video Modules",
    description:
      "Concise, exam-focused lectures covering general and systemic pathology with clinical links.",
    icon: Microscope,
  },
  {
    title: "PYQ-Mapped Coverage",
    description:
      "Emphasis on repeatedly asked themes across NEET PG / INI-CET / FMGE and university exams.",
    icon: Target,
  },
  {
    title: "Quick Revision Videos",
    description:
      "One-glance, last-week PDFs with must-remember tables, triads, markers, stains, and buzzwords.",
    icon: FileStack,
  },
  {
    title: "Vast MCQ Q Bank",
    description:
      "Thousands of topic-wise MCQs with explanations to strengthen application skills and improve accuracy.",
    icon: ClipboardList,
  },
  {
    title: "Topic-Wise MCQs",
    description: "Practice what you learn; get instant feedback and targeted explanations.",
    icon: ShieldCheck,
  },
  {
    title: "Grand Tests & Cumulative Assessments",
    description: "Build stamina and accuracy with progressive test series aligned to real exam patterns.",
    icon: TestTube,
  },
  {
    title: "Flexible Access",
    description:
      "Study at your pace with recorded + revision-friendly navigation, ideal for busy rotas and clinics.",
    icon: BookOpen,
  },
  {
    title: "Complimentary Pathology Book",
    description: "Get a complimentary pathology book with the subject pack.",
    icon: FileText,
  },
] as const;

const pharmacologyHighlights = [
  {
    title: "Updated Video Lectures",
    description: "New and updated videos recorded by Dr. Gobind Rai Garg.",
    icon: Video,
  },
  {
    title: "In App Notes",
    description: "Structured in-app notes for quick revision.",
    icon: NotebookText,
  },
  {
    title: "Super Relevant Q Bank",
    description: "Focused MCQ bank aligned to exam patterns.",
    icon: ClipboardList,
  },
  {
    title: "MCQs Checked by Dr. GRG",
    description: "Each MCQ is reviewed by Dr. Gobind Rai Garg.",
    icon: ShieldCheck,
  },
  {
    title: "FREE Printed Notes (Hardcopy)",
    description: "Complimentary printed notes available with the pack.",
    icon: FileText,
  },
] as const;

const subjectPackPricing = [
  {
    subject: "Pathology",
    mentor: "Dr. Sparsh Gupta",
    standardText: "Check App",
    standardOld: "",
    specialPrice: "₹2,999",
  },
  {
    subject: "Pharmacology",
    mentor: "Dr. Gobind Rai Garg",
    standardText: "₹6,999",
    standardOld: "₹6,999",
    specialPrice: "₹3,499",
  },
] as const;

const subjectPackFaqs = [
  {
    question: "Do subject packs include live classes?",
    answer: "Yes. Subject packs include live classes along with recorded access.",
  },
  {
    question: "Is hard copy included by default?",
    answer: "Hard copy notes are included where specified; check the pack details in the app.",
  },
  {
    question: "Can I combine subject packs later?",
    answer: "Yes. You can upgrade or combine packs based on availability in the app.",
  },
] as const;

const prepladderPlans = [
  {
    slug: "medical-pg",
    title: "Medical PG Plans",
    description: "PRO, ELITE and Custom Plans",
    icon: Stethoscope,
    live: false,
  },
  {
    slug: "fmge",
    title: "FMGE Plans",
    description: "SUPER ELITE, ELITE, PRO Plans",
    icon: Hospital,
    live: false,
  },
  {
    slug: "mbbs",
    title: "MBBS Plans",
    description: "Prof 1, Prof 2, and combined Prof plans",
    icon: GraduationCap,
    live: false,
  },
  {
    slug: "super-speciality",
    title: "NEET SS Plans",
    description: "Medicine, Surgery & Pediatrics",
    icon: Building2,
    live: false,
  },
  {
    slug: "residency",
    title: "Residency Plans",
    description: "ENT, OBS-GYN, Radiology, Psychiatric.",
    icon: Stethoscope,
    live: false,
  },
  {
    slug: "extension",
    title: "Extension Plans",
    description: "Extension for all NEET PG and FMGE Plans.",
    icon: Layers,
    live: false,
  },
  {
    slug: "live-classes",
    title: "Live Classes",
    description: "SUPER ELITE Plan.",
    icon: BookUser,
    live: true,
  },
] as const;

const prepladderFaqs = [
  {
    question: "Does the PrepLadder coupon apply to all plans?",
    answer: "Yes, the promo code applies across MBBS, NEET PG, and FMGE plans.",
  },
  {
    question: "Which plan is best for FMGE?",
    answer: "SUPER ELITE and ELITE plans include full coverage and intensive revision tracks.",
  },
  {
    question: "Do MBBS plans cover all professional years?",
    answer: "Yes, the MBBS plans are split by Prof 1 to Prof 4 coverage.",
  },
] as const;

const prepladderResidencyFeatures = [
  {
    title: "Conceptual Video Lectures",
    description:
      "100-200+ hours of high-yield video content curated by India's top faculty.",
    icon: Video,
  },
  {
    title: "Clinical QBank",
    description:
      "Over 1,500 clinical questions in dual format with detailed solutions.",
    icon: ClipboardList,
  },
  {
    title: "Structured Notes",
    description:
      "Concise, self-explanatory notes aligned with video lectures, often available in both soft and hard copy.",
    icon: NotebookText,
  },
  {
    title: "Treasures & Summary Charts",
    description:
      "Quick revision tools including 500+ summary charts and mind-maps for rapid recall.",
    icon: FileStack,
  },
  {
    title: "Exam-Focused Strategy",
    description:
      "Content aligned with standard textbooks such as Scott Brown, Williams, and David Sutton.",
    icon: Target,
  },
] as const;

const prepladderResidencySubjects = [
  {
    title: "ENT",
    description: "Focused ENT preparation with high-yield videos and clinical QBanks.",
    icon: Stethoscope,
  },
  {
    title: "OBS-GYN",
    description: "Structured obstetrics and gynecology revision with core clinical coverage.",
    icon: HeartPulse,
  },
  {
    title: "Radiology",
    description: "Image-based prep with visual learning and standard textbook alignment.",
    icon: Microscope,
  },
  {
    title: "Psychiatric",
    description: "Concept-first psychiatry coverage with concise notes and question practice.",
    icon: Brain,
  },
] as const;

const prepladderResidencyFaqs = [
  {
    question: "Does DRGHOSH work on Residency plans?",
    answer: "Yes. DRGHOSH applies to PrepLadder Residency packs wherever the offer is active.",
  },
  {
    question: "Which specialties are covered in Residency plans?",
    answer: "The current focus specialties are ENT, OBS-GYN, Radiology, and Psychiatric.",
  },
  {
    question: "Do Residency plans include QBank access?",
    answer: "Yes. Residency plans include a clinical QBank with dual-format questions and explanations.",
  },
  {
    question: "Are notes included with Residency plans?",
    answer: "Yes. Structured notes are available, typically in soft copy and sometimes hard copy.",
  },
  {
    question: "Are prices fixed permanently?",
    answer: "No. Residency plan pricing is promotional and can change on the provider site.",
  },
] as const;

const prepladderEntFeatures = [
  {
    title: "India's Top ENT Faculty",
    description: "Get expert guidance and learn in a simplified manner from Dr. Vyshnavi Bommakanti.",
    icon: GraduationCap,
  },
  {
    title: "Comprehensive Syllabus Coverage",
    description: "This course offers well-rounded coverage of the entire MS ENT syllabus.",
    icon: BookOpen,
  },
  {
    title: "One-stop Preparation Solution",
    description: "Learn from video lectures and more for holistic exam preparation.",
    icon: Video,
  },
  {
    title: "1,500 Clinical Questions",
    description: "Practice 1,500 clinical questions in dual format with detailed explanations.",
    icon: ClipboardList,
  },
  {
    title: "500 Summary Charts",
    description: "Revise faster with 500 summary charts designed for quick retention.",
    icon: FileStack,
  },
  {
    title: "Concise Notes",
    description: "Concise notes aligned with video lectures for cleaner revision.",
    icon: NotebookText,
  },
] as const;

const prepladderEntPricing = [
  {
    duration: "6 Months",
    websitePrice: "₹44,000/-",
    couponPrice: "₹30,999/-",
    benefit: "(+30 Days Extra Validity)",
  },
  {
    duration: "12 Months",
    websitePrice: "₹56,500/-",
    couponPrice: "₹39,999/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "18 Months",
    websitePrice: "₹66,500/-",
    couponPrice: "₹47,399/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "24 Months",
    websitePrice: "₹69,500/-",
    couponPrice: "₹48,999/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "36 Months",
    websitePrice: "₹80,500/-",
    couponPrice: "₹61,999/-",
    benefit: "(+60 Days Extra Validity)",
  },
] as const;

const prepladderEntExtensionPricing = [
  {
    duration: "6 Months",
    websitePrice: "₹32,500",
    couponPrice: "₹21,999/-",
  },
  {
    duration: "12 Months",
    websitePrice: "₹51,000",
    couponPrice: "₹28,999/-",
  },
] as const;

const prepladderEntFaqs = [
  {
    question: "Does DRGHOSH work on ENT Residency plans?",
    answer: "Yes. DRGHOSH is the coupon code to try on PrepLadder ENT Residency plan packs when the offer is active.",
  },
  {
    question: "Who teaches the ENT Residency course?",
    answer: "The ENT Residency course is guided by Dr. Vyshnavi Bommakanti with a structured, exam-focused approach.",
  },
  {
    question: "Are notes included with the ENT plan?",
    answer: "Yes. Concise notes aligned with the video lectures are included to support quick revision.",
  },
  {
    question: "Do extension plans keep my momentum going?",
    answer: "Yes. The extension packs are designed to continue access without a break so you can keep your prep consistent.",
  },
  {
    question: "Can these prices change later?",
    answer: "Yes. PrepLadder promotional pricing can change, so confirm the latest amount on the checkout page before purchase.",
  },
] as const;

const prepladderObsGynFeatures = [
  {
    title: "India's Top OBS-GYN Faculty",
    description: "Learn from Dr. Shonali Chandra, a distinguished OBS-GYN specialist.",
    icon: GraduationCap,
  },
  {
    title: "Comprehensive Syllabus Coverage",
    description: "This course offers well-rounded coverage of the entire OBS-GYN syllabus.",
    icon: BookOpen,
  },
  {
    title: "One-stop Preparation Solution",
    description: "Learn from video lectures and more for holistic exam preparation.",
    icon: Video,
  },
  {
    title: "1,500 Clinical Questions",
    description: "Practice 1,500 clinical questions in dual format.",
    icon: ClipboardList,
  },
  {
    title: "500 Summary Charts",
    description: "Quick revision support through 500 summary charts.",
    icon: FileStack,
  },
  {
    title: "Concise Notes",
    description: "Concise notes aligned with video lectures for efficient revision.",
    icon: NotebookText,
  },
] as const;

const prepladderObsGynPricing = [
  {
    duration: "6 Months",
    websitePrice: "₹38,000/-",
    couponPrice: "₹25,999/-",
    benefit: "(+30 Days Extra Validity)",
  },
  {
    duration: "12 Months",
    websitePrice: "₹52,000/-",
    couponPrice: "₹32,999/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "18 Months",
    websitePrice: "₹65,500/-",
    couponPrice: "₹43,399/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "24 Months",
    websitePrice: "₹69,000/-",
    couponPrice: "₹44,999/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "36 Months",
    websitePrice: "₹77,500/-",
    couponPrice: "₹56,499/-",
    benefit: "(+60 Days Extra Validity)",
  },
] as const;

const prepladderObsGynExtensionPricing = [
  {
    duration: "6 Months",
    websitePrice: "₹35,000",
    couponPrice: "₹21,999/-",
  },
  {
    duration: "12 Months",
    websitePrice: "₹51,000",
    couponPrice: "₹27,999/-",
  },
] as const;

const prepladderObsGynFaqs = [
  {
    question: "Does DRGHOSH work on Residency OBS-GYN plans?",
    answer: "Yes. DRGHOSH is the coupon code to use on Residency OBS-GYN plans whenever the offer is active.",
  },
  {
    question: "Who teaches the OBS-GYN Residency course?",
    answer: "The OBS-GYN Residency course is guided by Dr. Shonali Chandra for focused specialty preparation.",
  },
  {
    question: "Are notes and summary charts included?",
    answer: "Yes. The plan includes concise notes aligned with lectures and quick revision support through summary charts.",
  },
  {
    question: "Is there an extension option available?",
    answer: "Yes. Extension packs are available so you can continue your OBS-GYN residency prep without losing momentum.",
  },
  {
    question: "Can the promotional prices change?",
    answer: "Yes. PrepLadder promotional prices can change, so confirm the final amount on the provider site before checkout.",
  },
] as const;

const prepladderRadiologyFeatures = [
  {
    title: "India's Top Radiology Faculty",
    description: "Learn from Dr. Abhishek Jha, a distinguished Radiology specialist.",
    icon: GraduationCap,
  },
  {
    title: "170+ Hours of Conceptual Video Lectures",
    description: "Bite-sized, expert-led content that fits between cases and demanding clinical duties.",
    icon: Video,
  },
  {
    title: "One-stop Preparation Solution",
    description: "Learn from video lectures and more for holistic exam preparation.",
    icon: Layers,
  },
  {
    title: "Bridge Theory Into Practice",
    description: "Understand what you're seeing, not just what to memorize.",
    icon: Microscope,
  },
  {
    title: "Adapted from Standard Textbooks",
    description:
      "Includes references from renowned resources like David Sutton and more, so you stay aligned with the gold standard.",
    icon: BookOpen,
  },
  {
    title: "Built to Strengthen Your Foundation",
    description:
      "Perfect for residents who want to master core concepts and develop strong clinical reasoning skills.",
    icon: Target,
  },
] as const;

const prepladderRadiologyPricing = [
  {
    duration: "6 Months",
    websitePrice: "₹32,500/-",
    couponPrice: "₹19,999/-",
    benefit: "(+30 Days Extra Validity)",
  },
  {
    duration: "12 Months",
    websitePrice: "₹51,000/-",
    couponPrice: "₹27,999/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "18 Months",
    websitePrice: "₹60,000/-",
    couponPrice: "₹33,399/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "24 Months",
    websitePrice: "₹63,000/-",
    couponPrice: "₹35,599/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "36 Months",
    websitePrice: "₹75,500/-",
    couponPrice: "₹47,499/-",
    benefit: "(+60 Days Extra Validity)",
  },
] as const;

const prepladderRadiologyExtensionPricing = [
  {
    duration: "6 Months",
    websitePrice: "₹24,000",
    couponPrice: "₹13,999/-",
  },
  {
    duration: "12 Months",
    websitePrice: "₹36,000",
    couponPrice: "₹20,199/",
  },
] as const;

const prepladderRadiologyFaqs = [
  {
    question: "Does DRGHOSH work on Residency Radiology plans?",
    answer: "Yes. DRGHOSH is the coupon code to try on PrepLadder Radiology residency plans when the offer is active.",
  },
  {
    question: "Who teaches the Radiology Residency course?",
    answer: "The course is taught by Dr. Abhishek Jha with a concept-first approach for residency-level prep.",
  },
  {
    question: "Is this course suitable for busy residents?",
    answer: "Yes. The plan is designed with bite-sized video lectures and structured content that fits demanding schedules.",
  },
  {
    question: "Are extension plans available for Radiology?",
    answer: "Yes. Extension options are available so you can continue your Radiology prep without interruption.",
  },
  {
    question: "Can PrepLadder pricing change later?",
    answer: "Yes. Promotional pricing can change, so confirm the final amount on the provider site before checkout.",
  },
] as const;

const prepladderPsychiatryFeatures = [
  {
    title: "India's Top Psychiatry Faculty",
    description: "Learn from Dr. Ankit Goel, a distinguished Psychiatry specialist.",
    icon: GraduationCap,
  },
  {
    title: "Comprehensive Syllabus Coverage",
    description: "This course offers well-rounded coverage of the entire Psychiatry syllabus.",
    icon: BookOpen,
  },
  {
    title: "One-stop Preparation Solution",
    description: "Learn from video lectures and more for holistic exam preparation.",
    icon: Video,
  },
  {
    title: "1,500 Clinical Questions",
    description: "Practice 1,500 clinical questions in dual format.",
    icon: ClipboardList,
  },
  {
    title: "500 Summary Charts",
    description: "Quick revision support through 500 summary charts.",
    icon: FileStack,
  },
  {
    title: "Concise Notes",
    description: "Concise notes aligned with video lectures.",
    icon: NotebookText,
  },
] as const;

const prepladderPsychiatryPricing = [
  {
    duration: "6 Months",
    websitePrice: "₹43,500/-",
    couponPrice: "₹30,499/-",
    benefit: "(+30 Days Extra Validity)",
  },
  {
    duration: "12 Months",
    websitePrice: "₹54,500/-",
    couponPrice: "₹38,499/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "18 Months",
    websitePrice: "₹61,000/-",
    couponPrice: "₹43,649/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "24 Months",
    websitePrice: "₹67,000/-",
    couponPrice: "₹47,599/-",
    benefit: "(+60 Days Extra Validity)",
  },
  {
    duration: "36 Months",
    websitePrice: "₹76,500/-",
    couponPrice: "₹58,999/-",
    benefit: "(+60 Days Extra Validity)",
  },
] as const;

const prepladderPsychiatryExtensionPricing = [
  {
    duration: "6 Months",
    websitePrice: "₹35,000",
    couponPrice: "₹21,999/-",
  },
  {
    duration: "12 Months",
    websitePrice: "₹51,000",
    couponPrice: "₹27,999/-",
  },
] as const;

const prepladderPsychiatryFaqs = [
  {
    question: "Does DRGHOSH work on Residency Psychiatry plans?",
    answer: "Yes. DRGHOSH is the coupon code to use on Residency Psychiatry plans whenever the offer is active.",
  },
  {
    question: "Who teaches the Psychiatry Residency course?",
    answer: "The course is guided by Dr. Ankit Goel with focused specialty preparation for Psychiatry residents.",
  },
  {
    question: "Does the plan include notes and summary charts?",
    answer: "Yes. The Psychiatry plan includes concise notes aligned with lectures and quick revision support through summary charts.",
  },
  {
    question: "Are extension packs available?",
    answer: "Yes. Extension options are available so you can continue your Psychiatry prep without losing continuity.",
  },
  {
    question: "Can these prices change later?",
    answer: "Yes. PrepLadder promotional pricing can change, so verify the final amount on the provider site before checkout.",
  },
] as const;

const prepladderMedicalPgFeatures = [
  {
    title: "Video Lectures",
    description:
      "Smart video lectures with animations and real patients. Available in English and Hinglish.",
    icon: Video,
  },
  {
    title: "Notes XI",
    description: "Structured notes in the form of tables, flowcharts and minmaps.",
    icon: FileText,
  },
  {
    title: "QBank XI",
    description:
      "18,500+ MCQs, including Audio QBank, aligned with the latest exam pattern.",
    icon: ClipboardList,
  },
  {
    title: "Test Series",
    description:
      "300+ mock tests, including mini and subject tests, designed to simulate real exam difficulty and pressure.",
    icon: ListChecks,
  },
  {
    title: "Rapid Revision",
    description:
      "280 hours of high-yield, PYQ-tagged videos built for faster recall and smarter revision.",
    icon: Zap,
  },
  {
    title: "Integrated Essentials",
    description:
      "50 hours of system-wise integrated learning to eliminate overlap and strengthen conceptual clarity.",
    icon: Layers,
  },
  {
    title: "Dissection Videos",
    description:
      "20 hours of cadaveric anatomy videos for better visualization and improved image-based question solving.",
    icon: Microscope,
  },
  {
    title: "Printed Summary Charts",
    description: "High-yield, single-page topic summaries designed for quick, last-mile revision.",
    icon: FileStack,
  },
  {
    title: "SPARK",
    description: "Smart in-app recall system that tracks weak areas and personalises your revision.",
    icon: Sparkles,
  },
] as const;

const prepladderMedicalPgPricing = [
  { duration: "6 Months", mrp: "₹23,999", price: "₹19,199", savings: "Save ₹4,800" },
  { duration: "9 Months", mrp: "₹29,099", price: "₹23,279", savings: "Save ₹5,820" },
  { duration: "12 Months", mrp: "₹33,499", price: "₹26,799", savings: "Save ₹6,700" },
  { duration: "18 Months", mrp: "₹39,999", price: "₹31,999", savings: "Save ₹8,000" },
  { duration: "24 Months", mrp: "₹45,499", price: "₹36,399", savings: "Save ₹9,100" },
  { duration: "36 Months", mrp: "₹55,899", price: "₹41,924", savings: "Save ₹13,975" },
  { duration: "48 Months", mrp: "₹65,699", price: "₹49,274", savings: "Save ₹16,425" },
  { duration: "60 Months", mrp: "₹73,399", price: "₹55,049", savings: "Save ₹18,350" },
  { duration: "72 Months", mrp: "₹79,999", price: "₹59,999", savings: "Save ₹20,000" },
] as const;

const prepladderMedicalPgFaqs = [
  {
    question: "Does the DRGHOSH code work on Elite Plans?",
    answer: "Yes. The DRGHOSH code applies to PrepLadder Medical PG Elite Plan pricing.",
  },
  {
    question: "Are prices subject to change?",
    answer: "Yes. Pricing can change on the PrepLadder site, so verify at checkout.",
  },
  {
    question: "Does the Elite Plan include QBank and test series?",
    answer: "Yes. The Elite Plan includes QBank, test series, and rapid revision modules.",
  },
  {
    question: "Can I access content in English and Hinglish?",
    answer: "Yes. Video lectures are available in English and Hinglish.",
  },
] as const;

const prepladderFmgePricing = [
  {
    duration: "Target FMGE 2026",
    note: "Valid till 20 Jan '26",
    mrp: "₹5,999",
    price: "₹5,399",
    savings: "Save ₹600 (10%)",
  },
  { duration: "6 Months", note: "", mrp: "₹23,999", price: "₹19,199", savings: "Save ₹4,800" },
  { duration: "9 Months", note: "", mrp: "₹29,099", price: "₹23,279", savings: "Save ₹5,820" },
  { duration: "12 Months", note: "", mrp: "₹33,499", price: "₹26,799", savings: "Save ₹6,700" },
  { duration: "18 Months", note: "", mrp: "₹39,999", price: "₹31,999", savings: "Save ₹8,000" },
  { duration: "24 Months", note: "", mrp: "₹45,499", price: "₹36,399", savings: "Save ₹9,100" },
  { duration: "36 Months", note: "", mrp: "₹55,899", price: "₹41,924", savings: "Save ₹13,975" },
  { duration: "48 Months", note: "", mrp: "₹65,699", price: "₹49,274", savings: "Save ₹16,425" },
  { duration: "60 Months", note: "", mrp: "₹73,399", price: "₹55,049", savings: "Save ₹18,350" },
  { duration: "72 Months", note: "", mrp: "₹79,999", price: "₹59,999", savings: "Save ₹20,000" },
] as const;

const prepladderFmgeFaqs = [
  {
    question: "Does DRGHOSH work for FMGE Elite Plans?",
    answer: "Yes. Use DRGHOSH to unlock discounted FMGE Elite Plan pricing.",
  },
  {
    question: "Is the FMGE Elite Plan valid for FMGE 2026?",
    answer: "Yes. The Target FMGE 2026 option is valid till 20 Jan '26.",
  },
  {
    question: "Does the plan include QBank and test series?",
    answer: "Yes. The Elite plan includes QBank, test series, and rapid revision modules.",
  },
  {
    question: "Are the lectures available in English and Hinglish?",
    answer: "Yes. Video lectures are available in English and Hinglish.",
  },
  {
    question: "Can pricing change later?",
    answer: "Yes. Prices can change on the PrepLadder site, so confirm at checkout.",
  },
] as const;

const prepladderMbbsHighlights = [
  {
    title: "Long Lectures Draining Your Energy?",
    description:
      "Dive into 15% shorter video lectures, backed by animations, 3D models, and available in both Hinglish and English for faster, smarter learning.",
    icon: Video,
  },
  {
    title: "Struggling to Revise Vast Topics Quickly?",
    description:
      "Focus only on what matters—high-yield Treasures deliver crisp, exam-relevant summary charts to boost recall and retention.",
    icon: FileStack,
  },
  {
    title: "Losing Confidence Under Exam Pressure?",
    description:
      "Simulate the real exam with full-length mock tests, identify your weaknesses, and fine-tune your strategy with every attempt.",
    icon: ListChecks,
  },
  {
    title: "Can't Seem to Crack MCQs?",
    description:
      "Practice smarter with expert-curated MCQs and revise on the go with Audio QBank—available in both Hinglish and English.",
    icon: ClipboardList,
  },
  {
    title: "IBQs Feel Unpredictable and Tricky?",
    description:
      "Master them with clinical visuals and real case-based illustrations that train your eye for every IBQ twist.",
    icon: Microscope,
  },
  {
    title: "Unorganized Notes Making Your Revision Harder?",
    description:
      "Master topics faster with visually rich notes, smart flowcharts, tables, and illustrations that simplify even the trickiest concepts.",
    icon: BookOpen,
  },
] as const;

const prepladderMbbsPricing = [
  {
    section: "MBBS 1st Year Price & Plans",
    rows: [
      {
        title: "1st Prof (6 Months)",
        price: "₹4,239/-",
        mrp: "₹5,299/-",
        validity: "+ 30 Days Extra Validity",
        subjects: "Biochemistry | Physiology | Anatomy",
        note: undefined,
        badge: undefined,
        savings: undefined,
      },
      {
        title: "1st Prof (12 Months)",
        price: "₹5,039/-",
        mrp: "₹6,299/-",
        validity: "+ 30 Days Extra Validity",
        subjects: "Biochemistry | Physiology | Anatomy",
        note: undefined,
        badge: undefined,
        savings: undefined,
      },
    ],
  },
  {
    section: "MBBS 2nd Year Price & Plans",
    rows: [
      {
        title: "2nd Prof (6 Months)",
        price: "₹4,319/-",
        mrp: "₹5,399/-",
        validity: "+ 30 Days Extra Validity",
        subjects: "Pharmacology | Microbiology | Pathology",
        note: "Copy Code P650",
        badge: undefined,
        savings: undefined,
      },
      {
        title: "2nd Prof (12 Months)",
        price: "₹6,399/-",
        mrp: "₹7,999/-",
        validity: "+ 30 Days Extra Validity",
        subjects: "Pharmacology | Microbiology | Pathology",
        note: undefined,
        badge: undefined,
        savings: undefined,
      },
    ],
  },
  {
    section: "Combo Plans (Prof 1 & 2)",
    rows: [
      {
        title: "18 Months Combo",
        price: "₹8,799/-",
        mrp: "₹10,999/-",
        validity: "+ 60 Days Extra Validity",
        subjects: "All 1st & 2nd Year Subjects",
        note: undefined,
        badge: "BEST VALUE",
        savings: "BIGGEST SAVING",
      },
      {
        title: "24 Months Combo",
        price: "₹10,559/-",
        mrp: "₹13,199/-",
        validity: "+ 60 Days Extra Validity",
        subjects: "All 1st & 2nd Year Subjects",
        note: undefined,
        badge: undefined,
        savings: undefined,
      },
    ],
  },
] as const;

const prepladderMbbsFaqs = [
  {
    question: "Does DRGHOSH work for all Prof plans?",
    answer: "Yes. Use DRGHOSH on 1st Prof, 2nd Prof, and combo packs.",
  },
  {
    question: "Do I get extra validity with the Prof plans?",
    answer: "Yes. Prof plans include +30 or +60 days extra validity depending on the plan.",
  },
  {
    question: "What subjects are covered in 1st Prof packs?",
    answer: "Biochemistry, Physiology, and Anatomy.",
  },
  {
    question: "What subjects are covered in 2nd Prof packs?",
    answer: "Pharmacology, Microbiology, and Pathology.",
  },
  {
    question: "Can I upgrade from Prof 1 to combo later?",
    answer: "Yes. You can upgrade to combo packs based on availability on the site.",
  },
] as const;

const prepladderSuperSpecialityFeatures = [
  {
    title: "Video Lectures",
    description:
      "Conceptual, high-yield videos often featuring animations and clinical scenarios.",
    icon: Video,
  },
  {
    title: "QBank",
    description:
      "Over 5,000+ to 18,500+ clinical-based questions designed for the latest pattern.",
    icon: ClipboardList,
  },
  {
    title: "Treasures",
    description: "Specially designed notes for last-minute revision and memory retention.",
    icon: FileStack,
  },
  {
    title: "Tests",
    description: "12-21+ mock tests to simulate real exam pressure.",
    icon: ListChecks,
  },
  {
    title: "Hard Copy Notes",
    description: "Available with subscriptions of 6 months or longer.",
    icon: BookOpen,
  },
] as const;

const prepladderSuperSpecialityPricing = [
  {
    duration: "6 Months Plan",
    price: "₹16,999",
    access: "6 Months Access + Extra Time",
  },
  {
    duration: "12 Months Plan",
    price: "₹26,999",
    access: "12 Months Access + Extra Time",
  },
  {
    duration: "18 Months Plan",
    price: "₹34,999",
    access: "18 Months Access + Extra Time",
  },
  {
    duration: "24 Months Plan",
    price: "₹39,999",
    access: "24 Months Access + Extra Time",
  },
] as const;

const prepladderSuperSpecialityFaqs = [
  {
    question: "Does DRGHOSH work for all NEET SS plans?",
    answer: "Yes. Use DRGHOSH to unlock discounted NEET SS plans.",
  },
  {
    question: "Are hard copy notes included?",
    answer: "Hard copy notes are available with subscriptions of 6 months or longer.",
  },
  {
    question: "Do SS plans include QBank and tests?",
    answer: "Yes. QBank and mock tests are part of the Elite pack.",
  },
  {
    question: "Can I upgrade my plan duration later?",
    answer: "Yes. You can upgrade based on availability on the site.",
  },
  {
    question: "Are prices subject to change?",
    answer: "Yes. Final pricing is confirmed at checkout on the PrepLadder site.",
  },
] as const;

const prepladderExtensionFeatures = [
  {
    title: "Version XI Upgrade",
    description:
      "Subscribers who extend their plans often gain access to the newest version, featuring 280+ hours of all-new Rapid Revision videos, 50+ hours of Integrated Essentials, and 20 hours of real cadaver dissection videos.",
    icon: Sparkles,
  },
  {
    title: "SPARK (Spaced-Repetition Flashcards)",
    description:
      "A smart system that tracks weak areas and resurfaces them at optimal intervals to ensure long-term retention.",
    icon: Target,
  },
  {
    title: "Revamped QBank",
    description:
      "Access to over 18,500 MCQs, including 5,000+ new questions aligned with the latest exam patterns (NEET PG, FMGE, INI-CET).",
    icon: ClipboardList,
  },
  {
    title: "Extra Validity & Discounts",
    description:
      "Extension offers frequently include extra validity and significant discounts (up to 47%) during flash sales.",
    icon: Timer,
  },
  {
    title: "Progress Retention",
    description:
      "Your existing analytics, bookmarks, and test history are maintained when you extend or switch between versions.",
    icon: Layers,
  },
  {
    title: "Assured Refund Offer",
    description:
      "Periodic offers allow a 100% refund on extension fee if you clear the exam with a specific rank or score.",
    icon: ShieldCheck,
  },
] as const;

const prepladderExtensionNeetPg = [
  {
    duration: "6 Months",
    original: "₹31,999",
    discounted: "₹19,599",
    benefit: "+30 Days Extra Validity",
  },
  {
    duration: "12 Months",
    original: "₹46,500",
    discounted: "₹24,799",
    benefit: "High savings tier",
  },
  {
    duration: "24 Months",
    original: "₹62,000",
    discounted: "₹34,799",
    benefit: "Long-term prep",
  },
  {
    duration: "36 Months",
    original: "₹74,000",
    discounted: "₹41,999",
    benefit: "Best for early starters",
  },
] as const;

const prepladderExtensionFmge = [
  {
    duration: "6 Months",
    original: "₹31,999",
    discounted: "₹19,599",
    benefit: "+30 Days Extra Validity",
  },
  {
    duration: "9 Months",
    original: "₹41,000",
    discounted: "₹21,999",
    benefit: "High savings tier",
  },
  {
    duration: "12 Months",
    original: "₹46,500",
    discounted: "₹24,799",
    benefit: "Complete 1-year coverage",
  },
  {
    duration: "18 Months",
    original: "₹57,000",
    discounted: "₹29,999",
    benefit: "Long-term prep",
  },
  {
    duration: "24 Months",
    original: "₹62,000",
    discounted: "₹34,799",
    benefit: "Best value for juniors",
  },
  {
    duration: "36 Months",
    original: "₹74,000",
    discounted: "₹41,999",
    benefit: "Early starter's choice",
  },
] as const;

const prepladderExtensionFaqs = [
  {
    question: "Does DRGHOSH apply to both NEET PG and FMGE extensions?",
    answer: "Yes. The DRGHOSH coupon applies to both extension plan types.",
  },
  {
    question: "Will I keep my progress and analytics?",
    answer: "Yes. Extension plans retain your analytics, bookmarks, and test history.",
  },
  {
    question: "Do extension plans include Version XI upgrades?",
    answer: "Yes. Extension packs typically include Version XI upgrades and new content.",
  },
  {
    question: "Is extra validity included?",
    answer: "Yes. Many plans include extra validity, such as +30 days during flash sales.",
  },
  {
    question: "Are prices subject to change?",
    answer: "Yes. Final prices are confirmed at checkout on the PrepLadder site.",
  },
] as const;

const prepladderSuperEliteFeatures = [
  {
    title: "RESOLVE LIVE Classes",
    description:
      "A structured program with a fixed daily schedule, real-time doubt-solving, and time-bound tests.",
    icon: Sparkles,
  },
  {
    title: "Comprehensive Elite Assets",
    description:
      "Access to Version XI content launching April 12, 2026, with 280+ hours of Rapid Revision, 50+ hours of Integrated Essentials, and 20 hours of cadaver dissection videos.",
    icon: Layers,
  },
  {
    title: "QBank 6.0",
    description:
      "A revamped question bank with over 18,500 MCQs, including 5,000+ new clinical questions.",
    icon: ClipboardList,
  },
  {
    title: "SPARK Flashcards",
    description:
      "An intelligent spaced-repetition system for active recall and targeted revision.",
    icon: Target,
  },
  {
    title: "Mentorship",
    description:
      "Dedicated mentorship sessions and access to a shared Telegram community.",
    icon: MessageSquareText,
  },
] as const;

const prepladderSuperElitePricing = [
  {
    duration: "6 Months",
    mrp: "₹31,999",
    price: "₹19,599",
    benefit: "+30 Days Extra Validity",
  },
  {
    duration: "9 Months",
    mrp: "₹41,000",
    price: "₹21,999",
    benefit: "High savings tier",
  },
  {
    duration: "12 Months",
    mrp: "₹46,500",
    price: "₹24,799",
    benefit: "Complete 1-year coverage",
  },
  {
    duration: "18 Months",
    mrp: "₹57,000",
    price: "₹29,999",
    benefit: "Long-term prep",
  },
  {
    duration: "24 Months",
    mrp: "₹62,000",
    price: "₹34,799",
    benefit: "Best value for juniors",
  },
  {
    duration: "36 Months",
    mrp: "₹74,000",
    price: "₹41,999",
    benefit: "Early starter's choice",
  },
] as const;

const prepladderSuperEliteFaqs = [
  {
    question: "Does DRGHOSH apply to Super Elite plans?",
    answer: "Yes. Use DRGHOSH for Super Elite packs across NEET PG, INI-CET, and FMGE.",
  },
  {
    question: "What is RESOLVE?",
    answer: "RESOLVE is a structured live learning program with daily schedules and tests.",
  },
  {
    question: "Does Super Elite include Version XI content?",
    answer: "Yes. Super Elite includes the Version XI content suite launching April 12, 2026.",
  },
  {
    question: "Are QBank and SPARK included?",
    answer: "Yes. QBank 6.0 and SPARK flashcards are included.",
  },
  {
    question: "Are prices subject to change?",
    answer: "Yes. Final pricing is confirmed at checkout on the PrepLadder site.",
  },
] as const;

const pwMedEdFeatures = [
  {
    title: "Comprehensive Lectures",
    description:
      "Access to high-quality, concept-based video lectures (live and recorded) covering all 19 medical subjects.",
    icon: Video,
  },
  {
    title: "Advanced QBank",
    description:
      "A curated question bank with over 20,000+ MCQs, including topic-wise practice and custom modules for personalized tests.",
    icon: ClipboardList,
  },
  {
    title: "MedVerse 3D Library",
    description:
      "Interactive 3D medical models and microscopic slides to simplify complex anatomy and clinical concepts.",
    icon: Microscope,
  },
  {
    title: "Test Series & Mock Exams",
    description:
      "Regular full-length mock tests and subject-wise tests with a live leaderboard to track your rank.",
    icon: ListChecks,
  },
  {
    title: "Clinical Corner",
    description:
      "Specialized content to master history taking, clinical approaches, and ward preparation.",
    icon: MessageSquareText,
  },
  {
    title: "Smart Revision Tools",
    description:
      "Handcrafted lecture-wise notes synced with videos and One Shot revision lectures.",
    icon: FileText,
  },
] as const;

const pwMedEdPricing = [
  {
    duration: "One Plan 12 Months",
    website: "₹5,499/-",
    coupon: "₹5,224/-",
    discount: "₹275/-",
  },
  {
    duration: "One Plan 24 Months",
    website: "₹7,499/-",
    coupon: "₹7,124/-",
    discount: "₹375/-",
  },
  {
    duration: "One Plan 36 Months",
    website: "₹9,499/-",
    coupon: "₹9,024/-",
    discount: "₹475/-",
  },
  {
    duration: "One Plan 48 Months",
    website: "₹11,499/-",
    coupon: "₹10,924/-",
    discount: "₹575/-",
  },
  {
    duration: "One Plan 66 Months",
    website: "₹13,499/-",
    coupon: "₹12,824/-",
    discount: "₹675/-",
  },
] as const;

const pwMedEdFaculty = [
  {
    title: "Anatomy",
    name: "Dr. Pradeep Pawar",
    detail: "25+ years experience",
    icon: Brain,
  },
  {
    title: "Physiology",
    name: "Dr. Vivek Nalgirkar",
    detail: "Lead faculty",
    icon: HeartPulse,
  },
  {
    title: "Biochemistry",
    name: "Dr. Rajesh Jambhulkar",
    detail: "Senior faculty",
    icon: TestTube,
  },
  {
    title: "Pathology",
    name: "Dr. Ranjith AR",
    detail: "Clinical expert",
    icon: Microscope,
  },
  {
    title: "Pharmacology",
    name: "Dr. Siraj Ahmad",
    detail: "Core faculty",
    icon: Pill,
  },
  {
    title: "Medicine",
    name: "Dr. Santhosh Patil",
    detail: "Practicing physician",
    icon: Stethoscope,
  },
] as const;

const pwMedEdFaqs = [
  {
    question: "Does MEDLIVE work on the One Plan?",
    answer: "Yes. Use MEDLIVE to unlock the best savings on the One Plan.",
  },
  {
    question: "Does the plan cover all 19 subjects?",
    answer: "Yes. The One Plan covers all 19 medical subjects.",
  },
  {
    question: "Are QBank and mock tests included?",
    answer: "Yes. The plan includes QBank access and test series.",
  },
  {
    question: "Is MedVerse 3D included?",
    answer: "Yes. The plan includes MedVerse 3D library access.",
  },
  {
    question: "Are prices subject to change?",
    answer: "Yes. Final prices are confirmed at checkout.",
  },
] as const;

const examDiscussionBenefits = [
  {
    title: "E&D for NEET PG 2026",
    description:
      "Comprehensive NEET-focused Exam & Discussion rounds with subject-wise drills, grand tests, and detailed performance analysis.",
    icon: ListChecks,
  },
  {
    title: "Marathon NEET PG 2026",
    description:
      "The ultimate revision sprint before NEET PG — intense subject discussions and targeted Q&A rounds led by Cerebellum’s expert faculty.",
    icon: Zap,
  },
  {
    title: "Marathon INI-CET (May & Nov 2026)",
    description:
      "Fast-track, live 19-subject revision marathons — high-yield topics, last-minute recalls, and real-time exam simulation.",
    icon: Timer,
  },
  {
    title: "E&D for INI-CET May 2026",
    description:
      "Simulated exam sessions and in-depth faculty discussions to identify gaps, strengthen recall, and build exam temperament.",
    icon: CalendarCheck,
  },
  {
    title: "E&D for INI-CET November 2026",
    description:
      "Refine your concepts through repeated testing, error tracking, and topic-wise integration for advanced performance improvement.",
    icon: Target,
  },
  {
    title: "Late Night PYQs Marathon",
    description: "High-yield PYQ marathons to lock in recall before exams.",
    icon: Flame,
  },
  {
    title: "Q Bank with Custom Modules",
    description: "Build custom practice modules tailored to weak areas and goals.",
    icon: ClipboardList,
  },
] as const;

const examDiscussionFaqs = [
  {
    question: "Does this plan include all marathons till Nov 2026?",
    answer:
      "Yes. You get unrestricted access to E&D and Marathon sessions until November 2026.",
  },
  {
    question: "Is this plan suitable for both NEET PG and INI-CET?",
    answer:
      "Yes. The plan includes E&D and Marathon sessions tailored for both NEET PG and INI-CET schedules.",
  },
  {
    question: "Can I transfer this plan to another student?",
    answer: "No. Once payment is done there is no refund and no transfer to any other plan.",
  },
] as const;

const btrHighlights = [
  {
    title: "Recorded Quick Revision",
    description:
      "All 19 subjects Quick Revision Videos by Dr. Zainab Vora in the recorded format.",
    icon: Zap,
  },
  {
    title: "Integrated System-wise Course",
    description:
      "Includes integrated Physiology + Pathology + Pharmacology + Medicine as system-wise course.",
    icon: Layers3,
  },
  {
    title: "Live High-yield Revision",
    description:
      "Additional in-app only BTR Live sessions for revision of high-yield points throughout the year.",
    icon: MessageCircle,
  },
  {
    title: "Annotated PDFs + Hard Copy Workbook",
    description:
      "In-app annotated pdf of BTR Videos available as notes. Hardcopy workbook of BTR Booklet will be available for making notes.",
    icon: ClipboardList,
  },
] as const;

const btrFaqs = [
  {
    question: "Is there a discount code for Dr. Zainab Vora's BTR?",
    answer:
      "No, Cerebellum does not supports any code discount for BTR plans. So no code is valid for Dr. Zainab Vora's BTR rapid revision course and individual subject packs. You can use DRGHOSH code for NEET PG and FMGE plans.",
  },
  {
    question: "Is BTR sufficient for NEET PG?",
    answer:
      "BTR is a revision tool. If your basics are decent, BTR is the perfect tool to consolidate ranks. For freshers, we recommend Mission 3.0.",
  },
  {
    question: "Does this include the Hard Copy Workbook?",
    answer:
      "Yes. The 1-year plan listed above includes the BTR Unannotated Classical Workbook (Vol I & II), Annotated Workbook, and the Chhoti Copy (Blank).",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "No, as per Cerebellum Academy policy, no refunds or cancellations are allowed once the plan is purchased.",
  },
] as const;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const smoothEase = [0.22, 1, 0.36, 1] as const;

const item = {
  hidden: { opacity: 0, y: 50, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: smoothEase },
  },
};

type Route =
  | { page: "home" }
  | { page: "cerebellum" }
  | { page: "mission3" }
  | { page: "btr" }
  | { page: "mission200" }
  | { page: "profpacks" }
  | { page: "subjectpacks" }
  | { page: "examdiscussion" }
  | { page: "prepladder" }
  | { page: "prepladderMedicalPg" }
  | { page: "prepladderFmge" }
  | { page: "prepladderMbbs" }
  | { page: "prepladderSuperSpeciality" }
  | { page: "prepladderResidency" }
  | { page: "prepladderEnt" }
  | { page: "prepladderObsGyn" }
  | { page: "prepladderRadiology" }
  | { page: "prepladderPsychiatry" }
  | { page: "prepladderExtension" }
  | { page: "prepladderLiveClasses" }
  | { page: "pwmeded" }
  | { page: "pwmededBds" }
  | { page: "privacyPolicy" }
  | { page: "placeholder"; title: string };

const DEFAULT_TITLE = "Best NEET Course Coupon Codes | Save on Medical Courses";

function parseRoute(hash: string): Route {
  const baseHash = hash.split("#").slice(0, 2).join("#") || "";

  if (baseHash === "#/platform/cerebellum") {
    return { page: "cerebellum" };
  }

  if (baseHash === "#/platform/cerebellum/plans/mission-3") {
    return { page: "mission3" };
  }

  if (baseHash === "#/platform/cerebellum/plans/btr-zainab-vora") {
    return { page: "btr" };
  }

  if (baseHash === "#/platform/cerebellum/plans/mission-200") {
    return { page: "mission200" };
  }

  if (baseHash === "#/platform/cerebellum/plans/prof-packs") {
    return { page: "profpacks" };
  }

  if (baseHash === "#/platform/cerebellum/plans/subject-packs") {
    return { page: "subjectpacks" };
  }

  if (baseHash === "#/platform/cerebellum/plans/exam-discussion") {
    return { page: "examdiscussion" };
  }

  if (baseHash === "#/platform/prepladder") {
    return { page: "prepladder" };
  }

  if (baseHash === "#/platform/prepladder/plans/medical-pg") {
    return { page: "prepladderMedicalPg" };
  }

  if (baseHash === "#/platform/prepladder/plans/fmge") {
    return { page: "prepladderFmge" };
  }

  if (baseHash === "#/platform/prepladder/plans/mbbs") {
    return { page: "prepladderMbbs" };
  }

  if (baseHash === "#/platform/prepladder/plans/super-speciality") {
    return { page: "prepladderSuperSpeciality" };
  }

  if (baseHash === "#/platform/prepladder/plans/residency") {
    return { page: "prepladderResidency" };
  }

  if (baseHash === "#/platform/prepladder/plans/residency-ent") {
    return { page: "prepladderEnt" };
  }

  if (baseHash === "#/platform/prepladder/plans/residency-obsgyn") {
    return { page: "prepladderObsGyn" };
  }

  if (baseHash === "#/platform/prepladder/plans/residency-radiology") {
    return { page: "prepladderRadiology" };
  }

  if (baseHash === "#/platform/prepladder/plans/residency-psychiatry") {
    return { page: "prepladderPsychiatry" };
  }

  if (baseHash === "#/platform/prepladder/plans/extension") {
    return { page: "prepladderExtension" };
  }

  if (baseHash === "#/platform/prepladder/plans/live-classes") {
    return { page: "prepladderLiveClasses" };
  }

  if (baseHash === "#/platform/pwmeded") {
    return { page: "pwmeded" };
  }

  if (baseHash === "#/platform/pwmeded-bds") {
    return { page: "pwmededBds" };
  }

  if (baseHash === "#/privacy-policy") {
    return { page: "privacyPolicy" };
  }

  if (baseHash.startsWith("#/platform/prepladder/plans/")) {
    const slug = baseHash.replace("#/platform/prepladder/plans/", "");
    const plan = prepladderPlans.find((entry) => entry.slug === slug);
    return { page: "placeholder", title: plan?.title ?? "Plan Page" };
  }

  if (baseHash.startsWith("#/platform/cerebellum/plans/")) {
    const slug = baseHash.replace("#/platform/cerebellum/plans/", "");
    const plan = cerebellumPlans.find((entry) => entry.slug === slug);
    return { page: "placeholder", title: plan?.title ?? "Plan Page" };
  }

  return { page: "home" };
}

function App() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [hoveredHeroCard, setHoveredHeroCard] = useState<number | null>(null);
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
      setOpenFaq(0);
      const [, , anchor] = window.location.hash.split("#");
      if (!anchor) {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const [, , anchor] = window.location.hash.split("#");
    if (!anchor) return;
    const target = document.getElementById(anchor);
    if (!target) return;
    const timer = window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [route]);

  useEffect(() => {
    if (route.page === "cerebellum") {
      document.title = "Cerebellum Academy Coupon Code | DRGHOSH";
      return;
    }

    if (route.page === "mission3") {
      document.title = "Cerebellum NEET PG Mission 3.0 | DRGHOSH";
      return;
    }

    if (route.page === "btr") {
      document.title = "Buri Tarah Ratto by Dr. Zainab Vora | BTR";
      return;
    }

    if (route.page === "mission200") {
      document.title = "Mission 200+ FMGE Plan | DRGHOSH";
      return;
    }

    if (route.page === "profpacks") {
      document.title = "MBBS Prof Packs | DRGHOSH";
      return;
    }

    if (route.page === "subjectpacks") {
      document.title = "Individual Subject Packs | DRGHOSH";
      return;
    }

    if (route.page === "examdiscussion") {
      document.title = "Exam & Discussion + QBank Plan | DRGHOSH";
      return;
    }

    if (route.page === "prepladder") {
      document.title = "PrepLadder Coupon Codes | DRGHOSH";
      return;
    }

    if (route.page === "prepladderMedicalPg") {
      document.title = "PrepLadder Medical PG Elite Plan | DRGHOSH";
      return;
    }

    if (route.page === "prepladderFmge") {
      document.title = "PrepLadder FMGE Elite Plan | DRGHOSH";
      return;
    }

    if (route.page === "prepladderMbbs") {
      document.title = "PrepLadder MBBS Plans | DRGHOSH";
      return;
    }

    if (route.page === "prepladderSuperSpeciality") {
      document.title = "PrepLadder Super Speciality Plans | DRGHOSH";
      return;
    }

    if (route.page === "prepladderResidency") {
      document.title = "PrepLadder Residency Plans | DRGHOSH";
      return;
    }

    if (route.page === "prepladderEnt") {
      document.title = "PrepLadder Residency ENT Plans | DRGHOSH";
      return;
    }

    if (route.page === "prepladderObsGyn") {
      document.title = "PrepLadder Residency OBS-GYN Plans | DRGHOSH";
      return;
    }

    if (route.page === "prepladderRadiology") {
      document.title = "PrepLadder Residency Radiology Plans | DRGHOSH";
      return;
    }

    if (route.page === "prepladderPsychiatry") {
      document.title = "PrepLadder Residency Psychiatry Plans | DRGHOSH";
      return;
    }

    if (route.page === "prepladderExtension") {
      document.title = "PrepLadder Extension Plans | DRGHOSH";
      return;
    }

    if (route.page === "prepladderLiveClasses") {
      document.title = "PrepLadder Super Elite Live Classes | DRGHOSH";
      return;
    }

    if (route.page === "pwmeded") {
      document.title = "PW MedEd One Plan | MEDLIVE";
      return;
    }

    if (route.page === "pwmededBds") {
      document.title = "PW MedEd BDS | Coming Soon";
      return;
    }

    if (route.page === "privacyPolicy") {
      document.title = "Privacy Policy | MedicalCoupons.in";
      return;
    }

    if (route.page === "placeholder") {
      document.title = `${route.title} | MedCoupon Vault`;
      return;
    }

    document.title = DEFAULT_TITLE;
  }, [route]);

  useEffect(() => {
    if (!copiedCode) return undefined;
    const timeout = window.setTimeout(() => setCopiedCode(null), 1800);
    return () => window.clearTimeout(timeout);
  }, [copiedCode]);

  useEffect(() => {
    const disableContextMenu = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-coupon-code='true']")) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", disableContextMenu);
    return () => document.removeEventListener("contextmenu", disableContextMenu);
  }, []);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
    } catch {
      setCopiedCode(code);
    }
  };

  const cardGlow = (
    <GlowingEffect
      spread={36}
      glow={true}
      disabled={false}
      proximity={72}
      inactiveZone={0.01}
      borderWidth={2}
    />
  );

  if (route.page === "placeholder") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>Plan page placeholder</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/cerebellum">Back to Cerebellum</a>
            <a href="#">Home</a>
          </nav>
        </header>
        <main className="detail-main">
          <section className="detail-hero section placeholder-shell">
            <span className="section-kicker">Coming Soon</span>
            <h1>{route.title}</h1>
            <p>This page is intentionally blank for now.</p>
          </section>
        </main>
      </div>
    );
  }

  if (route.page === "mission3") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>Mission 3.0 detail page</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/cerebellum">Back to Cerebellum</a>
            <a href="#/platform/cerebellum/plans/mission-3#pricing-list">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                Mission 3.0 Complete Pack
              </motion.div>
              <motion.h1 variants={item}>Cerebellum NEET PG Mission 3.0</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Complete Comprehensive Course
                <br />
                With Multiple Revisions Separate for NEET PG/INI CET
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/cerebellum/plans/mission-3#pricing-list">
                  View Courses
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Mission 3.0 Offer
                </span>
              </div>
              <h2>Get Max Discount on Mission 3.0 Packs.</h2>
              <p>Use the referral code below to unlock the current best pricing. Apply our verified code to avail maximum discounts.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.cerebellumacademy.com/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </motion.section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <h2>What&apos;s included in Cerebellum NEET PG Mission 3.0?</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {mission3Includes.map((entry) => (
                <motion.article key={entry.title} className="mission-include-card" variants={item}>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </motion.article>
              ))}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Subscription Pricing List</span>
              <h2>Subscription Pricing List</h2>
              <p className="pricing-subtitle">
                Special Prices using code <span className="inline-code-highlight">DRGHOSH</span>.
              </p>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Validity</th>
                    <th>App Only</th>
                    <th>App + Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {mission3Pricing.map((row) => (
                    <tr key={row.validity}>
                      <td>{row.validity}</td>
                      <td>
                        <span className="old-price">{row.appOld}</span>
                        <strong>{row.appPrice}</strong>
                      </td>
                      <td>
                        <span className="old-price">{row.notesOld}</span>
                        <strong>{row.notesPrice}</strong>
                        <span className="price-chip">{row.noteTag}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="pricing-footer">
                <a
                  className="button pricing-cta"
                  href="https://www.cerebellumacademy.com/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  Enroll Now
                  <ExternalLink size={18} />
                </a>
                <p>*Prices subject to change. &quot;App + Notes&quot; includes Hard Copy books.</p>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Dream Team</span>
              <h2>India&apos;s Best Faculty for NEET PG Prep</h2>
            </motion.div>
            <motion.div className="faculty-grid" variants={container}>
              {mission3Faculty.map((name) => (
                <motion.article key={name} className="faculty-card" variants={item}>
                  <h3>{name}</h3>
                </motion.article>
              ))}
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>The FAQs about Cerebelum NEET PG Mission 3.0</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {mission3Faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>
      </div>
    );
  }

  if (route.page === "btr") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>BTR detail page</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/cerebellum">Back to Cerebellum</a>
            <a href="#/platform/cerebellum/plans/btr-zainab-vora#pricing-list">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                BTR Online Pack
              </motion.div>
              <motion.h1 variants={item}>Buri Tarah Ratto by Dr. Zainab Vora</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Unannotated Classical Workbook (Vol I &amp; II)
                <br />
                &amp; Annotated Workbook (Vol I &amp; II) + Chhoti Copy
                <br />
                Complimentary with BTR Online Pack.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/cerebellum/plans/btr-zainab-vora#pricing-list">
                  View Pricing
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  BTR Notice
                </span>
              </div>
              <h2>No Discount on BTR Subscription.</h2>
              <p>BTR doesn&apos;t support any coupon code.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.cerebellumacademy.com/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Course Highlights</span>
              <h2>Course Highlights</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {btrHighlights.map((entry) => {
                const Icon = entry.icon;
                return (
                  <motion.article key={entry.title} className="mission-include-card" variants={item}>
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">BTR Subscription Pricing</span>
              <h2>BTR Subscription Pricing</h2>
              <p className="pricing-subtitle">Note: BTR does not support any discount code.</p>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Plan Type</th>
                    <th>Inclusions</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>BTR 1 Year Plan</td>
                    <td>Online Course + Hard Copy Workbooks (Vol I &amp; II) + Chhoti Copy</td>
                    <td>
                      <strong>₹14,920</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="pricing-footer">
                <a
                  className="button pricing-cta"
                  href="https://www.cerebellumacademy.com/btr-online-crash-course/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Enroll Now
                  <ExternalLink size={18} />
                </a>
                <p>Note: BTR Plan (NEETPG) Price : 14920 , BTR Plan (FMGE) Price : 14902.</p>
                <p>No Refund / No cancellation will be allowed.</p>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Commonly Asked Questions about BTR</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {btrFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "mission200") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>Mission 200+ detail page</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/cerebellum">Back to Cerebellum</a>
            <a href="#/platform/cerebellum/plans/mission-200#fmge-prices">FMGE Prices</a>
            <a href="#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                FMGE Mission 200+
              </motion.div>
              <motion.h1 variants={item}>Mission 200+ FMGE Plan</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                A STRUCTURED, EXAM-ORIENTED PLAN TO CROSS THE 200+ SCORE.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/cerebellum/plans/mission-200#fmge-prices">
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  FMGE Offer
                </span>
              </div>
              <h2>Get Max Discount on FMGE Packs.</h2>
              <p>Valid for courses of every durations (3 months to 5 years). Apply our verified code to avail maximum discounts.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.cerebellumacademy.com/mission-200-plus/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Benefits of Plan 200+</span>
              <h2>Benefits of Plan 200+</h2>
            </motion.div>
            <motion.div className="mission-include-grid mission200-grid" variants={container}>
              {mission200Benefits.map((entry) => {
                const Icon = entry.icon;
                return (
                  <motion.article key={entry.title} className="mission-include-card glow-hover-card" variants={item}>
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="fmge-prices"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FMGE Pack Pricing List</span>
              <h2>FMGE pack Pricing List</h2>
              <p className="pricing-subtitle">
                Reduced Prices using code <span className="inline-code-highlight">DRGHOSH</span>.
              </p>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Validity</th>
                    <th>App Only</th>
                    <th>App + Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {mission200Pricing.map((row) => (
                    <tr key={row.validity}>
                      <td>{row.validity}</td>
                      <td>
                        <span className="old-price">{row.appOld}</span>
                        <strong>{row.appPrice}</strong>
                      </td>
                      <td>
                        <span className="old-price">{row.notesOld}</span>
                        <strong>{row.notesPrice}</strong>
                        <span className="price-chip">{row.noteTag}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="pricing-footer">
                <a
                  className="button pricing-cta"
                  href="https://www.cerebellumacademy.com/mission-200-plus/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Enroll Now
                  <ExternalLink size={18} />
                </a>
                <p>*Prices subject to change. &quot;App + Notes&quot; includes Hard Copy books.</p>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Know Your Mentors</span>
              <h2>India&apos;s Best Faculty for Screening Test Prep</h2>
            </motion.div>
            <motion.div className="faculty-grid" variants={container}>
              {mission3Faculty.map((name) => (
                <motion.article key={name} className="faculty-card" variants={item}>
                  <h3>{name}</h3>
                </motion.article>
              ))}
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {mission200Faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "profpacks") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>Prof Packs detail page</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/cerebellum">Back to Cerebellum</a>
            <a href="#/platform/cerebellum/plans/prof-packs#prof-pricing">Prof Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                MBBS Prof Packs
              </motion.div>
              <motion.h1 variants={item}>MBBS Prof Packs.</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Ace your University Exams with flying colors. Concept-based learning for
                <br />
                1st, 2nd, 3rd &amp; Final Year MBBS syllabus.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/cerebellum/plans/prof-packs#prof-pricing">
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Prof Pack Offer
                </span>
              </div>
              <h2>Get Max Discount on Prof Packs.</h2>
              <p>Valid for all MBBS prof packs and combined packs.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.cerebellumacademy.com/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Course Highlights</span>
              <h2>Course Highlights</h2>
            </motion.div>
            <motion.div className="mission-include-grid mission200-grid" variants={container}>
              {profPackHighlights.map((entry) => {
                const Icon = entry.icon;
                return (
                  <motion.article key={entry.title} className="mission-include-card glow-hover-card" variants={item}>
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="prof-pricing"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Prof Pack Pricing List</span>
              <h2>Prof Pack Pricing List</h2>
              <p className="pricing-subtitle">Special Prices using code DRGHoSH.</p>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Plan Name</th>
                    <th>App Only</th>
                    <th>App + Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {profPackPricing.map((row) => (
                    <tr key={row.plan}>
                      <td>
                        <div className="plan-title">{row.plan}</div>
                        <div className="plan-subtitle">{row.subtitle}</div>
                      </td>
                      <td>
                        <span className="old-price">{row.appOld}</span>
                        <strong>{row.appPrice}</strong>
                      </td>
                      <td>
                        <span className="old-price">{row.notesOld}</span>
                        <strong>{row.notesPrice}</strong>
                        <span className="price-chip">{row.noteTag}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="pricing-footer">
                <a
                  className="button pricing-cta"
                  href="https://www.cerebellumacademy.com/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  Enroll Now
                  <ExternalLink size={18} />
                </a>
                <p>*Use code DRGHOSH. Prices subject to change. No refunds allowed.</p>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Know Your Mentor</span>
              <h2>A Constant Guide to your entire MBBS journey.</h2>
            </motion.div>
            <motion.div className="faculty-grid" variants={container}>
              {profPackMentors.map((name) => (
                <motion.article key={name} className="faculty-card" variants={item}>
                  <h3>{name}</h3>
                </motion.article>
              ))}
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {profPackFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "subjectpacks") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>Subject Packs detail page</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/cerebellum">Back to Cerebellum</a>
            <a href="#/platform/cerebellum/plans/subject-packs#subject-pricing">Subject Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                Individual Subject Packs
              </motion.div>
              <motion.h1 variants={item}>Individual Subject packs</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Build a concrete foundation on pathalogy and pharmacology, under the guidance of legendary mentors.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a
                  className="button primary"
                  href="#/platform/cerebellum/plans/subject-packs#subject-pricing"
                >
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Subject Pack Offer
                </span>
              </div>
              <h2>Get Max Discount on Subject Packs.</h2>
              <p>Apply the referral code to unlock special subject pack pricing.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.cerebellumacademy.com/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pathology</span>
              <h2>What You Get (Benefits &amp; Features)</h2>
            </motion.div>
            <motion.div className="mission-include-grid mission200-grid" variants={container}>
              {pathologyBenefits.map((entry) => {
                const Icon = entry.icon;
                return (
                  <motion.article key={entry.title} className="mission-include-card glow-hover-card" variants={item}>
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pharmacology</span>
              <h2>Course Highlights</h2>
            </motion.div>
            <motion.div className="mission-include-grid mission200-grid" variants={container}>
              {pharmacologyHighlights.map((entry) => {
                const Icon = entry.icon;
                return (
                  <motion.article key={entry.title} className="mission-include-card glow-hover-card" variants={item}>
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="subject-pricing"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Subject Pack Prices</span>
              <h2>Subject Pack Prices</h2>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Standard Price</th>
                    <th>Special Offer</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectPackPricing.map((row) => (
                    <tr key={row.subject}>
                      <td>
                        <div className="plan-title">{row.subject}</div>
                        <div className="plan-subtitle">{row.mentor}</div>
                      </td>
                      <td>
                        {row.standardOld ? (
                          <span className="old-price">{row.standardOld}</span>
                        ) : null}
                        <strong>{row.standardText}</strong>
                      </td>
                      <td>
                        <strong>{row.specialPrice}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="pricing-footer">
                <a
                  className="button pricing-cta"
                  href="https://www.cerebellumacademy.com/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  Enroll Now
                  <ExternalLink size={18} />
                </a>
                <p>*Prices subject to change. No Refund/Cancellation allowed.</p>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {subjectPackFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "examdiscussion") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>Exam & Discussion detail page</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/cerebellum">Back to Cerebellum</a>
            <a href="#/platform/cerebellum/plans/exam-discussion#subscription-pricing">
              Subscription Pricing
            </a>
            <a href="#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                Exam & Discussion + QBank
              </motion.div>
              <motion.h1 variants={item}>Exam &amp; Discussion + QBank plan</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Your Complete Exam &amp; Discussion Coverage — For the Entire Year!
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a
                  className="button primary"
                  href="#/platform/cerebellum/plans/exam-discussion#subscription-pricing"
                >
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  E&amp;D Offer
                </span>
              </div>
              <h2>Unlock special pricing on E&amp;D + QBank.</h2>
              <p>Use the referral code to access current offers.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.cerebellumacademy.com/ed/"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Plan Benefits</span>
              <h2>Plan Benefit Section</h2>
            </motion.div>
            <motion.div className="mission-include-grid mission200-grid" variants={container}>
              {examDiscussionBenefits.map((entry) => {
                const Icon = entry.icon;
                return (
                  <motion.article key={entry.title} className="mission-include-card glow-hover-card" variants={item}>
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="subscription-pricing"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.article className="offer-highlight-card" variants={item}>
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Plan Validity
                </span>
              </div>
              <h2>Enroll now and enjoy unrestricted access to every E&amp;D and Marathon session till November 2026.</h2>
              <div className="price-inline">
                <p>Price Starting at Rs 16999/- using code</p>
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              <div className="offer-action-row">
                <a
                  className="button pricing-cta"
                  href="https://www.cerebellumacademy.com/ed/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Enroll Now
                  <ExternalLink size={18} />
                </a>
              </div>
              <p>Pls Note:Once payment is done There is NO Refund and NO Transfer to any other plan.</p>
            </motion.article>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {examDiscussionFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderMedicalPg") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder Medical PG Elite Plan</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder">Back to PrepLadder</a>
            <a href="#/platform/prepladder/plans/medical-pg#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/medical-pg#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Medical PG
              </motion.div>
              <motion.h1 variants={item}>PrepLadder Discount Coupon For all NEET PG plans</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all Medical PG Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>{" "}
                Check the updated PrepLadder Medical PG Elite Plan pricings provided below.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a
                  className="button primary"
                  href="#/platform/prepladder/plans/medical-pg#pricing-list"
                >
                  View Prices
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Elite Plan Offer
                </span>
              </div>
              <h2>Get Max Discount on Elite Plan Packs.</h2>
              <p>Discounted rates for all Elite Plan Packs and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/medical-pg/plan"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Elite Plan Inclusions</span>
              <h2>What's included in PrepLadder Medical PG Elite Plan?</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderMedicalPgFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Subscription Pricing List</span>
              <h2>PrepLadder Medical PG Elite Plan Pricing</h2>
              <p className="pricing-subtitle">
                Special Prices using code <span className="inline-code-highlight">DRGHOSH</span>.
              </p>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Pack Duration</th>
                    <th>MRP</th>
                    <th>Website Price</th>
                    <th>Savings</th>
                  </tr>
                </thead>
                <tbody>
                  {prepladderMedicalPgPricing.map((row) => (
                    <tr key={row.duration}>
                      <td>{row.duration}</td>
                      <td>
                        <span className="mrp-price">{row.mrp}</span>
                      </td>
                      <td>
                        <strong>{row.price}</strong>
                      </td>
                      <td>
                        <span className="savings-chip">{row.savings}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="pricing-footer">
                <a
                  className="button pricing-cta"
                  href="https://www.prepladder.com/courses/medical-pg/plan"
                  target="_blank"
                  rel="noreferrer"
                >
                  Enroll Now
                  <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderMedicalPgFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderFmge") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder FMGE Elite Plan</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder">Back to PrepLadder</a>
            <a href="#/platform/prepladder/plans/fmge#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/fmge#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder FMGE
              </motion.div>
              <motion.h1 variants={item}>PrepLadder Discount Coupon For all FMGE plans</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all FMGE Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>{" "}
                Check the updated PrepLadder FMGE Elite Plan pricings provided below.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder/plans/fmge#pricing-list">
                  View Prices
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Elite Plan Offer
                </span>
              </div>
              <h2>Get Max Discount on all FMGE Elite Plan Packs.</h2>
              <p>Discounted rates on all duration plans and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/fmge/plan"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Elite Plan Inclusions</span>
              <h2>What's included in PrepLadder FMGE Elite Plan?</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderMedicalPgFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing Section</span>
              <h2>PrepLadder FMGE Elite Plan Pricing</h2>
              <p className="pricing-subtitle">
                Special Prices using code <span className="inline-code-highlight">DRGHOSH</span>.
              </p>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Pack Duration</th>
                    <th>MRP</th>
                    <th>Flash Sale Price</th>
                    <th>Savings</th>
                  </tr>
                </thead>
                <tbody>
                  {prepladderFmgePricing.map((row) => (
                    <tr key={row.duration}>
                      <td>
                        {row.note ? (
                          <>
                            <div className="plan-title">{row.duration}</div>
                            <div className="plan-subtitle">{row.note}</div>
                          </>
                        ) : (
                          row.duration
                        )}
                      </td>
                      <td>
                        <span className="mrp-price">{row.mrp}</span>
                      </td>
                      <td>
                        <strong>{row.price}</strong>
                      </td>
                      <td>
                        <span className="savings-chip">{row.savings}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="pricing-footer">
                <a
                  className="button pricing-cta"
                  href="https://www.prepladder.com/courses/fmge/plan"
                  target="_blank"
                  rel="noreferrer"
                >
                  Enroll Now
                  <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderFmgeFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderMbbs") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder MBBS Plans</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder">Back to PrepLadder</a>
            <a href="#/platform/prepladder/plans/mbbs#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/mbbs#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder MBBS Plans
              </motion.div>
              <motion.h1 variants={item}>PrepLadder MBBS Plans Coupon Codes</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all PROF Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>{" "}
                Check the updated PROF 1, PROF 2 and combo pack pricings provided below.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder/plans/mbbs#pricing-list">
                  View Prices
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Prof Plan Offer
                </span>
              </div>
              <h2>Get Max Discount on all Prof Plan Packs.</h2>
              <p>Discounted rates on all Prof plans and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Structured MBBS Plans</span>
              <h2>Structured Prof Plans throughout your MBBS Journey</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderMbbsHighlights.map((highlight) => {
                const Icon = highlight.icon;
                return (
                  <motion.article
                    key={highlight.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing</span>
              <h2>
                Discounted Rates Using Code <span className="inline-code-highlight">DRGHOSH</span>.
              </h2>
            </motion.div>
            {prepladderMbbsPricing.map((block) => (
              <motion.div key={block.section} className="pricing-block" variants={item}>
                <h3 className="pricing-block-title">{block.section}</h3>
                <div className="pricing-table-shell">
                  <table className="pricing-table">
                    <thead>
                      <tr>
                        <th>Plan</th>
                        <th>Discounted Price</th>
                        <th>MRP</th>
                        <th>Extras</th>
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row) => (
                        <tr key={row.title}>
                          <td>
                            <div className="plan-title">
                              {row.badge ? `${row.badge} · ` : ""}
                              {row.title}
                            </div>
                            <div className="plan-subtitle">{row.subjects}</div>
                            {row.note ? <div className="plan-subtitle">{row.note}</div> : null}
                            {row.savings ? <div className="plan-subtitle">{row.savings}</div> : null}
                          </td>
                          <td>
                            <strong>{row.price}</strong>
                          </td>
                          <td>
                            <span className="mrp-price">{row.mrp}</span>
                          </td>
                          <td>{row.validity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ))}
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderMbbsFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderSuperSpeciality") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder SuperSpeciality Plans</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder">Back to PrepLadder</a>
            <a href="#/platform/prepladder/plans/super-speciality#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/super-speciality#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Super Speciality
              </motion.div>
              <motion.h1 variants={item}>PrepLadder SuperSpeciality plans coupon code.</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all SS Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>{" "}
                Check the updated Super Speciality Elite pack pricings provided below.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a
                  className="button primary"
                  href="#/platform/prepladder/plans/super-speciality#pricing-list"
                >
                  View Prices
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Coupon Code
                </span>
              </div>
              <h2>Get Max Discount on all NEET SS Plans.</h2>
              <p>Discounted rates on all NEET SS plans and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/ss-offerings?utm_source=google_ads&utm_source=google&gad_campaignid=22685715007&utm_campaign=NEET-SS-Brand-Signup&utm_campaign=&gbraid=0AAAAADEdejAZMNBcjJrgmLqy1JpJbI93-&gclid=CjwKCAjwhLPOBhBiEiwA8_wJHHLn98F4eSgI_3ItVFDWY1Nz_8ToTtUQqalkCBeypLiAdTVgpsN8UBoC_RQQAvD_BwE&gad_source=1&utm_medium=cpc&utm_medium=cpc&utm_term=PL-Core%20variation&utm_term=prepladder%20ss%20plans"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Elite Pack</span>
              <h2>Speciality Specific plans for Medicine Surgery and Pediatrics</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderSuperSpecialityFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing</span>
              <h2>
                Discounted rates using code{" "}
                <span className="inline-code-highlight">DRGHOSH</span>
              </h2>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Price</th>
                    <th>Access</th>
                  </tr>
                </thead>
                <tbody>
                  {prepladderSuperSpecialityPricing.map((row) => (
                    <tr key={row.duration}>
                      <td>{row.duration}</td>
                      <td>
                        <strong>{row.price}</strong>
                      </td>
                      <td>{row.access}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderSuperSpecialityFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderResidency") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder Residency Plans</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder">Back to PrepLadder</a>
            <a href="#/platform/prepladder/plans/residency#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/residency#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Residency Plans
              </motion.div>
              <motion.h1 variants={item}>Prepladder Residency Plan Discount Coupon Code.</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all Super Elite Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
                . These plans target specific specialties with structured video lectures, clinical QBanks,
                and comprehensive notes.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder/plans/residency#pricing-list">
                  View Prices
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Coupon Code
                </span>
              </div>
              <h2>Get max discounts on all Residency packs.</h2>
              <p>Discounted rates on all Residency and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/medical-pg/offerings?utm_source=google_ads&utm_medium=cpc&utm_campaign=Medical-PG-Search-Brand-Desktop_India&utm_term=PL-Core+Variation&utm_term=prepladder&utm_campaign=&utm_source=google&utm_medium=cpc&gad_source=1&gad_campaignid=22894984745&gbraid=0AAAAADEdejBlP8EjGCTx8iP505SfUd6YF&gclid=Cj0KCQjwyr3OBhD0ARIsALlo-OlzEIj-cVNia1OqxLfF4-agjEp83lCc4U-ENBEIR2FmoMCQs02wrT8aAg-0EALw_wcB"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Features</span>
              <h2>Key Plan Features</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderResidencyFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Subjects</span>
              <h2>Choose The Subject you want to purchase the Plan for:</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderResidencySubjects.map((subject) => {
                const Icon = subject.icon;
                const href =
                  subject.title === "ENT"
                    ? "#/platform/prepladder/plans/residency-ent"
                    : subject.title === "OBS-GYN"
                      ? "#/platform/prepladder/plans/residency-obsgyn"
                      : subject.title === "Radiology"
                        ? "#/platform/prepladder/plans/residency-radiology"
                        : subject.title === "Psychiatric"
                          ? "#/platform/prepladder/plans/residency-psychiatry"
                    : undefined;
                return (
                  <motion.article
                    key={subject.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    <a href={href ?? "#"} className="plan-card-link" aria-disabled={!href}>
                      {cardGlow}
                      <div className="highlight-icon-wrap">
                        <Icon size={22} />
                      </div>
                      <h3>{subject.title}</h3>
                      <p>{subject.description}</p>
                    </a>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderResidencyFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderEnt") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder Residency ENT</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder/plans/residency">Back to Residency</a>
            <a href="#/platform/prepladder/plans/residency-ent#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/residency-ent#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Residency ENT
              </motion.div>
              <motion.h1 variants={item}>PrepLadder Discount Coupon For all Residency ENT Plans.</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all Residency ENT Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
                . Ace your ENT Residency exam with ease!
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder/plans/residency-ent#pricing-list">
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Coupon Code
                </span>
              </div>
              <h2>Get Max Discount on Residency ENT Plan Packs.</h2>
              <p>Discounted rates for all Residency ENT Plan Packs and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/ent-residency/plan"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Features</span>
              <h2>Key Features</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderEntFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing Section</span>
              <h2>
                Special Prices using code <span className="inline-code-highlight">DRGHOSH</span>
              </h2>
            </motion.div>

            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Pack Duration</th>
                    <th>Website Price</th>
                    <th>Coupon Code Price</th>
                  </tr>
                </thead>
                <tbody>
                  {prepladderEntPricing.map((row) => (
                    <tr key={row.duration}>
                      <td>{row.duration}</td>
                      <td>
                        <span className="mrp-price">{row.websitePrice}</span>
                      </td>
                      <td>
                        <strong>{row.couponPrice}</strong>
                        <div className="plan-subtitle">{row.benefit}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            <motion.div className="pricing-block" variants={item}>
              <h3 className="pricing-block-title">Your Residency Prep Deserves No Breaks!</h3>
              <p className="pricing-note">
                Extend your ENT Residency Plan now and keep the momentum going
              </p>
              <div className="pricing-table-shell">
                <table className="pricing-table">
                  <thead>
                    <tr>
                      <th>Pack Duration</th>
                      <th>Website Price</th>
                      <th>Coupon Code Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prepladderEntExtensionPricing.map((row) => (
                      <tr key={row.duration}>
                        <td>{row.duration}</td>
                        <td>
                          <span className="mrp-price">{row.websitePrice}</span>
                        </td>
                        <td>
                          <strong>{row.couponPrice}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderEntFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderObsGyn") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder Residency OBS-GYN</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder/plans/residency">Back to Residency</a>
            <a href="#/platform/prepladder/plans/residency-obsgyn#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/residency-obsgyn#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Residency OBS-GYN
              </motion.div>
              <motion.h1 variants={item}>PrepLadder Discount Coupon For all Residency OBS-GYN Plans.</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all Residency OBS-GYN Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
                . Focused OBS-GYN Residency Preparation for Demanding Schedules.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder/plans/residency-obsgyn#pricing-list">
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Coupon Code
                </span>
              </div>
              <h2>Get Max Discount on Residency OBS-GYN Plan Packs.</h2>
              <p>Discounted rates for all Residency OBS-GYN Plan Packs and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/obs-gyn-residency?utm_term=&utm_campaign=&utm_source=google&utm_medium=cpc&gad_source=1&gad_campaignid=23533282289&gbraid=0AAAAADEdejDdIHFxbmzj895IhYRJVoxy3&gclid=Cj0KCQjwyr3OBhD0ARIsALlo-OmkX57TDymNa6Yp4QICTzF8yJgcOMetU6o45iE8ifgQld3t41wiQ5EaAh_WEALw_wcB"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Features</span>
              <h2>Key Features</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderObsGynFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing Section</span>
              <h2>
                Special Prices using code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
              </h2>
            </motion.div>

            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Pack Duration</th>
                    <th>Website Price</th>
                    <th>Coupon Code Price</th>
                  </tr>
                </thead>
                <tbody>
                  {prepladderObsGynPricing.map((row) => (
                    <tr key={row.duration}>
                      <td>{row.duration}</td>
                      <td>
                        <span className="mrp-price">{row.websitePrice}</span>
                      </td>
                      <td>
                        <strong>{row.couponPrice}</strong>
                        <div className="plan-subtitle">{row.benefit}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            <motion.div className="pricing-block" variants={item}>
              <h3 className="pricing-block-title">Your Residency Prep Deserves No Breaks!</h3>
              <p className="pricing-note">
                Extend your OBS-GYN Residency Plan now and keep the momentum going
              </p>
              <div className="pricing-table-shell">
                <table className="pricing-table">
                  <thead>
                    <tr>
                      <th>Pack Duration</th>
                      <th>Website Price</th>
                      <th>Coupon Code Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prepladderObsGynExtensionPricing.map((row) => (
                      <tr key={row.duration}>
                        <td>{row.duration}</td>
                        <td>
                          <span className="mrp-price">{row.websitePrice}</span>
                        </td>
                        <td>
                          <strong>{row.couponPrice}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderObsGynFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderRadiology") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder Residency Radiology</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder/plans/residency">Back to Residency</a>
            <a href="#/platform/prepladder/plans/residency-radiology#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/residency-radiology#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Residency Radiology
              </motion.div>
              <motion.h1 variants={item}>PrepLadder Discount Coupon For all Residency Radiology Plans.</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all Residency Radiology Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
                . Your Radiology Residency Companion - From Day One to Done
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder/plans/residency-radiology#pricing-list">
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Coupon Code
                </span>
              </div>
              <h2>Get Max Discount on Residency Radiology Plan Packs.</h2>
              <p>Discounted rates for all Residency Radiology Plan Packs and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/radiology-residency?utm_term=&utm_campaign=&utm_source=google&utm_medium=cpc&gad_source=1&gad_campaignid=23533282289&gbraid=0AAAAADEdejDdIHFxbmzj895IhYRJVoxy3&gclid=Cj0KCQjwyr3OBhD0ARIsALlo-OnwqFXJK_JFB59QZtxBD3Rs9LEnaAlKtU-6gt3PookoR5Duzik6FYYaAjrwEALw_wcB"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Features</span>
              <h2>Key Features</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderRadiologyFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing Section</span>
              <h2>
                Special Prices using code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
              </h2>
            </motion.div>

            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Pack Duration</th>
                    <th>Website Price</th>
                    <th>Using Coupon Code</th>
                  </tr>
                </thead>
                <tbody>
                  {prepladderRadiologyPricing.map((row) => (
                    <tr key={row.duration}>
                      <td>{row.duration}</td>
                      <td>
                        <span className="mrp-price">{row.websitePrice}</span>
                      </td>
                      <td>
                        <strong>{row.couponPrice}</strong>
                        <div className="plan-subtitle">{row.benefit}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            <motion.div className="pricing-block" variants={item}>
              <h3 className="pricing-block-title">Your Residency Prep Deserves No Breaks!</h3>
              <p className="pricing-note">
                Extend your Radiology Residency Plan now and keep the momentum going
              </p>
              <div className="pricing-table-shell">
                <table className="pricing-table">
                  <thead>
                    <tr>
                      <th>Pack Duration</th>
                      <th>Website Price</th>
                      <th>Using Coupon Code</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prepladderRadiologyExtensionPricing.map((row) => (
                      <tr key={row.duration}>
                        <td>{row.duration}</td>
                        <td>
                          <span className="mrp-price">{row.websitePrice}</span>
                        </td>
                        <td>
                          <strong>{row.couponPrice}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderRadiologyFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderPsychiatry") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder Residency Psychiatry</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder/plans/residency">Back to Residency</a>
            <a href="#/platform/prepladder/plans/residency-psychiatry#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/residency-psychiatry#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Residency Psychiatry
              </motion.div>
              <motion.h1 variants={item}>PrepLadder Discount Coupon For all Residency Psychiatry Plans.</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all Residency Psychiatry Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
                . Simplify Your Psychiatry Residency Preparation
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder/plans/residency-psychiatry#pricing-list">
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Coupon Code
                </span>
              </div>
              <h2>Get Max Discount on Residency Psychiatry Plan Packs.</h2>
              <p>Discounted rates for all Residency Psychiatry Plan Packs and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/psychiatry-residency-study-material?utm_term=&utm_campaign=&utm_source=google&utm_medium=cpc&gad_source=1&gad_campaignid=23533282289&gbraid=0AAAAADEdejDdIHFxbmzj895IhYRJVoxy3&gclid=Cj0KCQjwyr3OBhD0ARIsALlo-OnPR14KnDvnj5zaVVJvjrz8z4KIYmurvyPweOKOeiJkVeWKAr2DlXoaApDwEALw_wcB"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Features</span>
              <h2>Key Features</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderPsychiatryFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing Section</span>
              <h2>
                Special Prices using code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
              </h2>
            </motion.div>

            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Pack Duration</th>
                    <th>Website Price</th>
                    <th>Using Coupon code</th>
                  </tr>
                </thead>
                <tbody>
                  {prepladderPsychiatryPricing.map((row) => (
                    <tr key={row.duration}>
                      <td>{row.duration}</td>
                      <td>
                        <span className="mrp-price">{row.websitePrice}</span>
                      </td>
                      <td>
                        <strong>{row.couponPrice}</strong>
                        <div className="plan-subtitle">{row.benefit}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            <motion.div className="pricing-block" variants={item}>
              <h3 className="pricing-block-title">Your Residency Prep Deserves No Breaks!</h3>
              <p className="pricing-note">
                Extend your Psychiatry Residency Plan now and keep the momentum going
              </p>
              <div className="pricing-table-shell">
                <table className="pricing-table">
                  <thead>
                    <tr>
                      <th>Pack Duration</th>
                      <th>Website Price</th>
                      <th>Using Coupon Code</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prepladderPsychiatryExtensionPricing.map((row) => (
                      <tr key={row.duration}>
                        <td>{row.duration}</td>
                        <td>
                          <span className="mrp-price">{row.websitePrice}</span>
                        </td>
                        <td>
                          <strong>{row.couponPrice}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderPsychiatryFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderExtension") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder Extension Plans</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder">Back to PrepLadder</a>
            <a href="#/platform/prepladder/plans/extension#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/extension#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Extension Plans
              </motion.div>
              <motion.h1 variants={item}>
                PrepLadder NEET PG Elite &amp; FMGE Extension Plan Discount Coupon Codes.
              </motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all NEET PG Elite &amp; FMGE Extension Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
                .Check the latest PrepLadder Extension Plan Flash Sale prices below.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder/plans/extension#pricing-list">
                  See Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Coupon Code
                </span>
              </div>
              <h2>Get Max Discount on all Extension Plan Packs.</h2>
              <p>Discounted rates on all Extension plans and an additional discount of 1500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/neet-pg-study-material/notifications/prepladder-extension-plans-for-premium-users"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Extension Plan Features</span>
              <h2>Extension Plan Features</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderExtensionFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing Section</span>
              <h2>
                Discounted Rates Using Code{" "}
                <span className="inline-code-highlight">DRGHOSH</span>
              </h2>
            </motion.div>

            <motion.div className="pricing-block" variants={item}>
              <h3 className="pricing-block-title">NEET PG Elite Extension</h3>
              <div className="pricing-table-shell">
                <table className="pricing-table">
                  <thead>
                    <tr>
                      <th>Duration</th>
                      <th>Original Price</th>
                      <th>Discounted Price</th>
                      <th>Extra Benefit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prepladderExtensionNeetPg.map((row) => (
                      <tr key={row.duration}>
                        <td>{row.duration}</td>
                        <td>
                          <span className="mrp-price">{row.original}</span>
                        </td>
                        <td>
                          <strong>{row.discounted}</strong>
                        </td>
                        <td>{row.benefit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            <motion.div className="pricing-block" variants={item}>
              <h3 className="pricing-block-title">NEET FMGE Elite Extension</h3>
              <div className="pricing-table-shell">
                <table className="pricing-table">
                  <thead>
                    <tr>
                      <th>Pack Duration</th>
                      <th>MRP</th>
                      <th>Offer Price</th>
                      <th>Key Benefits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prepladderExtensionFmge.map((row) => (
                      <tr key={row.duration}>
                        <td>{row.duration}</td>
                        <td>
                          <span className="mrp-price">{row.original}</span>
                        </td>
                        <td>
                          <strong>{row.discounted}</strong>
                        </td>
                        <td>{row.benefit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderExtensionFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladderLiveClasses") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder Super Elite Live Classes</span>
            </div>
          </div>
          <nav>
            <a href="#/platform/prepladder">Back to PrepLadder</a>
            <a href="#/platform/prepladder/plans/live-classes#pricing-list">Pricing</a>
            <a href="#/platform/prepladder/plans/live-classes#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PrepLadder Super Elite
              </motion.div>
              <motion.h1 variants={item}>
                PrepLadder Super Elite Plan Discount Coupon Codes.
              </motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Grab the best deal on all Super Elite Plans using Code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text ${
                    copiedCode === "DRGHOSH" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <strong>DRGHOSH</strong>
                </button>
                . Check out the plans specifically designed for medical aspirants (NEET PG,
                INI-CET, and FMGE) that combines all the recorded content of the standard Elite
                Plan with structured LIVE learning through the RESOLVE program.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a
                  className="button primary"
                  href="#/platform/prepladder/plans/live-classes#pricing-list"
                >
                  View Prices
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Coupon Code
                </span>
              </div>
              <h2>Get max discounts on all Super Elite Plan packs.</h2>
              <p>Discounted rates on all Super Elite plans and an additional discount of 2500.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "DRGHOSH" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/medical-pg/elite-plan"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Key Features</span>
              <h2>Key Features of Super Elite</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {prepladderSuperEliteFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Pricing Section</span>
              <h2>
                Discounted Rates Using Code{" "}
                <span className="inline-code-highlight">DRGHOSH</span>
              </h2>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Pack Duration</th>
                    <th>MRP</th>
                    <th>Offer Price</th>
                    <th>Key Benefits</th>
                  </tr>
                </thead>
                <tbody>
                  {prepladderSuperElitePricing.map((row) => (
                    <tr key={row.duration}>
                      <td>{row.duration}</td>
                      <td>
                        <span className="mrp-price">{row.mrp}</span>
                      </td>
                      <td>
                        <strong>{row.price}</strong>
                      </td>
                      <td>{row.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderSuperEliteFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "pwmeded") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PW MedEd One Plan</span>
            </div>
          </div>
          <nav>
            <a href="#">Home</a>
            <a href="#/platform/pwmeded#pricing-list">Pricing</a>
            <a href="#/platform/pwmeded#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PW MedEd
              </motion.div>
              <motion.h1 variants={item}>PW MedEd Discount Coupon Code</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                 Use our exclusive PW MedEd promo code{" "}
                <button
                  type="button"
                  className={`inline-code-chip inline-code-text-large ${
                    copiedCode === "MEDLIVE" ? "inline-code-text-active" : ""
                  }`}
                  onClick={() => handleCopy("MEDLIVE")}
                  data-coupon-code="true"
                >
                  <strong>MEDLIVE</strong>
                </button>{" "}
                to get maximum savings on the One Plan that covers all 19 subjects.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/pwmeded#pricing-list">
                  View Pricings
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  MedEd Offer
                </span>
              </div>
              <h2>Save up to 40% + ₹1500 on PW MedEd One Plan.</h2>
              <p>OnePlan for Professional MBBS, NEET PG/ INI CET and FMGE exams. Apply our verified code to avail maximum discounts.</p>
              
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${
                    copiedCode === "MEDLIVE" ? "code-chip-active" : ""
                  }`}
                  onClick={() => handleCopy("MEDLIVE")}
                  data-coupon-code="true"
                >
                  <span>MEDLIVE</span>
                  {copiedCode === "MEDLIVE" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://meded.pw.live"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <section className="section support-stack">
            <motion.article
              className="support-card"
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: smoothEase }}
            >
              <div className="support-head">
                <div>
                  <span className="section-kicker">Support</span>
                  <h3>For extra discount and live support, Contact us</h3>
                </div>
                <ArrowDown size={22} className="support-arrow" />
              </div>

              <a
                className="button primary support-button"
                href="https://wa.me/918777473925"
                target="_blank"
                rel="noreferrer"
              >
                <PhoneCall size={18} />
                Call / Whatsapp Now
              </a>

              <div className="channel-block">
                <p>Daily NEET PG/FMGE/Prof Plans/INICET MCQs, Notes &amp; Latest Offers:</p>
                <a
                  className="button secondary support-button"
                  href="https://chat.whatsapp.com/JfCP0dWS60K6TQIClhjVOi?mode=gi_t"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} />
                  Join WhatsApp Channel
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Key Features</span>
              <h2>Key Features &amp; Offerings</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {pwMedEdFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="pricing-list"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">PW MedEd One Plan - All 19 Subjects</span>
              <h2>MedEd ONE PLAN OFFER</h2>
              <p className="pricing-subtitle">
                Special prices using code{" "}
                <span className="inline-code-highlight">MEDLIVE</span>
              </p>
            </motion.div>
            <motion.div className="pricing-table-shell" variants={item}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Duration</th>
                    <th>Website Price</th>
                    <th>Coupon Code Price</th>
                    <th>Discount</th>
                  </tr>
                </thead>
                <tbody>
                  {pwMedEdPricing.map((row) => (
                    <tr key={row.duration}>
                      <td>{row.duration}</td>
                      <td>
                        <span className="mrp-price">{row.website}</span>
                      </td>
                      <td>
                        <strong>{row.coupon}</strong>
                      </td>
                      <td>
                        <span className="savings-chip">{row.discount}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
            <motion.div className="promo-announce" variants={item}>
              Unlock 1-Year FARRE Free | Use Coupon Code MEDLIVE
            </motion.div>
          </motion.section>

          <motion.section
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Faculty Experts</span>
              <h2>Faculty Experts Section</h2>
            </motion.div>
            <motion.div className="mission-include-grid" variants={container}>
              {pwMedEdFaculty.map((member) => {
                const Icon = member.icon;
                return (
                  <motion.article
                    key={member.name}
                    className="mission-include-card glow-hover-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="highlight-icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{member.title}</h3>
                    <p>
                      {member.name} — {member.detail}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {pwMedEdFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "prepladder") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PrepLadder offer page</span>
            </div>
          </div>
          <nav>
            <a href="#">Home</a>
            <a href="#/platform/prepladder#eligible-plans">Eligible Plans</a>
            <a href="#/platform/prepladder#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                Verified PrepLadder offer
              </motion.div>
              <motion.h1 variants={item}>PrepLadder Coupon Codes</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Use the PrepLadder promo code to get maximum savings on all MBBS 1st &amp; 2nd
                Year Proff , NEET PG &amp; FMGE plans.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/prepladder#eligible-plans">
                  Browse Eligible Plans
                  <ArrowDown size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Verified Offer
                </span>
              </div>
              <h2>Get ₹1000 Extra Discount on all premium plans.</h2>
              <p>Valid on all NEET PG, MBBS and FMGE Plans</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip code-chip-yellow ${copiedCode === "DRGHOSH" ? "code-chip-active" : ""}`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.prepladder.com/courses/medical-pg"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <section className="section support-stack">
            <motion.article
              className="support-card"
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: smoothEase }}
            >
              <div className="support-head">
                <div>
                  <span className="section-kicker">Support</span>
                  <h3>For extra discount and live support, Contact us</h3>
                </div>
                <ArrowDown size={22} className="support-arrow" />
              </div>

              <a
                className="button primary support-button"
                href="https://wa.me/918777473925"
                target="_blank"
                rel="noreferrer"
              >
                <PhoneCall size={18} />
                Call / Whatsapp Now
              </a>

              <div className="channel-block">
                <p>Daily NEET PG/FMGE/Prof Plans/INICET MCQs, Notes &amp; Latest Offers:</p>
                <a
                  className="button secondary support-button"
                  href="https://chat.whatsapp.com/JfCP0dWS60K6TQIClhjVOi?mode=gi_t"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} />
                  Join WhatsApp Channel
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            id="eligible-plans"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Eligible Plans</span>
              <h2>Browse your Desired Plans to apply Coupon code.</h2>
            </motion.div>
            <motion.div className="eligible-plan-grid" variants={container}>
              {prepladderPlans.map((plan) => {
                const Icon = plan.icon;
                return (
                  <motion.a
                    key={plan.slug}
                    href={`#/platform/prepladder/plans/${plan.slug}`}
                    className="eligible-plan-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="eligible-icon-wrap">
                      <Icon size={26} />
                    </div>
                    <h3>{plan.title}</h3>
                    <p>{plan.description}</p>
                    {plan.live ? (
                      <span className="live-pill">
                        <span className="live-dot" />
                        Live
                      </span>
                    ) : null}
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.section>


          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {prepladderFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "cerebellum") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>Cerebellum Academy offer page</span>
            </div>
          </div>
          <nav>
            <a href="#">Home</a>
            <a href="#/platform/cerebellum#eligible-plans">Eligible Plans</a>
            <a href="#faq">FAQ</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                Verified Cerebellum offer
              </motion.div>
              <motion.h1 variants={item}>Cerbellum Academy Coupon Code</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Verified discount coupons for Mission 3.0 FMFE, Mission NEETPG, Mission 200+, Prof Packs and BTR Online by Dr. Zainab Vora.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/platform/cerebellum#eligible-plans">
                  Browse Eligible Plans
                </a>
              </motion.div>
            </motion.div>

            <motion.article
              className="offer-highlight-card"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="offer-line-header">
                <span className="active-pill">
                  <span className="active-dot" />
                  Verified Offer
                </span>
                <span className="offer-save">Extra Savings</span>
              </div>
              <h2>Get the ₹1500 Extra Discount on all premium plans.</h2>
              <p>Valid on NEET PG Mission 3.0 &amp; FMGE Mission 200+.</p>
              <div className="offer-action-row">
                <button
                  type="button"
                  className={`code-chip ${copiedCode === "DRGHOSH" ? "code-chip-active" : ""}`}
                  onClick={() => handleCopy("DRGHOSH")}
                  data-coupon-code="true"
                >
                  <span>DRGHOSH</span>
                  {copiedCode === "DRGHOSH" ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  className="button secondary platform-link"
                  href="https://www.cerebellumacademy.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Site
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </section>

          <section className="section support-stack">
            <motion.article
              className="support-card"
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: smoothEase }}
            >
              <div className="support-head">
                <div>
                  <span className="section-kicker">Support</span>
                  <h3>For extra discount and live support, Contact us</h3>
                </div>
                <ArrowDown size={22} className="support-arrow" />
              </div>

              <a
                className="button primary support-button"
                href="https://wa.me/918777473925"
                target="_blank"
                rel="noreferrer"
              >
                <PhoneCall size={18} />
                Call / Whatsapp Now
              </a>

              <div className="channel-block">
                <p>Daily NEET PG/FMGE/Prof Plans/INICET MCQs, Notes &amp; Latest Offers:</p>
                <a
                  className="button secondary support-button"
                  href="https://chat.whatsapp.com/JfCP0dWS60K6TQIClhjVOi?mode=gi_t"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} />
                  Join WhatsApp Channel
                </a>
              </div>
            </motion.article>
          </section>

          <motion.section
            id="eligible-plans"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Eligible Plans</span>
              <h2>Browse your Desired Plans to apply Coupon code.</h2>
            </motion.div>
            <motion.div className="eligible-plan-grid" variants={container}>
              {cerebellumPlans.map((plan) => {
                const Icon = plan.icon;
                return (
                  <motion.a
                    key={plan.slug}
                    href={`#/platform/cerebellum/plans/${plan.slug}`}
                    className="eligible-plan-card"
                    variants={item}
                  >
                    {cardGlow}
                    <div className="eligible-icon-wrap">
                      <Icon size={32} />
                    </div>
                    <h3>{plan.title}</h3>
                    <p>{plan.subtitle}</p>
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.section>

          <motion.section
            id="faq"
            className="section"
            initial={false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Frequently Asked Questions</span>
              <h2>Common questions about the Cerebellum referral code and eligible plans</h2>
            </motion.div>
            <motion.div className="faq-list" variants={container}>
              {cerebellumFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.article className="faq-item" key={faq.question} variants={item}>
                    <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                      <span>{faq.question}</span>
                      <span className="faq-plus">{isOpen ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      className="faq-answer"
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        </main>

        <motion.div
          className={copiedCode ? "toast visible" : "toast"}
          initial={false}
          animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
        >
          <Check size={16} />
          Copied to Clipboard!
        </motion.div>
      </div>
    );
  }

  if (route.page === "pwmededBds") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>PW MedED BDS</span>
            </div>
          </div>
          <nav>
            <a href="#/">Home</a>
            <a href="#/#select-platform">Select Platform</a>
          </nav>
        </header>

        <main className="detail-main">
          <section className="detail-hero section">
            <motion.div initial={false} animate="show" variants={container}>
              <motion.div className="eyebrow" variants={item}>
                <Sparkles size={16} />
                PW MedED BDS
              </motion.div>
              <motion.h1 variants={item}>Coming Soon</motion.h1>
              <motion.p className="detail-lead" variants={item}>
                Meanwhile feel free to explore other courses and grab curated coupon codes unlocking
                maximum discounts.
              </motion.p>
              <motion.div className="hero-actions" variants={item}>
                <a className="button primary" href="#/">
                  View Other Courses
                </a>
              </motion.div>
            </motion.div>
          </section>
        </main>
      </div>
    );
  }

  if (route.page === "privacyPolicy") {
    return (
      <div className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <header className="floating-nav">
          <div className="brand-lockup">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedicalCoupons.in</p>
              <span>Privacy Policy</span>
            </div>
          </div>
          <nav>
            <a href="#/">Home</a>
            <a href="#/privacy-policy">Privacy Policy</a>
            <a href="#/#contact-home">Contact</a>
          </nav>
        </header>

        <main className="detail-main">
          <motion.section className="section" initial={false} animate="show" variants={container}>
            <motion.div className="section-heading" variants={item}>
              <span className="section-kicker">Privacy Policy</span>
              <h2>Privacy Policy</h2>
              <p className="pricing-subtitle">Last Updated: April 2026</p>
            </motion.div>

            <motion.article className="offer-highlight-card" variants={item}>
              <p>
                At neetfmgemedicalcouponcodes.com, accessible from https://neetfmgecouponcodes.com, one of our main priorities is
                the privacy of our visitors. This Privacy Policy document contains types of information that is
                collected and recorded by us and how we use it.
              </p>
            </motion.article>

            <motion.div className="faq-list" variants={container}>
              <motion.article className="faq-item" variants={item}>
                <div className="faq-trigger"><span>1. Who We Are</span></div>
                <div className="faq-answer" style={{ height: "auto", opacity: 1 }}>
                  <p>This website is created by Shreyan Sadhukhan (Studying at IIT Madras) and managed by Dr. Shreyasi Ghosh (Studying at Gouri Devi IMSH). We are a promotional partner/affiliate for Cerebellum Academy, PrepLadder and PhysicsWallah.</p>
                </div>
              </motion.article>
              <motion.article className="faq-item" variants={item}>
                <div className="faq-trigger"><span>2. Affiliate Disclosure</span></div>
                <div className="faq-answer" style={{ height: "auto", opacity: 1 }}>
                  <p>We are a fan-based promotional website. We are not the official website of Cerebellum Academy or PrepLadder. When you use coupon code DRGHOSH or MEDLIVE, we may receive a small referral benefit or credit, which helps support the maintenance of this website and our student community.</p>
                </div>
              </motion.article>
              <motion.article className="faq-item" variants={item}>
                <div className="faq-trigger"><span>3. Information We Collect</span></div>
                <div className="faq-answer" style={{ height: "auto", opacity: 1 }}>
                  <p>We do not collect personal data such as names, email addresses, or phone numbers directly on this website. We do not have a login system.</p>
                  <p>However, we may use third-party tools like Google Analytics to track the number of visitors, pages visited, and clicks on coupon code buttons.</p>
                </div>
              </motion.article>
              <motion.article className="faq-item" variants={item}>
                <div className="faq-trigger"><span>4. Cookies</span></div>
                <div className="faq-answer" style={{ height: "auto", opacity: 1 }}>
                  <p>Like any other website, neetfmgecouponcodes.com uses cookies. These cookies store visitor preferences and the pages that the visitor accessed or visited, and the information is used to optimize the user experience.</p>
                </div>
              </motion.article>
              <motion.article className="faq-item" variants={item}>
                <div className="faq-trigger"><span>5. Third Party Privacy Policies</span></div>
                <div className="faq-answer" style={{ height: "auto", opacity: 1 }}>
                  <p>Our Privacy Policy does not apply to other advertisers or websites. We advise you to consult the respective Privacy Policies of these third-party ad servers for more detailed information, including how to opt out of certain options.</p>
                </div>
              </motion.article>
              <motion.article className="faq-item" variants={item}>
                <div className="faq-trigger"><span>6. Contact Us</span></div>
                <div className="faq-answer" style={{ height: "auto", opacity: 1 }}>
                  <p>
                    If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us via our{" "}
                    <a href="#/#contact-home">Contact</a>.
                  </p>
                </div>
              </motion.article>
            </motion.div>
          </motion.section>
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="floating-nav">
        <div className="brand-lockup">
          <div className="brand-mark">MV</div>
          <div>
            <p>MedCoupon Vault</p>
            <span>Verified medical course offers</span>
          </div>
        </div>
        <nav>
          <a href="#select-platform">Select Platform</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#contact-home">Contact</a>
          <a href="#faq">FAQ</a>
        </nav>
      </header>

      <main>
        <section className="hero section">
          <motion.div className="hero-copy" initial={false} animate="show" variants={container}>
            <motion.div className="eyebrow" variants={item}>
              <Sparkles size={16} />
              Premium savings for NEET and FMGE Plans
            </motion.div>
            <motion.h1 variants={item}>Save on Medical Courses</motion.h1>
            <motion.p variants={item}>
              Get exclusive coupon codes for the best NEET PG, FMGE and INI-CET courses across trusted medical coaching platforms.
            </motion.p>
            <motion.div className="hero-actions" variants={item}>
              <a className="button primary" href="#select-platform">
                Select Platform
              </a>
              <a className="button secondary" href="#how-it-works">
                How it works
              </a>
            </motion.div>
            <motion.div className="stats-grid" variants={item}>
              <div className="stat-card">
                <span>25+</span>
                <p>Coupons Available</p>
              </div>
              <div className="stat-card">
                <span>₹1L+</span>
                <p>Potential Student Savings</p>
              </div>
            </motion.div>
          </motion.div>

          <div className="hero-visual">
            {heroCards.map((card, index) => (
              <motion.article
                key={card.id}
                className={`floating-card floating-card-${index + 1} ${
                  hoveredHeroCard !== null && hoveredHeroCard !== card.id ? "floating-card-hidden" : ""
                }`}
                initial={{ opacity: 0, y: 70, rotate: index % 2 === 0 ? -8 : 8 }}
                animate={{
                  opacity: 1,
                  y: [0, -10, 0],
                  rotate: index % 2 === 0 ? [-6, -2, -6] : [6, 2, 6],
                }}
                transition={{
                  duration: 7 + index,
                  delay: 0.2 * index,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "mirror",
                }}
                onHoverStart={() => setHoveredHeroCard(card.id)}
                onHoverEnd={() => setHoveredHeroCard(null)}
              >
                <div className="coupon-platform">
                  <span className="platform-badge">{card.platform}</span>
                  <span className="active-pill">
                    <span className="active-dot" />
                    Active
                  </span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <button
                  type="button"
                  className="hero-code-button"
                  onClick={() => handleCopy(card.code)}
                  data-coupon-code="true"
                >
                  <div className="coupon-meta">
                    <strong>{card.code}</strong>
                    <span>{copiedCode === card.code ? "Copied to clipboard" : "Tap to copy"}</span>
                  </div>
                  <span className="hero-copy-indicator">
                    {copiedCode === card.code ? <Check size={16} /> : <Copy size={16} />}
                  </span>
                </button>
              </motion.article>
            ))}
          </div>
        </section>

        <motion.section
          id="select-platform"
          className="section"
          initial={false}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <motion.div className="section-heading" variants={item}>
            <span className="section-kicker">Select Platform</span>
            <h2>Choose the provider you want to explore before copying or applying any offer</h2>
          </motion.div>
          <motion.div className="platform-grid" variants={container}>
            {platformCards.map((platform) => (
              <motion.article className="platform-card" key={platform.id} variants={item}>
                <div className="platform-card-top">
                  <div className="platform-logo-wrap">
                    <img src={platform.logo} alt={`${platform.name} logo`} className="platform-logo" />
                  </div>
                  <span className="active-pill">
                    <span className="active-dot" />
                    Active
                  </span>
                </div>
                <h3>{platform.name}</h3>
                <p>{platform.description}</p>
                <a
                  className="button secondary platform-link"
                  href={platform.link}
                  onClick={() => {
                    if (platform.link === "#/platform/cerebellum") {
                      window.location.hash = platform.link;
                    }
                  }}
                >
                  View Offers
                  <ExternalLink size={16} />
                </a>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="how-it-works"
          className="section"
          initial={false}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <motion.div className="section-heading" variants={item}>
            <span className="section-kicker">How It Works</span>
            <h2>Three steps between discovering an offer and applying it at checkout</h2>
          </motion.div>
          <motion.div className="steps-grid" variants={container}>
            {[
              {
                icon: <Copy size={20} />,
                title: "Copy coupon code",
                text: "Use the one-click copy action to grab the active code instantly.",
              },
              {
                icon: <ExternalLink size={20} />,
                title: "Visit course page",
                text: "Open the provider link and select the course or batch you want.",
              },
              {
                icon: <ClipboardList size={20} />,
                title: "Apply during checkout",
                text: "Paste the code during payment and confirm the discount before purchase.",
              },
            ].map((step) => (
              <motion.article className="step-card" key={step.title} variants={item}>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        <section className="section support-stack" id="contact-home">
          <motion.article
            className="support-card"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: smoothEase }}
          >
            <div className="support-head">
              <div>
                <span className="section-kicker">Contact</span>
                <h3>For extra discount and live support, Contact us</h3>
              </div>
              <ArrowDown size={22} className="support-arrow" />
            </div>

            <a
              className="button primary support-button"
              href="https://wa.me/918777473925"
              target="_blank"
              rel="noreferrer"
            >
              <PhoneCall size={18} />
              Call / Whatsapp Now
            </a>

            <div className="channel-block">
              <p>Daily NEET PG/FMGE/Prof Plans/INICET MCQs, Notes &amp; Latest Offers:</p>
              <a
                className="button secondary support-button"
                href="https://chat.whatsapp.com/JfCP0dWS60K6TQIClhjVOi?mode=gi_t"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                Join WhatsApp Channel
              </a>
            </div>
          </motion.article>
        </section>

        <motion.section
          id="faq"
          className="section"
          initial={false}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <motion.div className="section-heading" variants={item}>
            <span className="section-kicker">FAQ</span>
            <h2>Answers to the questions users ask before trusting a coupon page</h2>
          </motion.div>
          <motion.div className="faq-list" variants={container}>
            {homeFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <motion.article className="faq-item" key={faq.question} variants={item}>
                  <button type="button" className="faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)}>
                    <span>{faq.question}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>
                  <motion.div
                    className="faq-answer"
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.section>
      </main>

      <footer className="footer section">
        <div>
          <div className="brand-lockup footer-brand">
            <div className="brand-mark">MV</div>
            <div>
              <p>MedCoupon Vault</p>
              <span>Smart savings for future doctors</span>
            </div>
          </div>
          <p className="footer-copy">
            Empowering aspiring medical professionals with exclusive discounts on top courses. We partner with trusted platforms to bring you verified coupons, helping you learn smarter and save more on your journey to success.
          </p>
        </div>
        <div className="footer-links">
          <a href="#/">Home</a>
          <a href="#/#select-platform">Select Platform</a>
          <a href="#/#how-it-works">How It Works</a>
          <a href="#/#contact-home">Contact</a>
          <a href="#/privacy-policy">Privacy Policy</a>
        </div>
      </footer>

      <motion.div
        className={copiedCode ? "toast visible" : "toast"}
        initial={false}
        animate={{ y: copiedCode ? 0 : 16, opacity: copiedCode ? 1 : 0 }}
      >
        <Check size={16} />
        Copied to clipboard
      </motion.div>
    </div>
  );
}

export default App;
