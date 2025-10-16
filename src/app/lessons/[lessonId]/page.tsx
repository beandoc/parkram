import { modules } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type lessonContent = {
  id: string,
  content: JSX.Element
}

const lessonContents: lessonContent[] = [
  {
    id: "lesson-1-1",
    content: (
      <div>
        <h2 className="text-3xl font-bold mb-4 font-headline">
          Introduction to Anatomy and Physiology: Anatomical Terms and Planes
        </h2>
        <p className="mb-4">
          1. The Human body is a very complicated machine, which consists of a
          large number of specialized parts. Detailed knowledge of body
          structure and body functions are essential for Nursing Assistants, for
          giving treatment to the sick and wounded.
        </p>
        <p className="mb-4">
          2. Knowledge about the human body can be gained from various angles.
          One of them is detailed study of structure or construction of the
          body. The science that deals with the gross structure of the body is
          called Anatomy. It includes various parts of body, describes their
          exact situation and how they are related to other parts. In simple
          words it deals with the material with which the body is built and how
          this material is arranged to form the whole body.
        </p>
        <p className="mb-4">
          3. The second important angle from which the body can be studied is
          to know about the function of various parts of the body. The science
          that tells us about the function of various parts is called
          Physiology. It tells us about the function or activity of each part
          individually and also in relation to each other.
        </p>
        <p className="mb-4">
          4. Composition of Human Body: - The body of an average young adult
          male who weighs 65 kilograms is composed of liquids and solids as
          follows. (Average density of body is considered equivalent to that of
          water so that 1 Kg of body weight = 1 litre of water).
        </p>
        <ul className="list-disc pl-5 mb-4">
          <li>
            <b>Liquids:</b> - It comprises 60% of the body weight, which is
            about 39 litres. This total body water is divided into two major
            compartments, the intracellular fluid which is inside the cell and
            which comprises 40% of body weight (about 26 Litre) and the extra
            cellular fluid which comprises about 20% of the body weight (about
            13 litres). The extra cellular fluid is further divided into two
            compartments. The interstitial fluid, which surrounds and bathes the
            tissues, comprises 15% of the body weight (equal to 9.5 litres) and
            the blood plasma which is contained within the circulatory system
            comprises 5% of the body weight (equals 3.5 litre). The lymphatic
            fluid is part of the plasma, which has been filtered and is
            contained within the lymphatic system.
          </li>
          <li>
            <b>Solids:</b> - Solids contribute 40% of the body weight as
            follows: -
            <ul className="list-disc pl-5">
              <li>Proteins 17.5%</li>
              <li>Fat 15%</li>
              <li>Carbohydrates 1%</li>
              <li>Minerals 6.5%</li>
            </ul>
          </li>
        </ul>
        <h3 className="text-2xl font-bold mb-2 font-headline">
          5. Organs and Systems
        </h3>
        <ul className="list-disc pl-5 mb-4">
          <li>
            <b>Organ:</b> - A functional unit consisting of two or more
            different types of tissues, which performs some special function, is
            called an organ like liver, spleen, kidney, ear, nose, etc.
          </li>
          <li>
            <b>System:</b> - A system is an arrangement of organs that are
            associated in performing a particular function of the body like
            digestion, excretion, etc. The human body has following systems
            <ul className="list-disc pl-5">
              <li>Skeletal System: It consists of bones and joints of the body.</li>
              <li>
                Muscular System: It consists of voluntary, involuntary and
                cardiac muscles of the body. Their function is to produce
                movements.
              </li>
              <li>
                Respiratory System: It consists of lungs and air passage. This
                system is meant to supply oxygen to the body and remove
                carbon-di-oxide from the body.
              </li>
              <li>
                Nervous System: It consists of brain, spinal cord, and nerves.
                This system controls all the functions of the body.
              </li>
              <li>
                Circulatory System: It consists of heart, blood vessels, and
                blood.
              </li>
              <li>
                Excretory System: It consists of various organs like kidney,
                urinary bladder etc that help in getting rid of the waste
                products.
              </li>
              <li>
                Endocrine System: It consists of ductless glands. The secretion
                of these glands is called hormone. Hormones are very essential
                for normal functioning of the body.
              </li>
              <li>
                Digestive System: It consists of a number of organs, which help
                in making food simpler and fit for absorption by the body.
              </li>
              <li>
                Reproductive System: This system consists of organs that help
                in reproduction.
              </li>
              <li>
                Lymphatic system: This system consists of lymph vessels, lymph
                nodes, lymph and lymphatic organs.
              </li>
              <li>
                Special sense organs like skin, eyes, nose tongue ears etc.
              </li>
            </ul>
          </li>
        </ul>

        <h3 className="text-2xl font-bold mb-2 font-headline">
          6. Anatomical parts of the Body
        </h3>
        <ul className="list-disc pl-5 mb-4">
            <li><b>Head:</b> Upper portion of the head is called cranium and front portion is called face.</li>
            <li><b>Neck:</b> It is that part of the body that connects head with trunk.</li>
            <li><b>Trunk:</b> The main central part of the body from neck to buttock is called trunk. It has got three parts. Upper part is chest or thorax, middle part is abdomen and the lower part is pelvis.</li>
            <li><b>Limbs:</b> These are the extremities. There are two upper and two lower limbs.</li>
        </ul>

        <h3 className="text-2xl font-bold mb-2 font-headline">
          7. The upper limb is sub-divided into: -
        </h3>
        <ul className="list-disc pl-5 mb-4">
            <li><b>Arm:</b> It is the portion of upper limb from shoulder to elbow.</li>
            <li><b>Forearm:</b> It is the portion from elbow to wrist.</li>
            <li><b>Hand:</b> It is the portion from the wrist to the tips of the fingers.</li>
        </ul>

        <h3 className="text-2xl font-bold mb-2 font-headline">
          8. The lower limb is similarly sub-divided into: -
        </h3>
        <ul className="list-disc pl-5 mb-4">
            <li><b>Thigh:</b> It is the portion from hip to knee.</li>
            <li><b>Leg:</b> It is the portion from knee to ankle.</li>
            <li><b>Foot:</b> It is the portion from the ankle to the tips of the toes.</li>
        </ul>

        <Image
          src="https://picsum.photos/seed/fig1-1/600/400"
          alt="Anatomical parts of the body"
          width={600}
          height={400}
          className="mx-auto my-4 rounded-lg"
          data-ai-hint="human body anatomy"
        />

        <h3 className="text-2xl font-bold mb-2 font-headline">
          9. Common anatomical terms: -
        </h3>
        <ul className="list-disc pl-5 mb-4">
          <li><b>Superior:</b> Towards the head or upper part of a structure.</li>
          <li><b>Inferior:</b> Away from the head or towards the lower part of a structure.</li>
          <li><b>Anterior or ventral:</b> Front of the body.</li>
          <li><b>Posterior or dorsal:</b> Back of the body.</li>
          <li><b>Medial:</b> Nearer to the midline of the body or a structure.</li>
          <li><b>Midline:</b> An imaginary vertical line that divides the body into two seemingly equal halves.</li>
          <li><b>Lateral:</b> Farther from the midline of the body or a structure.</li>
          <li><b>Proximal:</b> Nearer to the attachment of an extremity or limb, to the trunk or a structure; nearer to the point of origin.</li>
          <li><b>Distal:</b> Farther from the attachment of an extremity or limb, to the trunk or a structure; farther from the point of origin.</li>
          <li><b>Superficial:</b> Towards or on the surface of the body.</li>
          <li><b>Deep:</b> Away from the surface of the body.</li>
          <li><b>Parietal:</b> Pertaining to or forming the outer wall of a cavity.</li>
          <li><b>Visceral:</b> Pertaining to the covering of an organ within the body cavity.</li>
          <li><b>Saggital plane:</b> An imaginary plane that divides the body or organs into equal right or left halves.</li>
          <li><b>Coronal plane:</b> It divides the body or organ into an anterior and a posterior portion.</li>
          <li><b>Transverse plane:</b> Divides the body into superior and inferior portions</li>
        </ul>
        <Image
          src="https://picsum.photos/seed/fig1-2/600/400"
          alt="Different planes of body"
          width={600}
          height={400}
          className="mx-auto my-4 rounded-lg"
          data-ai-hint="body planes medical"
        />

      </div>
    ),
  },
  {
    id: "lesson-1-2",
    content: (
        <div>
            <h2 className="text-3xl font-bold mb-4 font-headline">THE CELL</h2>
            <p className="mb-4">10. The basic unit of the body is called cell. The cell is the constructive unit with which the human body is built. The human body develops from a single cell called the zygote which results from fusion of ovum (female egg cell) and the spermatozoon (male sex cell). Just as many numbers of bricks may be held in the construction of building so many different numbers of cells are found in the body. Similar cells may be collected together to form special organs and tissues with specific functions.</p>
            <h3 className="text-2xl font-bold mb-2 font-headline">11. Structure of a Cell:</h3>
            <p className="mb-4">The cell consists of a small amount of living material called Protoplasm. Protoplasm is transparent jelly like living material that forms the cell. It is surrounded by a membrane called Cell Membrane. The Protoplasm of the cell is further subdivided into Nucleoplasm and Cytoplasm. Nucleoplasm is dense and forms the nucleus that is situated centrally. Cytoplasm is the name given to the protoplasm immediately around the nucleus.</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Nucleus:</b> It is the largest organelle and is contained within the nuclear envelope.It controls cellular activities and contains genetic information.</li>
                <li><b>Nucleolus:</b> Located within the nucleus. It contains deoxyribonucleic acid (DNA)</li>
                <li><b>Mitochondria:</b> Sausage shaped structures in cytoplasm. Related with aerobic respiration and is called the powerhouse of the cell.</li>
                <li><b>Golgi bodies:</b> Consists of four to six stacked, flattened, membranous sacs. Its main function is to process, sort and deliver proteins and lipids.</li>
                <li><b>Centrosome:</b> Consists of centrioles and plays an important role during cell division</li>
                <li><b>Endoplasmic Reticulum</b>
                    <ul className="list-circle pl-5">
                        <li><b>Smooth endoplasmic Reticulum.</b> Transports substances, stores newly synthesized molecules, detoxify chemicals and releases calcium ions.</li>
                        <li><b>Rough endoplasmic Reticulum.</b> It has ribosomes attached to it.</li>
                    </ul>
                </li>
                <li><b>Ribosome:</b> Tiny spheres. They are the sites of protein synthesis.</li>
                <li><b>Flagella and cilia:</b> These are cellular projections. When they are few these are called flagella and are usually related with cell motility. When they are numerous and hair like they are called cilia. They usually cause movement of contents in one direction.</li>
                <li><b>Lysosome:</b> Spherical structures containing digestive enzymes. It functions in intracellular digestion, digestion of organelles, and digestion of cellular contents.</li>
            </ul>

             <Image
                src="https://picsum.photos/seed/fig2-1/600/400"
                alt="Cell structure"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="human cell diagram"
            />

            <h3 className="text-2xl font-bold mb-2 font-headline">12. Characteristics of a cell.</h3>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Irritability-</b> The cell has the ability to detect and respond to changes in its environment.</li>
                <li><b>Nutrition-</b> The cell is capable of absorbing fluids and dissolved substances directly through cell membrane. These can be used for growth and repair or for providing heat and energy.</li>
                <li><b>Respiration-</b> The cell has the ability to use oxygen for oxidation of nutrients. In the process it produces carbon dioxide, water, heat and energy.</li>
                <li><b>Excretion-</b> Cell is able to discharge used and waste material through the cell membrane.</li>
                <li><b>Growth and reproduction-</b> The cell has the ability to increase its size and when it reaches the limits of its growth it reproduces by dividing into two similar cells. However, blood cells and nerve cells do not reproduce.</li>
                <li><b>Movements-</b> Some cells have the power of movement. This is due to the presence of flagella.</li>
            </ul>

            <h3 className="text-2xl font-bold mb-2 font-headline">13. Functions of a cell.</h3>
            <p className="mb-2">Due to its structure and characteristics, a cell is able to perform the following functions</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Ingestion and assimilation-</b> Apart from absorbing fluids and other substances through cell membrane, some cells may also ingest materials specially the harmful ones through phagocytosis. It can also synthesize proteins, lipids and certain other substances like enzymes and hormones with the organic and inorganic elements available to it.</li>
                <li><b>Metabolism-</b> Cell can both break down and assimilate nutrients.</li>
                <li><b>Growth and repair</b></li>
                <li><b>Excretion</b></li>
                <li><b>Irritability and conductivity-</b> Due to this property the cell can perform contraction or conduction of an impulse, which is the key for all body activities.</li>
            </ul>
        </div>
    )
  },
  {
    id: "lesson-1-3",
    content: (
        <div>
            <h2 className="text-3xl font-bold mb-4 font-headline">THE TISSUES OF THE BODY</h2>
            <p className="mb-4">14. Tissue is a group of cells having same structure and function. The cells are bound together by a cement substance called intercellular substance (matrix).</p>
            <h3 className="text-2xl font-bold mb-2 font-headline">15. In the body there are four main types of tissues: -</h3>
            <ul className="list-disc pl-5 mb-4">
                <li>Epithelial Tissue</li>
                <li>Connective Tissue</li>
                <li>Muscular Tissue</li>
                <li>Nervous Tissue</li>
            </ul>
            <Image
                src="https://picsum.photos/seed/fig3-1/600/300"
                alt="Types of tissues"
                width={600}
                height={300}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="tissue types anatomy"
            />
            <h3 className="text-2xl font-bold mb-2 font-headline">16. Epithelial Tissue:</h3>
            <p className="mb-2">The main function of the epithelial tissue is</p>
            <ul className="list-disc pl-5 mb-4">
                <li>Protection</li>
                <li>Secretion</li>
                <li>Absorption</li>
            </ul>
            <p className="mb-4">17. These tissues are found in the mucous membrane and skin covering the body, the lining of hollow organs, tubular organs, blood vessels and air cells. All epithelial cells lie on a homogenous substance called basement membrane, and are cemented together by an intercellular material. There are two main types of epithelial tissues i.e. covering and lining epithelium and glandular epithelium.</p>
            <h4 className="text-xl font-bold mb-2 font-headline">a. Covering and lining epithelium:-</h4>
            <p className="mb-4">The arrangement of this epithelium is according to its location and function. Where the function is only filtration and absorption, only single layer is required and this is called simple epithelium. Where there is constant wear and tear, the epithelial cells are arranged in several layers, which is stratified or compound epithelium. Covering and lining epithelium can also be classified according to shape of the cells that is Squamous, cuboidal and columnar epithelium.</p>
            
            <h5 className="text-lg font-bold mb-2 font-headline">(i) Simple epithelium:-</h5>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Simple Squamous epithelium:-</b> This consists of single layer of flat, scale like cells. It lines the heart, blood vessels, wall of the capillaries, intestine etc. It is highly adapted for diffusion, osmosis and filtration.</li>
                <li><b>Simple cuboidal epithelium:-</b> It performs functions of secretion of many substances like mucus, perspiration and enzymes and absorption of fluids or other substances by cells.</li>
                <li><b>Simple columnar epithelium:-</b> Cells are rectangular in shape. It may be ciliated or nonciliated.</li>
            </ul>

            <h5 className="text-lg font-bold mb-2 font-headline">(ii) Stratified epithelium:-</h5>
            <p className="mb-2">It is stronger and can protect underlying tissues.</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Stratified Squamous epithelium:-</b> In the superficial layer of this type of epithelium the cells are flat and are constantly replaced as the basal cells continuously divide. The deep cells vary from cuboidal to columnar. It can be keratinized where the keratin is deposited in the surface cells. It may also be non-keratinized. The keratin waterproofs the tissues and makes it resistant to friction. It is found in the eyes, skin, oesophagus, hair and nails etc.</li>
                <li><b>Transitional epithelium:-</b> It is composed of pear shaped cells which gives appearance like cuboidal epithelium when relaxed and squamous shaped when stretched. They line the hollow structures that are subjected to expansion from within, like urinary bladder.</li>
            </ul>
            <Image
                src="https://picsum.photos/seed/fig3-2/600/400"
                alt="Columnar Ciliated Columnar Epithelium"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="columnar epithelium"
            />
            <h5 className="text-lg font-bold mb-2 font-headline">(iii) Glandular epithelium:-</h5>
            <p className="mb-2">Its main function is secretion. These are divided into two</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Exocrine glands:-</b> These secrete their products through a duct. The secretions of exocrine glands are perspiration, oil, wax and digestive enzymes.</li>
                <li><b>Endocrine glands:-</b> They are ductless glands and secrete substances called hormones.</li>
            </ul>

            <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">18. Connective tissues:</h3>
            <p className="mb-2">The main functions of connective tissues are</p>
            <ul className="list-disc pl-5 mb-4">
                <li>Binding and strengthening</li>
                <li>Protection and insulation</li>
                <li>Providing transport</li>
                <li>Energy store</li>
            </ul>
            <p className="mb-4">19. The connective tissues have ground substances and some fibers outside their cells, which is called matrix. The connective tissues are of following types: -</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Areolar Connective Tissue:</b> -These cells are loosely arranged. It is found in subcutaneous layer of skin, dermis of skin, mucous membrane, blood vessels, nerves and around body organs. It provides strength, support and elasticity.</li>
                <li><b>Adipose Connective Tissue:</b> -This tissue contains fat globules in its matrix. It is found under the skin and around the organs and joints. It forms the food reserve of the body, which the body can use in times of need. It is a bad conductor of heat; therefore it conserves body heat. It protects delicate organs and keeps them in place.</li>
                <li><b>Elastic Connective Tissue:</b> It has network of elastic fibers in its matrix. It is found in those structures of the body where elasticity is required like lungs and air passages.</li>
                <li><b>Fibrous Connective Tissue:</b> It consists of white densely packed bundles of collagen fibers in its matrix. It is very tough and strong. This type of tissue forms the ligament, fascia, sheaths and tendons. Ligament attaches bone to bone; tendon attaches muscle to bone. Fascia is a rough layer under the skin. Sheath is the fibrous covering of muscles.</li>
                <li><b>Cartilage:</b> It is a special form of connective tissue. It is tough, firm, and flexible. It forms the framework of outer ear, parts of nose, air passage and also covers the ends of the bones. It makes the ends of the bones smooth and regular so that free movements are possible. The cells of the cartilage are known as chondrocytes and its matrix contains collagen and elastic fibres.</li>
                <li><b>Bone:</b> It is a special form of connective tissue in which matrix contains collagen fibres and salts of calcium and phosphorous. Its cells are known as osteocytes. The presence of mineral salts gives rigidity to the bone. It is the hardest tissue in the body. It is of two types cancellous and compact.</li>
                <li><b>Blood:</b> It is fluid connective tissue and is contained within blood vessels.</li>
                <li><b>Lymphoid Tissue:</b> It is found in small amounts in almost all parts of the body. Lymph nodules and lymphatic organs are made up of this tissue. Their primary function is protection of the body by destroying dead cells and bacteria.</li>
            </ul>

             <Image
                src="https://picsum.photos/seed/fig3-3/600/400"
                alt="Connective tissues"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="connective tissue types"
            />
            <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">20. Muscular Tissue:</h3>
            <p className="mb-4">The main flesh of the body is formed by muscular tissue. The special characteristics of this tissue are contractility and elasticity. These properties give the power of responding to stimuli by changing its shape. The muscular tissue is composed of cylindrical fibers that correspond to the cells of other tissues. These are bound together into little bundles of fiber by a form of connective tissue, which contains a highly specialized contractile element. Muscular tissue is classified according to its function into :-</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Voluntary Muscle (striated) -</b> It is under conscious control and found in the muscles attached to the skeleton. These are also called skeletal muscles.</li>
                <li><b>Involuntary Muscle (plain) -</b> Also called as smooth or non striated muscles. These are not under conscious control and are controlled by autonomic nervous system. They are present in various internal organs.</li>
                <li><b>Cardiac Muscle-</b> It is a special type of muscle found only in the heart. Microscopically it is like striated muscle fibers but it is not under voluntary control.</li>
            </ul>

            <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">21. Nervous Tissue:</h3>
            <p className="mb-4">It is a special tissue, which forms the nervous system. i.e. brain and other parts which control all the functions of the body. It consists of two types of cells as under</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
                <li><b>Nerve Cells: -</b> It is small-specialized cell. The general structure is the same as of any ordinary cell. It has a cell body and branched short processes called dendrites, which convey stimulus to the cell body. It also has a long process, which is covered by myelin sheath giving it whitish appearance. It is called axon and it conveys impulse away from the cell body. Nerve cells are also called Neurons.</li>
                <li><b>Neuroglia-</b> These are supporting cells present in the nervous system.</li>
            </ul>
        </div>
    )
  },
]


export default function LessonPage({
  params,
}: {
  params: { lessonId: string };
}) {
  const lesson = modules
    .flatMap((module) => module.lessons)
    .find((lesson) => lesson.id === params.lessonId);

  const lessonContent = lessonContents.find(lc => lc.id === params.lessonId);

  const allLessons = modules.flatMap((module) => module.lessons);
  const currentLessonIndex = allLessons.findIndex(
    (l) => l.id === params.lessonId
  );
  const previousLesson = allLessons[currentLessonIndex - 1];
  const nextLesson = allLessons[currentLessonIndex + 1];

  if (!lesson || !lessonContent) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
       <div className="mb-8">
        <Link href="/" className="flex items-center text-primary hover:underline">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Dashboard
        </Link>
      </div>

      <article className="prose lg:prose-xl dark:prose-invert bg-card p-8 rounded-lg shadow-md">
        {lessonContent.content}
      </article>

      <div className="mt-8 flex justify-between">
        {previousLesson ? (
          <Button asChild variant="outline">
            <Link href={`/lessons/${previousLesson.id}`} className="flex items-center">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous: {previousLesson.title}
            </Link>
          </Button>
        ) : <div />}
        {nextLesson && (
          <Button asChild>
            <Link href={`/lessons/${nextLesson.id}`} className="flex items-center">
              Next: {nextLesson.title}
              <ChevronRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

    