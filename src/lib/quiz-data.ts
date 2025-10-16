
export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

export type Quiz = {
  lessonId: string;
  questions: QuizQuestion[];
};

export const quizzes: Quiz[] = [
  {
    lessonId: "lesson-1-1",
    questions: [
      {
        question: "What is the science that deals with the gross structure of the body?",
        options: ["Physiology", "Anatomy", "Biology", "Histology"],
        correctAnswer: "Anatomy",
      },
      {
        question: "Which term means 'towards the head or upper part of a structure'?",
        options: ["Inferior", "Superior", "Anterior", "Posterior"],
        correctAnswer: "Superior",
      },
      {
        question: "What percentage of the body weight is composed of liquids in an average young adult male?",
        options: ["40%", "50%", "60%", "70%"],
        correctAnswer: "60%",
      },
      {
        question: "The imaginary vertical line that divides the body into two equal halves is called:",
        options: ["Coronal Plane", "Transverse Plane", "Saggital Plane", "Midline"],
        correctAnswer: "Midline",
      },
      {
        question: "Which of the following is NOT a system of the human body mentioned in the text?",
        options: ["Nervous System", "Immune System", "Digestive System", "Skeletal System"],
        correctAnswer: "Immune System",
      },
    ],
  },
  {
    lessonId: "lesson-1-2",
    questions: [
      {
        question: "What is the basic constructive unit of the human body?",
        options: ["Tissue", "Organ", "Cell", "System"],
        correctAnswer: "Cell",
      },
      {
        question: "Which organelle is known as the 'powerhouse of the cell'?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi bodies"],
        correctAnswer: "Mitochondria",
      },
      {
        question: "What is the primary function of Ribosomes?",
        options: ["Energy production", "Protein synthesis", "Waste disposal", "Cell division"],
        correctAnswer: "Protein synthesis",
      },
      {
        question: "The ability of a cell to detect and respond to changes in its environment is called:",
        options: ["Nutrition", "Respiration", "Irritability", "Excretion"],
        correctAnswer: "Irritability",
      },
       {
        question: "Which part of the cell contains the genetic information (DNA)?",
        options: ["Cytoplasm", "Cell Membrane", "Mitochondria", "Nucleus"],
        correctAnswer: "Nucleus",
      },
    ],
  },
  {
    lessonId: "lesson-1-3",
    questions: [
      {
        question: "A group of cells having the same structure and function is called:",
        options: ["Organ", "System", "Tissue", "Organism"],
        correctAnswer: "Tissue",
      },
      {
        question: "Which of the following is NOT one of the four main types of tissues?",
        options: ["Epithelial Tissue", "Connective Tissue", "Skeletal Tissue", "Muscular Tissue"],
        correctAnswer: "Skeletal Tissue",
      },
      {
        question: "Which type of connective tissue attaches muscle to bone?",
        options: ["Ligament", "Tendon", "Fascia", "Cartilage"],
        correctAnswer: "Tendon",
      },
      {
        question: "Which muscle type is found only in the heart?",
        options: ["Voluntary Muscle", "Smooth Muscle", "Skeletal Muscle", "Cardiac Muscle"],
        correctAnswer: "Cardiac Muscle",
      },
      {
        question: "What are the supporting cells present in the nervous system called?",
        options: ["Neurons", "Axons", "Dendrites", "Neuroglia"],
        correctAnswer: "Neuroglia",
      },
    ],
  },
];
