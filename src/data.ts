/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Worksheet, Review, FAQItem } from "./types";

export const SAMPLE_WORKSHEETS: Worksheet[] = [
  {
    id: "ws-1",
    name: "Dotted Alphabet Tracing - 'Aa'",
    category: "alphabet",
    ageRange: "Ages 3-4",
    difficulty: "Beginner",
    description: "Guides early writers using tactile tracing paths with direction arrows and sound association drawings.",
    pagesCount: 26,
  },
  {
    id: "ws-2",
    name: "Initial Phonics Matching",
    category: "alphabet",
    ageRange: "Ages 4-5",
    difficulty: "Intermediate",
    description: "Children connect pictures with their initial vocal phoneme letters (e.g. Apple for /a/, Balloon for /b/).",
    pagesCount: 40,
  },
  {
    id: "ws-3",
    name: "Tactile Sight Words Trace",
    category: "alphabet",
    ageRange: "Ages 5-6",
    difficulty: "Advanced",
    description: "Introduces high-frequency words using structured guided outline blocks, coloring zones, and quick reading checks.",
    pagesCount: 65,
  },
  {
    id: "ws-4",
    name: "Interactive Star Counting",
    category: "math",
    ageRange: "Ages 3-4",
    difficulty: "Beginner",
    description: "Builds physical counting familiarity by guiding kids to tap and color stars inside simple grid structures.",
    pagesCount: 30,
  },
  {
    id: "ws-5",
    name: "Geometry Basic Shape Connectors",
    category: "math",
    ageRange: "Ages 4-5",
    difficulty: "Intermediate",
    description: "Teaches shapes representation (Triangle, Hexagon, Circle) by locating their matches in daily child objects.",
    pagesCount: 35,
  },
  {
    id: "ws-6",
    name: "Ten-Frame Addition Block Guides",
    category: "math",
    ageRange: "Ages 5-6",
    difficulty: "Advanced",
    description: "Perfect introduction to early mathematics arithmetic using physical, color-coded grid block layouts.",
    pagesCount: 55,
  },
  {
    id: "ws-7",
    name: "Pre-writing Straight & Curved Guides",
    category: "motor",
    ageRange: "Ages 3-4",
    difficulty: "Beginner",
    description: "Prepares children's forearm muscles by tracing straight horizontal, vertical, and curve pathways.",
    pagesCount: 42,
  },
  {
    id: "ws-8",
    name: "Fine Motor Pen Wave Masters",
    category: "motor",
    ageRange: "Ages 4-5",
    difficulty: "Intermediate",
    description: "Advanced zig-zag and loop wave trajectories designed to establish solid pencil grips and control.",
    pagesCount: 48,
  },
  {
    id: "ws-9",
    name: "Scissors Tracing & Cut Guidelines",
    category: "motor",
    ageRange: "Ages 4-6",
    difficulty: "Advanced",
    description: "Safe cut-and-craft guidelines designed to build thumb coordination and symmetric hand balance.",
    pagesCount: 20,
  },
  {
    id: "ws-10",
    name: "Size Sorting Challenge (Big to Small)",
    category: "logic",
    ageRange: "Ages 3-4",
    difficulty: "Beginner",
    description: "Introduces physical categorization logic by ordering animal and plant pictures by size height.",
    pagesCount: 28,
  },
  {
    id: "ws-11",
    name: "Shadow Representation Match",
    category: "logic",
    ageRange: "Ages 4-5",
    difficulty: "Intermediate",
    description: "Boosts visual analysis by linking daily food and tools pictures with their corresponding solid shadows.",
    pagesCount: 45,
  },
  {
    id: "ws-12",
    name: "Symmetric Association Grid Pairs",
    category: "logic",
    ageRange: "Ages 5-6",
    difficulty: "Advanced",
    description: "Fosters focus by organizing complex object pairings within matching matrices.",
    pagesCount: 52,
  }
];

export const PARENT_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Melissa S.",
    role: "Homeschooling Mom",
    rating: 5,
    content: "Finding worksheets that aren't loaded with overstimulating, noisy cartoon layouts is nearly impossible. This bundle has a gorgeous, clean, peaceful look. My 4-year-old was able to focus on the tracing paths without starting to scribble wildly from noise. A absolute essential!",
    verifiedPurchase: true,
    avatarColor: "bg-[#5F7464]",
    childAge: "Lucas (Age 4)",
  },
  {
    id: "rev-2",
    author: "Julian M.",
    role: "Parent",
    rating: 5,
    content: "The progression is brilliant. My daughter Evelyn loves starting with the pre-writing wave lines, as they construct genuine thumb confidence. We print out her favorite sheets multiple times to practice. Totally recommend to any early-parent in modern times.",
    verifiedPurchase: true,
    avatarColor: "bg-[#D37556]",
    childAge: "Evelyn (Age 5)",
  },
  {
    id: "rev-3",
    author: "Elena T.",
    role: "Preschool Teacher",
    rating: 5,
    content: "I downloaded this printables pack for my Montessori classroom. The curriculum alignment is extremely neat, especially the math ten-frames and alphabet phonics worksheets. Highly structured resource library for standard tutors.",
    verifiedPurchase: true,
    avatarColor: "bg-[#AA7C11]",
    childAge: "Active Classroom (Ages 3-5)",
  }
];

export const BUNDLE_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Is this a physical product or an instant download?",
    answer: "This is a 100% digital PDF bundle. No physical binder or worksheets will be shipped to your address. Immediately after confirming your order, you will receive secure lifetime download links containing all 12 folders of printable PDF files.",
  },
  {
    id: "faq-2",
    question: "What age brackets are the printable activities perfect for?",
    answer: "The bundle is specifically tailored to children aged 3 to 6 years old. This spans Preschool, Early pre-Kindergarten, Kindergarten, and moving gently into early Grade 1. Since you own lifetime master sheets, early learners can start with trace paths at 3 and build up to arithmetic math at 6.",
  },
  {
    id: "faq-3",
    question: "How do I print these sheets efficiently at home?",
    answer: "Every sheet is formatted in high-resolution, vector-compatible PDF margins for standard A4 and US Letter sizes. You can print them on any standard desktop black-and-white print setup to save costly colored ink. We designed them to look pristine in standard grayscale!",
  },
  {
    id: "faq-4",
    question: "Can I reprint pages multiple times for siblings?",
    answer: "Yes, absolutely! That is the core benefit of digital downloads. You can print individual pages, complete subject books, or specific templates as many times as you need for multiple siblings or school students.",
  },
  {
    id: "faq-5",
    question: "What categories and subjects are pre-packaged in the bundle?",
    answer: "The 950+ master sheets are neatly organized into 12 sub-folders: Pencil Coordination & Lines, Lowercase Alphabets, Uppercase Alphabets, Initial Phonics & Sounds, Sight Words, Number Counting (1-50), Ten-Frame Addition, Shape & Form Geometry, Logic Shadows, Size Categorization, Pattern Sequences, and Cut & Glue Safety Drills.",
  }
];

export const RAW_HTML_LANDING_PAGE = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kids Learning Printable Bundle | 950+ Montessori-Inspired Worksheets</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        :root { --font-sans: 'Plus Jakarta Sans', sans-serif; --font-serif: 'Playfair Display', serif; }
        body { font-family: var(--font-sans); background-color: #FDFBF7; color: #2C2C2B; }
        .serif-title { font-family: var(--font-serif); }
    </style>
</head>
<body class="antialiased">
    <!-- View worksheets-landing-page.html in workspace folder to preview the full production-ready code. -->
</body>
</html>`;
