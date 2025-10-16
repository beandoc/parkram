// Mock data for the Parakram application

export const user = {
  name: "Dr. Anya Sharma",
  email: "anya.sharma@parakram.edu",
  avatarUrl: "https://picsum.photos/seed/100/100/100",
};

export const modules = [
  {
    id: "module-1",
    title: "Anatomy & Physiology",
    description: "Fundamental concepts of the human body.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Introduction to Human Body",
        type: "video",
        duration: 15,
      },
      {
        id: "lesson-1-2",
        title: "The Skeletal System",
        type: "text",
        duration: 25,
      },
      {
        id: "lesson-1-3",
        title: "The Cardiovascular System",
        type: "simulation",
        duration: 30,
      },
    ],
  },
  {
    id: "module-2",
    title: "Pharmacology Basics",
    description: "Understanding drug actions and classifications.",
    lessons: [
      {
        id: "lesson-2-1",
        title: "Introduction to Pharmacology",
        type: "video",
        duration: 20,
      },
      {
        id: "lesson-2-2",
        title: "Drug Absorption and Distribution",
        type: "text",
        duration: 35,
      },
    ],
  },
  {
    id: "module-3",
    title: "Patient Care and Safety",
    description: "Essential protocols for patient interaction.",
    lessons: [
      {
        id: "lesson-3-1",
        title: "Infection Control",
        type: "video",
        duration: 18,
      },
      {
        id: "lesson-3-2",
        title: "Vital Signs Monitoring",
        type: "simulation",
        duration: 40,
      },
      {
        id: "lesson-3-3",
        title: "Ethical Considerations",
        type: "text",
        duration: 22,
      },
    ],
  },
];

export const userProgress = {
  completion: {
    "lesson-1-1": true,
    "lesson-1-2": true,
    "lesson-1-3": false,
    "lesson-2-1": true,
    "lesson-2-2": false,
    "lesson-3-1": true,
    "lesson-3-2": true,
    "lesson-3-3": true,
  },
  quizScores: {
    "lesson-1-1": 92,
    "lesson-1-2": 65,
    "lesson-2-1": 88,
    "lesson-3-1": 95,
    "lesson-3-2": 80,
    "lesson-3-3": 75,
  },
};
