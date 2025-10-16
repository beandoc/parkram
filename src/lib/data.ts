// Mock data for the Parakram application

export const user = {
  name: "Dr. Anya Sharma",
  email: "anya.sharma@parakram.edu",
  avatarUrl: "https://picsum.photos/seed/100/100/100",
};

export const modules = [
  {
    id: "module-1",
    title: "Introduction To Anatomy And Physiology",
    description: "Fundamental concepts of the human body.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Introduction to Anatomy and Physiology: Anatomical Terms and Planes",
        type: "text",
        duration: 20,
      },
      {
        id: "lesson-1-2",
        title: "The Cell",
        type: "video",
        duration: 15,
      },
      {
        id: "lesson-1-3",
        title: "The Tissues of the Body",
        type: "text",
        duration: 25,
      },
    ],
  },
  {
    id: "module-2",
    title: "Skeletal System",
    description: "An in-depth look at the human skeleton.",
    lessons: [
      {
        id: "lesson-2-1",
        title: "Skeletal System: Introduction to Skeletal System",
        type: "text",
        duration: 20,
      },
      {
        id: "lesson-2-2",
        title: "The Skull",
        type: "video",
        duration: 15,
      },
      {
        id: "lesson-2-3",
        title: "The Thorax",
        type: "text",
        duration: 25,
      },
      {
        id: "lesson-2-4",
        title: "The Vertebral Column",
        type: "video",
        duration: 20,
      },
      {
        id: "lesson-2-5",
        title: "The Pelvic Girdle",
        type: "text",
        duration: 15,
      },
      {
        id: "lesson-2-6",
        title: "The Upper Limb",
        type: "simulation",
        duration: 30,
      },
      {
        id: "lesson-2-7",
        title: "The Lower Limb",
        type: "text",
        duration: 25,
      },
    ],
  },
  {
    id: "module-3",
    title: "Arthrology (Joints)",
    description: "Understanding the joints of the body.",
    lessons: [
      {
        id: "lesson-3-1",
        title: "Types, Characteristics, Varieties and Movements",
        type: "text",
        duration: 20,
      },
      {
        id: "lesson-3-2",
        title: "Special Joints- Sternoclavicular and Acromioclavicular Joints",
        type: "video",
        duration: 15,
      },
      {
        id: "lesson-3-3",
        title: "Special Joints-Shoulder Joint and Elbow Joint",
        type: "simulation",
        duration: 30,
      },
      {
        id: "lesson-3-4",
        title: "Radioulnar Joint and Wrist Joint",
        type: "text",
        duration: 20,
      },
      {
        id: "lesson-3-5",
        title: "Hip Joint and Knee Joint",
        type: "video",
        duration: 15,
      },
      {
        id: "lesson-3-6",
        title: "Tibiofibular and Ankle Joint",
        type: "text",
        duration: 25,
      },
      {
        id: "lesson-3-7",
        title: "Joints of Hand and Foot",
        type: "video",
        duration: 15,
      },
    ],
  },
  {
    id: "module-4",
    title: "Myology",
    description: "The study of the muscular system.",
    lessons: [
        { id: "lesson-4-1", title: "Myology : Types and Properties", type: "text", duration: 20 },
        { id: "lesson-4-2", title: "Muscles of Head, Neck and Face", type: "video", duration: 15 },
        { id: "lesson-4-3", title: "Muscles of Chest", type: "text", duration: 25 },
        { id: "lesson-4-4", title: "Muscles of Abdomen", type: "video", duration: 20 },
        { id: "lesson-4-5", title: "Muscles of The Back", type: "text", duration: 15 },
        { id: "lesson-4-6", title: "Muscles of Upper Limb", type: "simulation", duration: 30 },
        { id: "lesson-4-7", title: "Muscles of Lower Limb", type: "text", duration: 25 },
        { id: "lesson-4-8", title: "Anatomical Spaces", type: "video", duration: 15 },
    ],
  },
  {
    id: "module-5",
    title: "Circulatory System",
    description: "Exploring the heart, blood, and vessels.",
    lessons: [
        { id: "lesson-5-1", title: "Structure and Function of Heart", type: "text", duration: 20 },
        { id: "lesson-5-2", title: "Cardiac Cycle", type: "video", duration: 15 },
        { id: "lesson-5-3", title: "Arteries and Veins", type: "text", duration: 25 },
        { id: "lesson-5-4", title: "Major Vessels", type: "video", duration: 20 },
        { id: "lesson-5-5", title: "Vessels of Extremities", type: "text", duration: 15 },
        { id: "lesson-5-6", title: "Circulation of Blood", type: "simulation", duration: 30 },
        { id: "lesson-5-7", title: "Blood Pressure and Pulse", type: "text", duration: 25 },
        { id: "lesson-5-8", title: "Pressure Points", type: "video", duration: 15 },
    ],
  }
];

export const userProgress = {
  completion: {},
  quizScores: {},
};
