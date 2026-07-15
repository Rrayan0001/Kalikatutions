export const scholarshipInquiryHref = '/#contact';

// Configure values with environment variables or fallback values
export const phoneNumbers = process.env.NEXT_PUBLIC_PHONE_NUMBERS
  ? process.env.NEXT_PUBLIC_PHONE_NUMBERS.split(',').map((num) => num.trim())
  : ['9035190111', '9975985314'];

export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '9975985314';

export const businessHours = process.env.NEXT_PUBLIC_BUSINESS_HOURS || 'Monday to Saturday: 4:00 PM to 7:00 PM';

export const branchAddress =
  process.env.NEXT_PUBLIC_BRANCH_ADDRESS ||
  '2nd Floor, GS Complex, Opposite to Nikhil Enclave Layout, RTO Bypass Road, Singhnayakanhalli, Yelahanka, Bengaluru 560064';

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branchAddress)}`;

export const mapsEmbedHref = `https://www.google.com/maps?q=${encodeURIComponent(branchAddress)}&output=embed`;

export const painPoints = [
  {
    title: 'Study Stress',
    description:
      'When a child feels buried under books, deadlines, and pressure, learning starts to feel heavy instead of exciting.',
    image: '/images/student-stress.jpeg',
    alt: 'Student feeling stressed while studying with a worried parent nearby',
    imageClassName: 'object-cover object-[46%_42%] sm:object-[28%_50%]',
  },
  {
    title: 'Low Confidence',
    description:
      'After difficult exams or repeated mistakes, many students stop believing they can improve without the right support.',
    image: '/images/low-confidence.png',
    alt: 'Student looking pensive at a desk with an exam paper',
    imageClassName: 'object-cover object-center',
  },
  {
    title: 'Parent Concern',
    description:
      'Parents want clarity, progress, and confidence that their child is learning in the right direction.',
    image: '/images/parent-concern.png',
    alt: 'Concerned parents discussing their child education seriously at home',
    imageClassName: 'object-cover object-center',
  },
];

export const solutions = [
  {
    eyebrow: 'Personal Attention',
    title: 'One-to-one guidance that clears confusion fast',
    description:
      'Kalika focuses on the child in front of us, explaining concepts patiently until learning clicks and confidence returns.',
    image: '/images/personal-attention.jpeg',
    alt: 'Teacher guiding one student personally inside a classroom',
    imageClassName: 'object-cover object-[52%_42%] sm:object-[50%_45%]',
  },
  {
    eyebrow: 'Focused Classroom',
    title: 'A calm environment built for concentration',
    description:
      'Bright, disciplined classroom sessions help students stay attentive, practice consistently, and build better academic habits.',
    image: '/images/focused-classroom.jpeg',
    alt: 'Focused students learning carefully in a clean classroom',
    imageClassName: 'object-cover object-[34%_45%] sm:object-[26%_48%]',
  },
  {
    eyebrow: 'Concept Learning',
    title: 'Understanding first, memorizing later',
    description:
      'From maths problem-solving to interactive explanations, classes are designed to make concepts easier to understand and apply.',
    image: '/images/concept-learning.jpeg',
    alt: 'Teacher explaining a concept visually while a student listens carefully',
    imageClassName: 'object-cover object-[52%_45%] sm:object-[48%_46%]',
  },
];

export const scholarshipHighlights = [
  {
    title: '100% Scholarship',
    description:
      'A premium scholarship opportunity designed to reward merit and open the door to stronger academic support.',
    image: '/images/scholarship-badge.jpeg',
    alt: 'Premium 100 percent scholarship badge with glowing effect',
    imageClassName: 'object-cover object-[44%_44%] sm:object-[28%_50%]',
  },
  {
    title: 'Achievement Feel',
    description:
      'We want students to feel proud of their progress, celebrate results, and carry that belief into every next exam.',
    image: '/images/student-achievement.jpeg',
    alt: 'Student proudly holding certificate with family support',
    imageClassName: 'object-cover object-[42%_42%] sm:object-[28%_48%]',
  },
  {
    title: 'Opportunity Visual',
    description:
      'Scholarship is more than an offer. It is a pathway toward confidence, opportunity, and a brighter academic future.',
  },
];

export interface CourseInfo {
  id: string;
  title: string;
  ageGroup: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

export const courses: CourseInfo[] = [
  {
    id: 'school-tuition',
    title: 'School Tuitions',
    ageGroup: 'Preschool to 12th Grade',
    description: "Build strong basics, achieve higher grades, and brighten your child's future. Catering to all subjects and boards.",
    highlights: [
      'All subjects, All Boards (CBSE | ICSE | STATE)',
      'Experienced Teachers & Small Batch Sizes',
      'Quality Study Material Provided',
      'Regular Doubt Clearing Sessions & Performance Tracking'
    ],
    image: '/images/courses/school-tuition.png',
    alt: 'Preschool to 12th Grade Tuitions Flyer'
  },
  {
    id: 'brain-development',
    title: 'Brain Development Course',
    ageGroup: 'All Ages (Develop Skills for Life)',
    description: 'Stronger Brain. Sharper Mind. Brighter Future! Right activities to enhance cognitive capabilities.',
    highlights: [
      'Chess: Think ahead, plan better, win bigger',
      'Rubik\'s Cube: Twist, think, solve, succeed',
      'Sudoku: Numbers, logic, success',
      'Logical Reasoning: Think smart, analyze, solve'
    ],
    image: '/images/courses/brain-development.png',
    alt: 'Brain Development Course Flyer'
  },
  {
    id: 'abacus-vedic-maths',
    title: 'Abacus & Vedic Maths',
    ageGroup: 'School Students (Calculate Faster)',
    description: 'Calculate faster, think smarter, and score higher in mathematics with ancient and modern mental tools.',
    highlights: [
      'Abacus Training & Vedic Maths Techniques',
      'Mental Math & Speed Building',
      'Practice Worksheets Provided',
      'Regular Tests & Progress Tracking'
    ],
    image: '/images/courses/abacus-vedic-maths.png',
    alt: 'Abacus & Vedic Maths Flyer'
  },
  {
    id: 'coding-skills',
    title: 'Coding & Technical Skills',
    ageGroup: 'Ages 6+ (Future-Ready Skills)',
    description: "Empowering kids with technology skills to become tomorrow's innovators and leaders.",
    highlights: [
      'Scratch Programming (Ages 6+) & Python (Ages 10+)',
      'Web Development (HTML/CSS) (Ages 11+) & Game Dev (Ages 10+)',
      'Robotics Basics (Ages 8+) & Advanced Projects (Ages 13+)',
      'Expert Trainers, Hands-On Learning & Certificates'
    ],
    image: '/images/courses/coding-skills.png',
    alt: 'Coding & Technical Skills Flyer'
  },
  {
    id: 'arts-crafts',
    title: 'Arts & Craft Classes',
    ageGroup: 'All Ages (Unleash Creativity)',
    description: 'Unleash creativity and inspire imagination with a fun learning environment perfect for kids to explore, create, and grow.',
    highlights: [
      'Drawing & Painting',
      'Paper Craft & Clay Modelling',
      'DIY Projects & Fun Activities',
      'Enhances Creativity, Focus & Confidence'
    ],
    image: '/images/courses/arts-crafts.png',
    alt: 'Arts & Craft Classes Flyer'
  },
  {
    id: 'languages',
    title: 'Language Courses',
    ageGroup: 'All Ages (Speak, Write, Read)',
    description: 'Master languages, explore opportunities, build strong foundations, and achieve academic excellence.',
    highlights: [
      'Kannada: Reading, Writing, Grammar, Speaking',
      'Hindi: Reading, Writing, Grammar, Speaking',
      'English: Reading, Writing, Grammar, Fluency',
      'Better Communication & More Confidence in Expression'
    ],
    image: '/images/courses/languages.png',
    alt: 'Language Courses Flyer'
  }
];
