// Mock data for the Parakram application

export const user = {
  name: 'Dr. Anya Sharma',
  email: 'anya.sharma@parakram.edu',
  avatarUrl: 'https://picsum.photos/seed/100/100/100',
};

export const modules = [
  {
    id: 'module-1',
    title: 'Introduction To Anatomy And Physiology',
    description: 'Fundamental concepts of the human body.',
    lessons: [
      {
        id: 'lesson-1-1',
        title:
          'Introduction to Anatomy and Physiology: Anatomical Terms and Planes',
        type: 'text',
        duration: 20,
      },
      { id: 'lesson-1-2', title: 'The Cell', type: 'video', duration: 15 },
      {
        id: 'lesson-1-3',
        title: 'The Tissues of the Body',
        type: 'text',
        duration: 25,
      },
    ],
  },
  {
    id: 'module-2',
    title: 'Skeletal System',
    description: 'An in-depth look at the human skeleton.',
    lessons: [
      {
        id: 'lesson-2-1',
        title: 'Skeletal System: Introduction to Skeletal System',
        type: 'text',
        duration: 20,
      },
      { id: 'lesson-2-2', title: 'The Skull', type: 'video', duration: 15 },
      { id: 'lesson-2-3', title: 'The Thorax', type: 'text', duration: 25 },
      {
        id: 'lesson-2-4',
        title: 'The Vertebral Column',
        type: 'video',
        duration: 20,
      },
      {
        id: 'lesson-2-5',
        title: 'The Pelvic Girdle',
        type: 'text',
        duration: 15,
      },
      {
        id: 'lesson-2-6',
        title: 'The Upper Limb',
        type: 'simulation',
        duration: 30,
      },
      { id: 'lesson-2-7', title: 'The Lower Limb', type: 'text', duration: 25 },
    ],
  },
  {
    id: 'module-3',
    title: 'Arthrology (Joints)',
    description: 'Understanding the joints of the body.',
    lessons: [
      {
        id: 'lesson-3-1',
        title: 'Types, Characteristics, Varieties and Movements',
        type: 'text',
        duration: 20,
      },
      {
        id: 'lesson-3-2',
        title: 'Special Joints- Sternoclavicular and Acromioclavicular Joints',
        type: 'video',
        duration: 15,
      },
      {
        id: 'lesson-3-3',
        title: 'Special Joints-Shoulder Joint and Elbow Joint',
        type: 'simulation',
        duration: 30,
      },
      {
        id: 'lesson-3-4',
        title: 'Radioulnar Joint and Wrist Joint',
        type: 'text',
        duration: 20,
      },
      {
        id: 'lesson-3-5',
        title: 'Hip Joint and Knee Joint',
        type: 'video',
        duration: 15,
      },
      {
        id: 'lesson-3-6',
        title: 'Tibiofibular and Ankle Joint',
        type: 'text',
        duration: 25,
      },
      {
        id: 'lesson-3-7',
        title: 'Joints of Hand and Foot',
        type: 'video',
        duration: 15,
      },
    ],
  },
  {
    id: 'module-4',
    title: 'Myology',
    description: 'The study of the muscular system.',
    lessons: [
      {
        id: 'lesson-4-1',
        title: 'Myology : Types and Properties',
        type: 'text',
        duration: 20,
      },
      {
        id: 'lesson-4-2',
        title: 'Muscles of Head, Neck and Face',
        type: 'video',
        duration: 15,
      },
      { id: 'lesson-4-3', title: 'Muscles of Chest', type: 'text', duration: 25 },
      {
        id: 'lesson-4-4',
        title: 'Muscles of Abdomen',
        type: 'video',
        duration: 20,
      },
      {
        id: 'lesson-4-5',
        title: 'Muscles of The Back',
        type: 'text',
        duration: 15,
      },
      {
        id: 'lesson-4-6',
        title: 'Muscles of Upper Limb',
        type: 'simulation',
        duration: 30,
      },
      {
        id: 'lesson-4-7',
        title: 'Muscles of Lower Limb',
        type: 'text',
        duration: 25,
      },
      {
        id: 'lesson-4-8',
        title: 'Anatomical Spaces',
        type: 'video',
        duration: 15,
      },
    ],
  },
  {
    id: 'module-5',
    title: 'Circulatory System',
    description: 'Exploring the heart, blood, and vessels.',
    lessons: [
      {
        id: 'lesson-5-1',
        title: 'Structure and Function of Heart',
        type: 'text',
        duration: 20,
      },
      { id: 'lesson-5-2', title: 'Cardiac Cycle', type: 'video', duration: 15 },
      {
        id: 'lesson-5-3',
        title: 'Arteries and Veins',
        type: 'text',
        duration: 25,
      },
      { id: 'lesson-5-4', title: 'Major Vessels', type: 'video', duration: 20 },
      {
        id: 'lesson-5-5',
        title: 'Vessels of Extremities',
        type: 'text',
        duration: 15,
      },
      {
        id: 'lesson-5-6',
        title: 'Circulation of Blood',
        type: 'simulation',
        duration: 30,
      },
      {
        id: 'lesson-5-7',
        title: 'Blood Pressure and Pulse',
        type: 'text',
        duration: 25,
      },
      { id: 'lesson-5-8', title: 'Pressure Points', type: 'video', duration: 15 },
      { id: 'lesson-5-9', title: 'Blood Cells', type: 'text', duration: 20 },
      { id: 'lesson-5-10', title: 'Clotting Factors', type: 'text', duration: 20 },
      { id: 'lesson-5-11', title: 'Blood Groups', type: 'text', duration: 20 },
    ],
  },
  {
    id: 'module-6',
    title: 'Lymphatic System',
    description: 'Understanding the lymphatic system, a key part of the immune system.',
    lessons: [
        { id: 'lesson-6-1', title: 'Lymphatic System', type: 'text', duration: 20 },
        { id: 'lesson-6-2', title: 'Spleen', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-7',
    title: 'Alimentary System',
    description: 'The digestive system from mouth to metabolism.',
    lessons: [
        { id: 'lesson-7-1', title: 'Mouth, Pharynx and Oesophagus', type: 'text', duration: 20 },
        { id: 'lesson-7-2', title: 'Stomach', type: 'text', duration: 20 },
        { id: 'lesson-7-3', title: 'Small Intestine', type: 'text', duration: 20 },
        { id: 'lesson-7-4', title: 'Large Intestine', type: 'text', duration: 20 },
        { id: 'lesson-7-5', title: 'Salivary Glands and Gall Bladder', type: 'text', duration: 20 },
        { id: 'lesson-7-6', title: 'Liver', type: 'text', duration: 20 },
        { id: 'lesson-7-7', title: 'Pancreas', type: 'text', duration: 20 },
        { id: 'lesson-7-8', title: 'Digestion of Food', type: 'text', duration: 20 },
        { id: 'lesson-7-9', title: 'Metabolism and Absorption of Carbohydrate', type: 'text', duration: 20 },
        { id: 'lesson-7-10', title: 'Metabolism and Absorption of Proteins', type: 'text', duration: 20 },
        { id: 'lesson-7-11', title: 'Metabolism and Absorption of Fats', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-8',
    title: 'Respiratory System',
    description: 'The organs and physiology of breathing.',
    lessons: [
        { id: 'lesson-8-1', title: 'Respiratory Passage', type: 'text', duration: 20 },
        { id: 'lesson-8-2', title: 'Lungs', type: 'text', duration: 20 },
        { id: 'lesson-8-3', title: 'Pleura', type: 'text', duration: 20 },
        { id: 'lesson-8-4', title: 'Physiology of Respiration', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-9',
    title: 'Endocrine Glands And Physiology Of Endocrine Glands',
    description: 'The hormone-producing glands of the body.',
    lessons: [
        { id: 'lesson-9-1', title: 'Pituitary Glands', type: 'text', duration: 20 },
        { id: 'lesson-9-2', title: 'Thyroid Gland', type: 'text', duration: 20 },
        { id: 'lesson-9-3', title: 'Parathyroid Glands', type: 'text', duration: 20 },
        { id: 'lesson-9-4', title: 'Adrenal Glands', type: 'text', duration: 20 },
        { id: 'lesson-9-5', title: 'Pancreas', type: 'text', duration: 20 },
        { id: 'lesson-9-6', title: 'Gonads', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-10',
    title: 'Urinary System',
    description: 'The system that produces, stores, and eliminates urine.',
    lessons: [
        { id: 'lesson-10-1', title: 'Kidneys', type: 'text', duration: 20 },
        { id: 'lesson-10-2', title: 'Ureter and Urinary Bladder', type: 'text', duration: 20 },
        { id: 'lesson-10-3', title: 'Renal Functions', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-11',
    title: 'Nervous System',
    description: 'The body\'s command center.',
    lessons: [
        { id: 'lesson-11-1', title: 'Introduction to Nervous System and Meninges', type: 'text', duration: 20 },
        { id: 'lesson-11-2', title: 'Brain', type: 'text', duration: 20 },
        { id: 'lesson-11-3', title: 'Spinal Cord', type: 'text', duration: 20 },
        { id: 'lesson-11-4', title: 'Cranial Nerves', type: 'text', duration: 20 },
        { id: 'lesson-11-5', title: 'Spinal Nerves and Plexus', type: 'text', duration: 20 },
        { id: 'lesson-11-6', title: 'Cerebrospinal Fluid', type: 'text', duration: 20 },
        { id: 'lesson-11-7', title: 'Autonomic Nervous System', type: 'text', duration: 20 },
        { id: 'lesson-11-8', title: 'Sensory and Motor Pathways', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-12',
    title: 'Organs Of Special Senses',
    description: 'The organs responsible for sight, hearing, smell, taste, and touch.',
    lessons: [
        { id: 'lesson-12-1', title: 'Eye', type: 'text', duration: 20 },
        { id: 'lesson-12-2', title: 'Ear', type: 'text', duration: 20 },
        { id: 'lesson-12-3', title: 'Nose', type: 'text', duration: 20 },
        { id: 'lesson-12-4', title: 'Tongue', type: 'text', duration: 20 },
        { id: 'lesson-12-5', title: 'Skin', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-13',
    title: 'Reproductive System And Physiology Of Reproduction',
    description: 'The systems involved in reproduction.',
    lessons: [
        { id: 'lesson-13-1', title: 'Male Reproductive System', type: 'text', duration: 20 },
        { id: 'lesson-13-2', title: 'Female Reproductive System', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-14',
    title: 'Elementary Pathology And Microbiology',
    description: 'Introduction to microbiology and pathology.',
    lessons: [
      { id: 'lesson-14-1', title: 'Introduction, Aim and Scope of Microbiology', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-15',
    title: 'Characteristics Of Bacteria, Virus And Fungus',
    description: 'Understanding the basic forms of microbes.',
    lessons: [
      { id: 'lesson-15-1', title: 'Characteristics of Bacteria, Virus and Fungus', type: 'text', duration: 20 },
      { id: 'lesson-15-2', title: 'Virus and Fungus', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-16',
    title: 'Source Of Infection',
    description: 'Where infections originate.',
    lessons: [
      { id: 'lesson-16-1', title: 'Source of Infection', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-17',
    title: 'Mode Of Spread',
    description: 'How infections are transmitted.',
    lessons: [
      { id: 'lesson-17-1', title: 'Mode of Spread', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-18',
    title: 'Destruction Of Bacteria',
    description: 'Methods to eliminate bacteria.',
    lessons: [
      { id: 'lesson-18-1', title: 'Destruction of Bacteria', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-19',
    title: 'Control Of Infection',
    description: 'Strategies for controlling the spread of infection.',
    lessons: [
      { id: 'lesson-19-1', title: 'Control of Infection', type: 'text', duration: 20 },
    ]
  },
  {
    id: 'module-20',
    title: 'Inflammation, Healing And Repair',
    description: 'The body\'s response to injury and infection.',
    lessons: [
      { id: 'lesson-20-1', title: 'Inflammation, Healing and Repair', type: 'text', duration: 20 },
      { id: 'lesson-20-2', title: 'Infection', type: 'text', duration: 20 },
      { id: 'lesson-20-3', title: 'Wounds, Ulcers, Blisters and Boils', type: 'text', duration: 20 },
      { id: 'lesson-20-4', title: 'Fractures', type: 'text', duration: 20 },
      { id: 'lesson-20-5', title: 'Burns and Scalds', type: 'text', duration: 20 },
      { id: 'lesson-20-6', title: 'Gangrene and Haemorrhage', type: 'text', duration: 20 },
      { id: 'lesson-20-7', title: 'Urine', type: 'text', duration: 20 },
      { id: 'lesson-20-8', title: 'Faeces', type: 'text', duration: 20 },
      { id: 'lesson-20-9', title: 'Sputum and Vomit', type: 'text', duration: 20 },
    ]
  }
];

export const userProgress = {
  completion: {},
  quizScores: {},
};
