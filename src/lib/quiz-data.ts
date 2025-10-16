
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
  {
    lessonId: "lesson-2-1",
    questions: [
        {
            question: "What is the thin membrane rich in blood vessels that covers each bone?",
            options: ["Endosteum", "Periosteum", "Marrow", "Cartilage"],
            correctAnswer: "Periosteum",
        },
        {
            question: "Which type of bone marrow is responsible for the formation of blood cells?",
            options: ["Yellow bone marrow", "Red bone marrow", "White bone marrow", "Spongy bone marrow"],
            correctAnswer: "Red bone marrow",
        },
        {
            question: "Bones of the wrist and ankle are examples of which type of bone?",
            options: ["Long bones", "Flat bones", "Irregular bones", "Short bones"],
            correctAnswer: "Short bones",
        },
        {
            question: "What is the anatomical term for any marked prominence over a bone?",
            options: ["Foramen", "Fossa", "Process", "Condyle"],
            correctAnswer: "Process",
        },
        {
            question: "Which of the following is NOT a primary function of bone?",
            options: ["Support", "Hormone production", "Protection", "Mineral storage"],
            correctAnswer: "Hormone production",
        },
    ],
  },
  {
    lessonId: "lesson-2-2",
    questions: [
      {
        question: "How many flat bones make up the cranium?",
        options: ["6", "8", "10", "12"],
        correctAnswer: "8",
      },
      {
        question: "Which bone is the only movable bone of the skull?",
        options: ["Maxilla", "Zygomatic", "Mandible", "Nasal"],
        correctAnswer: "Mandible",
      },
      {
        question: "The foramen magnum, through which the spinal cord passes, is located in which bone?",
        options: ["Frontal Bone", "Parietal Bone", "Temporal Bone", "Occipital Bone"],
        correctAnswer: "Occipital Bone",
      },
      {
        question: "Which bone forms the middle portion of the base of the skull and is shaped like a butterfly?",
        options: ["Ethmoid", "Sphenoid", "Vomer", "Palatine"],
        correctAnswer: "Sphenoid",
      },
      {
        question: "What is the function of the lacrimal bones?",
        options: ["Form the bridge of the nose", "Form the cheeks", "Carry tears from the eyes to the nose", "Form the upper jaw"],
        correctAnswer: "Carry tears from the eyes to the nose",
      },
    ],
  },
  {
    lessonId: "lesson-2-3",
    questions: [
      {
        question: "The sternum is divided into how many parts?",
        options: ["2", "3", "4", "5"],
        correctAnswer: "3",
      },
      {
        question: "Which part of the sternum articulates with the clavicles?",
        options: ["The Body", "The Xiphoid Process", "The Manubrium", "The Sternoclavicular joint"],
        correctAnswer: "The Manubrium",
      },
      {
        question: "How many pairs of ribs are there in the human body?",
        options: ["10", "12", "14", "24"],
        correctAnswer: "12",
      },
      {
        question: "Ribs that are unattached in the front are called:",
        options: ["True ribs", "False ribs", "Floating ribs", "Costal ribs"],
        correctAnswer: "Floating ribs",
      },
      {
        question: "The space between the ribs is occupied by which muscles?",
        options: ["Pectoral muscles", "Serratus anterior muscles", "Diaphragm", "Intercostal muscles"],
        correctAnswer: "Intercostal muscles",
      },
    ],
  },
  {
    lessonId: "lesson-2-4",
    questions: [
      {
        question: "What is the total number of vertebrae in the vertebral column?",
        options: ["26", "30", "33", "35"],
        correctAnswer: "33",
      },
      {
        question: "Which vertebrae are the largest in size?",
        options: ["Cervical", "Thoracic", "Lumbar", "Sacral"],
        correctAnswer: "Lumbar",
      },
      {
        question: "The first cervical vertebra (C1) is also known as the:",
        options: ["Axis", "Atlas", "Dens", "Spine"],
        correctAnswer: "Atlas",
      },
      {
        question: "What is the primary function of the intervertebral discs?",
        options: ["To support the skull", "To allow for nerve passage", "To act as shock absorbers", "To form the spinal canal"],
        correctAnswer: "To act as shock absorbers",
      },
      {
        question: "The sacral and coccygeal vertebrae are fused to form which structure?",
        options: ["The pelvic girdle", "A single triangular bone", "The lumbar curve", "The thoracic cage"],
        correctAnswer: "A single triangular bone",
      },
    ],
  },
  {
    lessonId: "lesson-2-5",
    questions: [
      {
        question: "The pelvic girdle is formed from how many innominate (hip) bones?",
        options: ["1", "2", "3", "4"],
        correctAnswer: "2",
      },
      {
        question: "Each hip bone consists of which three fused bones?",
        options: ["Ilium, Sacrum, Pubis", "Ilium, Ischium, Coccyx", "Ilium, Ischium, Pubis", "Sacrum, Coccyx, Pubis"],
        correctAnswer: "Ilium, Ischium, Pubis",
      },
      {
        question: "What is the name of the deep depression where the three hip bones fuse?",
        options: ["Iliac crest", "Symphysis pubis", "Obturator foramen", "Acetabulum"],
        correctAnswer: "Acetabulum",
      },
      {
        question: "The two pubic bones articulate at a joint called the:",
        options: ["Sacroiliac joint", "Symphysis pubis", "Acetabulum", "Hip joint"],
        correctAnswer: "Symphysis pubis",
      },
      {
        question: "Which structures form the pelvis?",
        options: ["The hip bones and the femur", "The hip bones, the sacrum, and the coccyx", "The sacrum, coccyx, and lumbar vertebrae", "The two innominate bones only"],
        correctAnswer: "The hip bones, the sacrum, and the coccyx",
      },
    ],
  },
  {
    lessonId: "lesson-2-6",
    questions: [
      {
        question: "Which bone acts as a prop to maintain the scapula at the correct distance from the chest wall?",
        options: ["Humerus", "Sternum", "Clavicle", "Scapula"],
        correctAnswer: "Clavicle",
      },
      {
        question: "The head of the humerus articulates with which part of the scapula?",
        options: ["Acromion process", "Coracoid process", "Glenoid cavity", "Spine of scapula"],
        correctAnswer: "Glenoid cavity",
      },
      {
        question: "Which bone is the medial bone of the forearm?",
        options: ["Radius", "Ulna", "Humerus", "Carpal"],
        correctAnswer: "Ulna",
      },
      {
        question: "How many carpal bones are there in the wrist?",
        options: ["5", "7", "8", "14"],
        correctAnswer: "8",
      },
      {
        question: "How many phalanges are in the thumb?",
        options: ["1", "2", "3", "4"],
        correctAnswer: "2",
      },
    ],
  },
  {
    lessonId: "lesson-2-7",
    questions: [
      {
        question: "What is the largest and strongest bone in the body?",
        options: ["Tibia", "Fibula", "Femur", "Humerus"],
        correctAnswer: "Femur",
      },
      {
        question: "The patella (kneecap) is an example of which type of bone?",
        options: ["Long bone", "Short bone", "Flat bone", "Sesamoid bone"],
        correctAnswer: "Sesamoid bone",
      },
      {
        question: "Which bone is the larger, medial bone of the lower leg?",
        options: ["Fibula", "Tibia", "Femur", "Talus"],
        correctAnswer: "Tibia",
      },
      {
        question: "How many tarsal bones are there in the ankle?",
        options: ["5", "7", "8", "14"],
        correctAnswer: "7",
      },
      {
        question: "What is the primary function of the arches of the foot?",
        options: ["To make the foot rigid", "To connect to the leg bones", "To support and distribute body weight", "To house bone marrow"],
        correctAnswer: "To support and distribute body weight",
      },
    ],
  },
  {
    lessonId: "lesson-3-1",
    questions: [
        {
            question: "Joints between the bones of the cranium are examples of which type of joint?",
            options: ["Slightly Movable", "Freely Movable", "Immovable Or Fixed Joints", "Pivot Joints"],
            correctAnswer: "Immovable Or Fixed Joints",
        },
        {
            question: "The shoulder joint is an example of which variety of freely movable joint?",
            options: ["Hinge Joint", "Pivot Joint", "Gliding Joint", "Ball and Socket Joints"],
            correctAnswer: "Ball and Socket Joints",
        },
        {
            question: "Which movement involves bringing a body part nearer to the midline of the body?",
            options: ["Abduction", "Adduction", "Flexion", "Extension"],
            correctAnswer: "Adduction",
        },
        {
            question: "The knee joint and elbow joint are examples of which type of joint?",
            options: ["Pivot Joint", "Ball and Socket Joints", "Hinge Joint", "Gliding Joint"],
            correctAnswer: "Hinge Joint",
        },
        {
            question: "What is the term for the movement of the sole of the foot inward?",
            options: ["Eversion", "Inversion", "Dorsiflexion", "Plantarflexion"],
            correctAnswer: "Inversion",
        },
    ],
  },
  {
      lessonId: "lesson-3-2",
      questions: [
          {
              question: "The Sternoclavicular Joint is an articulation between the clavicle and which other bone?",
              options: ["Scapula", "Humerus", "Ribs", "Sternum"],
              correctAnswer: "Sternum",
          },
          {
              question: "What type of joint is the Acromioclavicular Joint?",
              options: ["Fibrous joint", "Cartilaginous joint", "Synovial joint", "Suture joint"],
              correctAnswer: "Synovial joint",
          },
          {
              question: "The main bond of union between the scapula and the clavicle is the:",
              options: ["Articular disc", "Fibrous capsule", "Coracoclavicular ligament", "Sternoclavicular ligament"],
              correctAnswer: "Coracoclavicular ligament",
          },
          {
              question: "What type of tissue covers the articular surface of the clavicle in the Sternoclavicular Joint?",
              options: ["Hyaline cartilage", "Elastic cartilage", "Fibrocartilage", "Bone"],
              correctAnswer: "Fibrocartilage",
          },
          {
              question: "The Acromioclavicular joint is formed by the articulation of the clavicle and which process of the scapula?",
              options: ["Coracoid process", "Glenoid process", "Spinous process", "Acromion process"],
              correctAnswer: "Acromion process",
          },
      ],
  },
  {
      lessonId: "lesson-3-3",
      questions: [
          {
              question: "The shoulder joint is a ball and socket joint formed by the glenoid cavity of the scapula and the head of which bone?",
              options: ["Clavicle", "Humerus", "Radius", "Ulna"],
              correctAnswer: "Humerus",
          },
          {
              question: "What is the name of the rim of fibrocartilage that deepens the glenoid cavity?",
              options: ["Articular disc", "Bursa", "Glenoidal labrum", "Capsular ligament"],
              correctAnswer: "Glenoidal labrum",
          },
          {
              question: "Which of the following is NOT a movement possible at the shoulder joint?",
              options: ["Flexion", "Abduction", "Gliding", "Circumduction"],
              correctAnswer: "Gliding",
          },
          {
              question: "The elbow joint is a synovial joint between the humerus and which two bones?",
              options: ["Scapula and Clavicle", "Radius and Ulna", "Carpals and Metacarpals", "Tibia and Fibula"],
              correctAnswer: "Radius and Ulna",
          },
          {
              question: "What are the primary movements allowed by the elbow joint?",
              options: ["Rotation and Circumduction", "Abduction and Adduction", "Flexion and Extension", "Pronation and Supination"],
              correctAnswer: "Flexion and Extension",
          },
      ],
  },
  {
      lessonId: "lesson-3-4",
      questions: [
          {
              question: "The proximal and distal radioulnar joints are examples of what type of joint?",
              options: ["Hinge", "Saddle", "Pivot", "Ball and Socket"],
              correctAnswer: "Pivot",
          },
          {
              question: "What are the primary movements that occur at the radioulnar joints?",
              options: ["Flexion and Extension", "Abduction and Adduction", "Pronation and Supination", "Inversion and Eversion"],
              correctAnswer: "Pronation and Supination",
          },
          {
              question: "The wrist (radiocarpal) joint is a synovial joint between the radius and which carpal bones?",
              options: ["Hamate, Capitate, Trapezoid", "Scaphoid, Lunate, Triquetral", "Pisiform, Hamate, Lunate", "All carpal bones"],
              correctAnswer: "Scaphoid, Lunate, Triquetral",
          },
          {
              question: "Which of the following is NOT a ligament of the wrist joint?",
              options: ["Annular ligament", "Palmar radiocarpal ligament", "Dorsal radiocarpal ligament", "Ulnar collateral ligament"],
              correctAnswer: "Annular ligament",
          },
          {
              question: "Which movement is possible at the wrist joint?",
              options: ["Rotation", "Only Flexion/Extension", "Only Abduction/Adduction", "Circumduction"],
              correctAnswer: "Circumduction",
          },
      ],
  },
  {
      lessonId: "lesson-3-5",
      questions: [
          {
              question: "The hip joint is formed by the articulation of the head of the femur and what part of the hip bone?",
              options: ["Iliac Crest", "Ischial Tuberosity", "Pubic Symphysis", "Acetabulum"],
              correctAnswer: "Acetabulum",
          },
          {
              question: "Which ligament of the hip joint is the strongest?",
              options: ["Pubofemoral ligament", "Iliofemoral ligament", "Ligament of the head of the femur", "Ischiofemoral ligament"],
              correctAnswer: "Iliofemoral ligament",
          },
          {
              question: "The knee joint is the largest joint in the body. It is formed by the femur, tibia, and which other bone?",
              options: ["Fibula", "Talus", "Calcaneus", "Patella"],
              correctAnswer: "Patella",
          },
          {
              question: "Which ligaments are located inside the knee joint capsule and are crucial for stability?",
              options: ["Collateral ligaments", "Cruciate ligaments (ACL/PCL)", "Patellar ligament", "Popliteal ligaments"],
              correctAnswer: "Cruciate ligaments (ACL/PCL)",
          },
          {
              question: "Besides flexion and extension, what other limited movement is possible at the knee joint?",
              options: ["Abduction", "Adduction", "Rotatory movements", "Circumduction"],
              correctAnswer: "Rotatory movements",
          },
      ],
  },
  {
      lessonId: "lesson-3-6",
      questions: [
          {
              question: "At how many points do the tibia and fibula articulate?",
              options: ["1", "2", "3", "4"],
              correctAnswer: "3",
          },
          {
              question: "What is the primary type of movement allowed at the tibiofibular joints?",
              options: ["Flexion and Extension", "Rotation", "Slight movements", "No movement"],
              correctAnswer: "Slight movements",
          },
          {
              question: "The ankle joint is a hinge joint formed by the tibia, fibula, and which other bone?",
              options: ["Calcaneus", "Navicular", "Cuboid", "Talus"],
              correctAnswer: "Talus",
          },
          {
              question: "The strong ligament on the medial side of the ankle is called the:",
              options: ["Anterior talofibular ligament", "Deltoid ligament", "Calcaneofibular ligament", "Posterior talofibular ligament"],
              correctAnswer: "Deltoid ligament",
          },
          {
              question: "What are the primary movements of the ankle joint itself (talocrural joint)?",
              options: ["Inversion and Eversion", "Dorsiflexion and Plantarflexion", "Abduction and Adduction", "Pronation and Supination"],
              correctAnswer: "Dorsiflexion and Plantarflexion",
          },
      ],
  },
  {
      lessonId: "lesson-3-7",
      questions: [
          {
              question: "The joint between the trapezium (carpal) and the first metacarpal of the thumb is what type of joint?",
              options: ["Hinge", "Pivot", "Gliding", "Saddle"],
              correctAnswer: "Saddle",
          },
          {
              question: "Intercarpal and intertarsal joints are examples of which type of joint?",
              options: ["Gliding", "Hinge", "Ball and Socket", "Pivot"],
              correctAnswer: "Gliding",
          },
          {
              question: "The movement that allows the thumb to touch the tips of the other fingers is called:",
              options: ["Flexion", "Abduction", "Opposition", "Circumduction"],
              correctAnswer: "Opposition",
          },
          {
              question: "Interphalangeal joints (joints of the fingers and toes) are what type of joints?",
              options: ["Saddle", "Hinge", "Gliding", "Pivot"],
              correctAnswer: "Hinge",
          },
          {
              question: "Movement of the foot that involves turning the sole outward is called:",
              options: ["Inversion", "Eversion", "Supination", "Flexion"],
              correctAnswer: "Eversion",
          },
      ],
  },
  {
    lessonId: "lesson-4-1",
    questions: [
        {
            question: "Which type of muscle is under the control of the will and is attached to the skeleton?",
            options: ["Involuntary", "Smooth", "Cardiac", "Voluntary/striated/skeletal"],
            correctAnswer: "Voluntary/striated/skeletal",
        },
        {
            question: "What is the stationary end of a muscle called during contraction?",
            options: ["Insertion", "Belly", "Origin", "Tendon"],
            correctAnswer: "Origin",
        },
        {
            question: "Which muscle type forms the main part of the heart wall?",
            options: ["Skeletal Muscle", "Smooth Muscle", "Cardiac Muscle", "Voluntary Muscle"],
            correctAnswer: "Cardiac Muscle",
        },
        {
            question: "The ability of muscle tissue to shorten and thicken to generate force is called:",
            options: ["Excitability", "Extensibility", "Elasticity", "Contractility"],
            correctAnswer: "Contractility",
        },
        {
            question: "What is the term for the sustained, small contractions that give firmness to a relaxed skeletal muscle?",
            options: ["Muscle Tone", "Action Potential", "Tetanus", "Fatigue"],
            correctAnswer: "Muscle Tone",
        },
    ],
},
{
    lessonId: "lesson-4-2",
    questions: [
        {
            question: "Which muscle is responsible for raising the eyebrows and wrinkling the forehead?",
            options: ["Orbicularis oculi", "Buccinator", "Occipito Frontalis", "Masseter"],
            correctAnswer: "Occipito Frontalis",
        },
        {
            question: "The action of closing the lips and shaping the mouth for whistling is performed by which muscle?",
            options: ["Temporalis", "Orbicularis oris", "Levator palpebrae superioris", "Pterygoid muscle"],
            correctAnswer: "Orbicularis oris",
        },
        {
            question: "Which muscle is a flat muscle of the cheek used in chewing?",
            options: ["Masseter", "Buccinator", "Temporalis", "Trapezius"],
            correctAnswer: "Buccinator",
        },
        {
            question: "The Sternocleidomastoid muscle assists in which movement?",
            options: ["Raising the eyelid", "Closing the jaw", "Turning the head from side to side", "Pulling the head backwards"],
            correctAnswer: "Turning the head from side to side",
        },
        {
            question: "Which large muscle covers the shoulder and upper back of the neck, and helps in squaring the shoulders?",
            options: ["Sternocleidomastoid", "Latissimus dorsi", "Trapezius", "Deltoid"],
            correctAnswer: "Trapezius",
        },
    ],
},
{
    lessonId: "lesson-4-3",
    questions: [
        {
            question: "Which of these is NOT a muscle of the pectoral region?",
            options: ["Pectoralis major", "Pectoralis minor", "Subclavius", "Serratus anterior"],
            correctAnswer: "Serratus anterior",
        },
        {
            question: "Which action is associated with the Serratus anterior muscle?",
            options: ["Climbing", "Medial rotation of shoulder", "Pushing and punching movements", "Flexing the abdomen"],
            correctAnswer: "Pushing and punching movements",
        },
        {
            question: "What is the main muscular sheath that separates the thoracic and abdominal cavities?",
            options: ["Intercostal Muscles", "Rectus abdominis", "Diaphragm", "Pectoralis major"],
            correctAnswer: "Diaphragm",
        },
        {
            question: "The muscles located between the ribs that aid in respiration are called:",
            options: ["Serratus muscles", "Oblique muscles", "Intercostal Muscles", "Pectoral muscles"],
            correctAnswer: "Intercostal Muscles",
        },
        {
            question: "Which is a key action of the muscles of the Pectoralis region?",
            options: ["Extension of shoulder", "Lateral rotation of shoulder", "Helping in forced expiration", "Medial rotation of shoulder"],
            correctAnswer: "Medial rotation of shoulder",
        },
    ],
},
{
    lessonId: "lesson-4-4",
    questions: [
        {
            question: "Which is the most superficial muscle of the anterior abdominal wall?",
            options: ["Internal oblique", "Transversus abdominis", "External oblique", "Rectus abdominis"],
            correctAnswer: "Rectus abdominis",
        },
        {
            question: "What is the name of the strong tendinous cord that runs down the midline of the abdomen?",
            options: ["Inguinal canal", "Linea Alba", "Aponeurosis", "Tendinous intersections"],
            correctAnswer: "Linea Alba",
        },
        {
            question: "The inguinal canal constitutes a weak point in the abdominal wall and in males it contains the:",
            options: ["Femoral artery", "Round ligament", "Spermatic cord", "Psoas muscle"],
            correctAnswer: "Spermatic cord",
        },
        {
            question: "Which broad, flat muscle forms the anterior part of the pelvic floor, creating a sling?",
            options: ["Coccygeus", "Quadratus lumborum", "Levator ani", "Psoas"],
            correctAnswer: "Levator ani",
        },
        {
            question: "Compressing abdominal organs and flexing the lumbar vertebral column are functions of which muscle group?",
            options: ["Muscles of the back", "Muscles of the pelvic floor", "Muscles of the anterior abdominal wall", "Gluteal muscles"],
            correctAnswer: "Muscles of the anterior abdominal wall",
        },
    ],
},
{
    lessonId: "lesson-4-5",
    questions: [
        {
            question: "Which large, triangular muscle of the back adducts the humerus and rotates it medially?",
            options: ["Trapezius", "Teres major", "Latissimus dorsi", "Sacrospinalis"],
            correctAnswer: "Latissimus dorsi",
        },
        {
            question: "The Teres major muscle originates from the inferior angle of which bone?",
            options: ["Humerus", "Clavicle", "Ribs", "Scapula"],
            correctAnswer: "Scapula",
        },
        {
            question: "The main action of the Psoas muscle is:",
            options: ["Extension of the hip joint", "Flexion of the hip joint", "Extension of the vertebral column", "Flexion of the knee joint"],
            correctAnswer: "Flexion of the hip joint",
        },
        {
            question: "Which muscle group lies between the spinous and transverse processes of the vertebrae and extends the vertebral column?",
            options: ["Latissimus dorsi", "Quadratus lumborum", "Sacrospinalis", "Psoas"],
            correctAnswer: "Sacrospinalis",
        },
        {
            question: "The Quadratus lumborum originates from the iliac crest and inserts into which rib?",
            options: ["10th rib", "11th rib", "12th rib", "9th rib"],
            correctAnswer: "12th rib",
        },
    ],
},
{
    lessonId: "lesson-4-6",
    questions: [
        {
            question: "Which triangular muscle forms the rounded prominence of the shoulder and is a common site for intramuscular injections?",
            options: ["Biceps", "Triceps", "Deltoid", "Pectoralis Major"],
            correctAnswer: "Deltoid",
        },
        {
            question: "The principal action of the Deltoid muscle is:",
            options: ["Adduction of the humerus", "Abduction of the humerus", "Flexion of the elbow", "Extension of the shoulder"],
            correctAnswer: "Abduction of the humerus",
        },
        {
            question: "Which muscle, located on the anterior arm, helps in flexion of the elbow joint?",
            options: ["Triceps", "Deltoid", "Pectoralis Minor", "Biceps"],
            correctAnswer: "Biceps",
        },
        {
            question: "What is the main action of the Triceps muscle?",
            options: ["Flexion of elbow joint", "Extension of elbow joint", "Abduction of the humerus", "Flexion of the shoulder"],
            correctAnswer: "Extension of elbow joint",
        },
        {
            question: "The Pectoralis Major is a large, fan-shaped muscle covering the upper chest. What is its main action?",
            options: ["Extension and Abduction", "Flexion and Adduction", "Rotation only", "Extension only"],
            correctAnswer: "Flexion and Adduction",
        },
    ],
},
{
    lessonId: "lesson-4-7",
    questions: [
        {
            question: "Which muscle group makes up the rounded prominence of the buttock?",
            options: ["Quadriceps Femoris", "Hamstrings", "The Gluteal Muscles", "Adductor muscles"],
            correctAnswer: "The Gluteal Muscles",
        },
        {
            question: "Which of the gluteal muscles is commonly used for intramuscular injections?",
            options: ["Gluteus maximus", "Gluteus medius", "Gluteus minimus", "All of the above"],
            correctAnswer: "Gluteus medius",
        },
        {
            question: "The main action of the Gluteal Muscles is to:",
            options: ["Flex and adduct the thighs", "Abduct and extend the thighs", "Only rotate the thighs", "Extend the knee"],
            correctAnswer: "Abduct and extend the thighs",
        },
        {
            question: "The Quadriceps Femoris is a group of how many muscles?",
            options: ["2", "3", "4", "5"],
            correctAnswer: "4",
        },
        {
            question: "What is the primary action of the Quadriceps Femoris muscle group?",
            options: ["Flexion of knee joint", "Extension of knee joint", "Adduction of thigh", "Extension of hip joint"],
            correctAnswer: "Extension of knee joint",
        },
    ],
},
{
    lessonId: "lesson-4-8",
    questions: [
        {
            question: "Which body cavity contains the brain?",
            options: ["Thoracic cavity", "Abdominal cavity", "Pelvic cavity", "Cranial cavity"],
            correctAnswer: "Cranial cavity",
        },
        {
            question: "The heart and lungs are the chief contents of which cavity?",
            options: ["Cranial cavity", "Thoracic cavity", "Abdominal cavity", "Pelvic cavity"],
            correctAnswer: "Thoracic cavity",
        },
        {
            question: "Which structure separates the thoracic cavity from the abdominal cavity?",
            options: ["Sternum", "Rib cage", "Diaphragm", "Pelvic brim"],
            correctAnswer: "Diaphragm",
        },
        {
            question: "Which of the following is NOT typically found in the abdominal cavity?",
            options: ["Digestive organs", "Kidneys", "Heart", "Spleen"],
            correctAnswer: "Heart",
        },
        {
            question: "In females, which of these organs is found in the pelvic cavity?",
            options: ["Stomach", "Lungs", "Brain", "Uterus"],
            correctAnswer: "Uterus",
        },
    ],
},
{
    lessonId: "lesson-5-1",
    questions: [
        {
            question: "What are the three coats of the heart wall, from outermost to innermost?",
            options: ["Myocardium, Pericardium, Endocardium", "Pericardium, Myocardium, Endocardium", "Endocardium, Myocardium, Pericardium", "Pericardium, Endocardium, Myocardium"],
            correctAnswer: "Pericardium, Myocardium, Endocardium",
        },
        {
            question: "Which chamber of the heart receives deoxygenated blood from the body?",
            options: ["Left Atrium", "Right Atrium", "Left Ventricle", "Right Ventricle"],
            correctAnswer: "Right Atrium",
        },
        {
            question: "The bicuspid or mitral valve separates which two chambers?",
            options: ["Right Atrium and Right Ventricle", "Left Atrium and Left Ventricle", "Right Atrium and Left Atrium", "Right Ventricle and Pulmonary Artery"],
            correctAnswer: "Left Atrium and Left Ventricle",
        },
        {
            question: "What is the 'pacemaker' of the heart?",
            options: ["Atrioventricular (AV) node", "Sinoatrial (SA) node", "Bundle of His", "Purkinje fibres"],
            correctAnswer: "Sinoatrial (SA) node",
        },
        {
            question: "Which blood vessels supply the heart muscle itself with oxygenated blood?",
            options: ["Pulmonary arteries", "Pulmonary veins", "Coronary arteries", "Vena cavae"],
            correctAnswer: "Coronary arteries",
        },
    ],
},
{
    lessonId: "lesson-5-2",
    questions: [
        {
            question: "What is the approximate duration of a single cardiac cycle in a resting adult?",
            options: ["0.4 seconds", "0.8 seconds", "1.2 seconds", "1.6 seconds"],
            correctAnswer: "0.8 seconds",
        },
        {
            question: "Which phase of the cardiac cycle involves the contraction of the atria?",
            options: ["Ventricular systole", "Atrial systole", "Complete cardiac diastole", "Ventricular diastole"],
            correctAnswer: "Atrial systole",
        },
        {
            question: "What event is triggered by the electrical impulse spreading from the AV node through the Purkinje fibres?",
            options: ["Atrial contraction", "Ventricular contraction", "Closing of the aortic valve", "Opening of the tricuspid valve"],
            correctAnswer: "Ventricular contraction",
        },
        {
            question: "During which phase are both the atria and ventricles relaxed?",
            options: ["Atrial systole", "Ventricular systole", "Complete cardiac diastole", "Isovolumetric contraction"],
            correctAnswer: "Complete cardiac diastole",
        },
        {
            question: "What is the purpose of the brief delay of the electrical impulse at the AV node?",
            options: ["To allow the ventricles to finish contracting", "To allow the atria to finish emptying into the ventricles", "To allow the SA node to recharge", "To prevent backflow of blood"],
            correctAnswer: "To allow the atria to finish emptying into the ventricles",
        },
    ],
},
{
    lessonId: "lesson-5-3",
    questions: [
        {
            question: "Which blood vessels carry blood away from the heart?",
            options: ["Veins", "Capillaries", "Arteries", "Venules"],
            correctAnswer: "Arteries",
        },
        {
            question: "Which layer of an artery wall is responsible for changing the vessel's diameter?",
            options: ["Tunica Intima", "Tunica Media", "Tunica Adventitia", "Endothelium"],
            correctAnswer: "Tunica Media",
        },
        {
            question: "Where does the exchange of gases, nutrients, and waste products between blood and tissues primarily occur?",
            options: ["Arteries", "Veins", "Arterioles", "Capillaries"],
            correctAnswer: "Capillaries",
        },
        {
            question: "What is a key structural difference between veins and arteries?",
            options: ["Veins have thicker walls", "Arteries have valves", "Veins have thinner walls and may have valves", "Arteries carry deoxygenated blood"],
            correctAnswer: "Veins have thinner walls and may have valves",
        },
        {
            question: "Which vessel carries deoxygenated blood from the heart to the lungs?",
            options: ["Aorta", "Pulmonary Vein", "Superior Vena Cava", "Pulmonary Artery"],
            correctAnswer: "Pulmonary Artery",
        },
    ],
},
{
    lessonId: "lesson-5-4",
    questions: [
        {
            question: "The aorta, the main trunk of the arterial system, originates from which chamber of the heart?",
            options: ["Right Atrium", "Right Ventricle", "Left Atrium", "Left Ventricle"],
            correctAnswer: "Left Ventricle",
        },
        {
            question: "The brachio-cephalic artery, a branch of the aortic arch, divides into which two arteries?",
            options: ["Right subclavian and Right common carotid", "Left subclavian and Left common carotid", "Right and Left coronary arteries", "Right and Left femoral arteries"],
            correctAnswer: "Right subclavian and Right common carotid",
        },
        {
            question: "Which artery is NOT a direct branch of the abdominal aorta mentioned in the text?",
            options: ["Renal arteries", "Superior mesenteric artery", "Cystic artery", "Common iliac arteries"],
            correctAnswer: "Cystic artery",
        },
        {
            question: "The coeliac artery branches into which three arteries?",
            options: ["Gastric, splenic, and renal", "Gastric, splenic, and hepatic", "Hepatic, renal, and phrenic", "Splenic, gastric, and mesenteric"],
            correctAnswer: "Gastric, splenic, and hepatic",
        },
        {
            question: "The descending aorta is divided into the thoracic aorta and the _______ aorta.",
            options: ["Ascending", "Arch", "Abdominal", "Iliac"],
            correctAnswer: "Abdominal",
        },
    ],
},
{
    lessonId: "lesson-5-5",
    questions: [
        {
            question: "The subclavian artery continues into the arm, where it is first called the axillary artery and then the:",
            options: ["Radial artery", "Ulnar artery", "Brachial artery", "Femoral artery"],
            correctAnswer: "Brachial artery",
        },
        {
            question: "In the wrist region, the pulse is commonly felt over which artery?",
            options: ["Brachial artery", "Ulnar artery", "Axillary artery", "Radial artery"],
            correctAnswer: "Radial artery",
        },
        {
            question: "The external iliac artery becomes which artery upon entering the lower limb?",
            options: ["Popliteal artery", "Femoral artery", "Anterior tibial artery", "Posterior tibial artery"],
            correctAnswer: "Femoral artery",
        },
        {
            question: "Which large vein is formed by the union of all veins from the head, neck, and upper limbs?",
            options: ["Inferior vena cava", "Superior vena cava", "Portal vein", "Hepatic vein"],
            correctAnswer: "Superior vena cava",
        },
        {
            question: "What is the unique function of the hepato-portal vein?",
            options: ["It carries oxygenated blood to the liver", "It drains blood directly into the inferior vena cava", "It carries nutrient-rich blood from the digestive organs to the liver", "It supplies blood to the lower limbs"],
            correctAnswer: "It carries nutrient-rich blood from the digestive organs to the liver",
        },
    ],
},
{
    lessonId: "lesson-5-6",
    questions: [
        {
            question: "In the pulmonary circulation, which vessels carry oxygenated blood from the lungs to the left atrium?",
            options: ["Pulmonary artery", "Aorta", "Pulmonary veins", "Superior vena cava"],
            correctAnswer: "Pulmonary veins",
        },
        {
            question: "Systemic circulation begins when blood is pumped from which chamber of the heart into the aorta?",
            options: ["Right atrium", "Right ventricle", "Left atrium", "Left ventricle"],
            correctAnswer: "Left ventricle",
        },
        {
            question: "What is the primary purpose of the systemic circulation?",
            options: ["To oxygenate the blood in the lungs", "To deliver oxygen and nutrients to all body tissues", "To collect blood from the digestive system for the liver", "To cool down the body"],
            correctAnswer: "To deliver oxygen and nutrients to all body tissues",
        },
        {
            question: "The hepatic portal circulation collects blood from the digestive organs and directs it to which organ for processing?",
            options: ["Kidney", "Spleen", "Pancreas", "Liver"],
            correctAnswer: "Liver",
        },
        {
            question: "Deoxygenated blood from the entire body is returned to which chamber of the heart?",
            options: ["Left atrium", "Left ventricle", "Right atrium", "Right ventricle"],
            correctAnswer: "Right atrium",
        },
    ],
},
{
    lessonId: "lesson-5-7",
    questions: [
        {
            question: "What is systolic blood pressure?",
            options: ["The lowest pressure in the arteries when the heart is resting", "The average pressure in the veins", "The maximum pressure in the arteries during ventricular contraction", "The pressure difference between the atria and ventricles"],
            correctAnswer: "The maximum pressure in the arteries during ventricular contraction",
        },
        {
            question: "What is the average range for systolic pressure in a healthy adult?",
            options: ["75-90 mm Hg", "90-110 mm Hg", "120-130 mm Hg", "140-160 mm Hg"],
            correctAnswer: "120-130 mm Hg",
        },
        {
            question: "Which of the following factors does NOT directly affect cardiac output?",
            options: ["Heart rate", "Stroke volume", "Blood viscosity", "Emotional state"],
            correctAnswer: "Blood viscosity",
        },
        {
            question: "What does vasoconstriction (narrowing of arterioles) typically cause?",
            options: ["A fall in blood pressure", "A rise in blood pressure", "No change in blood pressure", "An increase in pulse rate only"],
            correctAnswer: "A rise in blood pressure",
        },
        {
            question: "In a healthy adult at rest, what is the typical pulse rate?",
            options: ["40-50 beats/min", "60-80 beats/min", "90-100 beats/min", "110-120 beats/min"],
            correctAnswer: "60-80 beats/min",
        },
    ],
},
{
    lessonId: "lesson-5-8",
    questions: [
        {
            question: "What is a pressure point?",
            options: ["A point where a nerve is close to the skin", "An area where a vein can be easily seen", "An area where an artery can be pressed against a bone to control bleeding", "A point that is sensitive to pain"],
            correctAnswer: "An area where an artery can be pressed against a bone to control bleeding",
        },
        {
            question: "Where is the brachial pressure point located?",
            options: ["In the neck", "Behind the clavicle", "On the middle third of the arm", "In the groin"],
            correctAnswer: "On the middle third of the arm",
        },
        {
            question: "To control bleeding in the lower limb, which pressure point would be most effective?",
            options: ["Carotid", "Subclavian", "Brachial", "Femoral"],
            correctAnswer: "Femoral",
        },
        {
            question: "The temporal pressure point is found in line with the upper margin of the:",
            options: ["Eye", "Nose", "Ear", "Jaw"],
            correctAnswer: "Ear",
        },
        {
            question: "Where would you apply pressure for the subclavian pressure point?",
            options: ["In the hollow of the groin", "On the inner side of the arm", "In the hollow above and behind the middle of the collarbone", "On the side of the neck"],
            correctAnswer: "In the hollow above and behind the middle of the collarbone",
        },
    ],
},
{
    lessonId: "lesson-5-9",
    questions: [
        {
            question: "What is the primary function of Red Blood Cells (RBCs)?",
            options: ["Fighting infection", "Clotting blood", "Carrying oxygen and carbon dioxide", "Producing antibodies"],
            correctAnswer: "Carrying oxygen and carbon dioxide",
        },
        {
            question: "Which component gives red blood cells their color and binds to oxygen?",
            options: ["Albumin", "Fibrinogen", "Hemoglobin", "Plasma"],
            correctAnswer: "Hemoglobin",
        },
        {
            question: "What is the approximate lifespan of a Red Blood Cell?",
            options: ["30 days", "60 days", "120 days", "1 year"],
            correctAnswer: "120 days",
        },
        {
            question: "Which type of White Blood Cell is the most numerous and has a primary function of phagocytosis?",
            options: ["Eosinophils", "Basophils", "Lymphocytes", "Neutrophils"],
            correctAnswer: "Neutrophils",
        },
        {
            question: "The main function of blood platelets (Thrombocytes) is concerned with:",
            options: ["Immune response", "Carrying nutrients", "Clotting of blood", "Hormone transport"],
            correctAnswer: "Clotting of blood",
        },
    ],
},
{
    lessonId: "lesson-5-10",
    questions: [
        {
            question: "Which substance is released from damaged tissue cells and platelets to initiate the clotting process?",
            options: ["Prothrombin", "Thrombin", "Fibrinogen", "Thromboplastin"],
            correctAnswer: "Thromboplastin",
        },
        {
            question: "In the presence of calcium and thromboplastin, prothrombin is converted into which active substance?",
            options: ["Fibrin", "Thrombin", "Fibrinogen", "Heparin"],
            correctAnswer: "Thrombin",
        },
        {
            question: "What is the insoluble, thread-like structure that forms the mesh of a blood clot?",
            options: ["Fibrinogen", "Prothrombin", "Fibrin", "Serum"],
            correctAnswer: "Fibrin",
        },
        {
            question: "Which vitamin is necessary for the liver to produce prothrombin?",
            options: ["Vitamin C", "Vitamin D", "Vitamin K", "Vitamin B12"],
            correctAnswer: "Vitamin K",
        },
        {
            question: "What is the function of Heparin in the body?",
            options: ["To promote clotting", "To prevent the coagulation of blood", "To produce red blood cells", "To carry oxygen"],
            correctAnswer: "To prevent the coagulation of blood",
        },
    ],
},
{
    lessonId: "lesson-5-11",
    questions: [
        {
            question: "A person with which blood group is considered a 'universal donor'?",
            options: ["A", "B", "AB", "O"],
            correctAnswer: "O",
        },
        {
            question: "A person with blood group AB is called a 'universal recipient' because their serum contains:",
            options: ["A agglutinins", "B agglutinins", "Both A and B agglutinins", "No agglutinins"],
            correctAnswer: "No agglutinins",
        },
        {
            question: "If a person has type A blood, what type of agglutinins are present in their plasma?",
            options: ["Anti-A", "Anti-B", "Both Anti-A and Anti-B", "No agglutinins"],
            correctAnswer: "Anti-B",
        },
        {
            question: "What is the main concern with the Rhesus (Rh) factor during pregnancy?",
            options: ["If the mother is Rh positive and the baby is Rh negative", "If both mother and baby are Rh negative", "If the mother is Rh negative and the baby is Rh positive", "If both mother and baby are Rh positive"],
            correctAnswer: "If the mother is Rh negative and the baby is Rh positive",
        },
        {
            question: "What happens if blood from an unmatched donor is transfused into a recipient?",
            options: ["The recipient's blood clots faster", "The donor's red cells are stimulated to multiply", "Agglutination and lysis of the donor's red cells", "The recipient's blood pressure drops immediately"],
            correctAnswer: "Agglutination and lysis of the donor's red cells",
        },
    ],
},
{
    lessonId: "lesson-6-1",
    questions: [
        {
            question: "What is the name of the fluid that bathes the tissues and acts as an intermediary between blood and cells?",
            options: ["Plasma", "Serum", "Lymph", "Cerebrospinal fluid"],
            correctAnswer: "Lymph",
        },
        {
            question: "Which large lymphatic duct drains lymph from the lower body, left side of the head, neck, chest, and left arm?",
            options: ["Right lymphatic duct", "Thoracic duct", "Cisterna chyli", "Lacteal"],
            correctAnswer: "Thoracic duct",
        },
        {
            question: "What is the primary function of lymph nodes?",
            options: ["Producing red blood cells", "Storing blood", "Filtering and cleaning the lymph", "Digesting fats"],
            correctAnswer: "Filtering and cleaning the lymph",
        },
        {
            question: "The milky, cloudy lymph found in the lymphatics of the small intestine after fat absorption is called:",
            options: ["Serum", "Plasma", "Chyle", "Interstitial fluid"],
            correctAnswer: "Chyle",
        },
        {
            question: "Which organ of the lymphoid system is essential for the maturation of T-cells and is largest during childhood?",
            options: ["Spleen", "Tonsils", "Thymus", "Peyer's patches"],
            correctAnswer: "Thymus",
        },
    ],
},
{
    lessonId: "lesson-6-2",
    questions: [
        {
            question: "Where is the spleen located in the body?",
            options: ["Right side of the abdomen, below the liver", "In the pelvic cavity", "In the left side of the abdomen, between the stomach and diaphragm", "In the center of the chest"],
            correctAnswer: "In the left side of the abdomen, between the stomach and diaphragm",
        },
        {
            question: "Which of the following is a key function of the spleen related to blood cells?",
            options: ["Production of all new blood cells in adults", "Destruction of old and abnormal erythrocytes", "Production of plasma proteins", "Absorption of nutrients"],
            correctAnswer: "Destruction of old and abnormal erythrocytes",
        },
        {
            question: "The cellular material within the spleen, consisting of lymphocytes and macrophages, is called:",
            options: ["Splenic cortex", "Splenic medulla", "Splenic pulp", "Hilum"],
            correctAnswer: "Splenic pulp",
        },
        {
            question: "What is the spleen's role in the immune system?",
            options: ["It produces hormones to fight infection", "It contains T and B lymphocytes that are activated by antigens", "It filters out nutrients from the blood", "It produces digestive enzymes"],
            correctAnswer: "It contains T and B lymphocytes that are activated by antigens",
        },
        {
            question: "In response to sympathetic stimulation (e.g., during a haemorrhage), what can the spleen do?",
            options: ["Rapidly release a volume of stored blood into circulation", "Stop producing lymphocytes", "Absorb excess fluid from the blood", "Enlarge to twice its size"],
            correctAnswer: "Rapidly release a volume of stored blood into circulation",
        },
    ],
}
];
