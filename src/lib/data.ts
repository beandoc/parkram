
// Mock data for the Parakram application

export const user = {
  name: 'Dr. Anya Sharma',
  email: 'anya.sharma@parakram.com',
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  title: string;
  type: 'video' | 'text';
  duration: number; // in minutes
};

export type UserProgress = {
  completion: {
    [lessonId: string]: boolean;
  };
  quizScores: {
    [lessonId: string]: number;
  };
};

export const modules: Module[] = [
  {
    id: 'module-1',
    title: 'Anatomy and Physiology',
    description: 'Understanding the human body.',
    lessons: [
      { id: 'lesson-1-1', title: 'Anatomical Terms and Planes', type: 'text', duration: 15 },
      { id: 'lesson-1-2', title: 'The Cell', type: 'text', duration: 10 },
      { id: 'lesson-1-3', title: 'The Tissues of the Body', type: 'text', duration: 20 },
    ],
  },
  {
    id: 'module-2',
    title: 'Skeletal System',
    description: 'Learn about the bones that support the body.',
    lessons: [
        { id: 'lesson-2-1', title: 'Introduction to Skeletal System', type: 'text', duration: 10 },
        { id: 'lesson-2-2', title: 'The Skull', type: 'text', duration: 15 },
        { id: 'lesson-2-3', title: 'The Thorax', type: 'text', duration: 10 },
        { id: 'lesson-2-4', title: 'The Vertebral Column', type: 'text', duration: 10 },
        { id: 'lesson-2-5', title: 'The Pelvic Girdle', type: 'text', duration: 10 },
        { id: 'lesson-2-6', title: 'The Upper Limb', type: 'text', duration: 15 },
        { id: 'lesson-2-7', title: 'The Lower Limb', type: 'text', duration: 15 },
    ],
  },
  {
    id: 'module-3',
    title: 'Arthrology (Joints)',
    description: 'Explore the joints and their movements.',
    lessons: [
        { id: 'lesson-3-1', title: 'Types, Characteristics, Varieties and Movements', type: 'text', duration: 15 },
        { id: 'lesson-3-2', title: 'Sternoclavicular and Acromioclavicular Joints', type: 'text', duration: 10 },
        { id: 'lesson-3-3', title: 'Shoulder Joint and Elbow Joint', type: 'text', duration: 10 },
        { id: 'lesson-3-4', title: 'Radioulnar Joint and Wrist Joint', type: 'text', duration: 10 },
        { id: 'lesson-3-5', title: 'Hip Joint and Knee Joint', type: 'text', duration: 10 },
        { id: 'lesson-3-6', title: 'Tibiofibular and Ankle Joint', type: 'text', duration: 10 },
        { id: 'lesson-3-7', title: 'Joints of Hand and Foot', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-4',
    title: 'Myology',
    description: 'Learn about the muscular system.',
    lessons: [
        { id: 'lesson-4-1', title: 'Types and Properties', type: 'text', duration: 10 },
        { id: 'lesson-4-2', title: 'Muscles of Head, Neck and Face', type: 'text', duration: 15 },
        { id: 'lesson-4-3', title: 'Muscles of Chest', type: 'text', duration: 10 },
        { id: 'lesson-4-4', title: 'Muscles of Abdomen', type: 'text', duration: 10 },
        { id: 'lesson-4-5', title: 'Muscles of the Back', type: 'text', duration: 10 },
        { id: 'lesson-4-6', title: 'Muscles of Upper Limb', type: 'text', duration: 10 },
        { id: 'lesson-4-7', title: 'Muscles of Lower Limb', type: 'text', duration: 10 },
        { id: 'lesson-4-8', title: 'Anatomical Spaces', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-5',
    title: 'Circulatory System',
    description: 'Understand the heart, blood, and vessels.',
    lessons: [
      { id: 'lesson-5-1', title: 'Structure and Function of Heart', type: 'text', duration: 20 },
      { id: 'lesson-5-2', title: 'Cardiac Cycle', type: 'text', duration: 15 },
      { id: 'lesson-5-3', title: 'Arteries and Veins', type: 'text', duration: 15 },
      { id: 'lesson-5-4', title: 'Major Vessels', type: 'text', duration: 10 },
      { id: 'lesson-5-5', title: 'Vessels of Extremities', type: 'text', duration: 15 },
      { id: 'lesson-5-6', title: 'Circulation of Blood', type: 'text', duration: 15 },
      { id: 'lesson-5-7', title: 'Blood Pressure and Pulse', type: 'text', duration: 10 },
      { id: 'lesson-5-8', title: 'Pressure Points', type: 'text', duration: 10 },
      { id: 'lesson-5-9', title: 'Blood Cells', type: 'text', duration: 10 },
      { id: 'lesson-5-10', title: 'Clotting Factors', type: 'text', duration: 10 },
      { id: 'lesson-5-11', title: 'Blood Groups', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-6',
    title: 'Lymphatic System',
    description: 'Learn about the lymphatic system, lymph nodes, and spleen.',
    lessons: [
      { id: 'lesson-6-1', title: 'Lymphatic System', type: 'text', duration: 15 },
      { id: 'lesson-6-2', title: 'Spleen', type: 'text', duration: 10 },
    ],
  },
    {
    id: 'module-7',
    title: 'Alimentary System',
    description: 'Explore the digestive system and its functions.',
    lessons: [
      { id: 'lesson-7-1', title: 'Mouth, Pharynx and Oesophagus', type: 'text', duration: 10 },
      { id: 'lesson-7-2', title: 'Stomach', type: 'text', duration: 10 },
      { id: 'lesson-7-3', title: 'Small Intestine', type: 'text', duration: 10 },
      { id: 'lesson-7-4', title: 'Large Intestine', type: 'text', duration: 10 },
      { id: 'lesson-7-5', title: 'Salivary Glands and Gall Bladder', type: 'text', duration: 10 },
      { id: 'lesson-7-6', title: 'Liver', type: 'text', duration: 10 },
      { id: 'lesson-7-7', title: 'Pancreas', type: 'text', duration: 10 },
      { id: 'lesson-7-8', title: 'Digestion of Food', type: 'text', duration: 10 },
      { id: 'lesson-7-9', title: 'Metabolism and Absorption of Carbohydrate', type: 'text', duration: 15 },
      { id: 'lesson-7-10', title: 'Metabolism and Absorption of Proteins', type: 'text', duration: 15 },
      { id: 'lesson-7-11', title: 'Metabolism and Absorption of Fats', type: 'text', duration: 15 },
    ],
  },
  {
    id: 'module-8',
    title: 'Respiratory System',
    description: 'Understand the process of breathing and the respiratory organs.',
    lessons: [
      { id: 'lesson-8-1', title: 'Respiratory Passage', type: 'text', duration: 15 },
      { id: 'lesson-8-2', title: 'Lungs', type: 'text', duration: 15 },
      { id: 'lesson-8-3', title: 'Pleura', type: 'text', duration: 10 },
      { id: 'lesson-8-4', title: 'Physiology of Respiration', type: 'text', duration: 20 },
    ],
  },
  {
    id: 'module-9',
    title: 'Endocrine Glands and Physiology',
    description: 'Learn about the endocrine glands and their hormones.',
    lessons: [
      { id: 'lesson-9-1', title: 'Pituitary Glands', type: 'text', duration: 20 },
      { id: 'lesson-9-2', title: 'Thyroid Gland', type: 'text', duration: 15 },
      { id: 'lesson-9-3', title: 'Parathyroid Glands', type: 'text', duration: 10 },
      { id: 'lesson-9-4', title: 'Adrenal Glands', type: 'text', duration: 20 },
      { id: 'lesson-9-5', title: 'Pancreas', type: 'text', duration: 10 },
      { id: 'lesson-9-6', title: 'Gonads', type: 'text', duration: 20 },
    ],
  },
  {
    id: 'module-10',
    title: 'Urinary System',
    description: 'Understand the kidneys, bladder, and urinary functions.',
    lessons: [
      { id: 'lesson-10-1', title: 'Kidneys', type: 'text', duration: 15 },
      { id: 'lesson-10-2', title: 'Ureter and Urinary Bladder', type: 'text', duration: 15 },
      { id: 'lesson-10-3', title: 'Renal Functions', type: 'text', duration: 20 },
    ],
  },
  {
    id: 'module-11',
    title: 'Nervous System',
    description: 'Explore the brain, spinal cord, and nerves.',
    lessons: [
      { id: 'lesson-11-1', title: 'Introduction to Nervous System and Meninges', type: 'text', duration: 10 },
      { id: 'lesson-11-2', title: 'Brain', type: 'text', duration: 20 },
      { id: 'lesson-11-3', title: 'Spinal Cord', type: 'text', duration: 20 },
      { id: 'lesson-11-4', title: 'Cranial Nerves', type: 'text', duration: 15 },
      { id: 'lesson-11-5', title: 'Spinal Nerves and Plexus', type: 'text', duration: 15 },
      { id: 'lesson-11-6', title: 'Cerebrospinal Fluid', type: 'text', duration: 10 },
      { id: 'lesson-11-7', title: 'Autonomic Nervous System', type: 'text', duration: 20 },
      { id: 'lesson-11-8', title: 'Sensory and Motor Pathways', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-12',
    title: 'Organs of Special Senses',
    description: 'Learn about the eye, ear, nose, tongue, and skin.',
    lessons: [
      { id: 'lesson-12-1', title: 'Eye', type: 'text', duration: 20 },
      { id: 'lesson-12-2', title: 'Ear', type: 'text', duration: 20 },
      { id: 'lesson-12-3', title: 'Nose', type: 'text', duration: 15 },
      { id: 'lesson-12-4', title: 'Tongue', type: 'text', duration: 15 },
      { id: 'lesson-12-5', title: 'Skin', type: 'text', duration: 15 },
    ],
  },
  {
    id: 'module-13',
    title: 'Reproductive System',
    description: 'Understand the male and female reproductive systems.',
    lessons: [
      { id: 'lesson-13-1', title: 'Male Reproductive System', type: 'text', duration: 10 },
      { id: 'lesson-13-2', title: 'Female Reproductive System', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-14',
    title: 'Elementary Pathology and Microbiology',
    description: 'An introduction to microbiology and pathology.',
    lessons: [
      { id: 'lesson-14-1', title: 'Introduction, Aim and Scope of Microbiology', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-15',
    title: 'Characteristics of Bacteria, Virus and Fungus',
    description: 'Learn about different types of microorganisms.',
    lessons: [
      { id: 'lesson-15-1', title: 'Characteristics of Bacteria', type: 'text', duration: 15 },
      { id: 'lesson-15-2', title: 'Virus and Fungus', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-16',
    title: 'Source of Infection',
    description: 'Understand the sources of infection.',
    lessons: [
      { id: 'lesson-16-1', title: 'Source of Infection', type: 'text', duration: 15 },
    ],
  },
  {
    id: 'module-17',
    title: 'Mode of Spread',
    description: 'Learn how infections spread.',
    lessons: [
      { id: 'lesson-17-1', title: 'Mode of Spread', type: 'text', duration: 15 },
    ],
  },
  {
    id: 'module-18',
    title: 'Destruction of Bacteria',
    description: 'Learn about methods of disinfection and sterilization.',
    lessons: [
      { id: 'lesson-18-1', title: 'Destruction of Bacteria', type: 'text', duration: 15 },
    ],
  },
  {
    id: 'module-19',
    title: 'Control of Infection',
    description: 'Understand how to control infections.',
    lessons: [
      { id: 'lesson-19-1', title: 'Control of Infection', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-20',
    title: 'Common Medical and Surgical Conditions',
    description: 'Learn about inflammation, wounds, fractures, and more.',
    lessons: [
        { id: 'lesson-20-1', title: 'Inflammation, Healing And Repair', type: 'text', duration: 10 },
        { id: 'lesson-20-2', title: 'Infection', type: 'text', duration: 10 },
        { id: 'lesson-20-3', title: 'Wounds, Ulcers, Blisters and Boils', type: 'text', duration: 10 },
        { id: 'lesson-20-4', title: 'Fractures', type: 'text', duration: 10 },
        { id: 'lesson-20-5', title: 'Burns and Scalds', type: 'text', duration: 10 },
        { id: 'lesson-20-6', title: 'Gangrene and Haemorrhage', type: 'text', duration: 10 },
        { id: 'lesson-20-7', title: 'Urine', type: 'text', duration: 15 },
        { id: 'lesson-20-8', title: 'Faeces', type: 'text', duration: 15 },
        { id: 'lesson-20-9', title: 'Sputum and Vomit', type: 'text', duration: 15 },
    ],
  },
  {
    id: 'module-21',
    title: 'Hygiene and Sanitation (Vol. 2)',
    description: 'Learn about hygiene, sanitation, and their importance in health.',
    lessons: [
      { id: 'lesson-21-1', title: 'Hygiene and Sanitation', type: 'text', duration: 10 },
      { id: 'lesson-21-2', title: 'Personal Hygiene', type: 'text', duration: 10 },
      { id: 'lesson-21-3', title: 'Skin Disease and their Prevention', type: 'text', duration: 15 },
      { id: 'lesson-21-4', title: 'Water', type: 'text', duration: 10 },
      { id: 'lesson-21-5', title: 'Water Purification', type: 'text', duration: 15 },
      { id: 'lesson-21-6', title: 'Water Sterilization', type: 'text', duration: 15 },
      { id: 'lesson-21-7', title: 'Individual Water Sterilizing Outfit', type: 'text', duration: 15 },
      { id: 'lesson-21-8', title: 'Water Storage Devices', type: 'text', duration: 10 },
      { id: 'lesson-21-9', title: 'Water Point', type: 'text', duration: 10 },
      { id: 'lesson-21-10', title: 'Water Borne Disease', type: 'text', duration: 15 },
      { id: 'lesson-21-11', title: 'Water Supply', type: 'text', duration: 15 },
      { id: 'lesson-21-12', title: 'Spray Techniques', type: 'text', duration: 15 },
      { id: 'lesson-21-13', title: 'Various Insecticides Dosage and Usage', type: 'text', duration: 20 },
      { id: 'lesson-21-14', title: 'Disposal of Waste Products', type: 'text', duration: 15 },
      { id: 'lesson-21-15', title: 'Excreta Disposal: Faeces', type: 'text', duration: 20 },
      { id: 'lesson-21-16', title: 'Disposal of Human Excreta: Urine', type: 'text', duration: 15 },
    ]
  },
  {
    id: 'module-22',
    title: 'Bio Medical Waste Management (Vol. 2)',
    description: 'Learn about the proper management of bio-medical waste.',
    lessons: [
      { id: 'lesson-22-1', title: 'Definition and Hazards', type: 'text', duration: 10 },
      { id: 'lesson-22-2', title: 'Infection Control', type: 'text', duration: 15 },
      { id: 'lesson-22-3', title: 'Principles of Waste Management', type: 'text', duration: 10 },
      { id: 'lesson-22-4', title: 'Categories of Bio-Medical Waste', type: 'text', duration: 15 },
      { id: 'lesson-22-5', title: 'Colour Codes', type: 'text', duration: 10 },
      { id: 'lesson-22-6', title: 'Waste Management in Hospital', type: 'text', duration: 15 },
      { id: 'lesson-22-7', title: 'Present Scenario, System and Steps', type: 'text', duration: 10 },
      { id: 'lesson-22-8', title: 'Waste Treatment and Disposal', type: 'text', duration: 15 },
      { id: 'lesson-22-9', title: 'Safety Measures', type: 'text', duration: 10 },
    ]
  },
  {
    id: 'module-23',
    title: 'First Aid and Bandaging (Vol. 2)',
    description: 'Learn essential first aid and bandaging techniques.',
    lessons: [
        { id: 'lesson-23-1', title: 'Definition of First Aid, Scope and Principles', type: 'text', duration: 15 },
        { id: 'lesson-23-2', title: 'Essentials and Methods of Approach', type: 'text', duration: 15 },
        { id: 'lesson-23-3', title: 'Qualities of First Aider', type: 'text', duration: 15 },
        { id: 'lesson-23-4', title: 'First Field Dressing and Shell Dressing', type: 'text', duration: 15 },
        { id: 'lesson-23-5', title: 'Routine Dressing', type: 'text', duration: 20 },
        { id: 'lesson-23-6', title: 'Types of Bandaging', type: 'text', duration: 20 },
        { id: 'lesson-23-7', title: 'Application of Roller Bandages', type: 'text', duration: 25 },
        { id: 'lesson-23-8', title: 'Application of Triangular Bandages', type: 'text', duration: 25 },
        { id: 'lesson-23-9', title: 'Application of Other Bandages', type: 'text', duration: 15 },
        { id: 'lesson-23-10', title: 'Fractures', type: 'text', duration: 15 },
        { id: 'lesson-23-11', title: 'General Signs and Symptoms', type: 'text', duration: 10 },
        { id: 'lesson-23-12', title: 'General Rules for Treatment', type: 'text', duration: 15 },
        { id: 'lesson-23-13', title: 'Individual Fractures and Treatment', type: 'text', duration: 20 },
        { id: 'lesson-23-14', title: 'Padding of Splints', type: 'text', duration: 10 },
        { id: 'lesson-23-15', title: 'Thomas Splint', type: 'text', duration: 20 },
        { id: 'lesson-23-16', title: 'Injuries to Joints', type: 'text', duration: 10 },
        { id: 'lesson-23-17', title: 'Injury to Muscles', type: 'text', duration: 10 },
        { id: 'lesson-23-18', title: 'Sprains and Strains', type: 'text', duration: 15 },
        { id: 'lesson-23-19', title: 'Dislocations', type: 'text', duration: 10 },
        { id: 'lesson-23-20', title: 'Spinal Injury', type: 'text', duration: 15 },
        { id: 'lesson-23-21', title: 'Flail Chest', type: 'text', duration: 10 },
        { id: 'lesson-23-22', title: 'Facial Injuries', type: 'text', duration: 10 },
        { id: 'lesson-23-23', title: 'Wounds: Types, First Aid and Treatment', type: 'text', duration: 15 },
        { id: 'lesson-23-24', title: 'Minor Wounds', type: 'text', duration: 10 },
        { id: 'lesson-23-25', title: 'Closed Wounds', type: 'text', duration: 10 },
        { id: 'lesson-23-26', title: 'Penetrating Wounds', type: 'text', duration: 10 },
        { id: 'lesson-23-27', title: 'Gunshot Wounds', type: 'text', duration: 15 },
        { id: 'lesson-23-28', title: 'Blast Injuries', type: 'text', duration: 10 },
        { id: 'lesson-23-29', title: 'Snake Bite', type: 'text', duration: 15 },
        { id: 'lesson-23-30', title: 'Insect Bite', type: 'text', duration: 10 },
        { id: 'lesson-23-31', title: 'Dog Bite', type: 'text', duration: 15 },
        { id: 'lesson-23-32', title: 'Haemorrhage: Definition and Varieties', type: 'text', duration: 10 },
        { id: 'lesson-23-33', title: 'Arrest of External Haemorrhage', type: 'text', duration: 15 },
        { id: 'lesson-23-34', title: 'Arrest of Internal Bleeding', type: 'text', duration: 10 },
        { id: 'lesson-23-35', title: 'Arrest of Haemorrhage from Special Places', type: 'text', duration: 10 },
        { id: 'lesson-23-36', title: 'Nose Bleeds (Epistaxis)', type: 'text', duration: 10 },
        { id: 'lesson-23-37', title: 'Bleeding from a Tooth Socket', type: 'text', duration: 10 },
        { id: 'lesson-23-38', title: 'Bleeding from the Ear', type: 'text', duration: 10 },
        { id: 'lesson-23-39', title: 'Abdominal Injuries', type: 'text', duration: 15 },
        { id: 'lesson-23-40', title: 'Crush Injury', type: 'text', duration: 15 },
        { id: 'lesson-23-41', title: 'Multiple Injury', type: 'text', duration: 15 },
        { id: 'lesson-23-42', title: 'Artificial Respiration', type: 'text', duration: 15 },
        { id: 'lesson-23-43', title: 'Maintaining the Airway', type: 'text', duration: 20 },
        { id: 'lesson-23-44', title: 'Bag and Mask Ventilation', type: 'text', duration: 10 },
        { id: 'lesson-23-45', title: 'LMA and Combitube', type: 'text', duration: 10 },
        { id: 'lesson-23-46', title: 'Endotracheal Intubation', type: 'text', duration: 15 },
        { id: 'lesson-23-47', title: 'Asphyxia', type: 'text', duration: 15 },
        { id: 'lesson-23-48', title: 'Management of Asphyxia', type: 'text', duration: 15 },
        { id: 'lesson-23-49', title: 'Drowning', type: 'text', duration: 10 },
        { id: 'lesson-23-50', title: 'Choking', type: 'text', duration: 15 },
        { id: 'lesson-23-51', title: 'Suffocation', type: 'text', duration: 10 },
        { id: 'lesson-23-52', title: 'Poisons - Classification and General Rules for the Treatment', type: 'text', duration: 15 },
        { id: 'lesson-23-53', title: 'Corrosive Poisoning', type: 'text', duration: 10 },
        { id: 'lesson-23-54', title: 'Organophosphorus Poisoning', type: 'text', duration: 10 },
        { id: 'lesson-23-55', title: 'Barbiturate Poisoning', type: 'text', duration: 10 },
        { id: 'lesson-23-56', title: 'Kerosene and Petrol Poisoning', type: 'text', duration: 10 },
        { id: 'lesson-23-57', title: 'Gas Poisoning', type: 'text', duration: 10 },
        { id: 'lesson-23-58', title: 'Food Poisoning', type: 'text', duration: 15 },
        { id: 'lesson-23-59', title: 'Burns and Scalds', type: 'text', duration: 15 },
        { id: 'lesson-23-60', title: 'Degrees of Burn', type: 'text', duration: 15 },
        { id: 'lesson-23-61', title: 'Assessment of Burns', type: 'text', duration: 15 },
        { id: 'lesson-23-62', title: 'First Aid Management of Burns', type: 'text', duration: 15 },
        { id: 'lesson-23-63', title: 'Shock', type: 'text', duration: 15 },
        { id: 'lesson-23-64', title: 'General Measures for Shock', type: 'text', duration: 15 },
        { id: 'lesson-23-65', title: 'Effects of Heat', type: 'text', duration: 15 },
        { id: 'lesson-23-66', title: 'Heat Cramps', type: 'text', duration: 10 },
        { id: 'lesson-23-67', title: 'High Altitude Pulmonary Edema', type: 'text', duration: 15 },
        { id: 'lesson-23-68', title: 'Effects of Cold', type: 'text', duration: 10 },
        { id: 'lesson-23-69', title: 'Trench Foot', type: 'text', duration: 10 },
        { id: 'lesson-23-70', title: 'Frostbite', type: 'text', duration: 10 },
        { id: 'lesson-23-71', title: 'Hypothermia', type: 'text', duration: 10 },
        { id: 'lesson-23-72', title: 'Snow Blindness', type: 'text', duration: 10 },
        { id: 'lesson-23-73', title: 'Basic Life Support (BLS)', type: 'text', duration: 20 },
        { id: 'lesson-23-74', title: 'Advanced Cardiac Life Support or Advanced Cardiovascular Life Support', type: 'text', duration: 15 },
        { id: 'lesson-23-75', title: 'ATLS- Advanced Trauma Life Support', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-24',
    title: 'Disaster Management (Vol. 2)',
    description: 'Learn about disaster management, principles, and response.',
    lessons: [
        { id: 'lesson-24-1', title: 'Introduction, Principle, Outline Plan and Disaster Cycle', type: 'text', duration: 10 },
        { id: 'lesson-24-2', title: 'Nuclear, Biological and Chemical Warfare', type: 'text', duration: 15 },
        { id: 'lesson-24-3', title: 'Pre Hospital Phase, Hospital Phase and Triage', type: 'text', duration: 10 },
        { id: 'lesson-24-4', title: 'Hospital Phase', type: 'text', duration: 10 },
        { id: 'lesson-24-5', title: 'Supportive Services and Misc-Respond of Various Organizations', type: 'text', duration: 10 },
        { id: 'lesson-24-6', title: 'Disaster Management Protocol', type: 'text', duration: 10 },
        { id: 'lesson-24-7', title: 'Effects and their Management, Prevention and Mitigation', type: 'text', duration: 10 },
        { id: 'lesson-24-8', title: 'Preparedness and Response', type: 'text', duration: 10 },
        { id: 'lesson-24-9', title: 'Present Setup', type: 'text', duration: 10 },
    ],
  },
  {
    id: 'module-25',
    title: 'History of Nursing (Vol. 2)',
    description: 'An overview of the history of nursing.',
    lessons: [
        { id: 'lesson-25-1', title: 'History of Nursing', type: 'text', duration: 10 },
        { id: 'lesson-25-2', title: 'Florence Nightingale', type: 'text', duration: 15 },
        { id: 'lesson-25-3', title: 'Contemporary Developments', type: 'text', duration: 10 },
        { id: 'lesson-25-4', title: 'Nursing in India', type: 'text', duration: 10 },
        { id: 'lesson-25-5', title: 'Definition, Ethics and Principles of Nursing', type: 'text', duration: 15 },
    ]
  },
  {
    id: 'module-26',
    title: 'Bed Making (Vol. 2)',
    description: 'Learn the principles and techniques of bed making.',
    lessons: [
        { id: 'lesson-26-1', title: 'Introduction, Aims and Principles', type: 'text', duration: 10 },
        { id: 'lesson-26-2', title: 'Materials Required for Bed Making', type: 'text', duration: 10 },
        { id: 'lesson-26-3', title: 'Additional Appliances used in Bed Making', type: 'text', duration: 10 },
        { id: 'lesson-26-4', title: 'Bed Making - Simple Beds', type: 'text', duration: 15 },
        { id: 'lesson-26-5', title: 'Preparation of Articles, Unit and Equipment', type: 'text', duration: 10 },
        { id: 'lesson-26-6', title: 'Special Types of Beds', type: 'text', duration: 10 },
        { id: 'lesson-26-7', title: 'Moving and Lifting of Patient in and from a Bed', type: 'text', duration: 15 },
        { id: 'lesson-26-8', title: 'Moving a Patient to One Side of the Bed', type: 'text', duration: 10 },
        { id: 'lesson-26-9', title: 'Moving a Helpless Patient in Bed', type: 'text', duration: 10 },
        { id: 'lesson-26-10', title: 'Turning the Patient to One Side', type: 'text', duration: 10 },
        { id: 'lesson-26-11', title: 'Transferring a Helpless Patient', type: 'text', duration: 10 },
        { id: 'lesson-26-12', title: 'Assisting the Patient to Sit on the Side of the Bed', type: 'text', duration: 10 },
        { id: 'lesson-26-13', title: 'Assisting a Patient from Bed to Chair or Wheel Chair', type: 'text', duration: 10 },
    ]
  },
  {
    id: 'module-27',
    title: 'Observation Of Patient’s Conditions (Vol. 2)',
    description: 'Learn how to observe and assess a patient’s condition.',
    lessons: [
        { id: 'lesson-27-1', title: 'Positions of Patient in Bed', type: 'text', duration: 10 },
        { id: 'lesson-27-2', title: 'Observation of Patient’s Conditions', type: 'text', duration: 10 },
        { id: 'lesson-27-3', title: 'Physical Examination Techniques', type: 'text', duration: 15 },
        { id: 'lesson-27-4', title: 'Articles used for Physical Examination', type: 'text', duration: 10 },
        { id: 'lesson-27-5', title: 'Guidelines for Physical Examination', type: 'text', duration: 15 },
        { id: 'lesson-27-6', title: 'Process of Physical Examination', type: 'text', duration: 15 },
        { id: 'lesson-27-7', title: 'Observation and Collection of Specimen', type: 'text', duration: 10 },
        { id: 'lesson-27-8', title: 'Fluid Intake and Output', type: 'text', duration: 10 },
        { id: 'lesson-27-9', title: 'Temperature', type: 'text', duration: 10 },
        { id: 'lesson-27-10', title: 'Clinical Thermometer and its Care', type: 'text', duration: 10 },
        { id: 'lesson-27-11', title: 'Fever and its Types', type: 'text', duration: 10 },
        { id: 'lesson-27-12', title: 'Nursing Management of Fever', type: 'text', duration: 15 },
        { id: 'lesson-27-13', title: 'Rigor', type: 'text', duration: 10 },
        { id: 'lesson-27-14', title: 'Brand’s Bath and Ice Cradle', type: 'text', duration: 10 },
        { id: 'lesson-27-15', title: 'Pulse', type: 'text', duration: 10 },
        { id: 'lesson-27-16', title: 'Respiration', type: 'text', duration: 10 },
        { id: 'lesson-27-17', title: 'Recording of TPR', type: 'text', duration: 10 },
        { id: 'lesson-27-18', title: 'Blood Pressure', type: 'text', duration: 10 },
    ]
  },
  {
    id: 'module-28',
    title: 'Nutrition and Dietetics (Vol. 2)',
    description: 'Learn about the principles of nutrition and dietetics.',
    lessons: [
        { id: 'lesson-28-1', title: 'Calories and BMR', type: 'text', duration: 15 },
        { id: 'lesson-28-2', title: 'Caloric Requirements', type: 'text', duration: 15 },
        { id: 'lesson-28-3', title: 'Hospital Diets', type: 'text', duration: 15 },
        { id: 'lesson-28-4', title: 'Therapeutic Diet', type: 'text', duration: 15 },
        { id: 'lesson-28-5', title: 'Nutritional Diseases', type: 'text', duration: 15 },
    ]
  },
  {
    id: 'module-29',
    title: 'Equipment Management (Vol. 2)',
    description: 'Learn about the management of hospital equipment.',
    lessons: [
        { id: 'lesson-29-1', title: 'Introduction to Equipment Management', type: 'text', duration: 15 },
        { id: 'lesson-29-2', title: 'Pulse Oximeter', type: 'text', duration: 15 },
        { id: 'lesson-29-3', title: 'Nebulizer', type: 'text', duration: 15 },
        { id: 'lesson-29-4', title: 'Glucometer', type: 'text', duration: 15 },
    ]
  }
];

// Mock data for user progress
export const userProgress: UserProgress = {
  completion: {
    'lesson-1-1': true,
    'lesson-1-2': false,
    'lesson-1-3': true,
    'lesson-5-1': true,
    'lesson-5-2': true,
    'lesson-5-3': true,
    'lesson-5-4': false,
  },
  quizScores: {
    'lesson-1-1': 80,
    'lesson-1-3': 60,
    'lesson-5-1': 90,
  },
};
