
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
  objectives: {
    easy: string[];
    moderate: string[];
    difficult: string[];
  }
};

export type Lesson = {
  id: string;
  title: string;
  type: 'video' | 'text';
  duration: number; // in minutes
  difficulty: 'Easy' | 'Moderate' | 'Difficult';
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
      { id: 'lesson-1-1', title: 'Anatomical Terms and Planes', type: 'text', duration: 15, difficulty: 'Easy' },
      { id: 'lesson-1-2', title: 'The Cell', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-1-3', title: 'The Tissues of the Body', type: 'text', duration: 20, difficulty: 'Moderate' },
    ],
    objectives: {
      easy: [
        "By the end of this module, learners will be able to define Anatomy and Physiology.",
        "By the end of this module, learners will be able to list the four main types of tissues in the body.",
        "By the end of this module, learners will be able to identify the basic components of a human cell (e.g., nucleus, mitochondria)."
      ],
      moderate: [
        "By the end of this module, learners will be able to correctly use basic anatomical terms (e.g., superior, inferior, anterior, posterior) to describe the location of body parts.",
        "By the end of this module, learners will be able to differentiate between the structures and primary functions of epithelial, connective, muscular, and nervous tissues.",
        "By the end of this module, learners will be able to explain the significance of the anatomical planes (saggital, coronal, transverse) in medical imaging and description."
      ],
      difficult: [
        "By the end of this module, learners will be able to analyze a simple clinical scenario and apply the correct anatomical terminology to describe a patient's injury location with 100% accuracy. (Mnemonic: 'Saggital Slices from Side-to-Side')",
        "By the end of this module, learners will be able to evaluate the physiological consequences of a specific cellular organelle malfunctioning (e.g., mitochondrial failure leading to decreased ATP production).",
        "By the end of this module, learners will be able to create a simple diagram illustrating the relationship between cells, tissues, and organs within a specific body system. (Pronunciation: Physiology [fiz-ee-OL-uh-jee], Anatomy [uh-NAT-uh-mee])"
      ]
    }
  },
  {
    id: 'module-2',
    title: 'Skeletal System',
    description: 'Learn about the bones that support the body.',
    lessons: [
        { id: 'lesson-2-1', title: 'Introduction to Skeletal System', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-2-2', title: 'The Skull', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-2-3', title: 'The Thorax', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-2-4', title: 'The Vertebral Column', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-2-5', title: 'The Pelvic Girdle', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-2-6', title: 'The Upper Limb', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-2-7', title: 'The Lower Limb', type: 'text', duration: 15, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the five main functions of the skeletal system.",
            "By the end of this module, learners will be able to identify the major bones of the skull (e.g., frontal, parietal, occipital, temporal).",
            "By the end of this module, learners will be able to name the three parts of the sternum."
        ],
        moderate: [
            "By the end of this module, learners will be able to classify the 206 bones of the adult skeleton into axial and appendicular divisions with 90% accuracy.",
            "By the end of this module, learners will be able to describe the structure of a typical long bone, including the diaphysis, epiphysis, and periosteum.",
            "By the end of this module, learners will be able to differentiate between the cervical, thoracic, and lumbar vertebrae based on their distinguishing features."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze a case of a fracture and predict potential complications based on the specific bone and location of the break. (Mnemonic: 'Some Lovers Try Positions That They Can't Handle' for carpal bones).",
            "By the end of this module, learners will be able to evaluate the biomechanical impact of a pelvic girdle injury on a patient's gait and posture.",
            "By the end of this module, learners will be able to formulate a basic care advisory for a patient with a rib fracture, focusing on pain management and breathing exercises. (Pronunciation: Scaphoid [SKAF-oid], Xiphoid [ZI-foid])"
        ]
    }
  },
  {
    id: 'module-3',
    title: 'Arthrology (Joints)',
    description: 'Explore the joints and their movements.',
    lessons: [
        { id: 'lesson-3-1', title: 'Types, Characteristics, Varieties and Movements', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-3-2', title: 'Sternoclavicular and Acromioclavicular Joints', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-3-3', title: 'Shoulder Joint and Elbow Joint', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-3-4', title: 'Radioulnar Joint and Wrist Joint', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-3-5', title: 'Hip Joint and Knee Joint', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-3-6', title: 'Tibiofibular and Ankle Joint', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-3-7', title: 'Joints of Hand and Foot', type: 'text', duration: 10, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the three main types of joints: fibrous, cartilaginous, and synovial.",
            "By the end of this module, learners will be able to define common joint movements such as flexion, extension, abduction, and adduction.",
            "By the end of this module, learners will be able to identify the shoulder and hip as examples of ball-and-socket joints."
        ],
        moderate: [
            "By the end of this module, learners will be able to compare and contrast the structure and mobility of the shoulder joint and the hip joint.",
            "By the end of this module, learners will be able to demonstrate the primary movements possible at the knee and elbow joints.",
            "By the end of this module, learners will be able to explain the role of ligaments and cartilage in maintaining joint stability and function."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the mechanism of a common joint injury, such as an ankle sprain, and identify the primary ligaments affected.",
            "By the end of this module, learners will be able to evaluate the impact of degenerative joint disease (osteoarthritis) on a synovial joint's structure and function.",
            "By the end of this module, learners will be able to construct a basic exercise plan to improve the range of motion for a patient recovering from a wrist fracture. (Pronunciation: Arthrology [ahr-THROL-uh-jee], Synovial [si-NO-vee-uhl])"
        ]
    }
  },
  {
    id: 'module-4',
    title: 'Myology',
    description: 'Learn about the muscular system.',
    lessons: [
        { id: 'lesson-4-1', title: 'Types and Properties', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-4-2', title: 'Muscles of Head, Neck and Face', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-4-3', title: 'Muscles of Chest', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-4-4', title: 'Muscles of Abdomen', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-4-5', title: 'Muscles of the Back', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-4-6', title: 'Muscles of Upper Limb', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-4-7', title: 'Muscles of Lower Limb', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-4-8', title: 'Anatomical Spaces', type: 'text', duration: 10, difficulty: 'Difficult' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the three types of muscle tissue: skeletal, smooth, and cardiac.",
            "By the end of this module, learners will be able to define the properties of muscle tissue: contractility, excitability, extensibility, and elasticity.",
            "By the end of this module, learners will be able to identify the primary muscle responsible for breathing (the diaphragm)."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the function of major muscle groups, such as the quadriceps femoris and the biceps brachii.",
            "By the end of this module, learners will be able to differentiate between the voluntary control of skeletal muscle and the involuntary control of smooth and cardiac muscle.",
            "By the end of this module, learners will be able to demonstrate the action of key facial muscles involved in common expressions (e.g., smiling, frowning)."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze a patient's movement impairment and deduce which major muscle or muscle group may be injured.",
            "By the end of this module, learners will be able to create a simple diagram showing an antagonistic muscle pair (e.g., biceps and triceps) and explain their coordinated action during movement.",
            "By the end of this module, learners will be able to evaluate the clinical significance of an abdominal muscle strain and advise a patient on initial self-care measures. (Pronunciation: Myology [mahy-OL-uh-jee], Sartorius [sahr-TOR-ee-uhs])"
        ]
    }
  },
  {
    id: 'module-5',
    title: 'Circulatory System',
    description: 'Understand the heart, blood, and vessels.',
    lessons: [
      { id: 'lesson-5-1', title: 'Structure and Function of Heart', type: 'text', duration: 20, difficulty: 'Easy' },
      { id: 'lesson-5-2', title: 'Cardiac Cycle', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-5-3', title: 'Arteries and Veins', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-5-4', title: 'Major Vessels', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-5-5', title: 'Vessels of Extremities', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-5-6', title: 'Circulation of Blood', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-5-7', title: 'Blood Pressure and Pulse', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-5-8', title: 'Pressure Points', type: 'text', duration: 10, difficulty: 'Applying' },
      { id: 'lesson-5-9', title: 'Blood Cells', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-5-10', title: 'Clotting Factors', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-5-11', title: 'Blood Groups', type: 'text', duration: 10, difficulty: 'Moderate' },
    ],
    objectives: {
      easy: [
        "By the end of this module, learners will be able to label the four chambers of the heart on a diagram.",
        "By the end of this module, learners will be able to list the three main types of blood cells (red blood cells, white blood cells, platelets).",
        "By the end of this module, learners will be able to define blood pressure and pulse."
      ],
      moderate: [
        "By the end of this module, learners will be able to trace the path of blood through the pulmonary and systemic circuits with 95% accuracy.",
        "By the end of this module, learners will be able to explain the sequence of events in the cardiac cycle, including systole and diastole.",
        "By the end of this module, learners will be able to demonstrate the correct procedure for locating and palpating major pressure points (e.g., brachial, femoral)."
      ],
      difficult: [
        "By the end of this module, learners will be able to analyze the implications of an ABO or Rh blood group mismatch in a blood transfusion scenario.",
        "By the end of this module, learners will be able to evaluate a patient's vital signs (BP and pulse) and determine if they fall within normal limits for their age group.",
        "By the end of this module, learners will be able to synthesize information about the clotting cascade to explain how a deficiency in Vitamin K could lead to a bleeding disorder. (Mnemonic for clotting factors: 'Foolish People Try Climbing Long Slopes After Christmas, Some People Have Fallen')"
      ]
    }
  },
  {
    id: 'module-6',
    title: 'Lymphatic System',
    description: 'Learn about the lymphatic system, lymph nodes, and spleen.',
    lessons: [
      { id: 'lesson-6-1', title: 'Lymphatic System', type: 'text', duration: 15, difficulty: 'Easy' },
      { id: 'lesson-6-2', title: 'Spleen', type: 'text', duration: 10, difficulty: 'Moderate' },
    ],
    objectives: {
      easy: [
        "By the end of this module, learners will be able to state the three main components of the lymphatic system (lymph, lymphatic vessels, lymphatic organs).",
        "By the end of this module, learners will be able to identify the spleen as the largest lymphatic organ.",
        "By the end of this module, learners will be able to list two primary functions of lymph nodes."
      ],
      moderate: [
        "By the end of this module, learners will be able to describe the process of lymph formation and its circulation through the body.",
        "By the end of this module, learners will be able to explain the role of the spleen in filtering blood and initiating immune responses.",
        "By the end of this module, learners will be able to compare the functions of the thoracic duct and the right lymphatic duct."
      ],
      difficult: [
        "By the end of this module, learners will be able to analyze the clinical implications of a swollen lymph node in a specific region (e.g., cervical) and suggest potential underlying causes.",
        "By the end of this module, learners will be able to evaluate the consequences of a splenectomy on a patient's immune function and formulate key patient education points regarding infection risk.",
        "By the end of this module, learners will be able to construct a diagram tracing the path of lymph from the interstitial fluid in the lower limb back to the bloodstream. (Pronunciation: Lymphatic [lim-FAT-ik])"
      ]
    }
  },
    {
    id: 'module-7',
    title: 'Alimentary System',
    description: 'Explore the digestive system and its functions.',
    lessons: [
      { id: 'lesson-7-1', title: 'Mouth, Pharynx and Oesophagus', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-7-2', title: 'Stomach', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-7-3', title: 'Small Intestine', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-7-4', title: 'Large Intestine', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-7-5', title: 'Salivary Glands and Gall Bladder', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-7-6', title: 'Liver', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-7-7', title: 'Pancreas', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-7-8', title: 'Digestion of Food', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-7-9', title: 'Metabolism and Absorption of Carbohydrate', type: 'text', duration: 15, difficulty: 'Difficult' },
      { id: 'lesson-7-10', title: 'Metabolism and Absorption of Proteins', type: 'text', duration: 15, difficulty: 'Difficult' },
      { id: 'lesson-7-11', title: 'Metabolism and Absorption of Fats', type: 'text', duration: 15, difficulty: 'Difficult' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the primary organs of the alimentary canal in sequential order.",
            "By the end of this module, learners will be able to identify the primary function of the stomach as the initial site for protein digestion.",
            "By the end of this module, learners will be able to name the three main macronutrients that are digested: carbohydrates, proteins, and fats."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the roles of the liver, gallbladder, and pancreas in the digestive process.",
            "By the end of this module, learners will be able to explain how the structure of the small intestine (villi and microvilli) is adapted for maximal nutrient absorption.",
            "By the end of this module, learners will be able to differentiate between mechanical digestion (e.g., chewing) and chemical digestion (e.g., enzymatic action)."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the journey of a carbohydrate molecule from ingestion to its absorption as glucose into the bloodstream.",
            "By the end of this module, learners will be able to evaluate the impact of gall bladder removal on fat digestion and suggest appropriate dietary modifications for the patient.",
            "By the end of this module, learners will be able to construct a flowchart illustrating the hormonal and enzymatic regulation of digestion in response to a meal. (Pronunciation: Oesophagus [ih-SOF-uh-guhs], Chyme [kahym])"
        ]
    }
  },
  {
    id: 'module-8',
    title: 'Respiratory System',
    description: 'Understand the process of breathing and the respiratory organs.',
    lessons: [
      { id: 'lesson-8-1', title: 'Respiratory Passage', type: 'text', duration: 15, difficulty: 'Easy' },
      { id: 'lesson-8-2', title: 'Lungs', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-8-3', title: 'Pleura', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-8-4', title: 'Physiology of Respiration', type: 'text', duration: 20, difficulty: 'Difficult' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to label the main structures of the respiratory system, including the pharynx, larynx, trachea, bronchi, and lungs.",
            "By the end of this module, learners will be able to define 'inspiration' and 'expiration'.",
            "By the end of this module, learners will be able to identify the alveoli as the primary site of gas exchange in the lungs."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the mechanics of breathing, including the roles of the diaphragm and intercostal muscles.",
            "By the end of this module, learners will be able to explain the process of gas exchange (oxygen and carbon dioxide) that occurs across the alveolar-capillary membrane.",
            "By the end of this module, learners will be able to differentiate between external respiration and internal respiration."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze how a condition like asthma affects the airways and leads to difficulty in breathing.",
            "By the end of this module, learners will be able to evaluate the importance of the pleural fluid and negative pressure in the pleural cavity for normal lung expansion.",
            "By the end of this module, learners will be able to formulate a simple explanation for a patient on how smoking damages the respiratory system over time. (Pronunciation: Alveoli [al-VEE-uh-lahy], Pleura [PLOOR-uh])"
        ]
    }
  },
  {
    id: 'module-9',
    title: 'Endocrine Glands and Physiology',
    description: 'Learn about the endocrine glands and their hormones.',
    lessons: [
      { id: 'lesson-9-1', title: 'Pituitary Glands', type: 'text', duration: 20, difficulty: 'Moderate' },
      { id: 'lesson-9-2', title: 'Thyroid Gland', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-9-3', title: 'Parathyroid Glands', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-9-4', title: 'Adrenal Glands', type: 'text', duration: 20, difficulty: 'Difficult' },
      { id: 'lesson-9-5', title: 'Pancreas', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-9-6', title: 'Gonads', type: 'text', duration: 20, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to identify the major endocrine glands, including the pituitary, thyroid, adrenal, and pancreas.",
            "By the end of this module, learners will be able to define 'hormone' as a chemical messenger.",
            "By the end of this module, learners will be able to name insulin as the hormone that regulates blood sugar."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the primary function of at least one hormone from the pituitary, thyroid, and adrenal glands.",
            "By the end of this module, learners will be able to explain the concept of a negative feedback loop using the thyroid hormone regulation as an example.",
            "By the end of this module, learners will be able to differentiate between the endocrine and exocrine functions of the pancreas."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the symptoms of hypothyroidism (e.g., fatigue, weight gain) and link them to the physiological role of thyroid hormones.",
            "By the end of this module, learners will be able to evaluate the 'fight or flight' response by explaining the coordinated roles of adrenaline and cortisol from the adrenal glands.",
            "By the end of this module, learners will be able to create a concept map illustrating how the pituitary gland acts as a 'master gland' to regulate other endocrine organs. (Pronunciation: Pituitary [pi-TOO-i-ter-ee], Adrenal [uh-DREE-nl])"
        ]
    }
  },
  {
    id: 'module-10',
    title: 'Urinary System',
    description: 'Understand the kidneys, bladder, and urinary functions.',
    lessons: [
      { id: 'lesson-10-1', title: 'Kidneys', type: 'text', duration: 15, difficulty: 'Easy' },
      { id: 'lesson-10-2', title: 'Ureter and Urinary Bladder', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-10-3', title: 'Renal Functions', type: 'text', duration: 20, difficulty: 'Difficult' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to label the primary organs of the urinary system: kidneys, ureters, bladder, and urethra.",
            "By the end of this module, learners will be able to state the main function of the kidneys as filtering waste from the blood.",
            "By the end of this module, learners will be able to identify the nephron as the functional unit of the kidney."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the three main processes of urine formation: filtration, reabsorption, and secretion.",
            "By the end of this module, learners will be able to trace the path of urine from its formation in the kidney to its excretion from the body.",
            "By the end of this module, learners will be able to explain the role of the urinary bladder in storing urine."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze how common diuretics affect kidney function to increase urine output.",
            "By the end of this module, learners will be able to evaluate the consequences of renal failure on the body's fluid and electrolyte balance.",
            "By the end of this module, learners will be able to construct a patient education plan for preventing urinary tract infections (UTIs). (Pronunciation: Ureter [YOOR-i-ter], Nephron [NEF-ron])"
        ]
    }
  },
  {
    id: 'module-11',
    title: 'Nervous System',
    description: 'Explore the brain, spinal cord, and nerves.',
    lessons: [
      { id: 'lesson-11-1', title: 'Introduction to Nervous System and Meninges', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-11-2', title: 'Brain', type: 'text', duration: 20, difficulty: 'Moderate' },
      { id: 'lesson-11-3', title: 'Spinal Cord', type: 'text', duration: 20, difficulty: 'Moderate' },
      { id: 'lesson-11-4', title: 'Cranial Nerves', type: 'text', duration: 15, difficulty: 'Difficult' },
      { id: 'lesson-11-5', title: 'Spinal Nerves and Plexus', type: 'text', duration: 15, difficulty: 'Difficult' },
      { id: 'lesson-11-6', title: 'Cerebrospinal Fluid', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-11-7', title: 'Autonomic Nervous System', type: 'text', duration: 20, difficulty: 'Difficult' },
      { id: 'lesson-11-8', title: 'Sensory and Motor Pathways', type: 'text', duration: 10, difficulty: 'Difficult' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to differentiate between the Central Nervous System (CNS) and the Peripheral Nervous System (PNS).",
            "By the end of this module, learners will be able to list the three protective layers of the brain and spinal cord (meninges).",
            "By the end of this module, learners will be able to identify the major parts of the brain: cerebrum, cerebellum, and brainstem."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the function of a simple reflex arc involving the spinal cord.",
            "By the end of this module, learners will be able to compare the functions of the sympathetic ('fight or flight') and parasympathetic ('rest and digest') divisions of the autonomic nervous system.",
            "By the end of this module, learners will be able to explain the role of cerebrospinal fluid (CSF) in protecting the CNS."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the potential effects of an injury to a specific cranial nerve (e.g., the facial nerve) on a patient's function.",
            "By the end of this module, learners will be able to evaluate the difference between a sensory pathway and a motor pathway by tracing the flow of a nerve impulse for each.",
            "By the end of this module, learners will be able to synthesize knowledge of the autonomic nervous system to predict the physiological responses to a stressful event. (Mnemonic for Cranial Nerves: 'On Old Olympus' Towering Top, A Finn And German Viewed Some Hops')"
        ]
    }
  },
  {
    id: 'module-12',
    title: 'Organs of Special Senses',
    description: 'Learn about the eye, ear, nose, tongue, and skin.',
    lessons: [
      { id: 'lesson-12-1', title: 'Eye', type: 'text', duration: 20, difficulty: 'Moderate' },
      { id: 'lesson-12-2', title: 'Ear', type: 'text', duration: 20, difficulty: 'Moderate' },
      { id: 'lesson-12-3', title: 'Nose', type: 'text', duration: 15, difficulty: 'Easy' },
      { id: 'lesson-12-4', title: 'Tongue', type: 'text', duration: 15, difficulty: 'Easy' },
      { id: 'lesson-12-5', title: 'Skin', type: 'text', duration: 15, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the five special senses.",
            "By the end of this module, learners will be able to identify the retina as the light-sensitive layer of the eye.",
            "By the end of this module, learners will be able to name the three main parts of the ear: outer, middle, and inner."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the pathway of sound from the outer ear to the cochlea.",
            "By the end of this module, learners will be able to explain how the nose and tongue work together to create the perception of flavor.",
            "By the end of this module, learners will be able to differentiate between the functions of rods and cones in the retina."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the mechanism of balance, explaining the role of the semicircular canals and vestibule.",
            "By the end of this module, learners will be able to evaluate the impact of a damaged tympanic membrane (eardrum) on hearing.",
            "By the end of this module, learners will be able to construct a simple diagram showing how light is focused by the cornea and lens to form an image on the retina. (Pronunciation: Cochlea [KOK-lee-uh], Papillae [puh-PIL-ee])"
        ]
    }
  },
  {
    id: 'module-13',
    title: 'Reproductive System',
    description: 'Understand the male and female reproductive systems.',
    lessons: [
      { id: 'lesson-13-1', title: 'Male Reproductive System', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-13-2', title: 'Female Reproductive System', type: 'text', duration: 10, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to identify the primary reproductive organs in both males (testes) and females (ovaries).",
            "By the end of this module, learners will be able to define the terms 'spermatozoa' and 'ovum'.",
            "By the end of this module, learners will be able to list the main hormones associated with each reproductive system (testosterone for males, estrogen and progesterone for females)."
        ],
        moderate: [
            "By the end of this module, learners will be able to trace the path of sperm from the testes to the point of ejaculation.",
            "By the end of this module, learners will be able to describe the key events of the female menstrual cycle, including menstruation, ovulation, and the post-ovulatory phase.",
            "By the end of this module, learners will be able to explain the role of the uterus and fallopian tubes in fertilization and pregnancy."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the hormonal feedback loops that regulate the male and female reproductive cycles.",
            "By the end of this module, learners will be able to evaluate how a blockage in the vas deferens (as in a vasectomy) prevents fertilization.",
            "By the end of this module, learners will be able to construct a timeline showing the interplay of FSH, LH, estrogen, and progesterone during a 28-day menstrual cycle."
        ]
    }
  },
  {
    id: 'module-14',
    title: 'Elementary Pathology and Microbiology',
    description: 'An introduction to microbiology and pathology.',
    lessons: [
      { id: 'lesson-14-1', title: 'Introduction, Aim and Scope of Microbiology', type: 'text', duration: 10, difficulty: 'Easy' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to define microbiology as the biological study of micro-organisms.",
            "By the end of this module, learners will be able to name Louis Pasteur and Robert Koch as two foundational figures in microbiology.",
            "By the end of this module, learners will be able to define Zoonosis as a disease transmissible from animals to humans."
        ],
        moderate: [
            "By the end of this module, learners will be able to explain the significance of the invention of the microscope for the field of microbiology.",
            "By the end of this module, learners will be able to describe how microbiology aids in the diagnosis, treatment, and control of infectious diseases.",
            "By the end of this module, learners will be able to differentiate between the roles of microbiology for a patient versus a healthy individual."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the historical impact of Pasteur's work on sterilization and vaccine development.",
            "By the end of this module, learners will be able to evaluate the importance of Robert Koch's methods for isolating pure strains of bacteria.",
            "By the end of this module, learners will be able to construct an argument for why medical microbiology is crucial for community health, citing specific examples. (Pronunciation: Leewenhoek [LEY-vuhn-hook])"
        ]
    }
  },
  {
    id: 'module-15',
    title: 'Characteristics of Bacteria, Virus and Fungus',
    description: 'Learn about different types of microorganisms.',
    lessons: [
      { id: 'lesson-15-1', title: 'Characteristics of Bacteria', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-15-2', title: 'Virus and Fungus', type: 'text', duration: 10, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the five main categories of micro-organisms mentioned (Protozoa, Rickettsia, Bacteria, Virus, Fungi).",
            "By the end of this module, learners will be able to identify the basic shapes of bacteria (e.g., cocci, bacilli).",
            "By the end of this module, learners will be able to define a virus as an obligate intracellular parasite."
        ],
        moderate: [
            "By the end of this module, learners will be able to compare and contrast the key characteristics of bacteria and viruses, including their structure and method of reproduction.",
            "By the end of this module, learners will be able to explain the function of bacterial spores and why they are resistant to extreme conditions.",
            "By the end of this module, learners will be able to describe how fungi obtain nutrition as heterotrophs."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the clinical implications of Gram-positive versus Gram-negative bacterial classifications in the context of antibiotic selection.",
            "By the end of this module, learners will be able to evaluate why antibiotics are ineffective against viral infections based on their fundamental biological differences.",
            "By the end of this module, learners will be able to formulate an explanation for why fungi can grow in a wide range of environments, debunking common misconceptions about temperature and light. (Mnemonic for bacterial shapes: 'Spheres, Rods, and Spirals' for Cocci, Bacilli, Spirilla)"
        ]
    }
  },
  {
    id: 'module-16',
    title: 'Source of Infection',
    description: 'Understand the sources of infection.',
    lessons: [
      { id: 'lesson-16-1', title: 'Source of Infection', type: 'text', duration: 15, difficulty: 'Easy' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to define 'source of infection' and 'reservoir of infection'.",
            "By the end of this module, learners will be able to list the three main reservoirs of infection: human, animal, and non-living substances.",
            "By the end of this module, learners will be able to define 'fomites' as inanimate objects capable of transmitting disease."
        ],
        moderate: [
            "By the end of this module, learners will be able to differentiate between a 'case' and a 'carrier' in the context of human reservoirs.",
            "By the end of this module, learners will be able to explain how soil, water, and food can act as non-living reservoirs for pathogenic organisms.",
            "By the end of this module, learners will be able to describe the concept of a 'zoonosis' with a relevant example like rabies."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze a given disease scenario and identify the most likely source and reservoir of the infection.",
            "By the end of this module, learners will be able to evaluate the differences between an incubatory, healthy, and convalescent carrier and their respective risks for disease transmission.",
            "By the end of this module, learners will be able to create a public health message explaining how contaminated fomites in a hospital setting can lead to the spread of infection."
        ]
    }
  },
  {
    id: 'module-17',
    title: 'Mode of Spread',
    description: 'Learn how infections spread.',
    lessons: [
      { id: 'lesson-17-1', title: 'Mode of Spread', type: 'text', duration: 15, difficulty: 'Easy' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the two primary modes of transmission: direct and indirect.",
            "By the end of this module, learners will be able to define 'droplet infection' as a form of direct transmission.",
            "By the end of this module, learners will be able to identify a mosquito as a 'vector' in disease transmission."
        ],
        moderate: [
            "By the end of this module, learners will be able to differentiate between direct transmission (e.g., direct contact) and indirect transmission (e.g., vehicle-borne).",
            "By the end of this module, learners will be able to explain the difference between droplet nuclei and dust as mechanisms for airborne transmission.",
            "By the end of this module, learners will be able to describe the faeco-oral route of transmission and name one disease spread this way."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the chain of infection for a disease like influenza and identify the mode of spread at each step.",
            "By the end of this module, learners will be able to evaluate the most effective intervention strategies for breaking the chain of transmission for a vector-borne disease versus a fomite-borne disease.",
            "By the end of this module, learners will be able to construct a patient education pamphlet explaining how to prevent the spread of gastrointestinal infections through proper hand hygiene and food safety."
        ]
    }
  },
  {
    id: 'module-18',
    title: 'Destruction of Bacteria',
    description: 'Learn about methods of disinfection and sterilization.',
    lessons: [
      { id: 'lesson-18-1', title: 'Destruction of Bacteria', type: 'text', duration: 15, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to define sterilization, disinfection, and antisepsis.",
            "By the end of this module, learners will be able to differentiate between bacteriostatic and bactericidal agents.",
            "By the end of this module, learners will be able to list the three risk categories for medical items: low, intermediate, and high."
        ],
        moderate: [
            "By the end of this module, learners will be able to compare and contrast thermal disinfection methods (e.g., boiling) and chemical disinfection methods.",
            "By the end of this module, learners will be able to explain the principle of steam sterilization (autoclaving) and its required parameters (temperature, time, pressure).",
            "By the end of this module, learners will be able to select the appropriate level of decontamination (cleaning, disinfection, or sterilization) for a given medical instrument based on its infection risk.",
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze why thorough cleaning must always precede high-level disinfection or sterilization with 100% accuracy.",
            "By the end of this module, learners will be able to troubleshoot a scenario where a chemical disinfectant fails to work effectively, considering factors like concentration, contact time, and organic matter.",
            "By the end of this module, learners will be able to design a protocol for the safe handling and processing of high-risk surgical instruments from point-of-use to sterile storage."
        ]
    }
  },
  {
    id: 'module-19',
    title: 'Control of Infection',
    description: 'Understand how to control infections.',
    lessons: [
      { id: 'lesson-19-1', title: 'Control of Infection', type: 'text', duration: 10, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the three main points in the chain of infection that can be targeted for control: reservoir, transmission, and host.",
            "By the end of this module, learners will be able to define 'isolation' and 'quarantine'.",
            "By the end of this module, learners will be able to identify hand washing as the most important measure for preventing cross-infection in a hospital."
        ],
        moderate: [
            "By the end of this module, learners will be able to compare and contrast measures for controlling the source of infection (e.g., treatment) with measures for blocking transmission (e.g., water sanitation).",
            "By the end of this module, learners will be able to explain how immunization and chemoprophylaxis work to protect a susceptible host.",
            "By the end of this module, learners will be able to describe at least three key practices for preventing cross-infection in a hospital ward."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze a public health scenario (e.g., a water-borne disease outbreak) and propose a multi-pronged control strategy targeting the reservoir, transmission, and host.",
            "By the end of this module, learners will be able to evaluate the ethical and practical differences between isolating a sick patient and quarantining a healthy but exposed individual.",
            "By the end of this module, learners will be able to design a checklist for a hospital ward to ensure daily compliance with infection control principles."
        ]
    }
  },
  {
    id: 'module-20',
    title: 'Common Medical and Surgical Conditions',
    description: 'Learn about inflammation, wounds, fractures, and more.',
    lessons: [
        { id: 'lesson-20-1', title: 'Inflammation, Healing And Repair', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-20-2', title: 'Infection', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-20-3', title: 'Wounds, Ulcers, Blisters and Boils', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-20-4', title: 'Fractures', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-20-5', title: 'Burns and Scalds', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-20-6', title: 'Gangrene and Haemorrhage', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-20-7', title: 'Urine', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-20-8', title: 'Faeces', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-20-9', title: 'Sputum and Vomit', type: 'text', duration: 15, difficulty: 'Easy' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the five cardinal signs of inflammation. (Mnemonic: PRISH - Pain, Redness, Immobility, Swelling, Heat)",
            "By the end of this module, learners will be able to define the difference between a simple (closed) and compound (open) fracture.",
            "By the end of this module, learners will be able to identify the 'Rule of Nines' as a method for assessing the percentage of body surface area affected by burns."
        ],
        moderate: [
            "By the end of this module, learners will be able to differentiate between healing by primary intention and healing by secondary intention.",
            "By the end of this module, learners will be able to apply first aid principles to control external haemorrhage using direct pressure.",
            "By the end of this module, learners will be able to interpret the color of a patient's vomitus (e.g., 'coffee ground') to infer the potential source of bleeding."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the pathophysiology of gas gangrene and explain why it is a medical emergency.",
            "By the end of this module, learners will be able to evaluate a patient's diet and recommend specific modifications (high protein, Vitamin C) to promote wound healing.",
            "By the end of this module, learners will be able to formulate a basic care plan for a patient with a boil, including hygiene, compress application, and when to seek medical drainage. (Pronunciation: Haemorrhage [HEM-er-ij], Gangrene [GANG-green])"
        ]
    }
  },
  {
    id: 'module-21',
    title: 'Hygiene and Sanitation (Vol. 2)',
    description: 'Learn about hygiene, sanitation, and their importance in health.',
    lessons: [
      { id: 'lesson-21-1', title: 'Hygiene and Sanitation', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-21-2', title: 'Personal Hygiene', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-21-3', title: 'Skin Disease and their Prevention', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-21-4', title: 'Water', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-21-5', title: 'Water Purification', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-21-6', title: 'Water Sterilization', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-21-7', title: 'Individual Water Sterilizing Outfit', type: 'text', duration: 15, difficulty: 'Difficult' },
      { id: 'lesson-21-8', title: 'Water Storage Devices', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-21-9', title: 'Water Point', type: 'text', duration: 10, difficulty: 'Difficult' },
      { id: 'lesson-21-10', title: 'Water Borne Disease', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-21-11', title: 'Water Supply', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-21-12', title: 'Spray Techniques', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-21-13', title: 'Various Insecticides Dosage and Usage', type: 'text', duration: 20, difficulty: 'Difficult' },
      { id: 'lesson-21-14', title: 'Disposal of Waste Products', type: 'text', duration: 15, difficulty: 'Easy' },
      { id: 'lesson-21-15', title: 'Excreta Disposal: Faeces', type: 'text', duration: 20, difficulty: 'Moderate' },
      { id: 'lesson-21-16', title: 'Disposal of Human Excreta: Urine', type: 'text', duration: 15, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to define hygiene and sanitation.",
            "By the end of this module, learners will be able to list at least five key components of personal hygiene.",
            "By the end of this module, learners will be able to identify boiling as a primary method for household water sterilization."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the process of water purification, including clarification and disinfection.",
            "By the end of this module, learners will be able to differentiate between primary and secondary skin lesions with examples.",
            "By the end of this module, learners will be able to explain the principles of safe excreta disposal in a field environment."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the lifecycle of a common vector like a housefly and devise a multi-step sanitation plan to control its population.",
            "By the end of this module, learners will be able to evaluate the advantages and disadvantages of different water sources (surface vs. ground) in terms of safety and required treatment.",
            "By the end of this module, learners will be able to create a health education poster for a community on preventing water-borne diseases."
        ]
    }
  },
  {
    id: 'module-22',
    title: 'Bio Medical Waste Management (Vol. 2)',
    description: 'Learn about the proper management of bio-medical waste.',
    lessons: [
      { id: 'lesson-22-1', title: 'Definition and Hazards', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-22-2', title: 'Infection Control', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-22-3', title: 'Principles of Waste Management', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-22-4', title: 'Categories of Bio-Medical Waste', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-22-5', title: 'Colour Codes', type: 'text', duration: 10, difficulty: 'Easy' },
      { id: 'lesson-22-6', title: 'Waste Management in Hospital', type: 'text', duration: 15, difficulty: 'Moderate' },
      { id: 'lesson-22-7', title: 'Present Scenario, System and Steps', type: 'text', duration: 10, difficulty: 'Moderate' },
      { id: 'lesson-22-8', title: 'Waste Treatment and Disposal', type: 'text', duration: 15, difficulty: 'Difficult' },
      { id: 'lesson-22-9', title: 'Safety Measures', type: 'text', duration: 10, difficulty: 'Difficult' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to define 'Bio-Medical Waste'.",
            "By the end of this module, learners will be able to identify the colour codes for at least three categories of bio-medical waste (e.g., yellow for pathological, red for infectious, blue for plastics).",
            "By the end of this module, learners will be able to list two health hazards associated with improper hospital waste management."
        ],
        moderate: [
            "By the end of this module, learners will be able to classify different types of hospital waste (e.g., used needles, soiled dressings, expired medicines) into their correct bio-medical waste categories.",
            "By the end of this module, learners will be able to describe the steps for proper segregation of waste at the point of generation within a hospital.",
            "By the end of this module, learners will be able to explain the importance of using Personal Protective Equipment (PPE) when handling bio-medical waste."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the waste stream of a hospital ward and design a workflow for its safe management from segregation to final disposal.",
            "By the end of this module, learners will be able to evaluate the pros and cons of different waste treatment technologies like incineration and autoclaving.",
            "By the end of this module, learners will be able to formulate a safety protocol for managing a spill of infectious liquid waste in a clinical setting."
        ]
    }
  },
  {
    id: 'module-23',
    title: 'First Aid and Bandaging (Vol. 2)',
    description: 'Learn essential first aid and bandaging techniques.',
    lessons: [
        { id: 'lesson-23-1', title: 'Definition of First Aid, Scope and Principles', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-2', title: 'Essentials and Methods of Approach', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-3', title: 'Qualities of First Aider', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-4', title: 'First Field Dressing and Shell Dressing', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-23-5', title: 'Routine Dressing', type: 'text', duration: 20, difficulty: 'Moderate' },
        { id: 'lesson-23-6', title: 'Types of Bandaging', type: 'text', duration: 20, difficulty: 'Moderate' },
        { id: 'lesson-23-7', title: 'Application of Roller Bandages', type: 'text', duration: 25, difficulty: 'Difficult' },
        { id: 'lesson-23-8', title: 'Application of Triangular Bandages', type: 'text', duration: 25, difficulty: 'Difficult' },
        { id: 'lesson-23-9', title: 'Application of Other Bandages', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-10', title: 'Fractures', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-11', title: 'General Signs and Symptoms', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-12', title: 'General Rules for Treatment', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-13', title: 'Individual Fractures and Treatment', type: 'text', duration: 20, difficulty: 'Moderate' },
        { id: 'lesson-23-14', title: 'Padding of Splints', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-15', title: 'Thomas Splint', type: 'text', duration: 20, difficulty: 'Difficult' },
        { id: 'lesson-23-16', title: 'Injuries to Joints', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-17', title: 'Injury to Muscles', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-18', title: 'Sprains and Strains', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-19', title: 'Dislocations', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-20', title: 'Spinal Injury', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-21', title: 'Flail Chest', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-23-22', title: 'Facial Injuries', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-23', title: 'Wounds: Types, First Aid and Treatment', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-24', title: 'Minor Wounds', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-25', title: 'Closed Wounds', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-26', title: 'Penetrating Wounds', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-27', title: 'Gunshot Wounds', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-28', title: 'Blast Injuries', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-23-29', title: 'Snake Bite', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-23-30', title: 'Insect Bite', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-31', title: 'Dog Bite', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-32', title: 'Haemorrhage: Definition and Varieties', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-33', title: 'Arrest of External Haemorrhage', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-23-34', title: 'Arrest of Internal Bleeding', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-23-35', title: 'Arrest of Haemorrhage from Special Places', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-23-36', title: 'Nose Bleeds (Epistaxis)', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-37', title: 'Bleeding from a Tooth Socket', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-38', title: 'Bleeding from the Ear', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-39', title: 'Abdominal Injuries', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-40', title: 'Crush Injury', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-41', title: 'Multiple Injury', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-42', title: 'Artificial Respiration', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-23-43', title: 'Maintaining the Airway', type: 'text', duration: 20, difficulty: 'Moderate' },
        { id: 'lesson-23-44', title: 'Bag and Mask Ventilation', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-45', title: 'LMA and Combitube', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-23-46', title: 'Endotracheal Intubation', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-47', title: 'Asphyxia', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-23-48', title: 'Management of Asphyxia', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-49', title: 'Drowning', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-50', title: 'Choking', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-51', title: 'Suffocation', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-52', title: 'Poisons - Classification and General Rules for the Treatment', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-53', title: 'Corrosive Poisoning', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-54', title: 'Organophosphorus Poisoning', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-23-55', title: 'Barbiturate Poisoning', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-23-56', title: 'Kerosene and Petrol Poisoning', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-57', title: 'Gas Poisoning', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-58', title: 'Food Poisoning', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-59', title: 'Burns and Scalds', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-60', title: 'Degrees of Burn', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-23-61', title: 'Assessment of Burns', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-23-62', title: 'First Aid Management of Burns', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-23-63', title: 'Shock', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-64', title: 'General Measures for Shock', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-65', title: 'Effects of Heat', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-23-66', title: 'Heat Cramps', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-67', title: 'High Altitude Pulmonary Edema', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-68', title: 'Effects of Cold', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-69', title: 'Trench Foot', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-70', title: 'Frostbite', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-23-71', title: 'Hypothermia', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-23-72', title: 'Snow Blindness', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-23-73', title: 'Basic Life Support (BLS)', type: 'text', duration: 20, difficulty: 'Moderate' },
        { id: 'lesson-23-74', title: 'Advanced Cardiac Life Support or Advanced Cardiovascular Life Support', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-23-75', title: 'ATLS- Advanced Trauma Life Support', type: 'text', duration: 10, difficulty: 'Difficult' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the three main principles of first aid.",
            "By the end of this module, learners will be able to demonstrate the correct application of a triangular bandage as a simple sling.",
            "By the end of this module, learners will be able to identify the correct first aid response for a minor burn (cool with running water)."
        ],
        moderate: [
            "By the end of this module, learners will be able to apply direct pressure to control external haemorrhage from a limb with 100% adherence to the procedure.",
            "By the end of this module, learners will be able to differentiate the signs and symptoms of heat exhaustion versus heat stroke.",
            "By the end of this module, learners will be able to correctly perform the initial steps of Basic Life Support (BLS) on a manikin, including checking for response and breathing."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze a multiple-injury scenario and prioritize first aid interventions based on the principles of triage.",
            "By the end of this module, learners will be able to evaluate a patient with suspected spinal injury and demonstrate the correct technique for immobilization and transport.",
            "By the end of this module, learners will be able to synthesize their knowledge to manage a patient with a snake bite, including keeping the victim calm, immobilizing the limb, and arranging urgent transport. (Mnemonic for treating sprains: RICE - Rest, Ice, Compression, Elevation)"
        ]
    }
  },
  {
    id: 'module-24',
    title: 'Disaster Management (Vol. 2)',
    description: 'Learn about disaster management, principles, and response.',
    lessons: [
        { id: 'lesson-24-1', title: 'Introduction, Principle, Outline Plan and Disaster Cycle', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-24-2', title: 'Nuclear, Biological and Chemical Warfare', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-24-3', title: 'Pre Hospital Phase, Hospital Phase and Triage', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-24-4', title: 'Hospital Phase', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-24-5', title: 'Supportive Services and Misc-Respond of Various Organizations', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-24-6', title: 'Disaster Management Protocol', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-24-7', title: 'Effects and their Management, Prevention and Mitigation', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-24-8', title: 'Preparedness and Response', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-24-9', title: 'Present Setup', type: 'text', duration: 10, difficulty: 'Easy' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to define 'disaster' and list the four phases of the disaster cycle (Mitigation, Preparedness, Response, Recovery).",
            "By the end of this module, learners will be able to identify the purpose of triage in a mass casualty incident.",
            "By the end of this module, learners will be able to name one example each of a nuclear, biological, and chemical warfare agent."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the key actions taken during the 'Response' phase of the disaster cycle.",
            "By the end of this module, learners will be able to apply a simple triage system (e.g., START) to categorize casualties in a simulated disaster scenario.",
            "By the end of this module, learners will be able to explain the roles of different organizations (e.g., hospital, government, NGOs) in a coordinated disaster response."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze the specific challenges posed by a chemical agent attack compared to a natural disaster like an earthquake.",
            "By the end of this module, learners will be able to evaluate a hospital's disaster plan and identify key areas for improvement in preparedness.",
            "By the end of this module, learners will be able to formulate an outline for a community disaster preparedness plan, including communication strategies and resource allocation."
        ]
    }
  },
  {
    id: 'module-25',
    title: 'History of Nursing (Vol. 2)',
    description: 'An overview of the history of nursing.',
    lessons: [
        { id: 'lesson-25-1', title: 'History of Nursing', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-25-2', title: 'Florence Nightingale', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-25-3', title: 'Contemporary Developments', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-25-4', title: 'Nursing in India', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-25-5', title: 'Definition, Ethics and Principles of Nursing', type: 'text', duration: 15, difficulty: 'Easy' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to identify Florence Nightingale as the founder of modern nursing.",
            "By the end of this module, learners will be able to list the three-fold fundamental responsibility of a nurse (conserve life, alleviate suffering, promote health).",
            "By the end of this module, learners will be able to define nursing as both an art and a science."
        ],
        moderate: [
            "By the end of this module, learners will be able to explain the impact of the Crimean War on Florence Nightingale's nursing reforms.",
            "By the end of this module, learners will be able to describe the significance of discoveries by Pasteur and Lister on the development of aseptic nursing practices.",
            "By the end of this module, learners will be able to summarize the key principles of nursing ethics, such as patient confidentiality and safety."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze how the establishment of the Indian Nursing Council in 1949 influenced the standardization of nursing education in India.",
            "By the end of this module, learners will be able to evaluate the 'Five Rights' of drug administration and explain their importance in preventing medication errors.",
            "By the end of this module, learners will be able to create an argument for why nursing is considered a profession, citing its code of ethics, specialized knowledge, and service orientation."
        ]
    }
  },
  {
    id: 'module-26',
    title: 'Bed Making (Vol. 2)',
    description: 'Learn the principles and techniques of bed making.',
    lessons: [
        { id: 'lesson-26-1', title: 'Introduction, Aims and Principles', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-26-2', title: 'Materials Required for Bed Making', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-26-3', title: 'Additional Appliances used in Bed Making', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-26-4', title: 'Bed Making - Simple Beds', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-26-5', title: 'Preparation of Articles, Unit and Equipment', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-26-6', title: 'Special Types of Beds', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-26-7', title: 'Moving and Lifting of Patient in and from a Bed', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-26-8', title: 'Moving a Patient to One Side of the Bed', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-26-9', title: 'Moving a Helpless Patient in Bed', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-26-10', title: 'Turning the Patient to One Side', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-26-11', title: 'Transferring a Helpless Patient', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-26-12', title: 'Assisting the Patient to Sit on the Side of the Bed', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-26-13', title: 'Assisting a Patient from Bed to Chair or Wheel Chair', type: 'text', duration: 10, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the common articles required for making a simple occupied bed.",
            "By the end of this module, learners will be able to identify the purpose of a cardiac bed and an amputation bed.",
            "By the end of this module, learners will be able to state the importance of maintaining patient privacy and comfort during bed making."
        ],
        moderate: [
            "By the end of this module, learners will be able to demonstrate the correct procedure for making an unoccupied (closed) bed with mitered corners.",
            "By the end of this module, learners will be able to explain the principles of body mechanics to safely move and lift a patient in bed.",
            "By the end of this module, learners will be able to apply the correct technique for turning a helpless patient to one side with at least one assistant."
        ],
        difficult: [
            "By the end of this module, learners will be able to create a post-operative bed, incorporating features to facilitate patient recovery and prevent complications.",
            "By the end of this module, learners will be able to evaluate a patient's mobility and select the appropriate transfer technique (e.g., from bed to wheelchair) to ensure safety for both patient and provider.",
            "By the end of this module, learners will be able to synthesize their knowledge to make an occupied bed for a patient, ensuring continuous support, safety, and comfort throughout the entire procedure."
        ]
    }
  },
  {
    id: 'module-27',
    title: 'Observation Of Patient’s Conditions (Vol. 2)',
    description: 'Learn how to observe and assess a patient’s condition.',
    lessons: [
        { id: 'lesson-27-1', title: 'Positions of Patient in Bed', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-2', title: 'Observation of Patient’s Conditions', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-3', title: 'Physical Examination Techniques', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-27-4', title: 'Articles used for Physical Examination', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-5', title: 'Guidelines for Physical Examination', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-27-6', title: 'Process of Physical Examination', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-27-7', title: 'Observation and Collection of Specimen', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-27-8', title: 'Fluid Intake and Output', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-9', title: 'Temperature', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-10', title: 'Clinical Thermometer and its Care', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-11', title: 'Fever and its Types', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-27-12', title: 'Nursing Management of Fever', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-27-13', title: 'Rigor', type: 'text', duration: 10, difficulty: 'Moderate' },
        { id: 'lesson-27-14', title: 'Brand’s Bath and Ice Cradle', type: 'text', duration: 10, difficulty: 'Difficult' },
        { id: 'lesson-27-15', title: 'Pulse', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-16', title: 'Respiration', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-17', title: 'Recording of TPR', type: 'text', duration: 10, difficulty: 'Easy' },
        { id: 'lesson-27-18', title: 'Blood Pressure', type: 'text', duration: 10, difficulty: 'Easy' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to list the four primary vital signs (Temperature, Pulse, Respiration, Blood Pressure).",
            "By the end of this module, learners will be able to identify the normal range for an adult's resting pulse rate.",
            "By the end of this module, learners will be able to define 'Fowler's position' and state one reason for its use."
        ],
        moderate: [
            "By the end of this module, learners will be able to demonstrate the correct procedure for measuring a patient's radial pulse for one full minute.",
            "By the end of this module, learners will be able to differentiate between systolic and diastolic blood pressure.",
            "By the end of this module, learners will be able to explain the steps for performing a tepid sponge bath to reduce a patient's fever."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze a set of vital signs and determine if they indicate a potential medical issue such as tachycardia or hypotension.",
            "By the end of this module, learners will be able to evaluate the different characteristics of a patient's pulse (rate, rhythm, volume) and document them accurately.",
            "By the end of this module, learners will be able to formulate a nursing care plan for a patient experiencing dyspnoea (difficulty breathing), including positioning and reassurance. (Pronunciation: Sphygmomanometer [sfig-moh-muh-NOM-i-ter], Dyspnoea [disp-NEE-uh])"
        ]
    }
  },
  {
    id: 'module-28',
    title: 'Nutrition and Dietetics (Vol. 2)',
    description: 'Learn about the principles of nutrition and dietetics.',
    lessons: [
        { id: 'lesson-28-1', title: 'Calories and BMR', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-28-2', title: 'Caloric Requirements', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-28-3', title: 'Hospital Diets', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-28-4', title: 'Therapeutic Diet', type: 'text', duration: 15, difficulty: 'Difficult' },
        { id: 'lesson-28-5', title: 'Nutritional Diseases', type: 'text', duration: 15, difficulty: 'Difficult' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to define Basal Metabolic Rate (BMR) and list two factors that affect it.",
            "By the end of this module, learners will be able to identify the three energy-yielding macronutrients.",
            "By the end of this module, learners will be able to differentiate between a standard hospital diet and a therapeutic diet."
        ],
        moderate: [
            "By the end of this module, learners will be able to describe the differences between Kwashiorkor and Marasmus.",
            "By the end of this module, learners will be able to explain the purpose of a low-sodium diet for a patient with fluid retention.",
            "By the end of this module, learners will be able to calculate the approximate daily caloric requirement for an Indian Reference Man performing moderate activity."
        ],
        difficult: [
            "By the end of this module, learners will be able to analyze a patient's condition (e.g., post-operative) and select the most appropriate hospital diet (e.g., Convalescent diet).",
            "By the end of this module, learners will be able to evaluate a list of symptoms and identify the potential underlying vitamin deficiency (e.g., bleeding gums indicating Vitamin C deficiency).",
            "By the end of this module, learners will be able to formulate a basic meal plan for a patient with diabetes based on the principles of carbohydrate counting. (Mnemonic for fat-soluble vitamins: ADEK)"
        ]
    }
  },
  {
    id: 'module-29',
    title: 'Equipment Management (Vol. 2)',
    description: 'Learn about the management of hospital equipment.',
    lessons: [
        { id: 'lesson-29-1', title: 'Introduction to Equipment Management', type: 'text', duration: 15, difficulty: 'Easy' },
        { id: 'lesson-29-2', title: 'Pulse Oximeter', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-29-3', title: 'Nebulizer', type: 'text', duration: 15, difficulty: 'Moderate' },
        { id: 'lesson-29-4', title: 'Glucometer', type: 'text', duration: 15, difficulty: 'Moderate' },
    ],
    objectives: {
        easy: [
            "By the end of this module, learners will be able to define 'preventive maintenance' and state its primary goal.",
            "By the end of this module, learners will be able to identify the primary function of a pulse oximeter, nebulizer, and glucometer.",
            "By the end of this module, learners will be able to list two safety precautions for using an oxygen concentrator."
        ],
        moderate: [
            "By the end of this module, learners will be able to demonstrate the correct procedure for obtaining a blood glucose reading using a glucometer.",
            "By the end of this module, learners will be able to explain the operational steps for preparing and administering medication via a nebulizer.",
            "By the end of this module, learners will be able to differentiate between the three levels of equipment maintenance (first, second, third)."
        ],
        difficult: [
            "By the end of this module, learners will be able to troubleshoot a common fault with an ECG machine, such as a wandering baseline, and apply the correct remedy.",
            "By the end of this module, learners will be able to evaluate a patient's SpO2 and pulse rate readings from a pulse oximeter and determine if they fall within normal alarm limits.",
            "By the end of this module, learners will be able to create a weekly preventive maintenance checklist for the equipment covered in this module (e.g., cleaning filters, checking batteries)."
        ]
    }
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

    