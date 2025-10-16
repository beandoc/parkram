
'use client';

import { modules } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft, ChevronRight, BookText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { quizzes } from "@/lib/quiz-data";

type lessonContent = {
  id: string;
  content: {
    en: JSX.Element;
    hi: JSX.Element;
  };
};

const lessonContents: lessonContent[] = [
  {
    id: "lesson-1-1",
    content: {
      en: (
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
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            शारीरिक रचना और शरीर क्रिया विज्ञान का परिचय: शारीरिक रचना शब्द और तल
          </h2>
          <p className="mb-4">
            1. मानव शरीर एक बहुत ही जटिल मशीन है, जिसमें बड़ी संख्या में
            विशिष्ट भाग होते हैं। बीमार और घायलों के उपचार के लिए नर्सिंग
            सहायकों के लिए शरीर की संरचना और शरीर के कार्यों का विस्तृत ज्ञान
            आवश्यक है।
          </p>
          <p className="mb-4">
            2. मानव शरीर के बारे में ज्ञान विभिन्न कोणों से प्राप्त किया जा सकता
            है। उनमें से एक शरीर की संरचना या निर्माण का विस्तृत अध्ययन है। वह
            विज्ञान जो शरीर की स्थूल संरचना से संबंधित है, शरीर रचना विज्ञान
            कहलाता है। इसमें शरीर के विभिन्न अंग शामिल हैं, उनकी सटीक स्थिति का
            वर्णन करता है और वे अन्य भागों से कैसे संबंधित हैं। सरल शब्दों में यह
            उस सामग्री से संबंधित है जिससे शरीर का निर्माण होता है और यह सामग्री
            पूरे शरीर को बनाने के लिए कैसे व्यवस्थित होती है।
          </p>
          <p className="mb-4">
            3. शरीर का अध्ययन करने का दूसरा महत्वपूर्ण कोण शरीर के विभिन्न
            भागों के कार्य के बारे में जानना है। वह विज्ञान जो हमें विभिन्न भागों
            के कार्य के बारे में बताता है, शरीर क्रिया विज्ञान कहलाता है। यह हमें
            प्रत्येक भाग के कार्य या गतिविधि के बारे में व्यक्तिगत रूप से और एक
            दूसरे के संबंध में भी बताता है।
          </p>
          <p className="mb-4">
            4. मानव शरीर की संरचना: - 65 किलोग्राम वजन वाले एक औसत युवा वयस्क
            पुरुष का शरीर तरल और ठोस पदार्थों से निम्नानुसार बना होता है। (शरीर
            का औसत घनत्व पानी के बराबर माना जाता है ताकि 1 किलो शरीर का वजन = 1
            लीटर पानी हो)।
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>तरल पदार्थ:</b> - इसमें शरीर के वजन का 60% शामिल है, जो लगभग
              39 लीटर है। यह कुल शरीर का पानी दो प्रमुख डिब्बों में विभाजित है,
              इंट्रासेल्युलर द्रव जो कोशिका के अंदर होता है और जो शरीर के वजन का
              40% (लगभग 26 लीटर) होता है और बाह्य कोशिकीय द्रव जिसमें शरीर के वजन
              का लगभग 20% (लगभग 13 लीटर) होता है। बाह्य कोशिकीय द्रव को आगे दो
              डिब्बों में विभाजित किया गया है। अंतरालीय द्रव, जो ऊतकों को घेरता
              और स्नान कराता है, शरीर के वजन का 15% (9.5 लीटर के बराबर) होता है
              और रक्त प्लाज्मा जो परिसंचरण तंत्र के भीतर निहित होता है, शरीर के
              वजन का 5% (3.5 लीटर के बराबर) होता है। लसीका द्रव प्लाज्मा का हिस्सा
               है, जिसे फ़िल्टर किया गया है और लसीका प्रणाली के भीतर समाहित है।
            </li>
            <li>
              <b>ठोस:</b> - ठोस पदार्थ शरीर के वजन का 40% योगदान करते हैं: -
              <ul className="list-disc pl-5">
                <li>प्रोटीन 17.5%</li>
                <li>वसा 15%</li>
                <li>कार्बोहाइड्रेट 1%</li>
                <li>खनिज 6.5%</li>
              </ul>
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            5. अंग और प्रणालियाँ
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>अंग:</b> - दो या दो से अधिक विभिन्न प्रकार के ऊतकों से युक्त एक
              कार्यात्मक इकाई, जो कुछ विशेष कार्य करती है, यकृत, प्लीहा, गुर्दे,
              कान, नाक, आदि जैसे अंग कहलाती है।
            </li>
            <li>
              <b>प्रणाली:</b> - एक प्रणाली अंगों की एक व्यवस्था है जो शरीर के
              एक विशेष कार्य जैसे पाचन, उत्सर्जन, आदि को करने में संबद्ध हैं।
              मानव शरीर में निम्नलिखित प्रणालियाँ हैं
              <ul className="list-disc pl-5">
                <li>कंकाल प्रणाली: इसमें शरीर की हड्डियाँ और जोड़ होते हैं।</li>
                <li>
                  मांसपेशी प्रणाली: इसमें शरीर की स्वैच्छिक, अनैच्छिक और हृदय की
                  मांसपेशियाँ होती हैं। उनका कार्य हरकतें उत्पन्न करना है।
                </li>
                <li>
                  श्वसन प्रणाली: इसमें फेफड़े और वायु मार्ग होते हैं। यह प्रणाली
                  शरीर को ऑक्सीजन की आपूर्ति करने और शरीर से कार्बन-डाइ-ऑक्साइड
                  को हटाने के लिए है।
                </li>
                <li>
                  तंत्रिका तंत्र: इसमें मस्तिष्क, रीढ़ की हड्डी और नसें होती हैं।
                  यह प्रणाली शरीर के सभी कार्यों को नियंत्रित करती है।
                </li>
                <li>
                  परिसंचरण प्रणाली: इसमें हृदय, रक्त वाहिकाएं और रक्त होता है।
                </li>
                <li>
                  उत्सर्जन प्रणाली: इसमें गुर्दे, मूत्राशय आदि जैसे विभिन्न अंग
                  होते हैं जो अपशिष्ट उत्पादों से छुटकारा पाने में मदद करते हैं।
                </li>
                <li>
                  अंतःस्रावी प्रणाली: इसमें वाहिनीहीन ग्रंथियां होती हैं। इन
                  ग्रंथियों के स्राव को हार्मोन कहा जाता है। हार्मोन शरीर के
                  सामान्य कामकाज के लिए बहुत आवश्यक हैं।
                </li>
                <li>
                  पाचन तंत्र: इसमें कई अंग होते हैं, जो भोजन को सरल बनाने और
                  शरीर द्वारा अवशोषण के लिए उपयुक्त बनाने में मदद करते हैं।
                </li>
                <li>
                  प्रजनन प्रणाली: इस प्रणाली में ऐसे अंग होते हैं जो प्रजनन में
                  मदद करते हैं।
                </li>
                <li>
                  लसीका प्रणाली: इस प्रणाली में लसीका वाहिकाएं, लसीका नोड्स,
                  लसीका और लसीका अंग होते हैं।
                </li>
                <li>
                  विशेष इंद्रिय अंग जैसे त्वचा, आंखें, नाक, जीभ, कान आदि।
                </li>
              </ul>
            </li>
          </ul>

          <h3 className="text-2xl font-bold mb-2 font-headline">
            6. शरीर के शारीरिक अंग
          </h3>
          <ul className="list-disc pl-5 mb-4">
              <li><b>सिर:</b> सिर के ऊपरी हिस्से को कपाल और सामने के हिस्से को चेहरा कहा जाता है।</li>
              <li><b>गर्दन:</b> यह शरीर का वह हिस्सा है जो सिर को धड़ से जोड़ता है।</li>
              <li><b>धड़:</b> गर्दन से नितंब तक शरीर का मुख्य मध्य भाग धड़ कहलाता है। इसके तीन भाग हैं। ऊपरी भाग छाती या वक्ष है, मध्य भाग पेट है और निचला भाग श्रोणि है।</li>
              <li><b>अंग:</b> ये छोर हैं। दो ऊपरी और दो निचले अंग हैं।</li>
          </ul>

          <h3 className="text-2xl font-bold mb-2 font-headline">
            7. ऊपरी अंग को उप-विभाजित किया गया है: -
          </h3>
          <ul className="list-disc pl-5 mb-4">
              <li><b>बांह:</b> यह कंधे से कोहनी तक ऊपरी अंग का हिस्सा है।</li>
              <li><b>प्रकोष्ठ:</b> यह कोहनी से कलाई तक का हिस्सा है।</li>
              <li><b>हाथ:</b> यह कलाई से उंगलियों के सिरों तक का हिस्सा है।</li>
          </ul>

          <h3 className="text-2xl font-bold mb-2 font-headline">
            8. निचले अंग को इसी तरह उप-विभाजित किया गया है: -
          </h3>
          <ul className="list-disc pl-5 mb-4">
              <li><b>जांघ:</b> यह कूल्हे से घुटने तक का हिस्सा है।</li>
              <li><b>पैर:</b> यह घुटने से टखने तक का हिस्सा है।</li>
              <li><b>पैर:</b> यह टखने से पैर की उंगलियों के सिरों तक का हिस्सा है।</li>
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
            9. सामान्य शारीरिक रचना शब्द: -
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>सुपीरियर:</b> सिर की ओर या किसी संरचना के ऊपरी भाग की ओर।</li>
            <li><b>इन्फीरियर:</b> सिर से दूर या किसी संरचना के निचले हिस्से की ओर।</li>
            <li><b>एंटीरियर या वेंट्रल:</b> शरीर का अगला भाग।</li>
            <li><b>पोस्टीरियर या डोर्सल:</b> शरीर का पिछला भाग।</li>
            <li><b>मीडियल:</b> शरीर या संरचना की मध्य रेखा के करीब।</li>
            <li><b>मिडलाइन:</b> एक काल्पनिक ऊर्ध्वाधर रेखा जो शरीर को दो समान हिस्सों में विभाजित करती है।</li>
            <li><b>लेटरल:</b> शरीर या संरचना की मध्य रेखा से दूर।</li>
            <li><b>प्रॉक्सिमल:</b> किसी छोर या अंग के जुड़ाव के करीब, धड़ या संरचना के लिए; मूल बिंदु के करीब।</li>
            <li><b>डिस्टल:</b> किसी छोर या अंग के जुड़ाव से दूर, धड़ या संरचना के लिए; मूल बिंदु से दूर।</li>
            <li><b>सुपरफिशियल:</b> शरीर की सतह की ओर या उस पर।</li>
            <li><b>डीप:</b> शरीर की सतह से दूर।</li>
            <li><b>पैरिएटल:</b> किसी गुहा की बाहरी दीवार से संबंधित या उसका निर्माण करना।</li>
            <li><b>विसेरल:</b> शरीर गुहा के भीतर किसी अंग के आवरण से संबंधित।</li>
            <li><b>सैजिटल प्लेन:</b> एक काल्पनिक तल जो शरीर या अंगों को समान दाएं या बाएं हिस्सों में विभाजित करता है।</li>
            <li><b>कोरोनल प्लेन:</b> यह शरीर या अंग को एक पूर्वकाल और एक पश्च भाग में विभाजित करता है।</li>
            <li><b>ट्रांसवर्स प्लेन:</b> शरीर को बेहतर और निचले हिस्सों में विभाजित करता है</li>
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
  },
  {
    id: "lesson-1-2",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">THE CELL</h2>
          <p className="mb-4">
            10. The basic unit of the body is called cell. The cell is the
            constructive unit with which the human body is built. The human body
            develops from a single cell called the zygote which results from
            fusion of ovum (female egg cell) and the spermatozoon (male sex
            cell). Just as many numbers of bricks may be held in the construction
            of building so many different numbers of cells are found in the body.
            Similar cells may be collected together to form special organs and
            tissues with specific functions.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            11. Structure of a Cell:
          </h3>
          <p className="mb-4">
            The cell consists of a small amount of living material called
            Protoplasm. Protoplasm is transparent jelly like living material that
            forms the cell. It is surrounded by a membrane called Cell Membrane.
            The Protoplasm of the cell is further subdivided into Nucleoplasm and
            Cytoplasm. Nucleoplasm is dense and forms the nucleus that is situated
            centrally. Cytoplasm is the name given to the protoplasm immediately
            around the nucleus.
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Nucleus:</b> It is the largest organelle and is contained
              within the nuclear envelope.It controls cellular activities and
              contains genetic information.
            </li>
            <li>
              <b>Nucleolus:</b> Located within the nucleus. It contains
              deoxyribonucleic acid (DNA)
            </li>
            <li>
              <b>Mitochondria:</b> Sausage shaped structures in cytoplasm.
              Related with aerobic respiration and is called the powerhouse of
              the cell.
            </li>
            <li>
              <b>Golgi bodies:</b> Consists of four to six stacked, flattened,
              membranous sacs. Its main function is to process, sort and deliver
              proteins and lipids.
            </li>
            <li>
              <b>Centrosome:</b> Consists of centrioles and plays an important
              role during cell division
            </li>
            <li>
              <b>Endoplasmic Reticulum</b>
              <ul className="list-circle pl-5">
                <li>
                  <b>Smooth endoplasmic Reticulum.</b> Transports substances,
                  stores newly synthesized molecules, detoxify chemicals and
                  releases calcium ions.
                </li>
                <li>
                  <b>Rough endoplasmic Reticulum.</b> It has ribosomes attached
                  to it.
                </li>
              </ul>
            </li>
            <li>
              <b>Ribosome:</b> Tiny spheres. They are the sites of protein
              synthesis.
            </li>
            <li>
              <b>Flagella and cilia:</b> These are cellular projections. When
              they are few these are called flagella and are usually related with
              cell motility. When they are numerous and hair like they are called
              cilia. They usually cause movement of contents in one direction.
            </li>
            <li>
              <b>Lysosome:</b> Spherical structures containing digestive
              enzymes. It functions in intracellular digestion, digestion of
              organelles, and digestion of cellular contents.
            </li>
          </ul>

          <Image
            src="https://picsum.photos/seed/fig2-1/600/400"
            alt="Cell structure"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="human cell diagram"
          />

          <h3 className="text-2xl font-bold mb-2 font-headline">
            12. Characteristics of a cell.
          </h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Irritability-</b> The cell has the ability to detect and
              respond to changes in its environment.
            </li>
            <li>
              <b>Nutrition-</b> The cell is capable of absorbing fluids and
              dissolved substances directly through cell membrane. These can be
              used for growth and repair or for providing heat and energy.
            </li>
            <li>
              <b>Respiration-</b> The cell has the ability to use oxygen for
              oxidation of nutrients. In the process it produces carbon dioxide,
              water, heat and energy.
            </li>
            <li>
              <b>Excretion-</b> Cell is able to discharge used and waste
              material through the cell membrane.
            </li>
            <li>
              <b>Growth and reproduction-</b> The cell has the ability to
              increase its size and when it reaches the limits of its growth it
              reproduces by dividing into two similar cells. However, blood
              cells and nerve cells do not reproduce.
            </li>
            <li>
              <b>Movements-</b> Some cells have the power of movement. This is
              due to the presence of flagella.
            </li>
          </ul>

          <h3 className="text-2xl font-bold mb-2 font-headline">
            13. Functions of a cell.
          </h3>
          <p className="mb-2">
            Due to its structure and characteristics, a cell is able to perform
            the following functions
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Ingestion and assimilation-</b> Apart from absorbing fluids
              and other substances through cell membrane, some cells may also
              ingest materials specially the harmful ones through phagocytosis.
              It can also synthesize proteins, lipids and certain other
              substances like enzymes and hormones with the organic and
              inorganic elements available to it.
            </li>
            <li>
              <b>Metabolism-</b> Cell can both break down and assimilate
              nutrients.
            </li>
            <li>
              <b>Growth and repair</b>
            </li>
            <li>
              <b>Excretion</b>
            </li>
            <li>
              <b>Irritability and conductivity-</b> Due to this property the
              cell can perform contraction or conduction of an impulse, which is
              the key for all body activities.
            </li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">कोशिका</h2>
          <p className="mb-4">
            10. शरीर की मूल इकाई को कोशिका कहा जाता है। कोशिका वह रचनात्मक इकाई
            है जिससे मानव शरीर का निर्माण होता है। मानव शरीर एक एकल कोशिका से
            विकसित होता है जिसे युग्मनज कहा जाता है जो डिंब (मादा ডিম্বাণু) और
            शुक्राणु (पुरुष यौन कोशिका) के संलयन के परिणामस्वरूप होता है। जिस तरह
            इमारत के निर्माण में कई ईंटें लग सकती हैं, उसी तरह शरीर में कई
            अलग-अलग संख्या में कोशिकाएं पाई जाती हैं। समान कोशिकाओं को एक साथ
            इकट्ठा करके विशेष अंगों और ऊतकों का निर्माण किया जा सकता है जिनके
            विशिष्ट कार्य होते हैं।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            11. एक कोशिका की संरचना:
          </h3>
          <p className="mb-4">
            कोशिका में थोड़ी मात्रा में जीवित पदार्थ होता है जिसे प्रोटोप्लाज्म
            कहा जाता है। प्रोटोप्लाज्म पारदर्शी जेली जैसा जीवित पदार्थ है जो
            कोशिका बनाता है। यह एक झिल्ली से घिरा होता है जिसे कोशिका झिल्ली कहा
            जाता है। कोशिका के प्रोटोप्लाज्म को आगे न्यूक्लियोप्लाज्म और
            साइटोप्लाज्म में उप-विभाजित किया गया है। न्यूक्लियोप्लाज्म सघन होता
            है और केंद्र में स्थित नाभिक बनाता है। साइटोप्लाज्म नाभिक के तुरंत
            चारों ओर के प्रोटोप्लाज्म को दिया गया नाम है।
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>नाभिक:</b> यह सबसे बड़ा अंग है और परमाणु आवरण के भीतर निहित है।
              यह सेलुलर गतिविधियों को नियंत्रित करता है और इसमें आनुवंशिक
              जानकारी होती है।
            </li>
            <li>
              <b>केंद्रिका:</b> नाभिक के भीतर स्थित है। इसमें डीऑक्सीराइबोन्यूक्लिक
              एसिड (डीएनए) होता है
            </li>
            <li>
              <b>माइटोकॉन्ड्रिया:</b> साइटोप्लाज्म में सॉसेज के आकार की संरचनाएं।
              एरोबिक श्वसन से संबंधित और इसे कोशिका का पावरहाउस कहा जाता है।
            </li>
            <li>
              <b>गॉल्जी बॉडीज:</b> इसमें चार से छह स्टैक्ड, चपटे, झिल्लीदार थैली
              होते हैं। इसका मुख्य कार्य प्रोटीन और लिपिड को संसाधित करना, छांटना
              और वितरित करना है।
            </li>
            <li>
              <b>सेंट्रोसोम:</b> इसमें सेंट्रीओल होते हैं और कोशिका विभाजन के दौरान
              एक महत्वपूर्ण भूमिका निभाते हैं
            </li>
            <li>
              <b>एंडोप्लाज्मिक रेटिकुलम</b>
              <ul className="list-circle pl-5">
                <li>
                  <b>चिकना एंडोप्लाज्मिक रेटिकुलम।</b> पदार्थों का परिवहन करता
                  है, नए संश्लेषित अणुओं को संग्रहीत करता है, रसायनों को
                  विषहरण करता है और कैल्शियम आयनों को छोड़ता है।
                </li>
                <li>
                  <b>खुरदरा एंडोप्लाज्मिक रेटिकुलम।</b> इसमें राइबोसोम जुड़े
                  होते हैं।
                </li>
              </ul>
            </li>
            <li>
              <b>राइबोसोम:</b> छोटे गोले। वे प्रोटीन संश्लेषण के स्थल हैं।
            </li>
            <li>
              <b>फ्लैगेला और सिलिया:</b> ये सेलुलर अनुमान हैं। जब वे कुछ होते
              हैं तो उन्हें फ्लैगेला कहा जाता है और आमतौर पर कोशिका की गतिशीलता
              से संबंधित होते हैं। जब वे कई और बालों की तरह होते हैं तो उन्हें
              सिलिया कहा जाता है। वे आमतौर पर सामग्री को एक दिशा में ले जाने का
              कारण बनते हैं।
            </li>
            <li>
              <b>लाइसोसोम:</b> पाचन एंजाइम युक्त गोलाकार संरचनाएं। यह
              इंट्रासेल्युलर पाचन, ऑर्गेनेल के पाचन और सेलुलर सामग्री के पाचन में
              कार्य करता है।
            </li>
          </ul>

          <Image
            src="https://picsum.photos/seed/fig2-1/600/400"
            alt="Cell structure"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="human cell diagram"
          />

          <h3 className="text-2xl font-bold mb-2 font-headline">
            12. एक कोशिका की विशेषताएं।
          </h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>चिड़चिड़ापन-</b> कोशिका में अपने वातावरण में होने वाले परिवर्तनों
              का पता लगाने और उन पर प्रतिक्रिया करने की क्षमता होती है।
            </li>
            <li>
              <b>पोषण-</b> कोशिका सीधे कोशिका झिल्ली के माध्यम से तरल पदार्थ और
              घुले हुए पदार्थों को अवशोषित करने में सक्षम है। इनका उपयोग वृद्धि
              और मरम्मत के लिए या गर्मी और ऊर्जा प्रदान करने के लिए किया जा सकता
              है।
            </li>
            <li>
              <b>श्वसन-</b> कोशिका में पोषक तत्वों के ऑक्सीकरण के लिए ऑक्सीजन का
              उपयोग करने की क्षमता होती है। इस प्रक्रिया में यह कार्बन डाइऑक्साइड,
              पानी, गर्मी और ऊर्जा का उत्पादन करती है।
            </li>
            <li>
              <b>उत्सर्जन-</b> कोशिका झिल्ली के माध्यम से उपयोग किए गए और अपशिष्ट
              पदार्थों को बाहर निकालने में सक्षम है।
            </li>
<li>
              <b>वृद्धि और प्रजनन-</b> कोशिका में अपने आकार को बढ़ाने की क्षमता
              होती है और जब यह अपनी वृद्धि की सीमा तक पहुँच जाती है तो यह दो समान
              कोशिकाओं में विभाजित होकर प्रजनन करती है। हालांकि, रक्त कोशिकाएं और
              तंत्रिका कोशिकाएं प्रजनन नहीं करती हैं।
            </li>
            <li>
              <b>गति-</b> कुछ कोशिकाओं में गति करने की शक्ति होती है। यह फ्लैगेला
              की उपस्थिति के कारण होता है।
            </li>
          </ul>

          <h3 className="text-2xl font-bold mb-2 font-headline">
            13. एक कोशिका के कार्य।
          </h3>
          <p className="mb-2">
            इसकी संरचना और विशेषताओं के कारण, एक कोशिका निम्नलिखित कार्य करने
            में सक्षम है
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>अंतर्ग्रहण और आत्मसात-</b> कोशिका झिल्ली के माध्यम से तरल पदार्थ
              और अन्य पदार्थों को अवशोषित करने के अलावा, कुछ कोशिकाएं
              फागोसाइटोसिस के माध्यम से विशेष रूप से हानिकारक पदार्थों को भी निगल
              सकती हैं। यह उपलब्ध कार्बनिक और अकार्बनिक तत्वों के साथ प्रोटीन,
              लिपिड और एंजाइम और हार्मोन जैसे कुछ अन्य पदार्थों को भी संश्लेषित
              कर सकती है।
            </li>
            <li>
              <b>चयापचय-</b> कोशिका पोषक तत्वों को तोड़ सकती है और आत्मसात कर
              सकती है।
            </li>
            <li>
              <b>वृद्धि और मरम्मत</b>
            </li>
            <li>
              <b>उत्सर्जन</b>
            </li>
            <li>
              <b>चिड़चिड़ापन और चालकता-</b> इस गुण के कारण कोशिका संकुचन या आवेग
              का संचालन कर सकती है, जो शरीर की सभी गतिविधियों के लिए महत्वपूर्ण
              है।
            </li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-1-3",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            THE TISSUES OF THE BODY
          </h2>
          <p className="mb-4">
            14. Tissue is a group of cells having same structure and function.
            The cells are bound together by a cement substance called
            intercellular substance (matrix).
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            15. In the body there are four main types of tissues: -
          </h3>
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
          <h3 className="text-2xl font-bold mb-2 font-headline">
            16. Epithelial Tissue:
          </h3>
          <p className="mb-2">The main function of the epithelial tissue is</p>
          <ul className="list-disc pl-5 mb-4">
            <li>Protection</li>
            <li>Secretion</li>
            <li>Absorption</li>
          </ul>
          <p className="mb-4">
            17. These tissues are found in the mucous membrane and skin covering
            the body, the lining of hollow organs, tubular organs, blood vessels
            and air cells. All epithelial cells lie on a homogenous substance
            called basement membrane, and are cemented together by an
            intercellular material. There are two main types of epithelial
            tissues i.e. covering and lining epithelium and glandular epithelium.
          </p>
          <h4 className="text-xl font-bold mb-2 font-headline">
            a. Covering and lining epithelium:-
          </h4>
          <p className="mb-4">
            The arrangement of this epithelium is according to its location and
            function. Where the function is only filtration and absorption, only
            single layer is required and this is
            called simple epithelium. Where there is constant wear and tear, the
            epithelial cells are arranged in several
            layers, which is stratified or compound epithelium. Covering and
            lining epithelium can also be classified
            according to shape of the cells that is Squamous, cuboidal and
            columnar epithelium.
          </p>

          <h5 className="text-lg font-bold mb-2 font-headline">
            (i) Simple epithelium:-
          </h5>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Simple Squamous epithelium:-</b> This consists of single layer
              of flat, scale like cells. It lines the heart, blood vessels, wall
              of the capillaries, intestine etc. It is highly adapted for
              diffusion, osmosis and filtration.
            </li>
            <li>
              <b>Simple cuboidal epithelium:-</b> It performs functions of
              secretion of many substances like mucus, perspiration and enzymes
              and absorption of fluids or other substances by cells.
            </li>
            <li>
              <b>Simple columnar epithelium:-</b> Cells are rectangular in
              shape. It may be ciliated or nonciliated.
            </li>
          </ul>

          <h5 className="text-lg font-bold mb-2 font-headline">
            (ii) Stratified epithelium:-
          </h5>
          <p className="mb-2">
            It is stronger and can protect underlying tissues.
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Stratified Squamous epithelium:-</b> In the superficial layer
              of this type of epithelium the cells are flat and are constantly
              replaced as the basal cells continuously divide. The deep cells
              vary from cuboidal to columnar. It can be keratinized where the
              keratin is deposited in the surface cells. It may also be
              non-keratinized. The keratin waterproofs the tissues and makes it
              resistant to friction. It is found in the eyes, skin, oesophagus,
              hair and nails etc.
            </li>
            <li>
              <b>Transitional epithelium:-</b> It is composed of pear shaped
              cells which gives appearance like cuboidal epithelium when relaxed
              and squamous shaped when stretched. They line the hollow structures
              that are subjected to expansion from within, like urinary bladder.
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig3-2/600/400"
            alt="Columnar Ciliated Columnar Epithelium"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="columnar epithelium"
          />
          <h5 className="text-lg font-bold mb-2 font-headline">
            (iii) Glandular epithelium:-
          </h5>
          <p className="mb-2">Its main function is secretion. These are divided into two</p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Exocrine glands:-</b> These secrete their products through a
              duct. The secretions of exocrine glands are perspiration, oil, wax
              and digestive enzymes.
            </li>
            <li>
              <b>Endocrine glands:-</b> They are ductless glands and secrete
              substances called hormones.
            </li>
          </ul>

          <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">
            18. Connective tissues:
          </h3>
          <p className="mb-2">The main functions of connective tissues are</p>
          <ul className="list-disc pl-5 mb-4">
            <li>Binding and strengthening</li>
            <li>Protection and insulation</li>
            <li>Providing transport</li>
            <li>Energy store</li>
          </ul>
          <p className="mb-4">
            19. The connective tissues have ground substances and some fibers
            outside their cells, which is called matrix. The connective tissues
            are of following types: -
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Areolar Connective Tissue:</b> -These cells are loosely
              arranged. It is found in subcutaneous layer of skin, dermis of
              skin, mucous membrane, blood vessels, nerves and around body
              organs. It provides strength, support and elasticity.
            </li>
            <li>
              <b>Adipose Connective Tissue:</b> -This tissue contains fat
              globules in its matrix. It is found under the
              skin and around the organs and joints. It forms the food reserve of
              the body, which the body can use in
              times of need. It is a bad conductor of heat; therefore it
              conserves body heat. It protects delicate organs
              and keeps them in place.
            </li>
            <li>
              <b>Elastic Connective Tissue:</b> It has network of elastic fibers
              in its matrix. It is found in those structures of the body where
              elasticity is required like lungs and air passages.
            </li>
            <li>
              <b>Fibrous Connective Tissue:</b> It consists of white densely
              packed bundles of collagen fibers in its matrix. It is very tough
              and strong. This type of tissue forms the ligament, fascia, sheaths
              and tendons. Ligament attaches bone to bone; tendon attaches muscle
              to bone. Fascia is a rough layer under the
              skin. Sheath is the fibrous covering of muscles.
            </li>
            <li>
              <b>Cartilage:</b> It is a special form of connective tissue. It is
              tough, firm, and flexible. It forms the
              framework of outer ear, parts of nose, air passage and also covers
              the ends of the bones. It makes the
              ends of the bones smooth and regular so that free movements are
              possible. The cells of the cartilage are
              known as chondrocytes and its matrix contains collagen and elastic
              fibres.
            </li>
            <li>
              <b>Bone:</b> It is a special form of connective tissue in which
              matrix contains collagen fibres and salts
              of calcium and phosphorous. Its cells are known as osteocytes. The
              presence of mineral salts gives
              rigidity to the bone. It is the hardest tissue in the body. It is of
              two types cancellous and compact.
            </li>
            <li>
              <b>Blood:</b> It is fluid connective tissue and is contained within
              blood vessels.
            </li>
            <li>
              <b>Lymphoid Tissue:</b> It is found in small amounts in almost all
              parts of the body. Lymph nodules
              and lymphatic organs are made up of this tissue. Their primary
              function is protection of the body by
              destroying dead cells and bacteria.
            </li>
          </ul>

          <Image
            src="https://picsum.photos/seed/fig3-3/600/400"
            alt="Connective tissues"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="connective tissue types"
          />
          <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">
            20. Muscular Tissue:
          </h3>
          <p className="mb-4">
            The main flesh of the body is formed by muscular tissue. The special
            characteristics of this tissue are contractility and elasticity. These
            properties give the power of responding to stimuli by changing
            its shape. The muscular tissue is composed of cylindrical fibers that
            correspond to the cells of other tissues.
            These are bound together into little bundles of fiber by a form of
            connective tissue, which contains a highly
            specialized contractile element. Muscular tissue is classified
            according to its function into :-
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Voluntary Muscle (striated) -</b> It is under conscious control
              and found in the muscles attached to
              the skeleton. These are also called skeletal muscles.
            </li>
            <li>
              <b>Involuntary Muscle (plain) -</b> Also called as smooth or non
              striated muscles. These are not under
              conscious control and are controlled by autonomic nervous system.
              They are present in various internal
              organs.
            </li>
            <li>
              <b>Cardiac Muscle-</b> It is a special type of muscle found only
              in the heart. Microscopically it is like
              striated muscle fibers but it is not under voluntary control.
            </li>
          </ul>

          <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">
            21. Nervous Tissue:
          </h3>
          <p className="mb-4">
            It is a special tissue, which forms the nervous system. i.e. brain
            and other parts which control all the functions of the body. It
            consists of two types of cells as under
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Nerve Cells: -</b> It is small-specialized cell. The general
              structure is the same as of any ordinary
              cell. It has a cell body and branched short processes called
              dendrites, which convey stimulus to the cell
              body. It also has a long process, which is covered by myelin sheath
              giving it whitish appearance. It is
              called axon and it conveys impulse away from the cell body. Nerve
              cells are also called Neurons.
            </li>
            <li>
              <b>Neuroglia-</b> These are supporting cells present in the nervous
              system.
            </li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            शरीर के ऊतक
          </h2>
          <p className="mb-4">
            14. ऊतक समान संरचना और कार्य वाली कोशिकाओं का एक समूह है। कोशिकाएं
            एक सीमेंट पदार्थ द्वारा एक साथ बंधी होती हैं जिसे अंतरकोशिकीय पदार्थ
            (मैट्रिक्स) कहा जाता है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            15. शरीर में चार मुख्य प्रकार के ऊतक होते हैं: -
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li>उपकला ऊतक</li>
            <li>संयोजी ऊतक</li>
            <li>मांसपेशी ऊतक</li>
            <li>तंत्रिका ऊतक</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig3-1/600/300"
            alt="Types of tissues"
            width={600}
            height={300}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="tissue types anatomy"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">
            16. उपकला ऊतक:
          </h3>
          <p className="mb-2">उपकला ऊतक का मुख्य कार्य है</p>
          <ul className="list-disc pl-5 mb-4">
            <li>सुरक्षा</li>
            <li>स्राव</li>
            <li>अवशोषण</li>
          </ul>
          <p className="mb-4">
            17. ये ऊतक श्लेष्म झिल्ली और शरीर को ढकने वाली त्वचा, खोखले अंगों,
            ट्यूबलर अंगों, रक्त वाहिकाओं और वायु कोशिकाओं की परत में पाए जाते
            हैं। सभी उपकला कोशिकाएं आधार झिल्ली नामक एक सजातीय पदार्थ पर स्थित
            होती हैं, और एक अंतरकोशिकीय सामग्री द्वारा एक साथ सीमेंटेड होती हैं।
            उपकला ऊतक दो मुख्य प्रकार के होते हैं अर्थात कवरिंग और लाइनिंग
            उपकला और ग्रंथियों संबंधी उपकला।
          </p>
          <h4 className="text-xl font-bold mb-2 font-headline">
            a. कवरिंग और लाइनिंग उपकला:-
          </h4>
          <p className="mb-4">
            इस उपकला की व्यवस्था इसके स्थान और कार्य के अनुसार होती है। जहां
            कार्य केवल निस्पंदन और अवशोषण है, केवल एकल परत की आवश्यकता होती है
            और इसे सरल उपकला कहा जाता है। जहां निरंतर टूट-फूट होती है, वहां
            उपकला कोशिकाएं कई परतों में व्यवस्थित होती हैं, जो स्तरीकृत या यौगिक
            उपकला है। कवरिंग और लाइनिंग उपकला को कोशिकाओं के आकार के अनुसार भी
            वर्गीकृत किया जा सकता है जो स्क्वैमस, क्यूबोइडल और कॉलमर उपकला है।
          </p>

          <h5 className="text-lg font-bold mb-2 font-headline">
            (i) सरल उपकला:-
          </h5>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>सरल स्क्वैमस उपकला:-</b> इसमें चपटी, पपड़ी जैसी कोशिकाओं की एक
              परत होती है। यह हृदय, रक्त वाहिकाओं, केशिकाओं की दीवार, आंत आदि
              को रेखांकित करती है। यह प्रसार, परासरण और निस्पंदन के लिए अत्यधिक
              अनुकूलित है।
            </li>
            <li>
              <b>सरल क्यूबोइडल उपकला:-</b> यह बलगम, पसीना और एंजाइम जैसे कई
              पदार्थों के स्राव और कोशिकाओं द्वारा तरल पदार्थ या अन्य पदार्थों के
              अवशोषण के कार्य करता है।
            </li>
            <li>
              <b>सरल कॉलमर उपकला:-</b> कोशिकाएं आकार में आयताकार होती हैं। यह
              सिलिअटेड या नॉनसिलिएटेड हो सकती है।
            </li>
          </ul>

          <h5 className="text-lg font-bold mb-2 font-headline">
            (ii) स्तरीकृत उपकला:-
          </h5>
          <p className="mb-2">यह मजबूत है और अंतर्निहित ऊतकों की रक्षा कर सकता है।</p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>स्तरीकृत स्क्वैमस उपकला:-</b> इस प्रकार की उपकला की सतही परत में
              कोशिकाएं चपटी होती हैं और लगातार प्रतिस्थापित होती रहती हैं क्योंकि
              आधारीय कोशिकाएं लगातार विभाजित होती रहती हैं। गहरी कोशिकाएं
              क्यूबोइडल से लेकर कॉलमर तक भिन्न होती हैं। यह केराटिनाइज्ड हो सकती
              है जहां केराटिन सतह कोशिकाओं में जमा होता है। यह नॉन-केराटिनाइज्ड
              भी हो सकती है। केराटिन ऊतकों को जलरोधक बनाता है और इसे घर्षण के
              प्रतिरोधी बनाता है। यह आंखों, त्वचा, अन्नप्रणाली, बाल और नाखून आदि
              में पाया जाता है।
            </li>
            <li>
              <b>संक्रमणकालीन उपकला:-</b> यह नाशपाती के आकार की कोशिकाओं से बना
              होता है जो आराम करने पर क्यूबोइडल उपकला जैसा दिखता है और खिंचने पर
              स्क्वैमस आकार का होता है। वे खोखले संरचनाओं को रेखांकित करते हैं जो
              अंदर से विस्तार के अधीन हैं, जैसे मूत्राशय।
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig3-2/600/400"
            alt="Columnar Ciliated Columnar Epithelium"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="columnar epithelium"
          />
          <h5 className="text-lg font-bold mb-2 font-headline">
            (iii) ग्रंथियों संबंधी उपकला:-
          </h5>
          <p className="mb-2">इसका मुख्य कार्य स्राव है। इन्हें दो भागों में बांटा गया है</p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>बहिःस्रावी ग्रंथियां:-</b> ये अपने उत्पादों को एक वाहिनी के
              माध्यम से स्रावित करती हैं। बहिःस्रावी ग्रंथियों के स्राव पसीना,
              तेल, मोम और पाचन एंजाइम हैं।
            </li>
            <li>
              <b>अंतःस्रावी ग्रंथियां:-</b> ये वाहिनीहीन ग्रंथियां हैं और हार्मोन
              नामक पदार्थ स्रावित करती हैं।
            </li>
          </ul>

          <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">
            18. संयोजी ऊतक:
          </h3>
          <p className="mb-2">संयोजी ऊतकों के मुख्य कार्य हैं</p>
          <ul className="list-disc pl-5 mb-4">
            <li>बंधन और मजबूती</li>
            <li>सुरक्षा और इन्सुलेशन</li>
            <li>परिवहन प्रदान करना</li>
            <li>ऊर्जा भंडार</li>
          </ul>
          <p className="mb-4">
            19. संयोजी ऊतकों में जमीनी पदार्थ और उनकी कोशिकाओं के बाहर कुछ फाइबर
            होते हैं, जिसे मैट्रिक्स कहा जाता है। संयोजी ऊतक निम्नलिखित प्रकार के
            होते हैं: -
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>एरिओलर संयोजी ऊतक:</b> -ये कोशिकाएं शिथिल रूप से व्यवस्थित
              होती हैं। यह त्वचा की चमड़े के नीचे की परत, त्वचा के डर्मिस, श्लेष्म
              झिल्ली, रक्त वाहिकाओं, नसों और शरीर के अंगों के आसपास पाया जाता
              है। यह शक्ति, समर्थन और लोच प्रदान करता है।
            </li>
            <li>
              <b>वसा ऊतक:</b> -इस ऊतक में इसके मैट्रिक्स में वसा ग्लोब्यूल्स होते
              हैं। यह त्वचा के नीचे और अंगों और जोड़ों के आसपास पाया जाता है। यह
              शरीर का खाद्य भंडार बनाता है, जिसका उपयोग शरीर जरूरत के समय कर
              सकता है। यह गर्मी का एक बुरा संवाहक है; इसलिए यह शरीर की गर्मी को
              संरक्षित करता है। यह नाजुक अंगों की रक्षा करता है और उन्हें जगह पर
              रखता है।
            </li>
            <li>
              <b>लोचदार संयोजी ऊतक:</b> इसके मैट्रिक्स में लोचदार फाइबर का
              नेटवर्क होता है। यह शरीर की उन संरचनाओं में पाया जाता है जहां
              फेफड़ों और वायु मार्गों जैसी लोच की आवश्यकता होती है।
            </li>
            <li>
              <b>रेशेदार संयोजी ऊतक:</b> इसमें इसके मैट्रिक्स में कोलेजन फाइबर
              के सफेद घने पैक बंडल होते हैं। यह बहुत सख्त और मजबूत होता है। इस
              प्रकार का ऊतक लिगामेंट, फासिआ, शीथ और टेंडन बनाता है। लिगामेंट हड्डी
              को हड्डी से जोड़ता है; टेंडन मांसपेशियों को हड्डी से जोड़ता है।
              फासिआ त्वचा के नीचे एक खुरदरी परत है। शीथ मांसपेशियों का रेशेदार
              आवरण है।
            </li>
            <li>
              <b>उपास्थि:</b> यह संयोजी ऊतक का एक विशेष रूप है। यह सख्त, दृढ़ और
              लचीला होता है। यह बाहरी कान, नाक के कुछ हिस्सों, वायु मार्ग का ढांचा
              बनाता है और हड्डियों के सिरों को भी ढकता है। यह हड्डियों के सिरों
              को चिकना और नियमित बनाता है ताकि मुक्त हरकतें संभव हो सकें।
              उपास्थि की कोशिकाओं को चोंड्रोसाइट्स के रूप में जाना जाता है और
              इसके मैट्रिक्स में कोलेजन और लोचदार फाइबर होते हैं।
            </li>
            <li>
              <b>हड्डी:</b> यह संयोजी ऊतक का एक विशेष रूप है जिसमें मैट्रिक्स में
              कोलेजन फाइबर और कैल्शियम और फास्फोरस के लवण होते हैं। इसकी
              कोशिकाओं को ओस्टियोसाइट्स के रूप में जाना जाता है। खनिज लवणों की
              उपस्थिति हड्डी को कठोरता प्रदान करती है। यह शरीर का सबसे कठोर ऊतक
              है। यह दो प्रकार का होता है कैंसलस और कॉम्पैक्ट।
            </li>
            <li>
              <b>रक्त:</b> यह तरल संयोजी ऊतक है और रक्त वाहिकाओं के भीतर निहित
              है।
            </li>
            <li>
              <b>लिम्फोइड ऊतक:</b> यह शरीर के लगभग सभी भागों में थोड़ी मात्रा में
              पाया जाता है। लिम्फ नोड्यूल और लसीका अंग इस ऊतक से बने होते हैं।
              उनका प्राथमिक कार्य मृत कोशिकाओं और जीवाणुओं को नष्ट करके शरीर की
              रक्षा करना है।
            </li>
          </ul>

          <Image
            src="https://picsum.photos/seed/fig3-3/600/400"
            alt="Connective tissues"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="connective tissue types"
          />
          <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">
            20. मांसपेशी ऊतक:
          </h3>
          <p className="mb-4">
            शरीर का मुख्य मांस मांसपेशी ऊतक द्वारा बनता है। इस ऊतक की विशेष
            विशेषताएं सिकुड़न और लोच हैं। ये गुण अपनी आकृति बदलकर उत्तेजनाओं पर
            प्रतिक्रिया करने की शक्ति देते हैं। मांसपेशी ऊतक बेलनाकार फाइबर से
            बना होता है जो अन्य ऊतकों की कोशिकाओं के अनुरूप होता है। ये एक प्रकार
            के संयोजी ऊतक द्वारा फाइबर के छोटे बंडलों में एक साथ बंधे होते हैं,
            जिसमें एक अत्यधिक विशिष्ट सिकुड़ा हुआ तत्व होता है। मांसपेशी ऊतक को
            इसके कार्य के अनुसार वर्गीकृत किया गया है: -
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>स्वैच्छिक मांसपेशी (धारीदार) -</b> यह सचेत नियंत्रण में है और
              कंकाल से जुड़ी मांसपेशियों में पाई जाती है। इन्हें कंकाल की
              मांसपेशियां भी कहा जाता है।
            </li>
            <li>
              <b>अनैच्छिक मांसपेशी (सादा) -</b> इसे चिकनी या गैर धारीदार
              मांसपेशियां भी कहा जाता है। ये सचेत नियंत्रण में नहीं हैं और
              स्वायत्त तंत्रिका तंत्र द्वारा नियंत्रित होती हैं। वे विभिन्न
              आंतरिक अंगों में मौजूद हैं।
            </li>
            <li>
              <b>कार्डियक मांसपेशी-</b> यह एक विशेष प्रकार की मांसपेशी है जो केवल
              हृदय में पाई जाती है। सूक्ष्म रूप से यह धारीदार मांसपेशी फाइबर की
              तरह है लेकिन यह स्वैच्छिक नियंत्रण में नहीं है।
            </li>
</ul>

          <h3 className="text-2xl font-bold mt-6 mb-2 font-headline">
            21. तंत्रिका ऊतक:
          </h3>
          <p className="mb-4">
            यह एक विशेष ऊतक है, जो तंत्रिका तंत्र बनाता है। यानी मस्तिष्क और
            अन्य भाग जो शरीर के सभी कार्यों को नियंत्रित करते हैं। इसमें दो
            प्रकार की कोशिकाएं होती हैं जैसा कि नीचे दिया गया है
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>तंत्रिका कोशिकाएं: -</b> यह छोटी-विशेष कोशिका है। सामान्य
              संरचना किसी भी साधारण कोशिका के समान है। इसमें एक कोशिका शरीर और
              शाखित छोटी प्रक्रियाएं होती हैं जिन्हें डेन्ड्राइट कहा जाता है, जो
              उत्तेजना को कोशिका शरीर तक पहुंचाती हैं। इसमें एक लंबी प्रक्रिया
              भी होती है, जो माइलिन शीथ से ढकी होती है जो इसे सफेद रंग देती है।
              इसे एक्सोन कहा जाता है और यह आवेग को कोशिका शरीर से दूर पहुंचाता
              है। तंत्रिका कोशिकाओं को न्यूरॉन्स भी कहा जाता है।
            </li>
            <li>
              <b>न्यूरोग्लिया-</b> ये तंत्रिका तंत्र में मौजूद सहायक कोशिकाएं हैं।
            </li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-2-1",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            SKELETAL SYSTEM: INTRODUCTION TO SKELETAL SYSTEM
          </h2>
          <p className="mb-4">
            22. The skeleton is the bony framework of the body. Bones are main organs of support and locomotion.
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>Structure of Bones:</b> A thin membrane called periosteum which is rich in blood vessels and
              supplies the blood to bone, covers each bone. In some places the cells are loosely arranged and at other
              places it is very dense like marble. The loosely arranged bone is called spongy or cancellous bone and
              densely arranged bone is called compact bone. Some bones are hollow from inside and this canal is
              called medullary canal. The medullary canal and spaces between the spongy bones are filled with bone
              marrow.
            </li>
            <li>
              <b>Bone Marrow:</b> Bone marrow is of two distinct types
              <ul className="list-circle pl-5">
                <li>
                  <b>Red bone marrow.</b> At birth all bones are filled throughout their length with red bone
                  marrow but with increasing age the red marrow is replaced by the yellow bone marrow. In the
                  adults the red bone marrow is present in vertebrae, sternum, ribs, scapula, skull and pelvis. Its
                  function is formation of blood cells.
                </li>
                <li>
                  <b>Yellow bone marrow:</b> It is found in central part of long bone. It consists of large amount
                  of fatty connective tissue with few blood vessels and marrow cells. Yellow bone marrow acts as a
                  fat reservoir
                </li>
              </ul>
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            23. Classification of bones- Bones of the body can be classified according to their shapes in following five types: -
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Long bones-</b> These bones are long and tubular. They are confined to limbs. Each bone has got ends and shaft. The shaft consists of a hollow canal called medullary canal e.g. bones of the limbs.</li>
            <li><b>Short bones-</b> These bones are cubical i.e. length and breadth is more or less equal, e.g. bones of wrist and ankle.</li>
            <li><b>Flat bones-</b> These bones are flat like plates, e.g. bones of cranium (skull).</li>
            <li><b>Irregular bones-</b> Irregular or mixed shape, e.g. Vertebra.</li>
            <li><b>Sesamoid bones-</b>They are developed in the tendons of muscles around the joints e.g. Patella.</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig4-1/600/400"
            alt="Classification of bones according to their shapes"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="bone shapes classification"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">
            24. Functions of bone
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Bones form the rigid framework of the body.</li>
            <li>Bones help in transmitting the weight of the body to the ground.</li>
            <li>Bones protect important organs of the body like brain, heart, etc., from external injuries.</li>
            <li>Bones give attachment to muscles.</li>
            <li>Bones help in movements of various parts of the body in locomotion.</li>
            <li>It houses the blood forming bone marrow.</li>
            <li>Mineral storage especially calcium phosphate.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            25. Description of bones - Anatomical terms
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Process:</b>Any marked prominence over a bone is called process.</li>
            <li><b>Condyle:</b> A round process is called condyle.</li>
            <li><b>Trochanter:</b> A large process is called Trochanter.</li>
            <li><b>Tuberosity:</b> Small process is called Tuberosity.</li>
            <li><b>Foramen:</b> Any hole in a bone is called foramen.</li>
            <li><b>Fossa:</b> A depression in a bone is called fossa.</li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            कंकाल प्रणाली: कंकाल प्रणाली का परिचय
          </h2>
          <p className="mb-4">
            22. कंकाल शरीर का हड्डी का ढांचा है। हड्डियाँ समर्थन और हरकत के मुख्य अंग हैं।
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>हड्डियों की संरचना:</b> पेरीओस्टेम नामक एक पतली झिल्ली जो रक्त वाहिकाओं से भरपूर होती है और हड्डी को रक्त की आपूर्ति करती है, प्रत्येक हड्डी को ढकती है। कुछ स्थानों पर कोशिकाएं शिथिल रूप से व्यवस्थित होती हैं और अन्य स्थानों पर यह संगमरमर की तरह बहुत घनी होती है। शिथिल रूप से व्यवस्थित हड्डी को स्पंजी या कैंसलस हड्डी कहा जाता है और घनी रूप से व्यवस्थित हड्डी को कॉम्पैक्ट हड्डी कहा जाता है। कुछ हड्डियाँ अंदर से खोखली होती हैं और इस नहर को मेडुलरी नहर कहा जाता है। मेडुलरी नहर और स्पंजी हड्डियों के बीच के स्थान अस्थि मज्जा से भरे होते हैं।
            </li>
            <li>
              <b>अस्थि मज्जा:</b> अस्थि मज्जा दो अलग-अलग प्रकार का होता है
              <ul className="list-circle pl-5">
                <li>
                  <b>लाल अस्थि मज्जा।</b> जन्म के समय सभी हड्डियाँ अपनी पूरी लंबाई में लाल अस्थि मज्जा से भरी होती हैं लेकिन बढ़ती उम्र के साथ लाल मज्जा को पीले अस्थि मज्जा से बदल दिया जाता है। वयस्कों में लाल अस्थि मज्जा कशेरुकाओं, उरोस्थि, पसलियों, स्कैपुला, खोपड़ी और श्रोणि में मौजूद होता है। इसका कार्य रक्त कोशिकाओं का निर्माण है।
                </li>
                <li>
                  <b>पीला अस्थि मज्जा:</b> यह लंबी हड्डी के मध्य भाग में पाया जाता है। इसमें बड़ी मात्रा में वसायुक्त संयोजी ऊतक होते हैं जिनमें कुछ रक्त वाहिकाएं और मज्जा कोशिकाएं होती हैं। पीला अस्थि मज्जा वसा भंडार के रूप में कार्य करता है
                </li>
              </ul>
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            23. हड्डियों का वर्गीकरण- शरीर की हड्डियों को उनके आकार के अनुसार निम्नलिखित पांच प्रकारों में वर्गीकृत किया जा सकता है: -
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>लंबी हड्डियाँ-</b> ये हड्डियाँ लंबी और नलीदार होती हैं। वे अंगों तक ही सीमित हैं। प्रत्येक हड्डी में सिरे और शाफ्ट होते हैं। शाफ्ट में एक खोखली नहर होती है जिसे मेडुलरी नहर कहा जाता है जैसे अंगों की हड्डियाँ।</li>
            <li><b>छोटी हड्डियाँ-</b> ये हड्डियाँ घनाकार होती हैं यानी लंबाई और चौड़ाई कमोबेश बराबर होती है, जैसे कलाई और टखने की हड्डियाँ।</li>
            <li><b>चपटी हड्डियाँ-</b> ये हड्डियाँ प्लेटों की तरह चपटी होती हैं, जैसे कपाल (खोपड़ी) की हड्डियाँ।</li>
            <li><b>अनियमित हड्डियाँ-</b> अनियमित या मिश्रित आकार, जैसे कशेरुका।</li>
            <li><b>सेमोइड हड्डियाँ-</b>वे जोड़ों के आसपास की मांसपेशियों के टेंडन में विकसित होती हैं जैसे पटेला।</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig4-1/600/400"
            alt="Classification of bones according to their shapes"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="bone shapes classification"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">
            24. हड्डी के कार्य
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li>हड्डियाँ शरीर का कठोर ढाँचा बनाती हैं।</li>
            <li>हड्डियाँ शरीर के वजन को जमीन पर स्थानांतरित करने में मदद करती हैं।</li>
            <li>हड्डियाँ शरीर के महत्वपूर्ण अंगों जैसे मस्तिष्क, हृदय आदि को बाहरी चोटों से बचाती हैं।</li>
            <li>हड्डियाँ मांसपेशियों को जुड़ाव देती हैं।</li>
            <li>हड्डियाँ हरकत में शरीर के विभिन्न भागों की गति में मदद करती हैं।</li>
            <li>इसमें रक्त बनाने वाली अस्थि मज्जा होती है।</li>
            <li>खनिज भंडारण विशेष रूप से कैल्शियम फॉस्फेट।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            25. हड्डियों का विवरण - शारीरिक रचना की शर्तें
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>प्रक्रिया:</b> हड्डी के ऊपर किसी भी चिह्नित प्रमुखता को प्रक्रिया कहा जाता है।</li>
            <li><b>कॉन्डाइल:</b> एक गोल प्रक्रिया को कॉन्डाइल कहा जाता है।</li>
            <li><b>ट्रोकेन्टर:</b> एक बड़ी प्रक्रिया को ट्रोकेन्टर कहा जाता है।</li>
            <li><b>ट्यूबरोसिटी:</b> छोटी प्रक्रिया को ट्यूबरोसिटी कहा जाता है।</li>
            <li><b>फोरामेन:</b> हड्डी में किसी भी छेद को फोरामेन कहा जाता है।</li>
            <li><b>फोसा:</b> हड्डी में एक अवसाद को फोसा कहा जाता है।</li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-2-2",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">THE SKULL</h2>
          <p className="mb-4">
            26. Bones of The Skull: The skull rests on the upper end of vertebral column. The bones of the skull fall into
            two groups. These are the bones of the cranium and the bones of the face.
          </p>
          <p className="mb-4">
            27. The Bones of the Cranium:- There are eight flat bones, which are joined together to enclose the cranial
            cavity. Of these eight bones of cranium, only two bones (Parietal and temporal) are paired. These bones are as
            follows
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Frontal Bone:</b> There is one frontal bone, which forms the forehead. It forms part of the orbital
              cavities and the prominent ridges above the eyes, the supraorbital margins. The coronal suture joins the
              frontal and parietal bones.
            </li>
            <li>
              <b>Parietal Bones:</b> There are two parietal bones and they form the sides and roof of the skull. They
              articulate with each other at the saggital suture, with the frontal bone at the coronal suture, with the
              occipital bone with the lambdoidal suture and with the temporal bone at squamous suture. The inner
              surface is concave.
            </li>
            <li>
              <b>Occipital Bone:</b> One in number and forms the posterior part of the head and part of the base of
              the skull. It has immovable joints with the parietal, temporal and sphenoid bones. The occiput has two
              articular condyles that form the hinge joints with the first bone of the vertebral column, the atlas. Between
              the condyles there is foramen magnum through which the spinal cord passes.
            </li>
            <li>
              <b>Temporal Bones:</b> These bones lie one on each side of the head and form immovable joints with
              the parietal, occipital and zygomatic bones. Each bone is divided into four parts. The squamous part is
              thin fan shaped part that articulates with the parietal bone. The mastoid process is a thickened part behind
              the ear, contains a large number of very small air sinuses, which communicate with the middle ear. The
              petrous portion forms part of the base of the skull and contains organ of hearing. The temporal bone
              articulates with the mandible at the temporomandibular joint, the only movable joint in the skull. Immediately
              behind this articulating surface is the auditory meatus.
            </li>
            <li>
              <b>Sphenoid Bone:</b> It is one in number. It is butterfly shaped. It forms the middle portion of the base
              of the skull. It articulates with temporal, parietal and frontal bones. On its superior surface there is a little
              saddle shaped depression known as sella turcica or hypophyseal fossa in which the pituitary gland rests.
            </li>
            <li>
              <b>Ethmoid:</b> The ethmoid bone occupies the anterior part of the base of the skull and helps to form
              part of the orbital cavity, the nasal septum and the lateral walls of the nasal cavity. On each side there are
              two projections in the nasal cavities, the upper and middle conchae or turbinated processes. It is a very
              delicate bone containing many air sinuses. The horizontal flattened part is the cribriform plate.
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            28. Bones of the face: -
          </h3>
          <p className="mb-4">
            These are 14 small bones that form the face. The names of these bones are as follows: -
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li><b>Nasal bones:</b> Two in number and forms the greater part of the lateral and superior surfaces of the bridge of the nose.</li>
            <li><b>Zygomatic bones:</b> Two in number and forms the cheeks and part of the lateral walls and the floor of the orbital cavities. .</li>
            <li><b>Maxilla or upper jawbone:</b> This originates as two bones but the fusion takes place before birth. The maxilla forms the upper jaw, the anterior part of the roof of the mouth, the lateral walls of the nasal cavities and part of the floor of the orbital cavities. The alveolar ridge, or process, projects downwards and carries the upper teeth.</li>
            <li><b>Palatine bones:</b> These are two L- shaped bones. The horizontal parts unite to form the posterior part of the hard palate and the perpendicular parts project upward to form part of the lateral walls of the nasal cavities. At their upper extremities they form part of the orbital cavities.</li>
            <li><b>Vomer:</b> The vomer is a thin flat bone, which extends upwards from the middle of the hard palate to form the main part of the nasal septum.</li>
            <li><b>Mandible:</b> This is the only movable bone of the skull. It originates as two parts, which unite at the midline. Each half consists of two main parts; a curved body with the alveolar ridge containing the lower teeth and a ramus which projects upward almost at right angle to the posterior end of the body. At the upper end the ramus divides into the condyloid process, which articulates with the temporal bone, and the coronoid process that gives attachment to muscles and ligaments.</li>
            <li><b>Lacrimal bones:</b> Two small bones, which are posterior and lateral to the nasal bones and form part of the medial walls of the orbital cavities. Each bone is pierced by a foramen for passage of naso-lacrimal duct, which carries tears from the eyes to the nose.</li>
            <li><b>Inferior Conchae:</b> Two in number. Each Concha forms part of the lateral wall of the nasal cavity and projects into it below the middle concha. The superior and middle conchae are parts of the ethmoid bone. The Conchae increases the surface area in the nasal cavity, allowing inspired air air to be warmed and humidified more effectively.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            29. Functions of the skull:-
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li>The cranium protects the delicate tissues of the brain</li>
            <li>The bony eye sockets provides eye with protection against injury and gives attachment to the muscles that move the eye.</li>
            <li>The temporal bone protects the delicate structures of the ear.</li>
            <li>The bones of the face form the posterior part of the nasal cavities. They keep the air passages open, facilitating breathing.</li>
            <li>The maxilla and the mandible provide alveolar ridges in which in which the teeth are embedded.</li>
            <li>The mandible is the only movable bone of the skull and chewing food is the result of the coordinated activity of certain muscles of the face.</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig5-1/600/400"
            alt="Bones of the skull"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="skull bones diagram"
          />
          <Image
            src="https://picsum.photos/seed/fig5-2/600/400"
            alt="Human skull (Lateral view)"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="human skull lateral"
          />
          <Image
            src="https://picsum.photos/seed/fig5-3/600/400"
            alt="Human skull (superior view)"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="human skull superior"
          />
          <Image
            src="https://picsum.photos/seed/fig5-4/600/400"
            alt="Human skull (inferior view)"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="human skull inferior"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">खोपड़ी</h2>
          <p className="mb-4">
            26. खोपड़ी की हड्डियाँ: खोपड़ी कशेरुका स्तंभ के ऊपरी सिरे पर टिकी होती है। खोपड़ी की हड्डियाँ दो समूहों में आती हैं। ये कपाल की हड्डियाँ और चेहरे की हड्डियाँ हैं।
          </p>
          <p className="mb-4">
            27. कपाल की हड्डियाँ: - आठ चपटी हड्डियाँ होती हैं, जो कपाल गुहा को घेरने के लिए एक साथ जुड़ी होती हैं। कपाल की इन आठ हड्डियों में से केवल दो हड्डियाँ (पैरिएटल और टेम्पोरल) युग्मित होती हैं। ये हड्डियाँ इस प्रकार हैं
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>ललाट की हड्डी:</b> एक ललाट की हड्डी होती है, जो माथा बनाती है। यह कक्षीय गुहाओं और आंखों के ऊपर प्रमुख लकीरों, सुपरऑर्बिटल मार्जिन का हिस्सा बनाती है। कोरोनल सिवनी ललाट और पार्श्विका हड्डियों को जोड़ती है।
            </li>
            <li>
              <b>पार्श्विका हड्डियाँ:</b> दो पार्श्विका हड्डियाँ होती हैं और वे खोपड़ी के किनारों और छत का निर्माण करती हैं। वे एक दूसरे के साथ धनु सिवनी पर, ललाट की हड्डी के साथ कोरोनल सिवनी पर, पश्चकपाल की हड्डी के साथ लैम्बडॉइडल सिवनी पर और टेम्पोरल हड्डी के साथ स्क्वैमस सिवनी पर जुड़ती हैं। भीतरी सतह अवतल होती है।
            </li>
            <li>
              <b>पश्चकपाल की हड्डी:</b> संख्या में एक और सिर के पश्च भाग और खोपड़ी के आधार का हिस्सा बनाती है। इसमें पार्श्विका, टेम्पोरल और स्फेनोइड हड्डियों के साथ अचल जोड़ होते हैं। पश्चकपाल में दो आर्टिकुलर कॉन्डिल होते हैं जो कशेरुका स्तंभ की पहली हड्डी, एटलस के साथ काज के जोड़ बनाते हैं। कॉन्डिल के बीच फोरामेन मैग्नम होता है जिससे रीढ़ की हड्डी गुजरती है।
            </li>
            <li>
              <b>टेम्पोरल हड्डियाँ:</b> ये हड्डियाँ सिर के प्रत्येक तरफ एक होती हैं और पार्श्विका, पश्चकपाल और जाइगोमैटिक हड्डियों के साथ अचल जोड़ बनाती हैं। प्रत्येक हड्डी को चार भागों में बांटा गया है। स्क्वैमस भाग पतला पंखे के आकार का भाग है जो पार्श्विका हड्डी से जुड़ता है। मास्टॉयड प्रक्रिया कान के पीछे एक मोटा हिस्सा है, इसमें बड़ी संख्या में बहुत छोटे वायु साइनस होते हैं, जो मध्य कान से संचार करते हैं। पेट्रस भाग खोपड़ी के आधार का हिस्सा बनाता है और इसमें सुनने का अंग होता है। टेम्पोरल हड्डी खोपड़ी में एकमात्र चल जोड़, टेम्पोरोमैंडिबुलर जोड़ पर जबड़े से जुड़ती है। इस आर्टिकुलेटिंग सतह के ठीक पीछे श्रवण मांस है।
            </li>
            <li>
              <b>स्फेनॉइड हड्डी:</b> यह संख्या में एक है। यह तितली के आकार का है। यह खोपड़ी के आधार के मध्य भाग का निर्माण करता है। यह टेम्पोरल, पार्श्विका और ललाट की हड्डियों से जुड़ता है। इसकी ऊपरी सतह पर एक छोटा काठी के आकार का अवसाद होता है जिसे सेला टर्सिका या हाइपोफिसियल फोसा के नाम से जाना जाता है जिसमें पिट्यूटरी ग्रंथि टिकी होती है।
            </li>
            <li>
              <b>एथमॉइड:</b> एथमॉइड हड्डी खोपड़ी के आधार के पूर्वकाल भाग पर कब्जा कर लेती है और कक्षीय गुहा, नाक सेप्टम और नाक गुहा की पार्श्व दीवारों का हिस्सा बनाने में मदद करती है। प्रत्येक तरफ नाक गुहाओं में दो प्रक्षेपण होते हैं, ऊपरी और मध्य शंख या टर्बिनेटेड प्रक्रियाएं। यह एक बहुत ही नाजुक हड्डी है जिसमें कई वायु साइनस होते हैं। क्षैतिज चपटा भाग क्रिब्रीफॉर्म प्लेट है।
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            28. चेहरे की हड्डियाँ: -
          </h3>
          <p className="mb-4">
            ये 14 छोटी हड्डियाँ हैं जो चेहरे का निर्माण करती हैं। इन हड्डियों के नाम इस प्रकार हैं: -
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li><b>नाक की हड्डियाँ:</b> संख्या में दो और नाक के पुल के पार्श्व और बेहतर सतहों का बड़ा हिस्सा बनाती हैं।</li>
            <li><b>जाइगोमैटिक हड्डियाँ:</b> संख्या में दो और गालों और पार्श्व दीवारों का हिस्सा और कक्षीय गुहाओं का फर्श बनाती हैं।</li>
            <li><b>मैक्सिला या ऊपरी जबड़ा:</b> यह दो हड्डियों के रूप में उत्पन्न होता है लेकिन संलयन जन्म से पहले होता है। मैक्सिला ऊपरी जबड़ा, मुंह की छत का पूर्वकाल भाग, नाक गुहाओं की पार्श्व दीवारें और कक्षीय गुहाओं के फर्श का हिस्सा बनाती है। वायुकोशीय रिज, या प्रक्रिया, नीचे की ओर प्रक्षेपित होती है और ऊपरी दांतों को ले जाती है।</li>
            <li><b>पैलेटिन हड्डियाँ:</b> ये दो एल-आकार की हड्डियाँ हैं। क्षैतिज भाग कठोर तालु के पश्च भाग बनाने के लिए एकजुट होते हैं और लंबवत भाग नाक गुहाओं की पार्श्व दीवारों का हिस्सा बनाने के लिए ऊपर की ओर प्रक्षेपित होते हैं। अपने ऊपरी छोरों पर वे कक्षीय गुहाओं का हिस्सा बनाते हैं।</li>
            <li><b>वोमर:</b> वोमर एक पतली चपटी हड्डी है, जो नाक सेप्टम का मुख्य हिस्सा बनाने के लिए कठोर तालु के बीच से ऊपर की ओर फैली हुई है।</li>
            <li><b>जबड़ा:</b> यह खोपड़ी की एकमात्र चल हड्डी है। यह दो भागों के रूप में उत्पन्न होता है, जो मध्य रेखा पर एकजुट होते हैं। प्रत्येक आधे में दो मुख्य भाग होते हैं; एक घुमावदार शरीर जिसमें निचले दांतों वाले वायुकोशीय रिज होते हैं और एक रेमस जो शरीर के पश्च सिरे के लगभग समकोण पर ऊपर की ओर प्रक्षेपित होता है। ऊपरी सिरे पर रेमस कॉन्डिलॉइड प्रक्रिया में विभाजित होता है, जो टेम्पोरल हड्डी से जुड़ता है, और कोरोनोइड प्रक्रिया जो मांसपेशियों और स्नायुबंधन को लगाव देती है।</li>
            <li><b>लैक्रिमल हड्डियाँ:</b> दो छोटी हड्डियाँ, जो नाक की हड्डियों के पीछे और पार्श्व में होती हैं और कक्षीय गुहाओं की औसत दर्जे की दीवारों का हिस्सा बनाती हैं। प्रत्येक हड्डी नासो-लैक्रिमल डक्ट के पारित होने के लिए एक फोरामेन द्वारा छेदी जाती है, जो आंखों से नाक तक आंसू ले जाती है।</li>
            <li><b>इन्फीरियर कॉन्chae:</b> संख्या में दो। प्रत्येक कॉन्चा नाक गुहा की पार्श्व दीवार का हिस्सा बनाता है और मध्य कॉन्चा के नीचे इसमें प्रक्षेपित होता है। बेहतर और मध्य कॉन्chae एथमॉइड हड्डी के हिस्से हैं। कॉन्chae नाक गुहा में सतह क्षेत्र को बढ़ाता है, जिससे प्रेरित हवा को अधिक प्रभावी ढंग से गर्म और आर्द्र किया जा सकता है।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            29. खोपड़ी के कार्य:-
          </h3>
          <ul className="list-disc pl-5 mb-4">
            <li>कपाल मस्तिष्क के नाजुक ऊतकों की रक्षा करता है</li>
            <li>हड्डी की आंखें सॉकेट आंखों को चोट से बचाती हैं और आंख को हिलाने वाली मांसपेशियों को लगाव देती हैं।</li>
            <li>टेम्पोरल हड्डी कान की नाजुक संरचनाओं की रक्षा करती है।</li>
            <li>चेहरे की हड्डियाँ नाक गुहाओं का पिछला हिस्सा बनाती हैं। वे वायु मार्ग को खुला रखते हैं, जिससे सांस लेने में आसानी होती है।</li>
            <li>मैक्सिला और जबड़ा वायुकोशीय लकीरें प्रदान करते हैं जिसमें दांत अंतर्निहित होते हैं।</li>
            <li>जबड़ा खोपड़ी की एकमात्र चल हड्डी है और भोजन चबाना चेहरे की कुछ मांसपेशियों की समन्वित गतिविधि का परिणाम है।</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig5-1/600/400"
            alt="Bones of the skull"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="skull bones diagram"
          />
          <Image
            src="https://picsum.photos/seed/fig5-2/600/400"
            alt="Human skull (Lateral view)"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="human skull lateral"
          />
          <Image
            src="https://picsum.photos/seed/fig5-3/600/400"
            alt="Human skull (superior view)"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="human skull superior"
          />
          <Image
            src="https://picsum.photos/seed/fig5-4/600/400"
            alt="Human skull (inferior view)"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="human skull inferior"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-2-3",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">THE THORAX</h2>
          <p className="mb-4">
            30. Thorax. The thoracic or dorsal vertebrae, form the skeletal framework of thorax posteriorly, anteriorly by
            the sternum, and costal cartilages and the remainder of the circumference, by the ribs
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            31. The Bones of Thorax:
          </h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>The Sternum:</b> The sternum is a flat bone having anterior and posterior surfaces. To it are attached
              costal cartilages of the ribs. It is divided into three parts.
              <ul className="list-circle pl-5">
                <li>
                  <b>The Manubrium:</b> It is the uppermost section and articulates with the clavicles at the
                  sternoclavicular joints and with the first two pairs of ribs
                </li>
                <li><b>The Body:</b> It gives attachment to the ribs</li>
                <li>
                  <b>The Xiphoid Process:</b> It is the tip of the bone. It gives attachment to the diaphragm, muscles
                  of the anterior abdominal wall and linea alba.
                </li>
              </ul>
            </li>
            <li>
              <b>The Ribs:</b> There are twelve pairs of the ribs. They are attached behind to the thoracic vertebrae.
              The upper seven pairs of ribs are attached to sternum anteriorly by means of their costal cartilages and are
              known as true ribs. The lower five pairs are known as false ribs, the eighth, ninth and tenth are attached
              indirectly to the sternum by means of the attachment of their costal cartilages to the rib above. The two
              lower most pairs of ribs being unattached in front, are called floating ribs. The head of the rib articulates
              with the body of the two adjacent thoracic vertebrae and the tubercle articulates the transverse process of
              the vertebrae. The first rib does not move during respiration. The space between ribs is occupied by the
              intercostal muscles.
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig6-1/600/400"
            alt="The Bones of Thorax"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="thorax bones diagram"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">वक्ष</h2>
          <p className="mb-4">
            30. वक्ष। वक्षीय या पृष्ठीय कशेरुकाएं, पीछे से वक्ष का कंकाल ढांचा बनाती हैं, आगे से उरोस्थि, और तटीय उपास्थि और परिधि के शेष भाग, पसलियों द्वारा
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            31. वक्ष की हड्डियाँ:
          </h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>उरोस्थि:</b> उरोस्थि एक चपटी हड्डी है जिसमें पूर्वकाल और पश्च सतह होती है। इससे पसलियों की तटीय उपास्थि जुड़ी होती है। इसे तीन भागों में बांटा गया है।
              <ul className="list-circle pl-5">
                <li>
                  <b>मैनुब्रियम:</b> यह सबसे ऊपरी भाग है और स्टर्नोक्लेविकुलर जोड़ों पर हंसली और पसलियों के पहले दो जोड़ों के साथ जुड़ता है
                </li>
                <li><b>शरीर:</b> यह पसलियों को लगाव देता है</li>
                <li>
                  <b>जिफॉइड प्रक्रिया:</b> यह हड्डी का सिरा है। यह डायाफ्राम, पूर्वकाल पेट की दीवार की मांसपेशियों और लिनिया अल्बा को लगाव देता है।
                </li>
              </ul>
            </li>
            <li>
              <b>पसलियां:</b> पसलियों के बारह जोड़े होते हैं। वे वक्षीय कशेरुकाओं के पीछे जुड़े होते हैं। पसलियों के ऊपरी सात जोड़े अपनी तटीय उपास्थि के माध्यम से आगे उरोस्थि से जुड़े होते हैं और उन्हें सच्ची पसलियों के रूप में जाना जाता है। निचले पांच जोड़ों को झूठी पसलियों के रूप में जाना जाता है, आठवीं, नौवीं और दसवीं ऊपर की पसली से अपनी तटीय उपास्थि के लगाव के माध्यम से अप्रत्यक्ष रूप से उरोस्थि से जुड़ी होती हैं। सामने से बिना जुड़े पसलियों के दो सबसे निचले जोड़ों को फ्लोटिंग पसलियां कहा जाता है। पसली का सिर दो आसन्न वक्षीय कशेरुकाओं के शरीर के साथ जुड़ता है और ट्यूबरकल कशेरुकाओं की अनुप्रस्थ प्रक्रिया को जोड़ता है। पहली पसली श्वसन के दौरान नहीं हिलती है। पसलियों के बीच की जगह इंटरकोस्टल मांसपेशियों द्वारा कब्जा कर ली जाती है।
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig6-1/600/400"
            alt="The Bones of Thorax"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="thorax bones diagram"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-2-4",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">THE VERTEBRAL COLUMN</h2>
          <p className="mb-4">
            32. Vertebral column or backbone consists of small irregular bones called vertebra placed one above the
            other. In between the two vertebrae there is a fibrocartilage called intervertebral disc. The total number of vertebrae
            is 33.
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>Structure of Vertebrae:</b> All vertebrae differ in size, shape and other minor details. But basic
              structure of the vertebrae is similar. Each vertebra consists of following parts: -
              <ul className="list-circle pl-5">
                <li>
                  The body of each vertebra is a weight bearing part, which is situated anteriorly. They are
                  smallest in cervical region and become larger towards the lumbar region.
                </li>
                <li>
                  Vertebral or Neural Arch: An arch is situated posterior to the body. This arch encloses a
                  foramen called neural (vertebral) foramen. The ring of the bone consists of two pedicles that
                  project backwards from the body and two laminae. Where the pedicle and lamina unite, transverse
                  process project laterally and where the two laminae meet posteriorly they form a spinous process.
                </li>
              </ul>
            </li>
          </ul>
          <p className="mb-4">
            33. The neural arch has four articulating surfaces, two articulate with the vertebra above and two with
            the one below. The vertebral foramina forms the neural canal that contains the spinal cord.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">Bones of the Vertebral column:- There are 33 vertebrae in all. They are as follows</h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li><b>Cervical Vertebrae:</b> Seven in number. The bodies of cervical vertebrae are small and their neural arch is large. The spinous process is short and bifid. The transverse process is perforated by foramen for passage of vertebral arteries. The atlas is the first cervical vertebra and it consists of a ring of bones with two short transverse processes. The axis is the second cervical vertebra. The body is small and has the upward projecting odontoid process or dens that articulate with the first cervical vertebra.</li>
            <li><b>Thoracic Vertebrae:</b> Twelve in number. They are larger than cervical vertebrae. The body bears facets for articulation with ribs. The neural arch is small and the spinous processes are long and oblique.</li>
            <li><b>Lumbar Vertebrae:</b> Five in number. They are the largest in size.</li>
            <li><b>Sacral Vertebrae and Coccygeal Vertebrae:</b> They are five and four in number, they are fused to form a single triangular bone situated at the lower end of vertebral column forming the posterior boundary of the pelvic cavity.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">34. Functions of vertebral column:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Vertebral column forms the vertebral canal which provides a strong bony protection for the spinal cord lying within it.</li>
            <li>The pedicles of the adjacent vertebrae form intervertebral foramina, one on each side, providing access to the spinal cord for spinal nerves, blood vessels and lymph vessels.</li>
            <li>The numerous individual bones enable a certain amount of movement.</li>
            <li>It supports the skull.</li>
            <li>The intervertebral disc acts as shock absorbers, protecting the brain.</li>
            <li>It forms the axis of the trunk giving attachment to the ribs, shoulder girdle and upper limbs, and the pelvic girdle and lower limbs.</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig7-1/600/400"
            alt="Bones of the Vertebral column"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="vertebral column bones"
          />
          <Image
            src="https://picsum.photos/seed/fig7-2/600/400"
            alt="Structure of a typical vertebra"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="typical vertebra structure"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">कशेरुका स्तंभ</h2>
          <p className="mb-4">
            32. कशेरुका स्तंभ या रीढ़ की हड्डी में छोटी अनियमित हड्डियाँ होती हैं जिन्हें कशेरुका कहा जाता है जो एक दूसरे के ऊपर रखी होती हैं। दो कशेरुकाओं के बीच में एक फाइब्रोकार्टिलेज होता है जिसे इंटरवर्टेब्रल डिस्क कहा जाता है। कशेरुकाओं की कुल संख्या 33 है।
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>कशेरुकाओं की संरचना:</b> सभी कशेरुकाएं आकार, आकृति और अन्य छोटे विवरणों में भिन्न होती हैं। लेकिन कशेरुकाओं की मूल संरचना समान है। प्रत्येक कशेरुका में निम्नलिखित भाग होते हैं: -
              <ul className="list-circle pl-5">
                <li>
                  प्रत्येक कशेरुका का शरीर एक वजन वहन करने वाला हिस्सा है, जो पूर्वकाल में स्थित है। वे ग्रीवा क्षेत्र में सबसे छोटे होते हैं और काठ क्षेत्र की ओर बड़े हो जाते हैं।
                </li>
                <li>
                  कशेरुका या तंत्रिका मेहराब: एक मेहराब शरीर के पीछे स्थित है। यह मेहराब एक फोरामेन को घेरता है जिसे तंत्रिका (कशेरुका) फोरामेन कहा जाता है। हड्डी का वलय दो पेडिकल्स से बना होता है जो शरीर से पीछे की ओर और दो लैमिना से प्रक्षेपित होते हैं। जहां पेडिकल और लैमिना एकजुट होते हैं, अनुप्रस्थ प्रक्रिया पार्श्व रूप से प्रक्षेपित होती है और जहां दो लैमिना पीछे की ओर मिलते हैं वे एक स्पिनस प्रक्रिया बनाते हैं।
                </li>
              </ul>
            </li>
          </ul>
          <p className="mb-4">
            33. तंत्रिका मेहराब में चार आर्टिकुलेटिंग सतह होती हैं, दो ऊपर की कशेरुका से और दो नीचे की कशेरुका से जुड़ती हैं। कशेरुका फोरामिना तंत्रिका नहर बनाती है जिसमें रीढ़ की हड्डी होती है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">कशेरुका स्तंभ की हड्डियाँ: - कुल मिलाकर 33 कशेरुकाएँ हैं। वे इस प्रकार हैं</h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li><b>ग्रीवा कशेरुका:</b> संख्या में सात। ग्रीवा कशेरुकाओं के शरीर छोटे होते हैं और उनकी तंत्रिका मेहराब बड़ी होती है। स्पिनस प्रक्रिया छोटी और द्विखंडित होती है। अनुप्रस्थ प्रक्रिया कशेरुका धमनियों के पारित होने के लिए फोरामेन द्वारा छिद्रित होती है। एटलस पहली ग्रीवा कशेरुका है और इसमें दो छोटी अनुप्रस्थ प्रक्रियाओं के साथ हड्डियों का एक वलय होता है। अक्ष दूसरी ग्रीवा कशेरुका है। शरीर छोटा है और इसमें ऊपर की ओर प्रक्षेपित ओडोंटॉइड प्रक्रिया या डेंस है जो पहली ग्रीवा कशेरुका के साथ जुड़ता है।</li>
            <li><b>वक्षीय कशेरुका:</b> संख्या में बारह। वे ग्रीवा कशेरुकाओं से बड़े होते हैं। शरीर पसलियों के साथ आर्टिक्यूलेशन के लिए पहलू सहन करता है। तंत्रिका मेहराब छोटा होता है और स्पिनस प्रक्रियाएं लंबी और तिरछी होती हैं।</li>
            <li><b>काठ कशेरुका:</b> संख्या में पांच। वे आकार में सबसे बड़े हैं।</li>
            <li><b>त्रिक कशेरुका और कोक्सीजियल कशेरुका:</b> वे संख्या में पांच और चार हैं, वे श्रोणि गुहा की पश्च सीमा बनाने वाले कशेरुका स्तंभ के निचले सिरे पर स्थित एक एकल त्रिकोणीय हड्डी बनाने के लिए जुड़े हुए हैं।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">34. कशेरुका स्तंभ के कार्य:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>कशेरुका स्तंभ कशेरुका नहर बनाता है जो इसके भीतर पड़ी रीढ़ की हड्डी के लिए एक मजबूत बोनी सुरक्षा प्रदान करता है।</li>
            <li>आसन्न कशेरुकाओं के पेडिकल्स इंटरवर्टेब्रल फोरामिना बनाते हैं, प्रत्येक तरफ एक, रीढ़ की हड्डी की नसों, रक्त वाहिकाओं और लसीका वाहिकाओं के लिए रीढ़ की हड्डी तक पहुंच प्रदान करते हैं।</li>
            <li>कई व्यक्तिगत हड्डियाँ एक निश्चित मात्रा में गति को सक्षम करती हैं।</li>
            <li>यह खोपड़ी का समर्थन करता है।</li>
            <li>इंटरवर्टेब्रल डिस्क शॉक अवशोषक के रूप में कार्य करती है, जो मस्तिष्क की रक्षा करती है।</li>
            <li>यह पसलियों, कंधे करधनी और ऊपरी अंगों, और श्रोणि करधनी और निचले अंगों को लगाव देते हुए ट्रंक की धुरी बनाता है।</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig7-1/600/400"
            alt="Bones of the Vertebral column"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="vertebral column bones"
          />
          <Image
            src="https://picsum.photos/seed/fig7-2/600/400"
            alt="Structure of a typical vertebra"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="typical vertebra structure"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-2-5",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">THE PELVIC GIRDLE</h2>
          <p className="mb-4">
            35. The pelvic girdle is formed from two innominate bones (hip). The pelvis is the term given to the basin-
            shaped structure formed by the pelvic girdle and its associated sacrum.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">36. Innominate Hip bone</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>These are 2 in number one on each side and they along with sacrum form the bony walls of the pelvic cavity. Hipbone is a flat bone.</li>
            <li>Each bone consists of three fused bones, the ilium, ischium and pubis.</li>
            <li>The ilium is the upper flattened part of the bone and it has iliac crest, the anterior point of which is called the anterior superior iliac spine.</li>
            <li>The pubis is the anterior part of the bone and it articulates with the pubis of the other hipbone at a joint called the symphysis pubis.</li>
            <li>The ischium is the inferior and posterior part. The three bones form a deep depression called the acetabulum.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">37. The pelvis:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>The pelvis is formed by the hip bones, the sacrum and the coccyx.</li>
            <li>It is divided into upper and lower parts by the brim of the pelvis.</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig8-1/600/400"
            alt="The pelvis"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="pelvis diagram"
          />
          <Image
            src="https://picsum.photos/seed/fig8-2/600/400"
            alt="The hip bone"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="hip bone anatomy"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">श्रोणि करधनी</h2>
          <p className="mb-4">
            35. श्रोणि करधनी दो अनाम हड्डियों (कूल्हे) से बनती है। श्रोणि श्रोणि करधनी और उससे जुड़े त्रिक द्वारा गठित बेसिन के आकार की संरचना को दिया गया शब्द है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">36. अनाम कूल्हे की हड्डी</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>ये प्रत्येक तरफ एक संख्या में 2 हैं और वे त्रिक के साथ श्रोणि गुहा की बोनी दीवारें बनाती हैं। कूल्हे की हड्डी एक चपटी हड्डी है।</li>
            <li>प्रत्येक हड्डी में तीन जुड़ी हुई हड्डियाँ होती हैं, इलियम, इस्चियम और प्यूबिस।</li>
            <li>इलियम हड्डी का ऊपरी चपटा हिस्सा है और इसमें इलियाक क्रेस्ट होता है, जिसके पूर्वकाल बिंदु को पूर्वकाल सुपीरियर इलियाक स्पाइन कहा जाता है।</li>
            <li>प्यूबिस हड्डी का पूर्वकाल भाग है और यह सिम्फिसिस प्यूबिस नामक जोड़ पर दूसरी कूल्हे की हड्डी के प्यूबिस के साथ जुड़ता है।</li>
            <li>इस्चियम निचला और पिछला हिस्सा है। तीन हड्डियाँ एक गहरा अवसाद बनाती हैं जिसे एसिटाबुलम कहा जाता है।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">37. श्रोणि:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>श्रोणि कूल्हे की हड्डियों, त्रिक और कोक्सीक्स द्वारा बनता है।</li>
            <li>यह श्रोणि के किनारे से ऊपरी और निचले भागों में विभाजित है।</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig8-1/600/400"
            alt="The pelvis"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="pelvis diagram"
          />
          <Image
            src="https://picsum.photos/seed/fig8-2/600/400"
            alt="The hip bone"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="hip bone anatomy"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-2-6",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">THE UPPER LIMB</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">38. The Bones Of Upper Extremity: -</h3>
          <ul className="list-disc pl-5 mb-4 space-y-4">
            <li>
              <b>Clavicle.</b> It is a long bone having two ends and a shaft. The medial end is thick and it articulates
              with upper end of the sternum. The lateral end articulates with the acromion process of scapula. The
              clavicle acts as a prop to maintain the scapula and upper limb at the correct distance from the chest wall.
              Fractures of this bone due to fall on the out stretched hand are common.
              <Image
                src="https://picsum.photos/seed/fig9-1/600/300"
                alt="Right Clavicle"
                width={600}
                height={300}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="clavicle bone"
              />
            </li>
            <li>
              <b>Scapula:</b> It is a flat bone, triangular in shape. It covers a part of the posterior surface of the chest.
              Scapula has 3 borders and two surfaces. Anterior surface covers the chest wall. A ridge called spine of
              scapula or spinous process projects beyond the lateral angle of the bone. The spine of scapula is continued
              into flat process called acromion process. On outer side where superior and lateral borders meet, there is
              a cavity called glenoid cavity. The process arising internal to glenoid cavity and projecting outwards is
              called coracoid process.
              <Image
                src="https://picsum.photos/seed/fig9-2/600/400"
                alt="Scapula"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="scapula bone anatomy"
              />
            </li>
            <li>
              <b>Humerus:</b> - The humerus or arm bone is the longest and largest bone of the upper extremity. It
              articulates proximally with the scapula and distally at the elbow with both ulna and radius. The proximal
              end of the humerus has a head that articulates with the glenoid cavity of the scapula. It also has an
              anatomical neck, which is an oblique groove just distal to the head. The greater tubercle is a lateral
              projection distal to the neck. The lesser tubercle is an anterior projection. The surgical neck is a constricted
              portion just distal to the tubercle.
              <Image
                src="https://picsum.photos/seed/fig9-3/600/400"
                alt="Humerus"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="humerus bone"
              />
            </li>
            <li>
              <b>Ulna:</b> - It is the medial bone of the forearm. It is a long bone consisting of 2 ends and a shaft. The
              upper end has a crescent shaped notch that articulates with the inner part of lower end of humerus. It also
              articulates with the head of radius on the lateral side. The shaft is middle part of bone and is tapering
              below. Distal end consists of head and styloid process.
            </li>
            <li>
              <b>Radius:</b>- It is the lateral bone of the forearm. It is a long bone with 2 ends and a shaft. Upper end
              of radius has a round head that articulates with humerus above and with ulna on the medial side.
              <Image
                src="https://picsum.photos/seed/fig9-4/600/400"
                alt="Radius and Ulna"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="radius ulna bones"
              />
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">39. Bones of hands:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Carpal.</b> Short bones 8 in number arranged in 2 rows of four each. They form the wrist joint with lower end of radius. Distally they articulate with metacarpal bones.</li>
            <li><b>Metacarpals.</b> Five in number. Each bone consists of 2 ends and a shaft. They form the skeleton of palm and are long bones.</li>
            <li><b>Phalanges.</b> Fourteen in number. There are 3 phalanges in each finger and two in thumb. They are long bones.</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig9-5/600/400"
            alt="Bones of hand"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="hand bones skeleton"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">ऊपरी अंग</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">38. ऊपरी छोर की हड्डियाँ: -</h3>
          <ul className="list-disc pl-5 mb-4 space-y-4">
            <li>
              <b>हंसली।</b> यह एक लंबी हड्डी है जिसके दो सिरे और एक शाफ्ट होता है। औसत दर्जे का सिरा मोटा होता है और यह उरोस्थि के ऊपरी सिरे से जुड़ता है। पार्श्व सिरा स्कैपुला की एक्रोमियन प्रक्रिया से जुड़ता है। हंसली स्कैपुला और ऊपरी अंग को छाती की दीवार से सही दूरी पर बनाए रखने के लिए एक सहारे के रूप में कार्य करती है। बाहर निकले हुए हाथ पर गिरने से इस हड्डी का टूटना आम है।
              <Image
                src="https://picsum.photos/seed/fig9-1/600/300"
                alt="Right Clavicle"
                width={600}
                height={300}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="clavicle bone"
              />
            </li>
            <li>
              <b>स्कैपुला:</b> यह एक चपटी हड्डी है, जो आकार में त्रिकोणीय है। यह छाती की पिछली सतह के एक हिस्से को ढकती है। स्कैपुला में 3 सीमाएँ और दो सतहें होती हैं। पूर्वकाल सतह छाती की दीवार को ढकती है। स्कैपुला की रीढ़ या स्पिनस प्रक्रिया नामक एक रिज हड्डी के पार्श्व कोण से परे प्रक्षेपित होता है। स्कैपुला की रीढ़ को एक्रोमियन प्रक्रिया नामक फ्लैट प्रक्रिया में जारी रखा जाता है। बाहरी तरफ जहां बेहतर और पार्श्व सीमाएं मिलती हैं, वहां एक गुहा होती है जिसे ग्लेनॉइड गुहा कहा जाता है। ग्लेनॉइड गुहा के आंतरिक रूप से उत्पन्न होने वाली और बाहर की ओर प्रक्षेपित होने वाली प्रक्रिया को कोराकोइड प्रक्रिया कहा जाता है।
              <Image
                src="https://picsum.photos/seed/fig9-2/600/400"
                alt="Scapula"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="scapula bone anatomy"
              />
            </li>
            <li>
              <b>ह्यूमरस:</b> - ह्यूमरस या बांह की हड्डी ऊपरी छोर की सबसे लंबी और सबसे बड़ी हड्डी है। यह स्कैपुला के साथ समीपस्थ और कोहनी पर डिस्टल रूप से उल्ना और रेडियस दोनों के साथ जुड़ता है। ह्यूमरस के समीपस्थ सिरे में एक सिर होता है जो स्कैपुला की ग्लेनॉइड गुहा से जुड़ता है। इसमें एक शारीरिक गर्दन भी होती है, जो सिर के ठीक बाहर एक तिरछी नाली होती है। ग्रेटर ट्यूबरकल गर्दन के बाहर एक पार्श्व प्रक्षेपण है। लेसर ट्यूबरकल एक पूर्वकाल प्रक्षेपण है। सर्जिकल गर्दन ट्यूबरकल के ठीक बाहर एक संकुचित भाग है।
              <Image
                src="https://picsum.photos/seed/fig9-3/600/400"
                alt="Humerus"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="humerus bone"
              />
            </li>
            <li>
              <b>उल्ना:</b> - यह प्रकोष्ठ की औसत दर्जे की हड्डी है। यह एक लंबी हड्डी है जिसमें 2 सिरे और एक शाफ्ट होता है। ऊपरी सिरे में एक अर्धचंद्राकार पायदान होता है जो ह्यूमरस के निचले सिरे के भीतरी भाग से जुड़ता है। यह पार्श्व की तरफ रेडियस के सिर से भी जुड़ता है। शाफ्ट हड्डी का मध्य भाग है और नीचे की ओर पतला होता है। डिस्टल सिरे में सिर और स्टाइलॉयड प्रक्रिया होती है।
            </li>
            <li>
              <b>रेडियस:</b>- यह प्रकोष्ठ की पार्श्व हड्डी है। यह 2 सिरों और एक शाफ्ट वाली एक लंबी हड्डी है। रेडियस के ऊपरी सिरे में एक गोल सिर होता है जो ऊपर ह्यूमरस से और औसत दर्जे की तरफ उल्ना से जुड़ता है।
              <Image
                src="https://picsum.photos/seed/fig9-4/600/400"
                alt="Radius and Ulna"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="radius ulna bones"
              />
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">39. हाथों की हड्डियाँ:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>कार्पल।</b> छोटी हड्डियाँ 8 संख्या में प्रत्येक चार की 2 पंक्तियों में व्यवस्थित होती हैं। वे रेडियस के निचले सिरे के साथ कलाई का जोड़ बनाती हैं। डिस्टल रूप से वे मेटाकार्पल हड्डियों से जुड़ते हैं।</li>
            <li><b>मेटाकार्पल्स।</b> संख्या में पांच। प्रत्येक हड्डी में 2 सिरे और एक शाफ्ट होता है। वे हथेली का कंकाल बनाते हैं और लंबी हड्डियाँ होती हैं।</li>
            <li><b>फालंगेस।</b> संख्या में चौदह। प्रत्येक उंगली में 3 फालंगेस और अंगूठे में दो होते हैं। वे लंबी हड्डियाँ हैं।</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig9-5/600/400"
            alt="Bones of hand"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="hand bones skeleton"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-2-7",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">THE LOWER LIMB</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">40. Bones of Lower Extremity:-</h3>
          <ul className="list-disc pl-5 mb-4 space-y-4">
            <li>
              <b>Femur:</b> It is the thighbone. It is the largest and strongest bone of the body. It has 2 ends and a
              shaft. Upper end consists of a globular head, a well-defined neck and 2 trochanters (greater and lesser
              trochanters). The head fits into the acetabular cavity of hipbone to form the hip joint. The trochanters give
              attachment to muscles. The shaft is long and cylindrical and it is convex anteriorly and at the lower end it
              consists of medial and lateral condyles. On anterior side of lower end, there is an articulating surface for
              patella. The lower end articulates with upper end of tibia to form knee joint.
              <Image
                src="https://picsum.photos/seed/fig10-1/600/400"
                alt="Femur"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="femur bone"
              />
            </li>
            <li>
              <b>Patella:</b> It is a sesamoid bone and is triangular in shape. It forms the kneecap. This bone is
              developed in the tendon of quadriceps femoris muscle.
            </li>
            <li>
              <b>Tibia:</b> The tibia or shinbone is larger medial bone of the leg. The proximal end of tibia has lateral
              condyle and medial condyle. In between there is intercondylar eminence. The tibial tuberosity is on the
              anterior surface and it is a point for attachment of patellar ligament. The medial surface of tibia at distal end
              has medial malleolus.
            </li>
            <li>
              <b>Fibula:</b> It is the lateral bone of the leg. It is a long and slender bone. It has two ends and a shaft.
              The upper end or head of the fibula is proximal and it articulates with the upper end of tibia. The shaft is
              long and irregular. The lower end articulates with lower end of tibia. The distal end has projection called
              lateral malleolus.
              <Image
                src="https://picsum.photos/seed/fig10-2/600/400"
                alt="Tibia and fibula"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="tibia fibula bones"
              />
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">41. Bones of foot:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Tarsal Bones:</b> These are 7 bones of the ankle. They include the talus, calcaneus, cuboid, navicular and three cuneiform bones.</li>
            <li><b>Metatarsal:</b> They are 5 in number and form the middle part of the foot.</li>
            <li><b>Phalanges:</b> They are the bones of the toes, 2 bones in big toe and 3 bones in each of the remaining toe. These are 14 in number.</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig10-3/600/400"
            alt="Bones of foot"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="foot bones skeleton"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">42. Arches of Foot:-</h3>
          <p className="mb-4">
            The arrangement of the bones in the foot is such that it is not a rigid structure. The bones have bridge like
            arrangement and are supported by muscles and ligaments so that four arches are formed, a medial and lateral
            longitudinal arch and two transverse arches.The arches are not rigid. They yield as the weight is applied and spring
            back when the weight is lifted thus helping to absorb the shock. Usually the arches are fully developed by age 12
            or 13.
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Medial Longitudinal Arch:-</b> This is the highest arch and is formed by the calcaneus, navicular, and three cuneiform and first three metatarsal bones. Only the calcaneus and the distal end of the metatarsal bones should touch the ground.</li>
            <li><b>Lateral Longitudinal Arch:-</b> The lateral arch is much less marked than its medial counterpart. The bony components are the calcaneus, cuboid and last two metatarsal bones. Again only the calcaneus and metatarsal bones should touch the ground.</li>
            <li><b>Transverse Arches:-</b> These run across the foot and can be more easily seen by examining the skeleton. It is formed by navicular, three cuneiforms and the bases of five metatarsals. They are most marked at the level of the three cuneiform and cuboid bones.</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig10-4/600/300"
            alt="Arches of foot"
            width={600}
            height={300}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="foot arches anatomy"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">43. Function Of The Arches:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Enable the foot to support the weight of the body.</li>
            <li>Provide an ideal distribution of body weight over hard and soft tissues.</li>
            <li>Provide leverage while walking.</li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">निचला अंग</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">40. निचले छोर की हड्डियाँ:-</h3>
          <ul className="list-disc pl-5 mb-4 space-y-4">
            <li>
              <b>फीमर:</b> यह जांघ की हड्डी है। यह शरीर की सबसे बड़ी और सबसे मजबूत हड्डी है। इसके 2 सिरे और एक शाफ्ट होता है। ऊपरी सिरे में एक गोलाकार सिर, एक अच्छी तरह से परिभाषित गर्दन और 2 ट्रोकेन्टर (ग्रेटर और लेसर ट्रोकेन्टर) होते हैं। सिर कूल्हे के जोड़ को बनाने के लिए कूल्हे की हड्डी के एसिटाबुलर गुहा में फिट बैठता है। ट्रोकेन्टर मांसपेशियों को लगाव देते हैं। शाफ्ट लंबा और बेलनाकार होता है और यह पूर्वकाल में उत्तल होता है और निचले सिरे पर इसमें औसत दर्जे का और पार्श्व कंडिल्स होते हैं। निचले सिरे के पूर्वकाल की तरफ, पटेला के लिए एक आर्टिकुलेटिंग सतह होती है। निचला सिरा घुटने का जोड़ बनाने के लिए टिबिया के ऊपरी सिरे से जुड़ता है।
              <Image
                src="https://picsum.photos/seed/fig10-1/600/400"
                alt="Femur"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="femur bone"
              />
            </li>
            <li>
              <b>पटेला:</b> यह एक सेसामोइड हड्डी है और आकार में त्रिकोणीय है। यह घुटने की टोपी बनाती है। यह हड्डी क्वाड्रिसेप्स फेमोरिस मांसपेशी के कण्डरा में विकसित होती है।
            </li>
            <li>
              <b>टिबिया:</b> टिबिया या शिनबोन पैर की बड़ी औसत दर्जे की हड्डी है। टिबिया के समीपस्थ सिरे में पार्श्व कंडिल और औसत दर्जे का कंडिल होता है। बीच में इंटरकॉन्डिलर एमिनेंस होता है। टिबियल ट्यूबरोसिटी पूर्वकाल सतह पर होती है और यह पेटेलर लिगामेंट के लगाव के लिए एक बिंदु है। डिस्टल सिरे पर टिबिया की औसत दर्जे की सतह में औसत दर्जे का मैलेलेलस होता है।
            </li>
            <li>
              <b>फाइबुला:</b> यह पैर की पार्श्व हड्डी है। यह एक लंबी और पतली हड्डी है। इसके दो सिरे और एक शाफ्ट होता है। फाइबुला का ऊपरी सिरा या सिर समीपस्थ होता है और यह टिबिया के ऊपरी सिरे से जुड़ता है। शाफ्ट लंबा और अनियमित होता है। निचला सिरा टिबिया के निचले सिरे से जुड़ता है। डिस्टल सिरे में पार्श्व मैलेलेलस नामक प्रक्षेपण होता है।
              <Image
                src="https://picsum.photos/seed/fig10-2/600/400"
                alt="Tibia and fibula"
                width={600}
                height={400}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="tibia fibula bones"
              />
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">41. पैर की हड्डियाँ:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>टार्सल हड्डियाँ:</b> ये टखने की 7 हड्डियाँ हैं। इनमें तालु, कैल्केनियस, क्यूबॉइड, नेविकुलर और तीन क्यूनिफॉर्म हड्डियाँ शामिल हैं।</li>
            <li><b>मेटाटार्सल:</b> ये संख्या में 5 हैं और पैर का मध्य भाग बनाते हैं।</li>
            <li><b>फालंगेस:</b> ये पैर की उंगलियों की हड्डियाँ हैं, बड़े पैर के अंगूठे में 2 हड्डियाँ और शेष प्रत्येक पैर के अंगूठे में 3 हड्डियाँ। ये संख्या में 14 हैं।</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig10-3/600/400"
            alt="Bones of foot"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="foot bones skeleton"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">42. पैर के मेहराब:-</h3>
          <p className="mb-4">
            पैर में हड्डियों की व्यवस्था ऐसी है कि यह एक कठोर संरचना नहीं है। हड्डियों में पुल जैसी व्यवस्था होती है और मांसपेशियों और स्नायुबंधन द्वारा समर्थित होती है ताकि चार मेहराब बन सकें, एक औसत दर्जे का और पार्श्व अनुदैर्ध्य मेहराब और दो अनुप्रस्थ मेहराब। मेहराब कठोर नहीं होते हैं। वजन लागू होने पर वे झुकते हैं और वजन उठाए जाने पर वापस उछलते हैं जिससे झटके को अवशोषित करने में मदद मिलती है। आमतौर पर मेहराब 12 या 13 साल की उम्र तक पूरी तरह से विकसित हो जाते हैं।
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li><b>मेडियल लॉन्गिट्यूडिनल आर्च:-</b> यह सबसे ऊंचा आर्च है और कैल्केनियस, नेविकुलर, और तीन क्यूनिफॉर्म और पहले तीन मेटाटार्सल हड्डियों से बनता है। केवल कैल्केनियस और मेटाटार्सल हड्डियों का डिस्टल सिरा जमीन को छूना चाहिए।</li>
            <li><b>लेटरल लॉन्गिट्यूडिनल आर्च:-</b> लेटरल आर्च अपने मेडियल समकक्ष की तुलना में बहुत कम चिह्नित है। बोनी घटक कैल्केनियस, क्यूबॉइड और अंतिम दो मेटाटार्सल हड्डियां हैं। फिर से केवल कैल्केनियस और मेटाटार्सल हड्डियां जमीन को छूनी चाहिए।</li>
            <li><b>ट्रांसवर्स आर्च:-</b> ये पैर के पार चलते हैं और कंकाल की जांच करके अधिक आसानी से देखे जा सकते हैं। यह नेविकुलर, तीन क्यूनिफॉर्म और पांच मेटाटार्सल के आधारों से बनता है। वे तीन क्यूनिफॉर्म और क्यूबॉइड हड्डियों के स्तर पर सबसे अधिक चिह्नित होते हैं।</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig10-4/600/300"
            alt="Arches of foot"
            width={600}
            height={300}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="foot arches anatomy"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">43. मेहराब का कार्य:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>पैर को शरीर का भार उठाने में सक्षम बनाना।</li>
            <li>कठोर और नरम ऊतकों पर शरीर के वजन का एक आदर्श वितरण प्रदान करना।</li>
            <li>चलते समय उत्तोलन प्रदान करना।</li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-3-1",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            ARTHROLOGY (JOINTS): TYPES, CHARACTERISTICS, VARIETIES AND MOVEMENTS
          </h2>
          <p className="mb-4">
            44. A joint is a place where more than one bone come in close contact, in other words it is a junction of at
            least two bones. The surfaces of bones, which take part in formation of a joint, are covered by fibrocartilage. The
            exposed surface of the fibrocartilage is smooth and polished thus reducing the friction to a minimum.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            45. Classification: - Joints are classified according to the amount of movement possible in them. There are 3 types of joints: -
          </h3>
          <ul className="list-disc pl-5 mb-4 space-y-4">
            <li>
              <b>Immovable Or Fixed Joints:</b> -These joints do not permit any movements. Joints between various
              bones of cranium belong to this class. The edge of each bone has indentation like saw edge and the edge
              of one bone fits into the edge of other bone. These types of joints are called Sutures.
              <Image
                src="https://picsum.photos/seed/fig11-1/600/300"
                alt="Immovable Or Fixed Joints"
                width={600}
                height={300}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="skull sutures"
              />
            </li>
            <li>
              <b>Slightly Movable Joints-</b> This type of joint allows slight movement, e.g., intervertebral joints, and
              symphisis-pubis joint that is between the 2 pubic bones.
              <Image
                src="https://picsum.photos/seed/fig11-2/600/300"
                alt="Slightly Movable Joint"
                width={600}
                height={300}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="intervertebral disc"
              />
            </li>
            <li>
              <b>Freely Movable Joints:</b> - Free movements are possible in these joints. The joints of the limbs
              belong to this class. These joints are further classified as follows: -
              <ul className="list-disc pl-5 mt-2 space-y-4">
                <li>
                  <b>Ball and Socket Joints:</b> - End of one bone is like globular head and the other bone has a
                  cup like cavity called socket. Head fits into the cavity. e.g. shoulder joint between the head of
                  humerus and glenoid cavity of scapula, hip joint, between head of femur and acetabular cavity of hipbone.
                  <Image
                    src="https://picsum.photos/seed/fig11-3/600/300"
                    alt="Ball and socket joint (shoulder joint)"
                    width={600}
                    height={300}
                    className="mx-auto my-4 rounded-lg"
                    data-ai-hint="shoulder joint"
                  />
                </li>
                <li>
                  <b>Pivot Joint:</b> -Here one bone has a process like a pivot and the other bone rotates around
                  it i.e. joint between axis and atlas vertebrae.
                  <Image
                    src="https://picsum.photos/seed/fig11-4/600/300"
                    alt="Pivot joint (Joint between Axis and Atlas vertebrae)"
                    width={600}
                    height={300}
                    className="mx-auto my-4 rounded-lg"
                    data-ai-hint="pivot joint spine"
                  />
                </li>
                <li>
                  <b>Hinge Joint:</b> -This joint allows movement in one direction like a door on its hinges.
                  Movements possible are extension and flexion. E.g. Knee joint and elbow joint.
                  <Image
                    src="https://picsum.photos/seed/fig11-5/600/300"
                    alt="Hinge joint (knee joint)"
                    width={600}
                    height={300}
                    className="mx-auto my-4 rounded-lg"
                    data-ai-hint="knee joint"
                  />
                </li>
                <li>
                  <b>Gliding Joint:</b> -These joints permit gliding movements only. The bone surfaces are smooth
                  and they glide one over the other. e.g. Intercarpal and intertarsal joints.
                </li>
              </ul>
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">46. Movements. Following are the important movements that are possible in various joints.</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Flexion:</b> - Where 2 bones are brought nearer like bending of arm at elbow.</li>
            <li><b>Extension:</b> - Where 2 bones are taken apart i.e. straightening of arm at elbow.</li>
            <li><b>Abduction:</b> -Taking the part away from the middle line of the body, i.e. lifting the arm away from the body.</li>
            <li><b>Adduction:</b> - Means bringing the part nearer to mid line of the body, i.e. bringing the arm by the side of the body.</li>
            <li><b>Medial Rotation:</b> - Rotating a part towards mid line of the body.</li>
            <li><b>Lateral Rotation:</b> - Rotating a part away from mid line of the body.</li>
            <li><b>Circumduction:</b> - Rotatory movements on an axis e.g. swinging of arms at the shoulder joint.</li>
            <li><b>Eversion:</b> - Movement of the sole of the foot outward.</li>
            <li><b>Inversion:</b> - Movement of the sole of the foot inward.</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig11-6/600/400"
            alt="Movements of the body"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="joint movements anatomy"
          />
           <Image
            src="https://picsum.photos/seed/fig11-7/600/400"
            alt="Adduction, Abduction and Circumduction"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="abduction adduction circumduction"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            आर्थ्रोलॉजी (जोड़): प्रकार, विशेषताएँ, किस्में और हरकतें
          </h2>
          <p className="mb-4">
            44. जोड़ एक ऐसी जगह है जहाँ एक से अधिक हड्डियाँ निकट संपर्क में आती हैं, दूसरे शब्दों में यह कम से कम दो हड्डियों का जंक्शन है। हड्डियों की सतहें, जो एक जोड़ के निर्माण में भाग लेती हैं, फाइब्रोकार्टिलेज से ढकी होती हैं। फाइब्रोकार्टिलेज की उजागर सतह चिकनी और पॉलिश होती है जिससे घर्षण न्यूनतम हो जाता है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">
            45. वर्गीकरण: - जोड़ों को उनमें संभव गति की मात्रा के अनुसार वर्गीकृत किया जाता है। 3 प्रकार के जोड़ होते हैं: -
          </h3>
          <ul className="list-disc pl-5 mb-4 space-y-4">
            <li>
              <b>अचल या स्थिर जोड़:</b> -ये जोड़ किसी भी हरकत की अनुमति नहीं देते हैं। कपाल की विभिन्न हड्डियों के बीच के जोड़ इस वर्ग के हैं। प्रत्येक हड्डी के किनारे में आरी के किनारे की तरह इंडेंटेशन होता है और एक हड्डी का किनारा दूसरी हड्डी के किनारे में फिट हो जाता है। इस प्रकार के जोड़ों को सिवनी कहा जाता है।
              <Image
                src="https://picsum.photos/seed/fig11-1/600/300"
                alt="Immovable Or Fixed Joints"
                width={600}
                height={300}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="skull sutures"
              />
            </li>
            <li>
              <b>थोड़ा चल जोड़-</b> इस प्रकार का जोड़ थोड़ी हरकत की अनुमति देता है, जैसे, इंटरवर्टेब्रल जोड़, और सिम्फिसिस-प्यूबिस जोड़ जो 2 प्यूबिक हड्डियों के बीच होता है।
              <Image
                src="https://picsum.photos/seed/fig11-2/600/300"
                alt="Slightly Movable Joint"
                width={600}
                height={300}
                className="mx-auto my-4 rounded-lg"
                data-ai-hint="intervertebral disc"
              />
            </li>
            <li>
              <b>स्वतंत्र रूप से चल जोड़:</b> - इन जोड़ों में मुक्त हरकतें संभव हैं। अंगों के जोड़ इस वर्ग के हैं। इन जोड़ों को आगे इस प्रकार वर्गीकृत किया गया है: -
              <ul className="list-disc pl-5 mt-2 space-y-4">
                <li>
                  <b>बॉल और सॉकेट जोड़:</b> - एक हड्डी का सिरा गोलाकार सिर की तरह होता है और दूसरी हड्डी में एक कप जैसी गुहा होती है जिसे सॉकेट कहा जाता है। सिर गुहा में फिट बैठता है। जैसे स्कैपुला की ग्लेनॉइड गुहा और ह्यूमरस के सिर के बीच कंधे का जोड़, कूल्हे का जोड़, फीमर के सिर और कूल्हे की हड्डी की एसिटाबुलर गुहा के बीच।
                  <Image
                    src="https://picsum.photos/seed/fig11-3/600/300"
                    alt="Ball and socket joint (shoulder joint)"
                    width={600}
                    height={300}
                    className="mx-auto my-4 rounded-lg"
                    data-ai-hint="shoulder joint"
                  />
                </li>
                <li>
                  <b>धुरी जोड़:</b> -यहाँ एक हड्डी में एक धुरी की तरह एक प्रक्रिया होती है और दूसरी हड्डी इसके चारों ओर घूमती है यानी अक्ष और एटलस कशेरुकाओं के बीच का जोड़।
                  <Image
                    src="https://picsum.photos/seed/fig11-4/600/300"
                    alt="Pivot joint (Joint between Axis and Atlas vertebrae)"
                    width={600}
                    height={300}
                    className="mx-auto my-4 rounded-lg"
                    data-ai-hint="pivot joint spine"
                  />
                </li>
                <li>
                  <b>काज जोड़:</b> -यह जोड़ एक दिशा में हरकत की अनुमति देता है जैसे कि एक दरवाजा अपने काज पर। संभावित हरकतें विस्तार और लचीलापन हैं। जैसे घुटने का जोड़ और कोहनी का जोड़।
                  <Image
                    src="https://picsum.photos/seed/fig11-5/600/300"
                    alt="Hinge joint (knee joint)"
                    width={600}
                    height={300}
                    className="mx-auto my-4 rounded-lg"
                    data-ai-hint="knee joint"
                  />
                </li>
                <li>
                  <b>ग्लाइडिंग जोड़:</b> -ये जोड़ केवल ग्लाइडिंग हरकतों की अनुमति देते हैं। हड्डी की सतह चिकनी होती है और वे एक दूसरे पर फिसलती हैं। जैसे इंटरकार्पल और इंटरटार्सल जोड़।
                </li>
              </ul>
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">46. हरकतें। निम्नलिखित महत्वपूर्ण हरकतें हैं जो विभिन्न जोड़ों में संभव हैं।</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>फ्लेक्सन:</b> - जहाँ 2 हड्डियाँ कोहनी पर हाथ मोड़ने की तरह पास लाई जाती हैं।</li>
            <li><b>एक्सटेंशन:</b> - जहाँ 2 हड्डियाँ अलग-अलग ली जाती हैं यानी कोहनी पर हाथ सीधा करना।</li>
            <li><b>अपहरण:</b> - शरीर के मध्य रेखा से भाग को दूर ले जाना, यानी शरीर से हाथ उठाना।</li>
            <li><b>अधिवर्तन:</b> - इसका अर्थ है शरीर के मध्य रेखा के करीब भाग को लाना, यानी शरीर के किनारे हाथ लाना।</li>
            <li><b>औसत दर्जे का घुमाव:</b> - शरीर के मध्य रेखा की ओर एक भाग को घुमाना।</li>
            <li><b>पार्श्व घुमाव:</b> - शरीर के मध्य रेखा से दूर एक भाग को घुमाना।</li>
            <li><b>परिधि:</b> - एक धुरी पर घूर्णी हरकतें जैसे कंधे के जोड़ पर भुजाओं को घुमाना।</li>
            <li><b>उद्वर्तन:</b> - पैर के तलवे का बाहर की ओर गति।</li>
            <li><b>उलटा:</b> - पैर के तलवे का अंदर की ओर गति।</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig11-6/600/400"
            alt="Movements of the body"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="joint movements anatomy"
          />
           <Image
            src="https://picsum.photos/seed/fig11-7/600/400"
            alt="Adduction, Abduction and Circumduction"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="abduction adduction circumduction"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-3-2",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            SPECIAL JOINTS- STERNOCLAVICULAR AND ACROMIOCLAVICULAR JOINTS
          </h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">47. Sternoclavicular Joint:</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>It is synovial joint.</li>
            <li>It is a compound joint as there are three elements taking part to it; namely
              <ul className="list-decimal pl-5">
                <li>The medial end of the clavicle</li>
                <li>The clavicular notch of the manubrium sterni</li>
                <li>The upper surface of the costal cartilage.</li>
              </ul>
            </li>
            <li>The articular surface of the clavicle is covered with fibrocartilage.</li>
            <li>The main bond of union is the articular disc.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">48. Acromioclavicular Joint:</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>It is a is a synovial joint.</li>
            <li>It is formed by articulation of small facets present
              <ul className="list-decimal pl-5">
                <li>At the lateral end of the clavicle and</li>
                <li>On the medial margin of the acromion process of the scapula.</li>
              </ul>
            </li>
            <li>The facets are covered with fibrocartilage.</li>
            <li>The bones are held together by a fibrous capsule and by the articular disc.</li>
            <li>The main bond of union between the scapula and the clavicle is the coracoclavicular ligament.</li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            विशेष जोड़- स्टर्नोक्लेविकुलर और एक्रोमियोक्लेविकुलर जोड़
          </h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">47. स्टर्नोक्लेविकुलर जोड़:</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>यह श्लेष द्रव से भरा जोड़ है।</li>
            <li>यह एक यौगिक जोड़ है क्योंकि इसमें तीन तत्व भाग लेते हैं; अर्थात्
              <ul className="list-decimal pl-5">
                <li>हंसली का औसत दर्जे का सिरा</li>
                <li>मैनुब्रियम स्टर्नी का हंसली का निशान</li>
                <li>तटीय उपास्थि की ऊपरी सतह।</li>
              </ul>
            </li>
            <li>हंसली की आर्टिकुलर सतह फाइब्रोकार्टिलेज से ढकी होती है।</li>
            <li>संघ का मुख्य बंधन आर्टिकुलर डिस्क है।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">48. एक्रोमियोक्लेविकुलर जोड़:</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>यह एक श्लेष द्रव से भरा जोड़ है।</li>
            <li>यह छोटे पहलुओं के आर्टिक्यूलेशन द्वारा बनता है
              <ul className="list-decimal pl-5">
                <li>हंसली के पार्श्व सिरे पर और</li>
                <li>स्कैपुला की एक्रोमियन प्रक्रिया के औसत दर्जे के मार्जिन पर।</li>
              </ul>
            </li>
            <li>पहलुओं को फाइब्रोकार्टिलेज से ढक दिया जाता है।</li>
            <li>हड्डियाँ एक रेशेदार कैप्सूल और आर्टिकुलर डिस्क द्वारा एक साथ रखी जाती हैं।</li>
            <li>स्कैपुला और हंसली के बीच संघ का मुख्य बंधन कोराकोक्लेविकुलर लिगामेंट है।</li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-3-3",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            SPECIAL JOINTS-SHOULDER JOINT AND ELBOW JOINT
          </h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">49. The shoulder joint is a synovial joint of ball and socket variety.</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>The joint is formed by the articulation of the glenoid cavity of the scapula and head of the humerus.</li>
            <li>It is well padded with protective bursae.</li>
            <li>It is also known as glenohumeral articulation.</li>
            <li>The capsular ligament is very loose to allow for the free movement at this joint.</li>
            <li>The glenoid cavity is deepened by a rim of fibrocartilage, the glenoidal labrum.</li>
            <li>The tendon of the long head of the biceps muscle is held in the intertubercular groove of the humerus by the transverse humeral ligament.</li>
            <li>The synovial membrane forms a sleeve round the part of the tendon of the long head of the biceps muscles within the capsular ligament and covers the gleinodal labrum.</li>
          </ul>
           <Image
            src="https://picsum.photos/seed/fig13-1/600/400"
            alt="Shoulder joint"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="shoulder joint ligaments"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">50. The joint is stabilized partly by a number of ligaments</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Glenohumeral ligament</li>
            <li>Coracohumeral ligament</li>
            <li>Transverse humerae ligament.</li>
            <li>Glenoidal labrum</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">51. Blood supply :-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Anterior circumflex humeral vessels</li>
            <li>Posterior circumflex humeral vessels</li>
            <li>Suprascapular vessels</li>
            <li>Subscapular vessels.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">52. Movements at the shoulder joint:-</h3>
           <ul className="list-disc pl-5 mb-4">
            <li>Flexion and extension</li>
            <li>Abduction and adduction</li>
            <li>Medial and lateral rotation</li>
            <li>Circumduction</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">53. The elbow joint is a synovial joint between lower end of humerus and upper ends of radius and ulna bones. Articular surface:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Upper : The capiticulam and trochlea of the humerus</li>
            <li>Lower :
              <ul className="list-disc pl-5">
                <li>Upper surface of the head of radius articulates with the capiticulam</li>
                <li>Trochlear notch of the ulna articulates with the trochlea of the humerus</li>
              </ul>
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">54. Ligaments:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Capsular ligament</li>
            <li>The anterior ligament</li>
            <li>The Posterior ligament</li>
            <li>The Ulnar collateral ligament and</li>
            <li>The radial collateral ligament</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">55. Movements:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Flexion</li>
            <li>Extension</li>
          </ul>
           <Image
            src="https://picsum.photos/seed/fig13-2/600/400"
            alt="Elbow joint"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="elbow joint anatomy"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            विशेष जोड़-कंधे का जोड़ और कोहनी का जोड़
          </h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">49. कंधे का जोड़ बॉल और सॉकेट किस्म का एक श्लेष द्रव से भरा जोड़ है।</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>यह जोड़ स्कैपुला की ग्लेनॉइड गुहा और ह्यूमरस के सिर के जोड़ से बनता है।</li>
            <li>यह सुरक्षात्मक बर्सा के साथ अच्छी तरह से गद्देदार है।</li>
            <li>इसे ग्लेनोह्यूमरल आर्टिक्यूलेशन के रूप में भी जाना जाता है।</li>
            <li>इस जोड़ पर मुक्त गति के लिए कैप्सुलर लिगामेंट बहुत ढीला होता है।</li>
            <li>ग्लेनॉइड गुहा फाइब्रोकार्टिलेज के एक रिम, ग्लेनॉइडल लैबरम द्वारा गहरा होता है।</li>
            <li>बाइसेप्स मांसपेशी के लंबे सिर का कण्डरा अनुप्रस्थ ह्यूमरल लिगामेंट द्वारा ह्यूमरस के इंटरट्यूबरकुलर नाली में रखा जाता है।</li>
            <li>श्लेष झिल्ली कैप्सुलर लिगामेंट के भीतर बाइसेप्स मांसपेशियों के लंबे सिर के कण्डरा के हिस्से के चारों ओर एक आस्तीन बनाती है और ग्लीनोडल लैबरम को ढकती है।</li>
          </ul>
           <Image
            src="https://picsum.photos/seed/fig13-1/600/400"
            alt="Shoulder joint"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="shoulder joint ligaments"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">50. जोड़ को आंशिक रूप से कई स्नायुबंधन द्वारा स्थिर किया जाता है</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>ग्लेनोह्यूमरल लिगामेंट</li>
            <li>कोराकोह्यूमरल लिगामेंट</li>
            <li>अनुप्रस्थ ह्यूमर लिगामेंट।</li>
            <li>ग्लेनॉयडल लैबरम</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">51. रक्त की आपूर्ति :-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>पूर्वकाल सर्कमफ्लेक्स ह्यूमरल वाहिकाएं</li>
            <li>पश्च सर्कमफ्लेक्स ह्यूमरल वाहिकाएं</li>
            <li>सुप्रास्कैपुलर वाहिकाएं</li>
            <li>सबस्कैपुलर वाहिकाएं।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">52. कंधे के जोड़ पर हरकतें:-</h3>
           <ul className="list-disc pl-5 mb-4">
            <li>फ्लेक्सन और एक्सटेंशन</li>
            <li>अपहरण और अभिवर्तन</li>
            <li>औसत दर्जे का और पार्श्व घुमाव</li>
            <li>परिधि</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">53. कोहनी का जोड़ ह्यूमरस के निचले सिरे और रेडियस और उल्ना हड्डियों के ऊपरी सिरों के बीच एक श्लेष द्रव से भरा जोड़ है। आर्टिकुलर सतह:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>ऊपरी: ह्यूमरस का कैपिटुलम और ट्रोक्ली</li>
            <li>निचला :
              <ul className="list-disc pl-5">
                <li>रेडियस के सिर की ऊपरी सतह कैपिटुलम के साथ जुड़ती है</li>
                <li>उल्ना का ट्रोक्लियर नॉच ह्यूमरस के ट्रोक्ली के साथ जुड़ता है</li>
              </ul>
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">54. स्नायुबंधन:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>कैप्सुलर लिगामेंट</li>
            <li>पूर्वकाल लिगामेंट</li>
            <li>पश्च लिगामेंट</li>
            <li>उल्नार कोलेटरल लिगामेंट और</li>
            <li>रेडियल कोलेटरल लिगामेंट</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">55. हरकतें:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>फ्लेक्सन</li>
            <li>एक्सटेंशन</li>
          </ul>
           <Image
            src="https://picsum.photos/seed/fig13-2/600/400"
            alt="Elbow joint"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="elbow joint anatomy"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-3-4",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">RADIOULNAR JOINT AND WRIST JOINT</h2>
          <p className="mb-4">
            56. The proximal radioulnar joint is a pivot joint formed by the rim of the head of the radius rotating in the radial
            notch of the ulna, and is in the same capsule as the elbow joint.
          </p>
          <p className="mb-4">
            The distal radioulnar joint is a pivot joint between the distal end of the radius and the head of the ulna.The
            radius and ulna are also connected by the interosseous membrane which constitutes middle radioulnar joint.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">57. Ligaments</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Annular ligaments</li>
            <li>Quadrate ligaments</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">58. Movements</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Pronation</li>
            <li>Supination</li>
          </ul>
          <p className="mb-4">
            59. Wrist (Radiocarpal) joint is a synovial joint between lower end of radius and proximal ends of the scapiod,
            lunate and triquetral.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">60. Ligaments</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>The articular capsule</li>
            <li>The palmer radiocarpal ligament</li>
            <li>The palmar ulnocarpal ligament</li>
            <li>The dorsal radiocarpal ligament</li>
            <li>The radial collateral ligament and</li>
            <li>The ulnar collateral ligament</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">61. Blood supply</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Anterior and posterior carpal arches</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">62. Movements</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Flexion</li>
            <li>Extension</li>
            <li>Abduction</li>
            <li>Adduction and Circumduction</li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">रेडियोउलनार जोड़ और कलाई का जोड़</h2>
          <p className="mb-4">
            56. समीपस्थ रेडियोउलनार जोड़ एक धुरी जोड़ है जो उल्ना के रेडियल नॉच में घूमते हुए रेडियस के सिर के रिम द्वारा बनता है, और कोहनी के जोड़ के समान कैप्सूल में होता है।
          </p>
          <p className="mb-4">
            डिस्टल रेडियोउलनार जोड़ रेडियस के डिस्टल सिरे और उल्ना के सिर के बीच एक धुरी जोड़ है। रेडियस और उल्ना भी इंटरओसियस झिल्ली द्वारा जुड़े हुए हैं जो मध्य रेडियोउलनार जोड़ का गठन करता है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">57. स्नायुबंधन</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>वलयाकार स्नायुबंधन</li>
            <li>चतुर्भुज स्नायुबंधन</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">58. हरकतें</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>प्रोनेशन</li>
            <li>सुपिनेशन</li>
          </ul>
          <p className="mb-4">
            59. कलाई (रेडियोकार्पल) जोड़ रेडियस के निचले सिरे और स्कैफाइड, लूनेट और ट्राइक्वेट्रल के समीपस्थ सिरों के बीच एक श्लेष द्रव से भरा जोड़ है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">60. स्नायुबंधन</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>आर्टिकुलर कैप्सूल</li>
            <li>पामर रेडियोकार्पल लिगामेंट</li>
            <li>पामर उलनोकार्पल लिगामेंट</li>
            <li>पृष्ठीय रेडियोकार्पल लिगामेंट</li>
            <li>रेडियल कोलेटरल लिगामेंट और</li>
            <li>उल्नार कोलेटरल लिगामेंट</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">61. रक्त की आपूर्ति</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>पूर्वकाल और पश्च कार्पल मेहराब</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">62. हरकतें</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>फ्लेक्सन</li>
            <li>एक्सटेंशन</li>
            <li>अपहरण</li>
            <li>अधिवर्तन और परिधि</li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-3-5",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">HIP JOINT AND KNEE JOINT</h2>
          <p className="mb-4">
            63. Hip joint is a ball and socket variety joint.
            Articular surfaces: The head of the femur articulates with the acetabulam of the hip bone to form hip joint.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">64. Ligaments:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>The fibrous capsule</li>
            <li>The iliofemoral ligament</li>
            <li>The pubofemoral ligament and</li>
            <li>The ligament of the head of the femur.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">65. Blood supply:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Obturator artery</li>
            <li>Circumflex femoral arteries-2</li>
            <li>Gluteal arteries-2</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">66. Movements:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Flexion and extension</li>
            <li>Adduction and abduction</li>
            <li>Circumduction</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig15-1/600/400"
            alt="Ligaments of hip joint"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="hip joint ligaments"
          />
          <p className="mb-4">
            67. The knee joint is the largest and more complex joint of the body.It is a compound synovial joint.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">68. The knee joint is formed by:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>The condyles of femur</li>
            <li>The patella</li>
            <li>and the condyles of tibia</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">69. Ligaments:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Fibrous capsule</li>
            <li>Ligamentum patellae</li>
            <li>Tibial collateral ligament</li>
            <li>Fibular collateral ligament</li>
            <li>Oblique popliteal ligament</li>
            <li>Arcuate popliteal ligament</li>
            <li>Anterior and posterior cruciate ligament</li>
            <li>Lateral and medial meniscus</li>
            <li>and tranverse ligament.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">70. Blood supply:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Femoral artery</li>
            <li>Popliteal artery</li>
            <li>Tibial artery</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">71. Movements:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Flexion</li>
            <li>Extension</li>
            <li>Rotatory movements</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig15-2/600/400"
            alt="Knee joint"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="knee joint anatomy"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">कूल्हे का जोड़ और घुटने का जोड़</h2>
          <p className="mb-4">
            63. कूल्हे का जोड़ बॉल और सॉकेट किस्म का जोड़ है।
            आर्टिकुलर सतहें: फीमर का सिर कूल्हे के जोड़ को बनाने के लिए कूल्हे की हड्डी के एसिटाबुलम के साथ जुड़ता है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">64. स्नायुबंधन:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>रेशेदार कैप्सूल</li>
            <li>इलियोफेमोरल लिगामेंट</li>
            <li>प्यूबोफेमोरल लिगामेंट और</li>
            <li>फीमर के सिर का लिगामेंट।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">65. रक्त की आपूर्ति:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>ऑब्ट्यूरेटर धमनी</li>
            <li>सर्कमफ्लेक्स फेमोरल धमनियां-2</li>
            <li>ग्लूटियल धमनियां-2</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">66. हरकतें:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>फ्लेक्सन और एक्सटेंशन</li>
            <li>अधिवर्तन और अपहरण</li>
            <li>परिधि</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig15-1/600/400"
            alt="Ligaments of hip joint"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="hip joint ligaments"
          />
          <p className="mb-4">
            67. घुटने का जोड़ शरीर का सबसे बड़ा और अधिक जटिल जोड़ है। यह एक यौगिक श्लेष द्रव से भरा जोड़ है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">68. घुटने का जोड़ निम्न द्वारा बनता है:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>फीमर के कॉन्डिल्स</li>
            <li>पटेला</li>
            <li>और टिबिया के कॉन्डिल्स</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">69. स्नायुबंधन:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>रेशेदार कैप्सूल</li>
            <li>लिगामेंटम पटेला</li>
            <li>टिबियल कोलेटरल लिगामेंट</li>
            <li>फाइबुलर कोलेटरल लिगामेंट</li>
            <li>तिरछा पॉपलाइटल लिगामेंट</li>
            <li>आर्क्यूएट पॉपलाइटल लिगामेंट</li>
            <li>पूर्वकाल और पश्च क्रूसिएट लिगामेंट</li>
            <li>पार्श्व और औसत दर्जे का मेनिस्कस</li>
            <li>और अनुप्रस्थ लिगामेंट।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">70. रक्त की आपूर्ति:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>ऊरु धमनी</li>
            <li>पॉपलाइटल धमनी</li>
            <li>टिबियल धमनी</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">71. हरकतें:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>फ्लेक्सन</li>
            <li>एक्सटेंशन</li>
            <li>घूर्णी हरकतें</li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig15-2/600/400"
            alt="Knee joint"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="knee joint anatomy"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-3-6",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">TIBIOFIBULAR AND ANKLE JOINT</h2>
          <p className="mb-4">
            72. The tibia and fibula articulate at three joints:-
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>The superior</li>
            <li>The middle and</li>
            <li>The inferior tibiofibular joints</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">73. Blood supply:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Peroneal artery</li>
            <li>and tibial arteries</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">74. Movements:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Slight movements so that lateral malleolus can rotate laterally during dorsiflexion of ankle.</li>
          </ul>
          <p className="mb-4">
            75. Ankle joint is a synovial joint of the hinge joint. It is formed by
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>Distal end of tibia and its medial malleolus</li>
            <li>The distal end of fibula (lateral malleolus)</li>
            <li>and the talus</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">76. Ligaments</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>The deltoid</li>
            <li>Anterior, posterior, medial and lateral ligaments</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">77. Movements</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Inversion</li>
            <li>and Eversion.</li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">टिबियोफिबुलर और टखने का जोड़</h2>
          <p className="mb-4">
            72. टिबिया और फाइबुला तीन जोड़ों पर जुड़ते हैं:-
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>सुपीरियर</li>
            <li>मध्य और</li>
            <li>इन्फीरियर टिबियोफिबुलर जोड़</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">73. रक्त की आपूर्ति:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>पेरोनियल धमनी</li>
            <li>और टिबियल धमनियां</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">74. हरकतें:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>थोड़ी हरकतें ताकि टखने के डॉर्सिफ्लेक्सन के दौरान लेटरल मैलेलेलस पार्श्व रूप से घूम सके।</li>
          </ul>
          <p className="mb-4">
            75. टखने का जोड़ काज जोड़ का एक श्लेष द्रव से भरा जोड़ है। यह निम्न द्वारा बनता है
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>टिबिया का डिस्टल सिरा और उसका औसत दर्जे का मैलेलेलस</li>
            <li>फाइबुला का डिस्टल सिरा (लेटरल मैलेलेलस)</li>
            <li>और तालु</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">76. स्नायुबंधन</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>डेल्टोइड</li>
            <li>पूर्वकाल, पश्च, औसत दर्जे का और पार्श्व स्नायुबंधन</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">77. हरकतें</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>उलटा</li>
            <li>और उद्वर्तन।</li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-3-7",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">JOINTS OF HAND AND FOOT</h2>
          <p className="mb-4">
            78. Joint between trapezium of carpus and metacarpal of thumb is a saddle joint. Intercarpal joints are gliding
            joints and interphalangeal joints are hinge joints.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">79. The joints of hand are :-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Intercarpal joint</li>
            <li>Carpometacarpal joint</li>
            <li>and intermetacarpal joints</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">80. Movements:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Flexion</li>
            <li>Extension</li>
            <li>Abduction</li>
            <li>Adduction</li>
            <li>Opposition</li>
            <li>Circumduction</li>
          </ul>
          <p className="mb-4">
            81. Intertarsal joints are gliding joints and interphalangeal joints are hinge joints. The joints of foot are
          </p>
           <ul className="list-disc pl-5 mb-4">
            <li>Intertarsal</li>
            <li>Tarsometatarsal</li>
            <li>Metatarsophalangeal and</li>
            <li>Interphalangeal joints</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">82. Movements</h3>
           <ul className="list-disc pl-5 mb-4">
            <li>Inversion</li>
            <li>Eversion</li>
            <li>Pronation</li>
            <li>Supination</li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">हाथ और पैर के जोड़</h2>
          <p className="mb-4">
            78. कार्पस के ट्रेपेज़ियम और अंगूठे के मेटाकार्पल के बीच का जोड़ एक काठी जोड़ है। इंटरकार्पल जोड़ ग्लाइडिंग जोड़ हैं और इंटरफैन्जियल जोड़ काज जोड़ हैं।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">79. हाथ के जोड़ हैं:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>इंटरकार्पल जोड़</li>
            <li>कार्पोमेटाकार्पल जोड़</li>
            <li>और इंटरमेटाकार्पल जोड़</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">80. हरकतें:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>फ्लेक्सन</li>
            <li>एक्सटेंशन</li>
            <li>अपहरण</li>
            <li>अधिवर्तन</li>
            <li>विपक्ष</li>
            <li>परिधि</li>
          </ul>
          <p className="mb-4">
            81. इंटरटार्सल जोड़ ग्लाइडिंग जोड़ हैं और इंटरफैन्जियल जोड़ काज जोड़ हैं। पैर के जोड़ हैं
          </p>
           <ul className="list-disc pl-5 mb-4">
            <li>इंटरटार्सल</li>
            <li>टार्सोमेटाटार्सल</li>
            <li>मेटाटार्सोफैन्जियल और</li>
            <li>इंटरफैन्जियल जोड़</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">82. हरकतें</h3>
           <ul className="list-disc pl-5 mb-4">
            <li>उलटा</li>
            <li>उद्वर्तन</li>
            <li>प्रोनेशन</li>
            <li>सुपिनेशन</li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-4-1",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">MYOLOGY: TYPES AND PROPERTIES</h2>
          <p className="mb-4">
            83. The muscles form about half of the total weight of the body. They form the flesh of the body. The muscular
            system is under the control of nervous system.
          </p>
          <p className="mb-4">
            84. Contraction and relaxation is the function of all muscles. When a muscle contracts, one end usually
            remains stationary. This is called origin of the muscle. The other end is drawn by the contraction of the muscle
            towards the origin. This is called the insertion of the muscle.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">85. Classification: - The muscles of the body are classified into the following three types</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>Voluntary/striated/skeletal Muscles:</b> - These are known as voluntary muscles, as they are
              under the control of the will. They are also known as skeletal muscles as they are attached to the surface
              of bones. The voluntary muscles form about 47% of the body weight. Most of the skeletal muscles are
              spindle shaped. They have thick central fleshy belly that tapers at either end to form tendons by which
              they are attached to bones. The tendons are not elastic and immensely strong. The muscle is made of
              many fibers and the fibers of voluntary muscles are striated. Most of the skeletal muscles pass from one
              bone to another across a joint. By contracting, they act upon the joints and produce movements.
            </li>
            <li>
              <b>Involuntary/smooth/non-striated Muscles:</b> -These are called involuntary muscles, because they
              cannot be controlled by the will. They are controlled by autonomic nervous system. They’re also known as
              smooth muscles and structurally, they have no striation. They mostly form the walls of cavities and tubes.
              They are seen in the walls of stomach, intestine, trachea, bronchi and genitourinary organs.
            </li>
            <li>
              <b>Cardiac Muscles:</b> -Though cardiac muscles are striated structurally, functionally they are
              involuntary. Cardiac muscle forms the main part of heart wall.
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">86. Functions and characteristics of muscle tissue: - Muscles tissue has four principal characteristics that enable it to carry out its functions and thus contribute to homeostasis.</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>Excitability (irritability):</b>- It is property of both muscle and nerve cells (neurons). It is the ability
              to respond to certain stimuli by producing electrical signals called action potentials (impulses).
            </li>
            <li>
              <b>Contractility:</b> - Is the ability of muscle tissue to shorten and thicken (contract), thus generating
              force to do work.
            </li>
            <li>
              <b>Extensibility:</b> - Means that muscle can be extended (stretched) without damaging the tissue.
              Most skeletal muscles are arranged in opposing pairs. While one is contracting, the other not only is
              relaxed but also usually is being stretched.
            </li>
            <li>
              <b>Elasticity:</b> - Means that muscle tissue tends to return to its original shape after contraction or
              extension.
            </li>
          </ul>
          <p className="mb-4">
            87. Muscle Tone: - Sustained, small contractions give firmness to a relaxed skeletal muscle that is known as
            muscle tone. At any instant, a few muscle fibers are contracted while most are relaxed. This amount of contraction
            firms up a muscle without producing movement and is essential for maintaining posture.
          </p>
           <Image
            src="https://picsum.photos/seed/fig18-1/600/800"
            alt="Muscular System (Anterior view)"
            width={600}
            height={800}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="muscular system anterior"
          />
           <Image
            src="https://picsum.photos/seed/fig18-2/600/800"
            alt="Muscular System (Posterior view)"
            width={600}
            height={800}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="muscular system posterior"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">मायोलॉजी: प्रकार और गुण</h2>
          <p className="mb-4">
            83. मांसपेशियां शरीर के कुल वजन का लगभग आधा हिस्सा बनाती हैं। वे शरीर का मांस बनाती हैं। पेशी प्रणाली तंत्रिका तंत्र के नियंत्रण में है।
          </p>
          <p className="mb-4">
            84. संकुचन और विश्राम सभी मांसपेशियों का कार्य है। जब एक मांसपेशी सिकुड़ती है, तो एक सिरा आमतौर पर स्थिर रहता है। इसे मांसपेशी की उत्पत्ति कहा जाता है। दूसरा सिरा मांसपेशी के संकुचन द्वारा उत्पत्ति की ओर खींचा जाता है। इसे मांसपेशी का सम्मिलन कहा जाता है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">85. वर्गीकरण: - शरीर की मांसपेशियों को निम्नलिखित तीन प्रकारों में वर्गीकृत किया गया है</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>स्वैच्छिक/धारीदार/कंकाल की मांसपेशियां:</b> - इन्हें स्वैच्छिक मांसपेशियों के रूप में जाना जाता है, क्योंकि ये इच्छा के नियंत्रण में होती हैं। इन्हें कंकाल की मांसपेशियों के रूप में भी जाना जाता है क्योंकि ये हड्डियों की सतह से जुड़ी होती हैं। स्वैच्छिक मांसपेशियां शरीर के वजन का लगभग 47% बनाती हैं। अधिकांश कंकाल की मांसपेशियां धुरी के आकार की होती हैं। उनके पास मोटी केंद्रीय मांसल पेट होती है जो कण्डरा बनाने के लिए किसी भी छोर पर पतला होता है जिसके द्वारा वे हड्डियों से जुड़े होते हैं। कण्डरा लोचदार नहीं होते हैं और अत्यधिक मजबूत होते हैं। मांसपेशी कई तंतुओं से बनी होती है और स्वैच्छिक मांसपेशियों के तंतु धारीदार होते हैं। अधिकांश कंकाल की मांसपेशियां एक जोड़ के पार एक हड्डी से दूसरी हड्डी तक जाती हैं। सिकुड़ कर, वे जोड़ों पर कार्य करते हैं और हरकतें उत्पन्न करते हैं।
            </li>
            <li>
              <b>अनैच्छिक/चिकनी/गैर-धारीदार मांसपेशियां:</b> -इन्हें अनैच्छिक मांसपेशियां कहा जाता है, क्योंकि इन्हें इच्छा से नियंत्रित नहीं किया जा सकता है। वे स्वायत्त तंत्रिका तंत्र द्वारा नियंत्रित होते हैं। उन्हें चिकनी मांसपेशियों के रूप में भी जाना जाता है और संरचनात्मक रूप से, उनमें कोई धारियाँ नहीं होती हैं। वे ज्यादातर गुहाओं और नलियों की दीवारें बनाते हैं। वे पेट, आंत, श्वासनली, ब्रांकाई और जननांग अंगों की दीवारों में देखे जाते हैं।
            </li>
            <li>
              <b>कार्डियक मांसपेशियां:</b> -हालांकि कार्डियक मांसपेशियां संरचनात्मक रूप से धारीदार होती हैं, कार्यात्मक रूप से वे अनैच्छिक होती हैं। कार्डियक मांसपेशी हृदय की दीवार का मुख्य हिस्सा बनाती है।
            </li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">86. मांसपेशी ऊतक के कार्य और विशेषताएं: - मांसपेशी ऊतक में चार प्रमुख विशेषताएं होती हैं जो इसे अपने कार्यों को करने में सक्षम बनाती हैं और इस प्रकार होमोस्टैसिस में योगदान करती हैं।</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>उत्तेजना (चिड़चिड़ापन):</b>- यह मांसपेशी और तंत्रिका कोशिकाओं (न्यूरॉन्स) दोनों का गुण है। यह क्रिया क्षमता (आवेग) नामक विद्युत संकेतों का उत्पादन करके कुछ उत्तेजनाओं पर प्रतिक्रिया करने की क्षमता है।
            </li>
            <li>
              <b>सिकुड़न:</b> - मांसपेशी ऊतक की छोटा और मोटा होने (सिकुड़ने) की क्षमता है, इस प्रकार काम करने के लिए बल उत्पन्न होता है।
            </li>
            <li>
              <b>विस्तारशीलता:</b> - इसका मतलब है कि मांसपेशी को ऊतक को नुकसान पहुँचाए बिना बढ़ाया (फैलाया) जा सकता है। अधिकांश कंकाल की मांसपेशियां विरोधी जोड़ों में व्यवस्थित होती हैं। जबकि एक सिकुड़ रहा है, दूसरा न केवल आराम कर रहा है, बल्कि आमतौर पर फैलाया भी जा रहा है।
            </li>
            <li>
              <b>लोच:</b> - इसका मतलब है कि मांसपेशी ऊतक संकुचन या विस्तार के बाद अपने मूल आकार में लौटने की प्रवृत्ति रखता है।
            </li>
          </ul>
          <p className="mb-4">
            87. मांसपेशी टोन: - निरंतर, छोटे संकुचन एक आराम से कंकाल की मांसपेशी को दृढ़ता देते हैं जिसे मांसपेशी टोन के रूप में जाना जाता है। किसी भी क्षण, कुछ मांसपेशी फाइबर सिकुड़ जाते हैं जबकि अधिकांश आराम करते हैं। यह संकुचन की मात्रा आंदोलन का उत्पादन किए बिना एक मांसपेशी को मजबूत करती है और आसन बनाए रखने के लिए आवश्यक है।
          </p>
           <Image
            src="https://picsum.photos/seed/fig18-1/600/800"
            alt="Muscular System (Anterior view)"
            width={600}
            height={800}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="muscular system anterior"
          />
           <Image
            src="https://picsum.photos/seed/fig18-2/600/800"
            alt="Muscular System (Posterior view)"
            width={600}
            height={800}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="muscular system posterior"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-4-2",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">MUSCLES OF HEAD, NECK AND FACE</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">88. Muscles of the head and neck</h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Occipito Frontalis:</b> - This muscle is divided in to two portions: the frontalis over the frontal bone
              and the occipitalis over the occipital bone. It draws scalp forward, raises eyebrows and wrinkles skin of
              forehead horizontally. The action of this muscle is to raise the eyebrows.
            </li>
            <li>
              <b>Levator palpebrae superioris:</b> - This muscle extends from the posterior part of the orbital cavity
              to the upper eyelid. The action of this muscle is to raise the eyelid.
            </li>
            <li>
              <b>Orbicularis oculi:</b> - This muscle surrounds the eye, the eyelid and the area immediately around
              the orbital cavity; it closes the eye and when strongly contracted ‘screw up’ the eyes.
            </li>
            <li>
              <b>Buccinator:</b> - This is the flat muscle of the cheek. Its action is to draw the cheeks in towards
              the teeth in chewing and expel air from mouth.
            </li>
            <li>
              <b>Orbicularis oris:</b> - This is a circular muscle, which surrounds the mouth and blends with the
              muscles of the cheeks. Its action is to close the lips and when strongly contracted, shapes the mouth for
              whistling.
            </li>
            <li>
              <b>Masseter:</b> - This is a broad muscle, which extends from the zygomatic arch to the angle of the
              jaw. In chewing it draws the mandible up to the maxilla.
            </li>
            <li>
              <b>Temporalis:</b> - This muscle is shaped like a fan, covering the squamous portion of the temporal
              bone. It passes behind the zygomatic arch to be inserted in to the coronoid process of the mandible. Its
              action is to assist in closing the mouth.
            </li>
            <li>
              <b>Pterygoid muscle:</b> - This muscle extends from the greater wing of the sphenoid bone to the
              mandible. Its action is to close the mouth and pull the lower jaw forward.
            </li>
            <li>
              There are a great many muscles situated in the neck but only two of the large ones are considered here:
              <ul className="list-disc pl-5 mt-2">
                <li>
                  <b>Sternocleidomastoid muscles:</b> -This muscle arises from the manubrium of the sternum
                  and the clavicle and extends upwards to the mastoid process of the temporal bone. It assists in
                  turning the head from side to side. It also helps in respiration.
                </li>
                <li>
                  <b>Trapezius muscle:</b> - This muscle covers the shoulder and the upper part of the back of the
                  neck. The action of this muscle includes:
                  <ul className="list-circle pl-5">
                    <li>Pulling the head backwards.</li>
                    <li>Squaring the shoulder and controlling the movements of the scapula when the shoulder joint is in use.</li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">सिर, गर्दन और चेहरे की मांसपेशियां</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">88. सिर और गर्दन की मांसपेशियां</h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>ऑक्सीपिटो फ्रंटलिस:</b> - यह मांसपेशी दो भागों में विभाजित है: ललाट की हड्डी के ऊपर फ्रंटलिस और पश्चकपाल की हड्डी के ऊपर ऑक्सीपिटेलिस। यह खोपड़ी को आगे खींचता है, भौंहों को ऊपर उठाता है और माथे की त्वचा को क्षैतिज रूप से झुर्रीदार करता है। इस मांसपेशी की क्रिया भौंहों को ऊपर उठाना है।
            </li>
            <li>
              <b>लेवेटर पाल्पेब्रा सुपीरियरिस:</b> - यह मांसपेशी कक्षीय गुहा के पश्च भाग से ऊपरी पलक तक फैली हुई है। इस मांसपेशी की क्रिया पलक को ऊपर उठाना है।
            </li>
            <li>
              <b>ऑर्बिकुलरिस ओकुली:</b> - यह मांसपेशी आंख, पलक और कक्षीय गुहा के ठीक आसपास के क्षेत्र को घेरती है; यह आंख को बंद कर देता है और जब दृढ़ता से सिकुड़ता है तो आंखों को 'पेंच' कर देता है।
            </li>
            <li>
              <b>बुक्किनेटर:</b> - यह गाल की सपाट मांसपेशी है। इसकी क्रिया गालों को चबाने में दांतों की ओर खींचना और मुंह से हवा बाहर निकालना है।
            </li>
            <li>
              <b>ऑर्बिकुलरिस ओरिस:</b> - यह एक गोलाकार मांसपेशी है, जो मुंह को घेरती है और गालों की मांसपेशियों के साथ मिलती है। इसकी क्रिया होठों को बंद करना है और जब दृढ़ता से सिकुड़ता है, तो सीटी बजाने के लिए मुंह को आकार देता है।
            </li>
            <li>
              <b>मासेटर:</b> - यह एक चौड़ी मांसपेशी है, जो जाइगोमैटिक आर्च से जबड़े के कोण तक फैली हुई है। चबाने में यह जबड़े को मैक्सिला तक खींचता है।
            </li>
            <li>
              <b>टेम्पोरलिस:</b> - यह मांसपेशी एक पंखे के आकार की होती है, जो टेम्पोरल हड्डी के स्क्वैमस हिस्से को ढकती है। यह जबड़े की कोरोनॉइड प्रक्रिया में डालने के लिए जाइगोमैटिक आर्च के पीछे से गुजरती है। इसकी क्रिया मुंह बंद करने में सहायता करना है।
            </li>
            <li>
              <b>प्टेरॉयड मांसपेशी:</b> - यह मांसपेशी स्फेनोइड हड्डी के ग्रेटर विंग से जबड़े तक फैली हुई है। इसकी क्रिया मुंह बंद करना और निचले जबड़े को आगे खींचना है।
            </li>
            <li>
              गर्दन में बहुत सारी मांसपेशियां स्थित हैं लेकिन यहां केवल दो बड़ी मांसपेशियों पर विचार किया गया है:
              <ul className="list-disc pl-5 mt-2">
                <li>
                  <b>स्टर्नोक्लेडोमास्टॉयड मांसपेशियां:</b> -यह मांसपेशी उरोस्थि के मैनुब्रियम और हंसली से निकलती है और टेम्पोरल हड्डी की मास्टॉयड प्रक्रिया तक ऊपर की ओर फैली हुई है। यह सिर को एक तरफ से दूसरी तरफ घुमाने में सहायता करता है। यह श्वसन में भी मदद करता है।
                </li>
                <li>
                  <b>ट्रेपेज़ियस मांसपेशी:</b> - यह मांसपेशी कंधे और गर्दन के पिछले हिस्से के ऊपरी हिस्से को ढकती है। इस मांसपेशी की क्रिया में शामिल हैं:
                  <ul className="list-circle pl-5">
                    <li>सिर को पीछे की ओर खींचना।</li>
                    <li>कंधे को चौकोर करना और कंधे के जोड़ का उपयोग होने पर स्कैपुला की हरकतों को नियंत्रित करना।</li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-4-3",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">MUSCLES OF CHEST</h2>
          <p className="mb-4">
            89. The pectoral region lies on the front of chest. It essentially consists of structures which connect the upper
            limb to the anterolateral chest wall.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">90. Muscles of pectoral region are</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Pectoralis major</li>
            <li>Pectoralis minor</li>
            <li>Subclavius.</li>
          </ul>
          <p className="mb-4">91. Serratus anterior muscle is also another muscle of chest .</p>
          <h3 className="text-2xl font-bold mb-2 font-headline">92. Actions of muscles of Pectoralis region are</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Abduction</li>
            <li>Medial rotation of shoulder</li>
            <li>Climbing</li>
            <li>Helps in forced respiration</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">93. Actions of Serratus anterior muscle</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Pushing and punching movements</li>
            <li>Helps in weight carrying</li>
            <li>Helps in forced inspiration</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">94. Muscles of respiration: - The main muscles of respiration are:</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Diaphragm</b> -It is a muscular sheath separating the thoracic cavity from abdominal cavity. It helps in the process of respiration.</li>
            <li><b>Intercostal Muscles</b> -These muscles fill up the inter-costal spaces extending from the lower border of one rib to the upper border of the rib below. These muscles help in respiration.</li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">छाती की मांसपेशियां</h2>
          <p className="mb-4">
            89. पेक्टोरल क्षेत्र छाती के सामने स्थित है। इसमें अनिवार्य रूप से ऐसी संरचनाएं होती हैं जो ऊपरी अंग को एंटेरोलेटरल छाती की दीवार से जोड़ती हैं।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">90. पेक्टोरल क्षेत्र की मांसपेशियां हैं</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>पेक्टोरलिस मेजर</li>
            <li>पेक्टोरलिस माइनर</li>
            <li>सबक्लेवियस।</li>
          </ul>
          <p className="mb-4">91. सेराटस पूर्वकाल मांसपेशी भी छाती की एक और मांसपेशी है।</p>
          <h3 className="text-2xl font-bold mb-2 font-headline">92. पेक्टोरलिस क्षेत्र की मांसपेशियों की क्रियाएं हैं</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>अपहरण</li>
            <li>कंधे का औसत दर्जे का घुमाव</li>
            <li>चढ़ना</li>
            <li>जबरन श्वसन में मदद करता है</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">93. सेराटस पूर्वकाल मांसपेशी की क्रियाएं</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>धक्का देना और मुक्का मारना</li>
            <li>वजन उठाने में मदद करता है</li>
            <li>जबरन प्रेरणा में मदद करता है</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">94. श्वसन की मांसपेशियां: - श्वसन की मुख्य मांसपेशियां हैं:</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>डायाफ्राम</b> -यह एक पेशी म्यान है जो वक्ष गुहा को उदर गुहा से अलग करता है। यह श्वसन की प्रक्रिया में मदद करता है।</li>
            <li><b>इंटरकोस्टल मांसपेशियां</b> -ये मांसपेशियां एक पसली की निचली सीमा से नीचे की पसली की ऊपरी सीमा तक फैली हुई इंटर-कोस्टल रिक्त स्थान को भरती हैं। ये मांसपेशियां श्वसन में मदद करती हैं।</li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-4-4",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">MUSCLES OF ABDOMEN</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">95. Muscles of anterior abdominal wall: -</h3>
          <p className="mb-4">
            The abdominal wall is divided longitudinally into two equal parts
            by a very strong tendinous cord called the Linea Alba that extends from the xiphoid processes of the sternum to
            the symphysis pubis. The structure of the abdominal wall on each side of the Linea Alba is identical. There are four
            layers of muscle which make up the anterior abdominal wall
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Rectus abdominis (2):</b> - This is the most superficial of the four muscles. It is a broad flat muscle
              originating from the transverse part of the pubic bone then passing upwards to be inserted in to the lower
              ribs and the xiphoid process of the sternum.
            </li>
            <li>
              <b>External oblique (2):</b> - The muscle extends from the lower ribs downwards and forward to be
              inserted into the iliac crest.
            </li>
            <li>
              <b>Internal oblique (2):</b> - The muscles lie deep to the external oblique muscle. Its fibres arise from
              the crest of the ilium and are inserted into the lower ribs. The fibres of these muscles are at right angles to
              those of the external oblique.
            </li>
            <li>
              <b>Transversus abdominis(2):</b> - This is the deepest layer of muscle tissue of the abdominal wall.
              The fibres arise from the iliac crest and the lumbar vertebrae and are inserted into the Linea Alba. The
              fibres of the muscle are at right angles to those of the rectus abdominis.
            </li>
          </ul>
          <p className="mb-4">
            96. The inguinal canal: - This is a canal 2.5 to 4 cm long, which passes obliquely through the abdominal
            wall. In the male it contains the spermatic cord and in the female, the round ligament. This constitutes a weak
            point in the otherwise strong abdominal wall.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">97. Functions: - The main functions of the four muscles are to form a strong muscular anterior wall to the abdominal cavity. When the muscles contract together they have the effect of-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Compressing the abdominal organs</li>
            <li>Flexing the vertebral column in the lumbar region</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">98. Muscles of the posterior abdominal wall: -</h3>
          <p className="mb-4">The muscles of the posterior abdominal wall</p>
          <ul className="list-disc pl-5 mb-4">
            <li>Quadratus lumborum</li>
            <li>Psoas</li>
            <li>Internal oblique</li>
            <li>Transversus abdominis</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">99. Muscles of the pelvic floor: -</h3>
          <p className="mb-4">The pelvic floor is divided into two identical parts at the mid line. Each half is made up of muscles and fascia. The muscles are:</p>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>Levator anus:</b> - This is a broad flat muscle, which forms the anterior part of the pelvic floor. It
              originates from the inner surface of the lesser pelvis and unites in the midline with the muscle from the
              opposite side. Together they form a sling, which supports the organs of the pelvic cavity.
            </li>
            <li>
              <b>Coccygeus:</b> - This muscle is triangular in shape and is situated behind the levator ani. It originates
              from the medial surface of the ischium and is inserted into the sacrum and coccyx. These two muscles
              complete the formation of the pelvic floor, which is perforated in male, by the urethra and the anus and in
              the female, by urethra, the vagina and the anus.
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig21-1/600/400"
            alt="Muscles of the anterior abdominal wall"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="abdominal muscles anatomy"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">पेट की मांसपेशियां</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">95. पूर्वकाल पेट की दीवार की मांसपेशियां: -</h3>
          <p className="mb-4">
            पेट की दीवार को एक बहुत मजबूत कण्डरा कॉर्ड द्वारा दो बराबर भागों में अनुदैर्ध्य रूप से विभाजित किया गया है जिसे लिनिया अल्बा कहा जाता है जो उरोस्थि की जिफॉइड प्रक्रियाओं से सिम्फिसिस प्यूबिस तक फैली हुई है। लिनिया अल्बा के प्रत्येक तरफ पेट की दीवार की संरचना समान है। मांसपेशियों की चार परतें हैं जो पूर्वकाल पेट की दीवार बनाती हैं
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>रेक्टस एब्डोमिनिस (2):</b> - यह चार मांसपेशियों में से सबसे सतही है। यह एक चौड़ी सपाट मांसपेशी है जो प्यूबिक हड्डी के अनुप्रस्थ भाग से निकलती है और फिर निचली पसलियों और उरोस्थि की जिफॉइड प्रक्रिया में डालने के लिए ऊपर की ओर जाती है।
            </li>
            <li>
              <b>बाहरी तिरछा (2):</b> - मांसपेशी निचली पसलियों से नीचे और आगे की ओर इलियाक क्रेस्ट में डालने के लिए फैली हुई है।
            </li>
            <li>
              <b>आंतरिक तिरछा (2):</b> - मांसपेशियां बाहरी तिरछी मांसपेशी के गहरे में स्थित होती हैं। इसके रेशे इलियम के शिखर से निकलते हैं और निचली पसलियों में डाले जाते हैं। इन मांसपेशियों के रेशे बाहरी तिरछे के समकोण पर होते हैं।
            </li>
            <li>
              <b>ट्रांसवर्सस एब्डोमिनिस (2):</b> - यह पेट की दीवार की मांसपेशी ऊतक की सबसे गहरी परत है। रेशे इलियाक क्रेस्ट और काठ कशेरुकाओं से निकलते हैं और लिनिया अल्बा में डाले जाते हैं। मांसपेशी के रेशे रेक्टस एब्डोमिनिस के समकोण पर होते हैं।
            </li>
          </ul>
          <p className="mb-4">
            96. वंक्षण नहर: - यह 2.5 से 4 सेमी लंबी एक नहर है, जो पेट की दीवार से तिरछे होकर गुजरती है। नर में इसमें शुक्राणु कॉर्ड होता है और मादा में, गोल लिगामेंट होता है। यह अन्यथा मजबूत पेट की दीवार में एक कमजोर बिंदु का गठन करता है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">97. कार्य: - चार मांसपेशियों के मुख्य कार्य पेट की गुहा के लिए एक मजबूत पेशी पूर्वकाल दीवार बनाना है। जब मांसपेशियां एक साथ सिकुड़ती हैं तो उनका प्रभाव होता है-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>पेट के अंगों को संकुचित करना</li>
            <li>काठ क्षेत्र में कशेरुका स्तंभ को फ्लेक्स करना</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">98. पश्च पेट की दीवार की मांसपेशियां: -</h3>
          <p className="mb-4">पश्च पेट की दीवार की मांसपेशियां</p>
          <ul className="list-disc pl-5 mb-4">
            <li>क्वाड्रेटस लुम्बोरम</li>
            <li>प्सोआस</li>
            <li>आंतरिक तिरछा</li>
            <li>ट्रांसवर्सस एब्डोमिनिस</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">99. श्रोणि तल की मांसपेशियां: -</h3>
          <p className="mb-4">श्रोणि तल को मध्य रेखा पर दो समान भागों में बांटा गया है। प्रत्येक आधा मांसपेशियों और प्रावरणी से बना है। मांसपेशियां हैं:</p>
          <ul className="list-disc pl-5 mb-4">
            <li>
              <b>लेवेटर गुदा:</b> - यह एक चौड़ी सपाट मांसपेशी है, जो श्रोणि तल का पूर्वकाल हिस्सा बनाती है। यह कम श्रोणि की भीतरी सतह से निकलती है और विपरीत दिशा से मांसपेशी के साथ मध्य रेखा में मिलती है। साथ में वे एक स्लिंग बनाते हैं, जो श्रोणि गुहा के अंगों का समर्थन करता है।
            </li>
            <li>
              <b>कोक्सीजियस:</b> - यह मांसपेशी आकार में त्रिकोणीय है और लेवेटर एनी के पीछे स्थित है। यह इस्चियम की औसत दर्जे की सतह से निकलती है और त्रिक और कोक्सीक्स में डाली जाती है। ये दो मांसपेशियां श्रोणि तल के निर्माण को पूरा करती हैं, जो नर में, मूत्रमार्ग और गुदा द्वारा और मादा में, मूत्रमार्ग, योनि और गुदा द्वारा छिद्रित होती है।
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig21-1/600/400"
            alt="Muscles of the anterior abdominal wall"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="abdominal muscles anatomy"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-4-5",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">MUSCLES OF THE BACK</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">100. Muscles of the back: -</h3>
          <p className="mb-4">
            There are six pairs of large muscles in the back in addition to those which form the
            posterior part of the abdominal wall. The arrangement of these muscles is the same on each side of the vertebral
            column.
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li><b>Trapezius (2)</b></li>
            <li>
              <b>Teres major (2):</b> - This muscle originates from the inferior angle of scapula and is inserted into the
              humerus just below the shoulder joint. Its action is to draw the humerus backward and towards the body.
            </li>
            <li>
              <b>Latissimus dorsi:</b> - Large triangular shaped muscle, which has its origin in the posterior part of
              the iliac crest and the spinous processes of lumbar and lower thoracic vertebrae. It is inserted to the floor
              of bicipital groove of the humerus. Its action is to adduct the humerus and rotate it medially. It also helps
              in extension of arm at the shoulder joint.
            </li>
            <li>
              <b>Psoas muscle:</b> -This muscle arises from transverse processes and the body of the lumbar vertebrae
              and is inserted into the lesser trochanter of the femur. Its main action is flexion of the hip joint.
            </li>
            <li>
              <b>Quadratus lumborum:</b> -This muscle originates from the posterior part of the crest of the ileum
              and is inserted into the 12th rib. Together the two muscles have the action of fixing the lower ribs during
              respiration and causing backward flexion or extension of the vertebral column.
            </li>
            <li>
              <b>Sacrospinalis muscle:</b> - This is the name given to a group of muscles, which lie between the
              spinous and transverse processes of the vertebrae. They originate from the sacrum and are finally inserted
              into the occipital bone. The main action of this group is to produce backward flexion or extension of the
              vertebral column.
            </li>
          </ul>
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">पीठ की मांसपेशियां</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">100. पीठ की मांसपेशियां: -</h3>
          <p className="mb-4">
            पीठ में छह जोड़ी बड़ी मांसपेशियां होती हैं, जो पेट की दीवार का पिछला हिस्सा बनाती हैं। इन मांसपेशियों की व्यवस्था कशेरुका स्तंभ के प्रत्येक तरफ समान होती है।
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li><b>ट्रेपेज़ियस (2)</b></li>
            <li>
              <b>टेरेस मेजर (2):</b> - यह मांसपेशी स्कैपुला के निचले कोण से निकलती है और कंधे के जोड़ के ठीक नीचे ह्यूमरस में डाली जाती है। इसकी क्रिया ह्यूमरस को पीछे और शरीर की ओर खींचना है।
            </li>
            <li>
              <b>लैटिसिमस डॉर्सी:</b> - बड़ी त्रिकोणीय आकार की मांसपेशी, जिसकी उत्पत्ति इलियाक क्रेस्ट के पश्च भाग और काठ और निचले वक्षीय कशेरुकाओं की स्पिनस प्रक्रियाओं में होती है। यह ह्यूमरस के बाइसिपिटल नाली के फर्श में डाला जाता है। इसकी क्रिया ह्यूमरस को एडक्ट करना और इसे औसत दर्जे का घुमाना है। यह कंधे के जोड़ पर बांह के विस्तार में भी मदद करता है।
            </li>
            <li>
              <b>प्सोआस मांसपेशी:</b> -यह मांसपेशी अनुप्रस्थ प्रक्रियाओं और काठ कशेरुकाओं के शरीर से निकलती है और फीमर के लेसर ट्रोकेन्टर में डाली जाती है। इसकी मुख्य क्रिया कूल्हे के जोड़ का लचीलापन है।
            </li>
            <li>
              <b>क्वाड्रेटस लुम्बोरम:</b> -यह मांसपेशी इलियम के शिखर के पश्च भाग से निकलती है और 12 वीं पसली में डाली जाती है। साथ में दो मांसपेशियों में श्वसन के दौरान निचली पसलियों को ठीक करने और कशेरुका स्तंभ के पीछे की ओर लचीलापन या विस्तार करने की क्रिया होती है।
            </li>
            <li>
              <b>सैक्रोस्पाइनलिस मांसपेशी:</b> - यह मांसपेशियों के एक समूह को दिया गया नाम है, जो कशेरुकाओं की स्पिनस और अनुप्रस्थ प्रक्रियाओं के बीच स्थित हैं। वे त्रिक से उत्पन्न होते हैं और अंत में पश्चकपाल की हड्डी में डाले जाते हैं। इस समूह की मुख्य क्रिया कशेरुका स्तंभ के पीछे की ओर लचीलापन या विस्तार उत्पन्न करना है।
            </li>
          </ul>
        </div>
      ),
    },
  },
  {
    id: "lesson-4-6",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">MUSCLES OF UPPER LIMB</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">101. Muscles of upper Limb: - The main muscles of upper limb are</h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>Deltoid:</b> - It is a thick triangular muscle, which forms the rounded prominence of the shoulder. It
              arises from the lateral third of clavicle, acromion process and spine of scapula and gets inserted into the
              humerus. Its principal action is abduction of the humerus. This muscle is used for giving intramuscular
              injection.
            </li>
            <li>
              <b>Biceps:</b> - It is situated in the arm. It has its origin by two heads from the scapula. It is inserted into
              a tubercle below the head of the radius. As it passes over two joints, viz. the shoulder and elbow joint, it
              can produce movements at both joints. It helps in forward movements of the shoulder joint and flexion of
              the elbow joint.
            </li>
            <li>
              <b>Triceps:</b> - It arises from scapula and posterior surface of humerus and is inserted to the olecranon
              process of the ulna. Its main action is the extension of elbow joint.
            </li>
            <li>
              <b>Pectoralis Major:</b> - It is heavy fan shaped muscle covering the upper part of the chest in front. It
              arises from the clavicle and sternum and is inserted into the bicipital groove of the humerus. Its main
              action is flexion and adduction.
            </li>
            <li>
              <b>Pectoralis Minor:</b> - It originates from third through fifth ribs and is inserted into coracoid process
              of scapula. It helps in respiration by increasing the size of thoracic cavity.
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig23-1/600/400"
            alt="Muscles of hand"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="hand muscles anatomy"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">ऊपरी अंग की मांसपेशियां</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">101. ऊपरी अंग की मांसपेशियां: - ऊपरी अंग की मुख्य मांसपेशियां हैं</h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>डेल्टोइड:</b> - यह एक मोटी त्रिकोणीय मांसपेशी है, जो कंधे की गोल प्रमुखता बनाती है। यह हंसली के पार्श्व तीसरे, एक्रोमियन प्रक्रिया और स्कैपुला की रीढ़ से निकलती है और ह्यूमरस में डाली जाती है। इसकी प्रमुख क्रिया ह्यूमरस का अपहरण है। इस मांसपेशी का उपयोग इंट्रामस्क्युलर इंजेक्शन देने के लिए किया जाता है।
            </li>
            <li>
              <b>बाइसेप्स:</b> - यह बांह में स्थित है। इसकी उत्पत्ति स्कैपुला से दो सिरों से होती है। यह रेडियस के सिर के नीचे एक ट्यूबरकल में डाला जाता है। जैसा कि यह दो जोड़ों, अर्थात् कंधे और कोहनी के जोड़ से गुजरता है, यह दोनों जोड़ों पर हरकतें उत्पन्न कर सकता है। यह कंधे के जोड़ की आगे की हरकतों और कोहनी के जोड़ के लचीलेपन में मदद करता है।
            </li>
            <li>
              <b>ट्राइसेप्स:</b> - यह स्कैपुला और ह्यूमरस की पिछली सतह से निकलती है और उल्ना की ओलेक्रानोन प्रक्रिया में डाली जाती है। इसकी मुख्य क्रिया कोहनी के जोड़ का विस्तार है।
            </li>
            <li>
              <b>पेक्टोरलिस मेजर:</b> - यह भारी पंखे के आकार की मांसपेशी है जो छाती के ऊपरी हिस्से को सामने से ढकती है। यह हंसली और उरोस्थि से निकलती है और ह्यूमरस के बाइसिपिटल नाली में डाली जाती है। इसकी मुख्य क्रिया फ्लेक्सन और एडक्शन है।
            </li>
            <li>
              <b>पेक्टोरलिस माइनर:</b> - यह तीसरी से पांचवीं पसलियों से निकलती है और स्कैपुला की कोराकोइड प्रक्रिया में डाली जाती है। यह वक्ष गुहा के आकार को बढ़ाकर श्वसन में मदद करता है।
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig23-1/600/400"
            alt="Muscles of hand"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="hand muscles anatomy"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-4-7",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">MUSCLES OF LOWER LIMB</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">102. Important muscles of lower limb are</h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>The Gluteal Muscles:</b> - This group consists of gluteus maximus, medius and minimus. These
              muscles make up the rounded prominence of buttock. These muscles arise from the outer surface of the
              ileum and are inserted into the greater trochanter of femur. This muscle is used for intramuscular injection.
              Their main action is to abduct and extend the thighs.
            </li>
            <li>
              <b>Quadriceps Femoris:</b> - This is a group of four muscles, which arise from the ilium and upper end
              of femur and are inserted into the tibial tuberosity. They help in flexing the hip joint and together they cause
              extension of knee joint.
            </li>
          </ul>
           <Image
            src="https://picsum.photos/seed/fig24-1/600/800"
            alt="Muscles of lower limb"
            width={600}
            height={800}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="lower limb muscles anterior"
          />
           <Image
            src="https://picsum.photos/seed/fig24-2/600/800"
            alt="Muscles of lower limb posterior"
            width={600}
            height={800}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="lower limb muscles posterior"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">निचले अंग की मांसपेशियां</h2>
          <h3 className="text-2xl font-bold mb-2 font-headline">102. निचले अंग की महत्वपूर्ण मांसपेशियां हैं</h3>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <b>ग्लूटियल मांसपेशियां:</b> - इस समूह में ग्लूटस मैक्सिमस, मेडियस और मिनिमस शामिल हैं। ये मांसपेशियां नितंब की गोल प्रमुखता बनाती हैं। ये मांसपेशियां इलियम की बाहरी सतह से निकलती हैं और फीमर के ग्रेटर ट्रोकेन्टर में डाली जाती हैं। इस मांसपेशी का उपयोग इंट्रामस्क्युलर इंजेक्शन के लिए किया जाता है। उनकी मुख्य क्रिया जांघों को अपहृत करना और विस्तारित करना है।
            </li>
            <li>
              <b>क्वाड्रिसेप्स फेमोरिस:</b> - यह चार मांसपेशियों का एक समूह है, जो इलियम और फीमर के ऊपरी सिरे से निकलती हैं और टिबियल ट्यूबरोसिटी में डाली जाती हैं। वे कूल्हे के जोड़ को फ्लेक्स करने में मदद करते हैं और साथ में वे घुटने के जोड़ के विस्तार का कारण बनते हैं।
            </li>
          </ul>
           <Image
            src="https://picsum.photos/seed/fig24-1/600/800"
            alt="Muscles of lower limb"
            width={600}
            height={800}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="lower limb muscles anterior"
          />
           <Image
            src="https://picsum.photos/seed/fig24-2/600/800"
            alt="Muscles of lower limb posterior"
            width={600}
            height={800}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="lower limb muscles posterior"
          />
        </div>
      ),
    },
  },
  {
    id: "lesson-4-8",
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">ANATOMICAL SPACES</h2>
          <p className="mb-4">
            103. The various organ systems of the body are housed in the body cavities. There are four body cavities.
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Cranial cavity:</b> Chief content includes the brain.</li>
            <li><b>Thoracic cavity:</b> Chief contents include the lungs and heart.</li>
            <li><b>Abdominal cavity:</b> Chief contents include the digestive organs and kidneys.</li>
            <li><b>Pelvic cavity:</b> Chief contents include organs of the genitals, urinary and digestive systems.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">104. Thorax: -</h3>
          <p className="mb-4">
            It is an osseo-cartilagenous cage, which contains and protects the organs of respiration and
            circulation. It is conical in shape, narrow above and broad below. Flattened from before backward and longer
            behind than in front.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">105. Boundaries.</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>Posteriorly:</b> - The 12 thoracic vertebrae and the posterior part of the ribs form it.</li>
            <li><b>Anteriorly:</b> - It is formed by the sternum, the anterior end of the ribs and the costal cartilages.</li>
            <li><b>Laterally:</b> - It is convex and formed by the ribs.</li>
            <li><b>Superiorly:</b> - It is bounded by deep cervical fascia.</li>
            <li><b>Inferiorly:</b> - It is bounded by Diaphragm that separates the chest cavity from the abdomen</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">106. Contents:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>There are 2 lungs that only occupy the sides of the cavity.</li>
            <li>Heart- Situated in between the lungs and more to the left side of the cavity.</li>
            <li>Trachea- Lower half of it is situated in the chest.</li>
            <li>Bronchi- These are the two terminal branches of trachea.</li>
            <li>Oesophagus or food pipe- This passes through chest cavity. This is connected to the pharynx above and to the stomach below.</li>
            <li>Blood vessels- There are number of large blood vessels that are connected with the heart.</li>
            <li>Other structures like- Thymus, nerves, thoracic duct and lymph glands.</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">107. Abdominal Cavity: -</h3>
          <p className="mb-4">
            It is the largest cavity in the body. It is oval in shape and extends from the diaphragm
            above to the pelvis below.
            Boundaries: - Above is the diaphragm. Below is the brim of the true pelvis. In front and on sides are the
            abdominal muscles, the iliac bones and the lower ribs. At the back are the vertebral column and the vertebral
            muscles.
          </p>
          <Image
            src="https://picsum.photos/seed/fig25-1/600/400"
            alt="Abdominal Regions"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="abdominal regions diagram"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">108. Pelvic cavity.</h3>
          <p className="mb-4">
            Pelvic cavity is the lower most cavity in the trunk. It lies below the abdominal cavity.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">109. Boundaries.</h3>
          <p className="mb-4">
            Pubic portions of hipbones form the anterior wall of this cavity. The posterior wall is formed
            by sacrum. The sidewall is formed by hip bones. There is no superior wall as the cavity is continuous with
            abdominal cavity. Pelvic muscles form the inferior wall.
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">110. Contents.</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>
              Organs of digestive system
              <ul className="list-disc pl-5">
                <li>Sigmoid colon</li>
                <li>Rectum</li>
                <li>and Anal canal</li>
              </ul>
            </li>
            <li>
              Organs of Excretory system
              <ul className="list-disc pl-5">
                <li>Urethra</li>
                <li>Urinary bladder</li>
              </ul>
            </li>
            <li>
              Organs of Reproductive system.
              <ul className="list-disc pl-5">
                <li>In males seminal ducts, seminal vesicles, ejaculatory duct and prostate gland</li>
                <li>and in females ovaries, uterus, cervix, vagina and fallopian tubes.</li>
              </ul>
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig25-2/600/400"
            alt="Abdominal cavity"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="abdominal cavity organs"
          />
          <Image
            src="https://picsum.photos/seed/fig25-3/600/400"
            alt="Pelvic cavity"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="pelvic cavity organs"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">शारीरिक रचना स्थान</h2>
          <p className="mb-4">
            103. शरीर के विभिन्न अंग प्रणालियाँ शरीर के गुहाओं में रखे गए हैं। चार शरीर गुहाएँ हैं।
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li><b>कपाल गुहा:</b> मुख्य सामग्री में मस्तिष्क शामिल है।</li>
            <li><b>वक्ष गुहा:</b> मुख्य सामग्री में फेफड़े और हृदय शामिल हैं।</li>
            <li><b>उदर गुहा:</b> मुख्य सामग्री में पाचन अंग और गुर्दे शामिल हैं।</li>
            <li><b>श्रोणि गुहा:</b> मुख्य सामग्री में जननांग, मूत्र और पाचन तंत्र के अंग शामिल हैं।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">104. वक्ष: -</h3>
          <p className="mb-4">
            यह एक अस्थि-उपास्थि पिंजरा है, जिसमें श्वसन और परिसंचरण के अंग होते हैं और उनकी रक्षा करता है। यह आकार में शंक्वाकार है, ऊपर संकीर्ण और नीचे चौड़ा है। पहले से पीछे की ओर चपटा और सामने की तुलना में पीछे लंबा है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">105. सीमाएं।</h3>
          <ul className="list-disc pl-5 mb-4">
            <li><b>पश्चवर्ती:</b> - 12 वक्षीय कशेरुकाएं और पसलियों का पिछला हिस्सा इसे बनाता है।</li>
            <li><b>पूर्वकाल:</b> - यह उरोस्थि, पसलियों के पूर्वकाल सिरे और तटीय उपास्थि द्वारा बनता है।</li>
            <li><b>पार्श्व रूप से:</b> - यह उत्तल है और पसलियों द्वारा बनता है।</li>
            <li><b>श्रेष्ठ रूप से:</b> - यह गहरी ग्रीवा प्रावरणी से घिरा है।</li>
            <li><b>अवर रूप से:</b> - यह डायाफ्राम से घिरा है जो छाती गुहा को पेट से अलग करता है</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">106. सामग्री:-</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>2 फेफड़े हैं जो केवल गुहा के किनारों पर कब्जा करते हैं।</li>
            <li>हृदय- फेफड़ों के बीच में और गुहा के बाईं ओर अधिक स्थित है।</li>
            <li>श्वासनली- इसका निचला आधा हिस्सा छाती में स्थित है।</li>
            <li>ब्रांकाई- ये श्वासनली की दो टर्मिनल शाखाएं हैं।</li>
            <li>ग्रासनली या भोजन नली- यह छाती गुहा से होकर गुजरती है। यह ऊपर ग्रसनी और नीचे पेट से जुड़ा हुआ है।</li>
            <li>रक्त वाहिकाएं- हृदय से जुड़ी कई बड़ी रक्त वाहिकाएं हैं।</li>
            <li>अन्य संरचनाएं जैसे- थाइमस, नसें, वक्षीय वाहिनी और लसीका ग्रंथियां।</li>
          </ul>
          <h3 className="text-2xl font-bold mb-2 font-headline">107. उदर गुहा: -</h3>
          <p className="mb-4">
            यह शरीर की सबसे बड़ी गुहा है। यह आकार में अंडाकार है और ऊपर डायाफ्राम से नीचे श्रोणि तक फैली हुई है।
            सीमाएं: - ऊपर डायाफ्राम है। नीचे वास्तविक श्रोणि का किनारा है। सामने और किनारों पर पेट की मांसपेशियां, इलियाक हड्डियां और निचली पसलियां हैं। पीठ पर कशेरुका स्तंभ और कशेरुका की मांसपेशियां हैं।
          </p>
          <Image
            src="https://picsum.photos/seed/fig25-1/600/400"
            alt="Abdominal Regions"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="abdominal regions diagram"
          />
          <h3 className="text-2xl font-bold mb-2 font-headline">108. श्रोणि गुहा।</h3>
          <p className="mb-4">
            श्रोणि गुहा ट्रंक में सबसे निचली गुहा है। यह उदर गुहा के नीचे स्थित है।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">109. सीमाएं।</h3>
          <p className="mb-4">
            कूल्हे की हड्डियों के प्यूबिक भाग इस गुहा की पूर्वकाल दीवार बनाते हैं। पश्च दीवार त्रिक द्वारा बनती है। साइडवॉल कूल्हे की हड्डियों द्वारा बनता है। कोई बेहतर दीवार नहीं है क्योंकि गुहा उदर गुहा के साथ निरंतर है। श्रोणि की मांसपेशियां निचली दीवार बनाती हैं।
          </p>
          <h3 className="text-2xl font-bold mb-2 font-headline">110. सामग्री।</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>
              पाचन तंत्र के अंग
              <ul className="list-disc pl-5">
                <li>सिग्मोइड कोलन</li>
                <li>मलाशय</li>
                <li>और गुदा नहर</li>
              </ul>
            </li>
            <li>
              उत्सर्जन प्रणाली के अंग
              <ul className="list-disc pl-5">
                <li>मूत्रमार्ग</li>
                <li>मूत्राशय</li>
              </ul>
            </li>
            <li>
              प्रजनन प्रणाली के अंग।
              <ul className="list-disc pl-5">
                <li>पुरुषों में वीर्य नलिकाएं, वीर्य पुटिकाएं, स्खलन वाहिनी और प्रोस्टेट ग्रंथि</li>
                <li>और महिलाओं में अंडाशय, गर्भाशय, गर्भाशय ग्रीवा, योनि और फैलोपियन ट्यूब।</li>
              </ul>
            </li>
          </ul>
          <Image
            src="https://picsum.photos/seed/fig25-2/600/400"
            alt="Abdominal cavity"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="abdominal cavity organs"
          />
          <Image
            src="https://picsum.photos/seed/fig25-3/600/400"
            alt="Pelvic cavity"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="pelvic cavity organs"
          />
        </div>
      ),
    },
  },
  {
    "id": "lesson-5-1",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">STRUCTURE AND FUNCTION OF HEART</h2>
                <p className="mb-4">111. The circulatory system consists of Heart, Blood vessels and Blood. Each time heart contracts blood is forced along the blood vessels. It is therefore kept in a state of continuous motion. By this circulation, oxygen, nutrients and other substances are brought to the tissues and the waste products and carbon dioxide formed by the tissues are constantly removed.</p>
                <p className="mb-4">112. Heart: - It is a hollow muscular organ situated in thorax between the lungs and more to the left side. Lower part of heart rests on diaphragm. The size of the heart is equal to a closed fist and its shape resembles a cone. Apex of heart is directed downward and it is 2/3 to the left and 1/3 to the right, it is situated in the 5th inter costal space (space between 5th and 6th ribs) just below the left nipple. Base is directed upwards and to the right. Average weight of heart in males is about 300 g and in female about 250 g.</p>
                <Image src="https://picsum.photos/seed/fig26-1/600/400" alt="Structure of heart" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="heart structure" />
                <h3 className="text-2xl font-bold mb-2 font-headline">113. Structure of heart: - Heart consists of three coats</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Pericardium:</b> - It is a fibrous sac, which covers the heart.</li>
                    <li><b>Myocardium:</b> - Main substance of heart is formed by myocardium. It consists of cardiac muscles. Thickness of this coat varies at various places of the heart.</li>
                    <li><b>Endocardium:</b> - It is the inner most layer which lines the surface of heart.</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">114. Gross Structure of The Heart.</h3>
                <h4 className="text-xl font-bold mb-2 font-headline">Chambers or Cavities of Heart</h4>
                <ul className="list-disc pl-5 mb-4">
                    <li>Heart is divided into four chambers by two partitions.</li>
                    <li>First it is divided into two halves right and left. There are no direct connections between right and left half.</li>
                    <li>Right half contains deoxygenated blood while left half contains oxygenated blood. Atrium is called the receiving chamber, ventricle is called the pumping chamber.</li>
                    <li>Each half is further subdivided into two chambers by a transverse partition. Upper chambers are called right and left atria. Lower chambers are called right and left ventricles.</li>
                    <li>Right atrium is connected with right ventricle and the opening is guarded by a valve called tricuspid valve that allows flow of blood from atrium to ventricle. Similarly, left atrium is connected with left ventricle by a valve, which is called bicuspid valve (mitral valve).</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">115. Openings of Heart: - There are eight openings, which communicate with each other and larger blood vessels. These are guarded by valves, which allow only one way flow of blood.</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Right Atrium:</b> - There are two openings one for superior and the other for inferior vena cava. It also communicates with the right ventricle.</li>
                    <li><b>Right Ventricle:</b> - There is only one opening for pulmonary artery. This opening is guarded by pulmonary valve.</li>
                    <li><b>Left Atrium:</b> -There are four openings for pulmonary veins and one opening for left ventricle.</li>
                    <li><b>Left ventricle:</b> -There is one opening for Aorta. This opening is guarded by aortic valve.</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">116. Blood Supply: - Heart gets its blood supply form two coronary arteries (left and right coronary artery), which take their origin from the first part of aorta.</h3>
                <h3 className="text-2xl font-bold mb-2 font-headline">117. Conducting system of heart</h3>
                <p className="mb-4">The heart has an intrinsic system whereby the cardiac muscle is automatically stimulated to contract without the need for external stimulation. Small groups of specialized neuromuscular cells in the myocardium initiate and conduct impulses, causing coordinated and synchronized contraction of the heart muscles.</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Sinoatrial node (SA node)</b> This small mass of specialized cells lies in the walls of the right atrium near the opening of the superior vena cava. The SA node is the ‘pacemaker’ of the heart because it normally initiates impulses more rapidly than other groups of neuromuscular cells. Firing of the SA node causes atrial contraction.</li>
                    <li><b>Atrioventricular node (AV node)</b> This small mass of neuromuscular tissue is situated in the wall of the atrial septum near atrioventricular valves. Normally, the AV node conducts impulses that arrive via the atria and that originated from the SA node. There is a delay here; the electrical signal takes 0.1 of a second to pass through into the ventricles. This allows the atria to finish contracting before the ventricles start.</li>
                    <li><b>Atrioventricular bundle (AV bundle or bundle of His)</b> This is a mass of specialized fibres that originate from the AV node. The AV bundle crosses the fibrous ring that separates atria and ventricles then, at the upper end of the ventricular septum. It divides into right and left bundle branches. Within the ventricular myocardium the branches break up into fine fibres called Purkinje fibres.The AV bundle, bundle branches and Purkinje fibres convey electrical impulses from the AV node to the apex of the myocardium where the wave of ventricular contraction begins, then sweeps upwards and outwards, pumping blood into the pulmonary artery and the aorta.</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">118. Functions: - Heart acts as a pump and it maintains the circulation of blood throughout the body.</h3>
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">हृदय की संरचना और कार्य</h2>
                <p className="mb-4">111. परिसंचरण तंत्र में हृदय, रक्त वाहिकाएं और रक्त होते हैं। हर बार जब हृदय सिकुड़ता है तो रक्त रक्त वाहिकाओं के साथ मजबूर होता है। इसलिए इसे निरंतर गति की स्थिति में रखा जाता है। इस परिसंचरण से, ऑक्सीजन, पोषक तत्व और अन्य पदार्थ ऊतकों तक पहुंचाए जाते हैं और ऊतकों द्वारा बनने वाले अपशिष्ट उत्पादों और कार्बन डाइऑक्साइड को लगातार हटा दिया जाता है।</p>
                <p className="mb-4">112. हृदय: - यह एक खोखला पेशी अंग है जो फेफड़ों के बीच वक्ष में और बाईं ओर अधिक स्थित होता है। हृदय का निचला हिस्सा डायाफ्राम पर टिका होता है। हृदय का आकार एक बंद मुट्ठी के बराबर होता है और इसका आकार एक शंकु जैसा होता है। हृदय का शीर्ष नीचे की ओर निर्देशित होता है और यह बाईं ओर 2/3 और दाईं ओर 1/3 होता है, यह 5 वीं अंतर पसलियों के स्थान (5 वीं और 6 वीं पसलियों के बीच की जगह) में बाएं निप्पल के ठीक नीचे स्थित होता है। आधार ऊपर और दाईं ओर निर्देशित है। पुरुषों में हृदय का औसत वजन लगभग 300 ग्राम और महिलाओं में लगभग 250 ग्राम होता है।</p>
                <Image src="https://picsum.photos/seed/fig26-1/600/400" alt="हृदय की संरचना" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="heart structure" />
                <h3 className="text-2xl font-bold mb-2 font-headline">113. हृदय की संरचना: - हृदय में तीन कोट होते हैं</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>पेरीकार्डियम:</b> - यह एक रेशेदार थैली है, जो हृदय को ढकती है।</li>
                    <li><b>मायोकार्डियम:</b> - हृदय का मुख्य पदार्थ मायोकार्डियम द्वारा बनता है। इसमें हृदय की मांसपेशियां होती हैं। इस कोट की मोटाई हृदय के विभिन्न स्थानों पर भिन्न होती है।</li>
                    <li><b>एंडोकार्डियम:</b> - यह सबसे भीतरी परत है जो हृदय की सतह को रेखांकित करती है।</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">114. हृदय की स्थूल संरचना।</h3>
                <h4 className="text-xl font-bold mb-2 font-headline">हृदय के कक्ष या गुहा</h4>
                <ul className="list-disc pl-5 mb-4">
                    <li>हृदय दो विभाजनों द्वारा चार कक्षों में विभाजित है।</li>
                    <li>पहले इसे दो हिस्सों दाएं और बाएं में बांटा गया है। दाएं और बाएं आधे के बीच कोई सीधा संबंध नहीं है।</li>
                    <li>दाहिने आधे हिस्से में ऑक्सीजन रहित रक्त होता है जबकि बाएं आधे हिस्से में ऑक्सीजन युक्त रक्त होता है। अलिंद को प्राप्त करने वाला कक्ष कहा जाता है, निलय को पंपिंग कक्ष कहा जाता है।</li>
                    <li>प्रत्येक आधा एक अनुप्रस्थ विभाजन द्वारा दो कक्षों में और उप-विभाजित होता है। ऊपरी कक्षों को दायां और बायां अलिंद कहा जाता है। निचले कक्षों को दायां और बायां निलय कहा जाता है।</li>
                    <li>दायां अलिंद दाएं निलय से जुड़ा होता है और उद्घाटन को ट्राइकसपिड वाल्व नामक वाल्व द्वारा संरक्षित किया जाता है जो अलिंद से निलय तक रक्त के प्रवाह की अनुमति देता है। इसी तरह, बायां अलिंद बाएं निलय से एक वाल्व द्वारा जुड़ा होता है, जिसे बाइकसपिड वाल्व (माइट्रल वाल्व) कहा जाता है।</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">115. हृदय के उद्घाटन: - आठ उद्घाटन हैं, जो एक दूसरे और बड़ी रक्त वाहिकाओं के साथ संवाद करते हैं। ये वाल्वों द्वारा संरक्षित हैं, जो रक्त के केवल एक तरफा प्रवाह की अनुमति देते हैं।</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>दायां अलिंद:</b> - एक बेहतर और दूसरा अवर वेना कावा के लिए दो उद्घाटन हैं। यह दाएं निलय के साथ भी संचार करता है।</li>
                    <li><b>दायां निलय:</b> - फुफ्फुसीय धमनी के लिए केवल एक उद्घाटन है। यह उद्घाटन फुफ्फुसीय वाल्व द्वारा संरक्षित है।</li>
                    <li><b>बायां अलिंद:</b> - फुफ्फुसीय नसों के लिए चार उद्घाटन और बाएं निलय के लिए एक उद्घाटन है।</li>
                    <li><b>बायां निलय:</b> - महाधमनी के लिए एक उद्घाटन है। यह उद्घाटन महाधमनी वाल्व द्वारा संरक्षित है।</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">116. रक्त की आपूर्ति: - हृदय को दो कोरोनरी धमनियों (बाएं और दाएं कोरोनरी धमनी) से रक्त की आपूर्ति मिलती है, जो महाधमनी के पहले भाग से निकलती हैं।</h3>
                <h3 className="text-2xl font-bold mb-2 font-headline">117. हृदय की चालन प्रणाली</h3>
                <p className="mb-4">हृदय में एक आंतरिक प्रणाली होती है जिससे हृदय की मांसपेशियों को बाहरी उत्तेजना की आवश्यकता के बिना सिकुड़ने के लिए स्वचालित रूप से उत्तेजित किया जाता है। मायोकार्डियम में विशेष न्यूरोमस्कुलर कोशिकाओं के छोटे समूह आवेगों को आरंभ और संचालित करते हैं, जिससे हृदय की मांसपेशियों का समन्वित और समकालिक संकुचन होता है।</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>सिनोआट्रियल नोड (एसए नोड)</b> विशेष कोशिकाओं का यह छोटा द्रव्यमान बेहतर वेना कावा के उद्घाटन के पास दाएं अलिंद की दीवारों में स्थित है। एसए नोड हृदय का ‘पेसमेकर’ है क्योंकि यह सामान्य रूप से न्यूरोमस्कुलर कोशिकाओं के अन्य समूहों की तुलना में अधिक तेजी से आवेगों को आरंभ करता है। एसए नोड की फायरिंग से अलिंद संकुचन होता है।</li>
                    <li><b>एट्रियोवेंट्रिकुलर नोड (एवी नोड)</b> न्यूरोमस्कुलर ऊतक का यह छोटा द्रव्यमान एट्रियोवेंट्रिकुलर वाल्व के पास अलिंद सेप्टम की दीवार में स्थित है। आम तौर पर, एवी नोड आवेगों का संचालन करता है जो अटरिया के माध्यम से आते हैं और जो एसए नोड से उत्पन्न होते हैं। यहाँ एक देरी है; विद्युत संकेत को निलय में से गुजरने में 0.1 सेकंड का समय लगता है। यह निलय के शुरू होने से पहले अटरिया को सिकुड़ने से खत्म करने की अनुमति देता है।</li>
                    <li><b>एट्रियोवेंट्रिकुलर बंडल (एवी बंडल या हिस का बंडल)</b> यह विशेष तंतुओं का एक द्रव्यमान है जो एवी नोड से उत्पन्न होता है। एवी बंडल रेशेदार वलय को पार करता है जो अटरिया और निलय को अलग करता है, फिर निलय सेप्टम के ऊपरी छोर पर। यह दाएं और बाएं बंडल शाखाओं में विभाजित होता है। निलय मायोकार्डियम के भीतर शाखाएं पर्किनजे फाइबर नामक ठीक तंतुओं में टूट जाती हैं। एवी बंडल, बंडल शाखाएं और पर्किनजे फाइबर एवी नोड से मायोकार्डियम के शीर्ष तक विद्युत आवेगों को पहुंचाते हैं जहां निलय संकुचन की लहर शुरू होती है, फिर ऊपर और बाहर की ओर बहती है, फुफ्फुसीय धमनी और महाधमनी में रक्त पंप करती है।</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">118. कार्य: - हृदय एक पंप के रूप में कार्य करता है और यह पूरे शरीर में रक्त के परिसंचरण को बनाए रखता है।</h3>
            </div>
        )
    }
},
{
    "id": "lesson-5-2",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">CARDIAC CYCLE</h2>
                <p className="mb-4">119. Cardiac cycle: - The cycle of the heart from the start of one beat until the start of the next is called cardiac cycle. The cycle begins with the electrical signal from special heart fibers (the sino-atrial node). The signal travels the pathways that run through the heart muscle. This causes the heart chambers, first the atria and then the ventricles, to contract. The cycle ends when the heart fibers become charged for the next contraction. The whole cycle lasts about 0.8 seconds.</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">120. Stages of Cardiac Cycle</h3>
                <p className="mb-4">The normal number of cardiac cycles per minute ranges from 60 to 80.Taking 74 as an average each cycle lasts 0.8 of a second and consists of:</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Atrial systole - Contraction of atria</b> The superior vena cava and the inferior vena cava transport deoxygenated blood into right atrium at the same time as the four pulmonary veins bring oxygenated blood into the left atrium. The Atrioventricular valves are open and blood flows passively through to the ventricles. The SA node triggers a wave of contraction that spreads over the myocardium of atria, emptying the atria and completing ventricular filling.</li>
                    <li><b>Vetricular systole - Contraction of Ventricles</b> When the electrical impulse reaches the AV node it is slowed down, delaying atrioventricular transmission. This delay allows the atria to finish empty into ventricles before the ventricles begin to contract. After the brief delay, the AV node triggers its own impulse, which quickly spreads to the ventricular muscle via the AV bundle, the bundle branches and Purkinje fibres. This results in a wave of contraction which sweeps upwards from the apex of the heart and across the walls of both ventricles pumping blood into the pulmonary artery and aorta.</li>
                    <li><b>Complete cardiac diastole- Relaxation of the atria and ventricles</b> After contraction of the ventricles, there is a complete cardiac diastole, a period of 0.4 seconds, when atria and ventricles are relaxed. During this time the myocardium recovers in preparation for the next heartbeat, and the atria refill in preparation for the next cycle.</li>
                </ul>
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">हृदय चक्र</h2>
                <p className="mb-4">119. हृदय चक्र: - एक धड़कन की शुरुआत से अगली की शुरुआत तक हृदय के चक्र को हृदय चक्र कहा जाता है। चक्र विशेष हृदय तंतुओं (सिनो-एट्रियल नोड) से विद्युत संकेत के साथ शुरू होता है। संकेत उन मार्गों से यात्रा करता है जो हृदय की मांसपेशियों से होकर गुजरते हैं। यह हृदय कक्षों, पहले अटरिया और फिर निलय को सिकुड़ने का कारण बनता है। चक्र तब समाप्त होता है जब हृदय के रेशे अगले संकुचन के लिए चार्ज हो जाते हैं। पूरा चक्र लगभग 0.8 सेकंड तक रहता है।</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">120. हृदय चक्र के चरण</h3>
                <p className="mb-4">प्रति मिनट हृदय चक्रों की सामान्य संख्या 60 से 80 तक होती है। 74 को औसत मानकर प्रत्येक चक्र 0.8 सेकंड तक रहता है और इसमें शामिल हैं:</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>अलिंद सिस्टोल - अटरिया का संकुचन</b> सुपीरियर वेना कावा और अवर वेना कावा ऑक्सीजन रहित रक्त को दाएं अलिंद में पहुंचाते हैं, उसी समय चार फुफ्फुसीय नसें ऑक्सीजन युक्त रक्त को बाएं अलिंद में लाती हैं। एट्रियोवेंट्रिकुलर वाल्व खुले होते हैं और रक्त निष्क्रिय रूप से निलय में बहता है। एसए नोड संकुचन की एक लहर को ट्रिगर करता है जो अटरिया के मायोकार्डियम पर फैलती है, अटरिया को खाली करती है और निलय भरने को पूरा करती है।</li>
                    <li><b>निलय सिस्टोल - निलय का संकुचन</b> जब विद्युत आवेग एवी नोड तक पहुंचता है तो यह धीमा हो जाता है, जिससे एट्रियोवेंट्रिकुलर संचरण में देरी होती है। यह देरी निलय के सिकुड़ने से पहले अटरिया को निलय में खाली करने की अनुमति देती है। संक्षिप्त देरी के बाद, एवी नोड अपना स्वयं का आवेग चलाता है, जो एवी बंडल, बंडल शाखाओं और पर्किनजे फाइबर के माध्यम से निलय की मांसपेशियों में तेजी से फैलता है। इसके परिणामस्वरूप संकुचन की एक लहर होती है जो हृदय के शीर्ष से ऊपर की ओर और दोनों निलय की दीवारों के पार फुफ्फुसीय धमनी और महाधमनी में रक्त पंप करती है।</li>
                    <li><b>पूर्ण हृदय डायस्टोल - अटरिया और निलय का विश्राम</b> निलय के संकुचन के बाद, एक पूर्ण हृदय डायस्टोल होता है, जो 0.4 सेकंड की अवधि का होता है, जब अटरिया और निलय आराम करते हैं। इस दौरान मायोकार्डियम अगली दिल की धड़कन की तैयारी में ठीक हो जाता है, और अटरिया अगले चक्र की तैयारी में फिर से भर जाता है।</li>
                </ul>
            </div>
        )
    }
},
{
    "id": "lesson-5-3",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">ARTERIES AND VEINS</h2>
                <p className="mb-4">121. Blood Vessels: - Blood vessels are tube like structure which carry blood all over the body for circulation. There are three types of blood vessels-</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Arteries:</b> - These blood vessels carry blood away from the heart. With the exception of pulmonary artery, all the arteries of the body carry oxygenated blood. The pulmonary artery carries deoxygenated blood. The arteries have three walls or coats – outer, middle and inner. The outer coat is called Tunica Adventitia. It is composed of fibrous tissue that gives protection and strength to the vessels. The middle coat is called Tunica Media. It consists of smooth (Unstriated) muscle fibers mixed with yellow elastic fibres. The muscles are arranged in circular manner and by their constriction and relaxation; caliber of vessels can be altered. This function of regulating the caliber of the blood vessels is under the control of autonomic nervous system and plays an important part in determining the amount of blood supply to the organ and maintenance of blood pressure. Inner coat is called Tunica Intima. It consists of flattened endothelial cells and is separated from the middle muscular coat by layer of elastic fibre. Oxygenated blood is pumped from the left ventricle to aorta. The aorta gives out many branches of arteries, which distribute the blood to all parts of body. The arteries branch further and narrow down to arterioles and these in turn lead to microscopic capillaries, which form extensive network throughout the tissues. Many arteries anastomose; this allows alternate route of blood supply to the tissues.</li>
                    <Image src="https://picsum.photos/seed/fig28-1/600/400" alt="Artery" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="artery structure" />
                    <li><b>Capillaries:</b> - These are minute blood vessels having very thin walls. They form a very close network. At one-end capillaries arise from a small artery and at other end capillaries join to form a small vein. As the walls of capillaries are very thin, exchange of various materials between blood and tissues take place in the capillary region. The diameter of a capillary is about the same as that of a RBC. The walls of capillaries are made up single layer of cells, which are joined together but have space in between to allow passage of the WBCs or Granulocytes by amoeboid movement. It is only from the capillaries that interchange of gases and passage of nutrients to tissue take place by diffusion and osmotic pressure. The fluid between cells is called interstitial fluid. Abnormal increase in this fluid is called edema.</li>
                    <Image src="https://picsum.photos/seed/fig28-2/600/400" alt="Capillary" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="capillary network" />
                    <li><b>Veins:</b> -These blood vessels carry blood to the heart. All the veins carry deoxygenated blood except pulmonary veins, which carry oxygenated blood to the heart. The capillaries drain into Venules. Venules then unite to form veins, which convey de-oxygenated blood to right atrium by means of superior and inferior vena cava. The veins also possess three coats similar to those in the arteries, but are much thinner than artery, so the walls of vein can collapse and fall together when the veins are empty or when they are cut open. Arteries however remain open when cut/divided. The pouch-like valves are present in most of the main veins of limbs, abdomen and thorax for preventing backflow of blood and help to push the blood towards the heart.</li>
                     <Image src="https://picsum.photos/seed/fig28-3/600/400" alt="Vein" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="vein structure" />
                </ul>
                <p className="mb-4">122. Pulmonary Artery:-It takes its origin from right ventricle of the heart. It carries deoxygenated blood. After its origin, it divides into two branches. One branch goes to each lung. In lung it divides and sub divides into smaller branches and ultimately into capillaries, which surround the air sacs.</p>
                <Image src="https://picsum.photos/seed/fig28-4/600/400" alt="Pulmonary Artery" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="pulmonary artery" />
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">धमनियां और नसें</h2>
                <p className="mb-4">121. रक्त वाहिकाएं: - रक्त वाहिकाएं ट्यूब जैसी संरचना होती हैं जो परिसंचरण के लिए पूरे शरीर में रक्त ले जाती हैं। तीन प्रकार की रक्त वाहिकाएं होती हैं-</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>धमनियां:</b> - ये रक्त वाहिकाएं हृदय से रक्त को दूर ले जाती हैं। फुफ्फुसीय धमनी को छोड़कर, शरीर की सभी धमनियां ऑक्सीजन युक्त रक्त ले जाती हैं। फुफ्फुसीय धमनी ऑक्सीजन रहित रक्त ले जाती है। धमनियों में तीन दीवारें या कोट होते हैं - बाहरी, मध्य और भीतरी। बाहरी कोट को ट्यूनिका एडवेंटिटिया कहा जाता है। यह रेशेदार ऊतक से बना होता है जो वाहिकाओं को सुरक्षा और शक्ति देता है। मध्य कोट को ट्यूनिका मीडिया कहा जाता है। इसमें पीले लोचदार तंतुओं के साथ मिश्रित चिकनी (अरेखित) मांसपेशी फाइबर होते हैं। मांसपेशियों को गोलाकार तरीके से व्यवस्थित किया जाता है और उनके संकुचन और विश्राम से; वाहिकाओं के कैलिबर को बदला जा सकता है। रक्त वाहिकाओं के कैलिबर को विनियमित करने का यह कार्य स्वायत्त तंत्रिका तंत्र के नियंत्रण में है और अंग को रक्त की आपूर्ति की मात्रा और रक्तचाप के रखरखाव को निर्धारित करने में एक महत्वपूर्ण भूमिका निभाता है। भीतरी कोट को ट्यूनिका इंटिमा कहा जाता है। इसमें चपटे एंडोथेलियल कोशिकाएं होती हैं और यह लोचदार फाइबर की परत द्वारा मध्य पेशी कोट से अलग होती है। ऑक्सीजन युक्त रक्त बाएं निलय से महाधमनी में पंप किया जाता है। महाधमनी धमनियों की कई शाखाएं देती है, जो रक्त को शरीर के सभी भागों में वितरित करती हैं। धमनियां आगे शाखा करती हैं और धमनीकलाओं तक संकीर्ण होती हैं और ये बदले में सूक्ष्म केशिकाओं की ओर ले जाती हैं, जो ऊतकों में व्यापक नेटवर्क बनाती हैं। कई धमनियां एनास्टोमोस करती हैं; यह ऊतकों को रक्त की आपूर्ति का वैकल्पिक मार्ग प्रदान करता है।</li>
                    <Image src="https://picsum.photos/seed/fig28-1/600/400" alt="धमनी" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="artery structure" />
                    <li><b>केशिकाएं:</b> - ये बहुत पतली दीवारों वाली सूक्ष्म रक्त वाहिकाएं होती हैं। वे एक बहुत करीबी नेटवर्क बनाते हैं। एक छोर पर केशिकाएं एक छोटी धमनी से निकलती हैं और दूसरे छोर पर केशिकाएं एक छोटी नस बनाने के लिए जुड़ती हैं। चूंकि केशिकाओं की दीवारें बहुत पतली होती हैं, इसलिए रक्त और ऊतकों के बीच विभिन्न सामग्रियों का आदान-प्रदान केशिका क्षेत्र में होता है। एक केशिका का व्यास एक आरबीसी के व्यास के बराबर होता है। केशिकाओं की दीवारें कोशिकाओं की एकल परत से बनी होती हैं, जो एक साथ जुड़ी होती हैं लेकिन बीच में जगह होती है ताकि डब्ल्यूबीसी या ग्रैनुलोसाइट्स को अमीबीय गति द्वारा गुजरने दिया जा सके। यह केवल केशिकाओं से है कि गैसों का आदान-प्रदान और ऊतकों को पोषक तत्वों का मार्ग प्रसार और आसमाटिक दबाव द्वारा होता है। कोशिकाओं के बीच के द्रव को अंतरालीय द्रव कहा जाता है। इस द्रव में असामान्य वृद्धि को एडिमा कहा जाता है।</li>
                    <Image src="https://picsum.photos/seed/fig28-2/600/400" alt="केशिका" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="capillary network" />
                    <li><b>नसें:</b> -ये रक्त वाहिकाएं हृदय तक रक्त ले जाती हैं। फुफ्फुसीय नसों को छोड़कर सभी नसें ऑक्सीजन रहित रक्त ले जाती हैं, जो हृदय तक ऑक्सीजन युक्त रक्त ले जाती हैं। केशिकाएं वेन्यूल्स में निकलती हैं। वेन्यूल्स तब नसों का निर्माण करने के लिए एकजुट होते हैं, जो बेहतर और अवर वेना कावा के माध्यम से दाएं अलिंद तक ऑक्सीजन रहित रक्त पहुंचाते हैं। नसों में भी धमनियों के समान तीन कोट होते हैं, लेकिन धमनी की तुलना में बहुत पतले होते हैं, इसलिए जब नसें खाली होती हैं या जब उन्हें काट दिया जाता है तो नस की दीवारें ढह सकती हैं और एक साथ गिर सकती हैं। हालांकि, धमनियां कटने/विभाजित होने पर खुली रहती हैं। थैली जैसे वाल्व अंगों, पेट और वक्ष की अधिकांश मुख्य नसों में रक्त के पिछड़े प्रवाह को रोकने और रक्त को हृदय की ओर धकेलने में मदद करने के लिए मौजूद होते हैं।</li>
                    <Image src="https://picsum.photos/seed/fig28-3/600/400" alt="नस" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="vein structure" />
                </ul>
                <p className="mb-4">122. फुफ्फुसीय धमनी: - यह हृदय के दाएं निलय से निकलती है। यह ऑक्सीजन रहित रक्त ले जाती है। इसकी उत्पत्ति के बाद, यह दो शाखाओं में विभाजित हो जाती है। एक शाखा प्रत्येक फेफड़े में जाती है। फेफड़े में यह छोटी शाखाओं और अंततः केशिकाओं में विभाजित और उप-विभाजित होती है, जो वायु थैली को घेरती हैं।</p>
                <Image src="https://picsum.photos/seed/fig28-4/600/400" alt="फुफ्फुसीय धमनी" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="pulmonary artery" />
            </div>
        )
    }
},
{
    "id": "lesson-5-4",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">MAJOR VESSELS</h2>
                <p className="mb-4">123. Aorta: - It is the main trunk of arterial system. It starts from left ventricle. After its origin it ascends through the chest cavity along the vertebral column, passes through the diaphragm into the abdomen. In the lower part of abdomen it ends into two terminal branches called the right and left common iliac arteries. During its course aorta gives off large number of branches. Its branches supply oxygenated blood to all parts of the body. Whole aorta can be divided into: -</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Ascending Aorta:</b> - It is the first part after origin. From this part coronary arteries take origin, which supply blood to the heart itself.</li>
                    <li><b>Arch of Aorta:</b> - After ascending, the aorta arches to the left. This part is called the arch of aorta. The various branches are:
                        <ul className="list-circle pl-5">
                            <li>Brachio-cephalic Artery: It divides into right subclavian and right common carotid. Right Subclavian supplies the right upper limb and right common carotid supplies the right half of head and neck.</li>
                            <li>Left common carotid: It supplies left side of head and neck.</li>
                            <li>Left Subclavian: It supplies left upper limb.</li>
                        </ul>
                    </li>
                    <li><b>Descending Aorta.</b> The part of aorta which passes through chest and abdomen is called descending aorta, the portion which is below the diaphragm is called abdominal aorta.
                        <ul className="list-circle pl-5">
                            <li>In the chest: Bronchial arteries, oesophageal arteries and intercostal arteries.</li>
                            <li>In the abdomen: In order in which they leave the aorta, there are phrenic arteries, coeliac artery that branches into gastric artery, splenic artery and hepatic artery, superior mesenteric artery, renal arteries, ovarian or testicular arteries, inferior mesenteric artery and common iliac arteries which again branch into external iliac artery and internal iliac artery.</li>
                        </ul>
                    </li>
                </ul>
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">प्रमुख वाहिकाएं</h2>
                <p className="mb-4">123. महाधमनी: - यह धमनी प्रणाली का मुख्य ट्रंक है। यह बाएं निलय से शुरू होता है। इसकी उत्पत्ति के बाद यह वक्षीय स्तंभ के साथ छाती गुहा के माध्यम से चढ़ता है, डायाफ्राम के माध्यम से पेट में गुजरता है। पेट के निचले हिस्से में यह दो टर्मिनल शाखाओं में समाप्त होता है जिन्हें दाएं और बाएं सामान्य इलियाक धमनियां कहा जाता है। अपने पाठ्यक्रम के दौरान महाधमनी बड़ी संख्या में शाखाएं देती है। इसकी शाखाएं शरीर के सभी भागों में ऑक्सीजन युक्त रक्त की आपूर्ति करती हैं। पूरी महाधमनी को इसमें विभाजित किया जा सकता है: -</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>आरोही महाधमनी:</b> - यह उत्पत्ति के बाद पहला भाग है। इस भाग से कोरोनरी धमनियां निकलती हैं, जो हृदय को ही रक्त की आपूर्ति करती हैं।</li>
                    <li><b>महाधमनी का मेहराब:</b> - चढ़ने के बाद, महाधमनी बाईं ओर झुकती है। इस भाग को महाधमनी का मेहराब कहा जाता है। विभिन्न शाखाएं हैं:
                        <ul className="list-circle pl-5">
                            <li>ब्रेकियो-सेफेलिक धमनी: यह दाएं सबक्लेवियन और दाएं आम कैरोटिड में विभाजित होती है। दायां सबक्लेवियन दाएं ऊपरी अंग को और दायां आम कैरोटिड सिर और गर्दन के दाएं आधे हिस्से को आपूर्ति करता है।</li>
                            <li>बायां आम कैरोटिड: यह सिर और गर्दन के बाईं ओर आपूर्ति करता है।</li>
                            <li>बायां सबक्लेवियन: यह बाएं ऊपरी अंग को आपूर्ति करता है।</li>
                        </ul>
                    </li>
                    <li><b>अवरोही महाधमनी।</b> महाधमनी का वह भाग जो छाती और पेट से होकर गुजरता है, अवरोही महाधमनी कहलाता है, जो भाग डायाफ्राम के नीचे होता है, उसे उदर महाधमनी कहते हैं।
                        <ul className="list-circle pl-5">
                            <li>छाती में: ब्रोन्कियल धमनियां, अन्नप्रणाली धमनियां और इंटरकोस्टल धमनियां।</li>
                            <li>पेट में: जिस क्रम में वे महाधमनी छोड़ते हैं, उसमें फ्रेनिक धमनियां, सीलिएक धमनी जो गैस्ट्रिक धमनी, स्प्लेनिक धमनी और यकृत धमनी में शाखाएं होती हैं, बेहतर मेसेंटेरिक धमनी, वृक्क धमनियां, डिम्बग्रंथि या वृषण धमनियां, अवर मेसेंटेरिक धमनी और आम इलियाक धमनियां जो फिर से बाहरी इलियाक धमनी और आंतरिक इलियाक धमनी में शाखा करती हैं।</li>
                        </ul>
                    </li>
                </ul>
            </div>
        )
    }
},
{
    "id": "lesson-5-5",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">VESSELS OF EXTREMITIES</h2>
                <h3 className="text-2xl font-bold mb-2 font-headline">124. Arteries of Limb</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Upper limbs:</b> - Subclavian artery from arch of aorta supplies each upper limb. After its origin, it passes laterally lying over the first rib. Then it passes near the neck of humerus in shoulder region and in this region it is called the axillary artery. After shoulder region the artery runs along the medial side of upper arm up to the elbow and this part of the artery is called brachial artery. In the lower part the brachial artery lies in front of the elbow. About one inch below the elbow joint brachial artery divides into two branches called radial artery and Ulnar artery.
                        <ul className="list-circle pl-5">
                            <li>Radial artery: It runs along the outer side of forearm it is superficial in wrist region (where pulse is felt).</li>
                            <li>Ulnar artery: It runs along the inner side of forearm. Both these arteries enter the palm and form palmar arch, which supplies blood to hand through digital arteries.</li>
                        </ul>
                    </li>
                    <li><b>Lower limbs:</b> -External iliac artery after its entry into lower limb is called femoral artery. The femoral artery runs downwards along medial side of the thigh and in the lower part of the thigh. It passes to posterior side of knee and here it is called Popliteal artery. Just below the knee joint it divides into two branches.
                        <ul className="list-circle pl-5">
                            <li>Anterior Tibial Artery: It passes downward and lies superficial in between the ankles and anterior side before entering into the foot.</li>
                            <li>Posterior Tibial Artery: It runs down on the posterior side of the leg. In the ankle region it lies between ankle and medial side of heel. There it enters the sole of the foot where it forms planter arch, which supplies blood to the sole of foot.</li>
                        </ul>
                    </li>
                </ul>
                <p className="mb-4">125. Superficial veins: These veins run in the subcutaneous tissue under the skin. These can be seen in fair skinned people. They do not accompany any arteries. Finally all superficial veins end in deep veins. The superficial veins are mostly used for giving intravenous injection.</p>
                <p className="mb-4">126. Deep veins: These veins lie deep and accompany the arteries. Most of the deep veins of the body bear the same names as of the artery. But there are some important venous channel with special names.</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Superior vena cava:</b> All the veins from head, neck and upper limb join to form a big venous channel called superior vena cava, which opens into right atrium.</li>
                    <li><b>Inferior vena cava:</b> It starts in lower part of the abdomen by the union of two common iliac veins and it runs along abdominal aorta. After passing through diaphragm it opens separately into the right atrium.</li>
                    <li><b>Portal veins:</b> Veins of intestine, stomach, colon, pancreas and mesentery form hepato-portal vein, which carries blood to liver before it reaches the heart. This blood is rich with absorbed substances.</li>
                </ul>
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">अंगों की वाहिकाएं</h2>
                <h3 className="text-2xl font-bold mb-2 font-headline">124. अंगों की धमनियां</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>ऊपरी अंग:</b> - महाधमनी के मेहराब से सबक्लेवियन धमनी प्रत्येक ऊपरी अंग को आपूर्ति करती है। इसकी उत्पत्ति के बाद, यह पहली पसली के ऊपर पार्श्व रूप से गुजरती है। फिर यह कंधे के क्षेत्र में ह्यूमरस की गर्दन के पास से गुजरती है और इस क्षेत्र में इसे एक्सिलरी धमनी कहा जाता है। कंधे के क्षेत्र के बाद धमनी ऊपरी बांह के औसत दर्जे की तरफ से कोहनी तक चलती है और धमनी के इस हिस्से को ब्रेकियल धमनी कहा जाता है। निचले हिस्से में ब्रेकियल धमनी कोहनी के सामने स्थित होती है। कोहनी के जोड़ से लगभग एक इंच नीचे ब्रेकियल धमनी दो शाखाओं में विभाजित हो जाती है जिन्हें रेडियल धमनी और उलनार धमनी कहा जाता है।
                        <ul className="list-circle pl-5">
                            <li>रेडियल धमनी: यह प्रकोष्ठ के बाहरी तरफ चलती है यह कलाई क्षेत्र में सतही है (जहां नाड़ी महसूस होती है)।</li>
                            <li>उलनार धमनी: यह प्रकोष्ठ के भीतरी तरफ चलती है। ये दोनों धमनियां हथेली में प्रवेश करती हैं और पाल्मर आर्च बनाती हैं, जो डिजिटल धमनियों के माध्यम से हाथ को रक्त की आपूर्ति करती है।</li>
                        </ul>
                    </li>
                    <li><b>निचले अंग:</b> - बाहरी इलियाक धमनी निचले अंग में प्रवेश करने के बाद ऊरु धमनी कहलाती है। ऊरु धमनी जांघ के औसत दर्जे की तरफ और जांघ के निचले हिस्से में नीचे की ओर चलती है। यह घुटने के पिछले हिस्से में जाती है और यहाँ इसे पॉपलाइटल धमनी कहा जाता है। घुटने के जोड़ के ठीक नीचे यह दो शाखाओं में विभाजित हो जाती है।
                        <ul className="list-circle pl-5">
                            <li>पूर्वकाल टिबियल धमनी: यह नीचे की ओर जाती है और पैर में प्रवेश करने से पहले टखनों और पूर्वकाल की तरफ के बीच सतही होती है।</li>
                            <li>पश्च टिबियल धमनी: यह पैर के पिछले हिस्से पर नीचे की ओर चलती है। टखने के क्षेत्र में यह टखने और एड़ी के औसत दर्जे की तरफ के बीच स्थित होती है। वहां यह पैर के तलवे में प्रवेश करती है जहां यह प्लांटर आर्च बनाती है, जो पैर के तलवे को रक्त की आपूर्ति करती है।</li>
                        </ul>
                    </li>
                </ul>
                <p className="mb-4">125. सतही नसें: ये नसें त्वचा के नीचे उपचर्म ऊतक में चलती हैं। इन्हें गोरी त्वचा वाले लोगों में देखा जा सकता है। वे किसी भी धमनी के साथ नहीं होती हैं। अंत में सभी सतही नसें गहरी नसों में समाप्त होती हैं। सतही नसों का उपयोग ज्यादातर अंतःशिरा इंजेक्शन देने के लिए किया जाता है।</p>
                <p className="mb-4">126. गहरी नसें: ये नसें गहरी होती हैं और धमनियों के साथ होती हैं। शरीर की अधिकांश गहरी नसों के नाम धमनी के समान होते हैं। लेकिन विशेष नामों के साथ कुछ महत्वपूर्ण शिरापरक चैनल हैं।</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>सुपीरियर वेना कावा:</b> सिर, गर्दन और ऊपरी अंग से सभी नसें मिलकर एक बड़ा शिरापरक चैनल बनाती हैं जिसे सुपीरियर वेना कावा कहा जाता है, जो दाएं अलिंद में खुलता है।</li>
                    <li><b>इन्फीरियर वेना कावा:</b> यह पेट के निचले हिस्से में दो आम इलियाक नसों के मिलन से शुरू होता है और यह उदर महाधमनी के साथ चलता है। डायाफ्राम से गुजरने के बाद यह अलग से दाएं अलिंद में खुलता है।</li>
                    <li><b>पोर्टल नसें:</b> आंत, पेट, कोलन, अग्न्याशय और मेसेंटरी की नसें हेपाटो-पोर्टल नस बनाती हैं, जो हृदय तक पहुंचने से पहले यकृत तक रक्त ले जाती है। यह रक्त अवशोषित पदार्थों से भरपूर होता है।</li>
                </ul>
            </div>
        )
    }
},
{
    "id": "lesson-5-6",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">CIRCULATION OF BLOOD</h2>
                <p className="mb-4">127. The circulation:- Deoxygenated blood from the upper part of the body is brought to the right atrium of heart by superior vena cava and from lower part of the body by inferior vena cava. When right atrium is full it contracts and pushes the blood to right ventricle, which further pushes the blood into the pulmonary artery. When right ventricle contracts, the tricuspid valve closes. Through pulmonary artery the blood goes to lungs where the artery divides into smaller branches and finally into capillaries which surround the air sacs. The tributaries of pulmonary veins collect blood from these capillaries. There are four pulmonary veins, two from each lung. These veins bring oxygenated blood to left atrium. When the left atrium is full of blood it contracts and the blood is pushed into the left ventricle through the bicuspid valve. After a brief pause the left ventricle contracts and blood is pushed into the aorta through the tricuspid valve. From the aorta blood goes through its various branches to all parts of the body, where it supplies oxygen and other nutrients to tissues and collects waste products and carbon dioxide. Now this deoxygenated blood is collected by veins, which finally form superior and inferior vena cava.</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">128. The circulation can be divided into: -</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Pulmonary or lesser circulation:</b> -The circulation through the lungs is called pulmonary circulation. It starts from right ventricle. The pulmonary artery carries blood from right ventricle to lungs where it is oxygenated. The oxygenated blood is collected by pulmonary veins and is brought to the left atrium.</li>
                    <li><b>Systemic or greater circulation:</b> - The circulation through the body as a whole is known as systemic circulation. The systemic circulation carries oxygen and food materials for distribution to all parts of the body and removes carbon dioxide and waste products of metabolism from the tissues. The left atrium receives blood from the lungs; the left ventricle pumps its content into the Aorta. The Aorta gives off branches, which in turn subdivides to convey the blood to all parts of the body. Finally the blood after it has performed its functions of supplying oxygen and other food materials is collected by veins and this deoxygenated blood is brought to right atrium by superior and inferior vena cava.</li>
                    <li><b>Portal circulation:</b> - The hepatic portal circulation collects blood from the veins of the pancreas, spleen, stomach, intestine, and gall bladder and directs it into the hepato-portal vein of the liver. This circulation enables the liver to utilize nutrients and detoxify harmful substances in the blood.</li>
                </ul>
                <Image src="https://picsum.photos/seed/fig32-1/600/400" alt="Circulation of blood" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="blood circulation diagram" />
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">रक्त का परिसंचरण</h2>
                <p className="mb-4">127. परिसंचरण: - शरीर के ऊपरी हिस्से से ऑक्सीजन रहित रक्त सुपीरियर वेना कावा द्वारा हृदय के दाएं अलिंद में और शरीर के निचले हिस्से से अवर वेना कावा द्वारा लाया जाता है। जब दायां अलिंद भर जाता है तो यह सिकुड़ता है और रक्त को दाएं निलय में धकेलता है, जो आगे रक्त को फुफ्फुसीय धमनी में धकेलता है। जब दायां निलय सिकुड़ता है, तो ट्राइकसपिड वाल्व बंद हो जाता है। फुफ्फुसीय धमनी के माध्यम से रक्त फेफड़ों में जाता है जहां धमनी छोटी शाखाओं में और अंत में केशिकाओं में विभाजित होती है जो वायु थैली को घेरती हैं। फुफ्फुसीय नसों की सहायक नदियां इन केशिकाओं से रक्त एकत्र करती हैं। चार फुफ्फुसीय नसें होती हैं, प्रत्येक फेफड़े से दो। ये नसें बाएं अलिंद में ऑक्सीजन युक्त रक्त लाती हैं। जब बायां अलिंद रक्त से भर जाता है तो यह सिकुड़ता है और रक्त को बाइकसपिड वाल्व के माध्यम से बाएं निलय में धकेल दिया जाता है। एक संक्षिप्त विराम के बाद बायां निलय सिकुड़ता है और रक्त को ट्राइकसपिड वाल्व के माध्यम से महाधमनी में धकेल दिया जाता है। महाधमनी से रक्त अपनी विभिन्न शाखाओं के माध्यम से शरीर के सभी भागों में जाता है, जहाँ यह ऊतकों को ऑक्सीजन और अन्य पोषक तत्वों की आपूर्ति करता है और अपशिष्ट उत्पादों और कार्बन डाइऑक्साइड को एकत्र करता है। अब यह ऑक्सीजन रहित रक्त नसों द्वारा एकत्र किया जाता है, जो अंततः बेहतर और अवर वेना कावा बनाते हैं।</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">128. परिसंचरण को इसमें विभाजित किया जा सकता है: -</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>फुफ्फुसीय या कम परिसंचरण:</b> - फेफड़ों के माध्यम से परिसंचरण को फुफ्फुसीय परिसंचरण कहा जाता है। यह दाएं निलय से शुरू होता है। फुफ्फुसीय धमनी दाएं निलय से फेफड़ों तक रक्त ले जाती है जहां यह ऑक्सीजन युक्त होता है। ऑक्सीजन युक्त रक्त फुफ्फुसीय नसों द्वारा एकत्र किया जाता है और बाएं अलिंद में लाया जाता है।</li>
                    <li><b>प्रणालीगत या अधिक परिसंचरण:</b> - पूरे शरीर के माध्यम से परिसंचरण को प्रणालीगत परिसंचरण के रूप में जाना जाता है। प्रणालीगत परिसंचरण शरीर के सभी भागों में वितरण के लिए ऑक्सीजन और खाद्य सामग्री ले जाता है और ऊतकों से कार्बन डाइऑक्साइड और चयापचय के अपशिष्ट उत्पादों को हटाता है। बायां अलिंद फेफड़ों से रक्त प्राप्त करता है; बायां निलय अपनी सामग्री को महाधमनी में पंप करता है। महाधमनी शाखाएं देती है, जो बदले में शरीर के सभी भागों में रक्त पहुंचाने के लिए उप-विभाजित होती हैं। अंत में ऑक्सीजन और अन्य खाद्य सामग्री की आपूर्ति के अपने कार्यों को करने के बाद रक्त नसों द्वारा एकत्र किया जाता है और यह ऑक्सीजन रहित रक्त बेहतर और अवर वेना कावा द्वारा दाएं अलिंद में लाया जाता है।</li>
                    <li><b>पोर्टल परिसंचरण:</b> - यकृत पोर्टल परिसंचरण अग्न्याशय, प्लीहा, पेट, आंत और पित्ताशय की नसों से रक्त एकत्र करता है और इसे यकृत की हेपाटो-पोर्टल नस में निर्देशित करता है। यह परिसंचरण यकृत को पोषक तत्वों का उपयोग करने और रक्त में हानिकारक पदार्थों को विषहरण करने में सक्षम बनाता है।</li>
                </ul>
                <Image src="https://picsum.photos/seed/fig32-1/600/400" alt="रक्त का परिसंचरण" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="blood circulation diagram" />
            </div>
        )
    }
},
{
    "id": "lesson-5-7",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">BLOOD PRESSURE AND PULSE</h2>
                <p className="mb-4">129. Blood pressure: B.P is the lateral pressure or force exerted on the walls of the vessels by the contained blood. The systolic arterial pressure is the maximum pressure in the arteries during ventricular contraction; and diastolic pressure is the lowest pressure and it occurs when the heart is resting following ejecting of blood. The difference between systolic and diastolic blood pressure is called pulse pressure. The B.P is measured by using the sphygmomanometer (B.P. Apparatus).</p>
                <p className="mb-4">130. During childhood the systolic blood pressure ranges from 75-90 mm Hg. Gradually it increases as the age advances. The diastolic pressure ranges from 50 mm Hg during first few years of life and increases to 60 mm Hg until puberty. In adults average ranges of systolic pressure are 120-130 mm Hg and diastolic pressure 60-90 mm Hg.</p>
                <p className="mb-4">131. Blood pressure= Cardiac output X Peripheral resistance</p>
                <p className="mb-4">132. Cardiac output is determined by stroke volume and the heart rate. Factors which affect the heart rate and stroke volume are</p>
                <ul className="list-disc pl-5 mb-4">
                    <li>Autonomic nervous system</li>
                    <li>Circulating chemicals like adrenaline and nor adrenaline</li>
                    <li>Position of a person</li>
                    <li>Exercises</li>
                    <li>Emotional states</li>
                    <li>Gender</li>
                    <li>Age</li>
                    <li>Temperature</li>
                </ul>
                <p className="mb-4">The above factors may increase or decrease cardiac output and in turn blood pressure.</p>
                <p className="mb-4">(j) baroreceptor reflex</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">133. Peripheral or arteriolar resistance</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>Constriction and dilatation of arterioles are the main determinants of peripheral resistance.</li>
                    <li>Vasoconstriction causes blood pressure to rise and vasodilatation causes it to fall.</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">134. Factors affecting B.P:-</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>Pumping action of heart</li>
                    <li>Peripheral resistance</li>
                    <li>Viscosity of the blood</li>
                    <li>Quantity of blood in the arterial system</li>
                    <li>The elasticity of arterial walls.</li>
                    <li>Venous return</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">135. Pulse: -</h3>
                <p className="mb-4">This is an impulse or throb generated by the contraction of the heart. Pulse is a wave of contraction and relaxation of artery. When the aorta is distended, a wave passes along the walls of the arteries and can be felt at any point where a superficial artery can be pressed gently against a bone.</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">136. Characteristics of Pulse:-</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>The rate at which the heart is beating</li>
                    <li>The regularity of the heart beat</li>
                    <li>The volume or strength of heart</li>
                    <li>The tension –the artery wall should feel soft under the fingers.</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">137. Factors affecting the pulse:-</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>In healthy person, the pulse rate and heart rate are identical</li>
                    <li>Autonomic nervous system</li>
                    <li>Circulating chemicals like adrenaline and nor adrenaline, thyroxine</li>
                    <li>Exercises</li>
                    <li>Emotional states</li>
                    <li>Gender</li>
                    <li>Age</li>
                    <li>Temperature</li>
                    <li>and baroreceptor reflex</li>
                </ul>
                <p className="mb-4">A normal pulse is regular and strong. In adults the heart beats 60-80 times a minute; in children it beats up to 100 times. The rate of the pulse varies according to age, sex, illness and activities. The heart rate, and therefore the pulse rate, of a man at rest, is about 70/min.Exercise, emotion and excitement causes increases in pulse rate. Fever is the most common causes of rapid pulse. Pulse rate is slower in athletes. It decreases its rate as age advances to reach the rate of about 70/min in the adult.</p>
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">रक्तचाप और नाड़ी</h2>
                <p className="mb-4">129. रक्तचाप: बी.पी. निहित रक्त द्वारा वाहिकाओं की दीवारों पर लगाया गया पार्श्व दबाव या बल है। सिस्टोलिक धमनी दाब निलय संकुचन के दौरान धमनियों में अधिकतम दबाव होता है; और डायस्टोलिक दबाव सबसे कम दबाव होता है और यह तब होता है जब हृदय रक्त को बाहर निकालने के बाद आराम कर रहा होता है। सिस्टोलिक और डायस्टोलिक रक्तचाप के बीच के अंतर को पल्स दबाव कहा जाता है। बी.पी. को स्फिग्मोमैनोमीटर (बी.पी. उपकरण) का उपयोग करके मापा जाता है।</p>
                <p className="mb-4">130. बचपन के दौरान सिस्टोलिक रक्तचाप 75-90 मिमी एचजी तक होता है। धीरे-धीरे यह उम्र बढ़ने के साथ बढ़ता है। डायस्टोलिक दबाव जीवन के पहले कुछ वर्षों के दौरान 50 मिमी एचजी से लेकर यौवन तक 60 मिमी एचजी तक बढ़ जाता है। वयस्कों में सिस्टोलिक दबाव की औसत सीमा 120-130 मिमी एचजी और डायस्टोलिक दबाव 60-90 मिमी एचजी है।</p>
                <p className="mb-4">131. रक्तचाप = कार्डियक आउटपुट एक्स पेरिफेरल प्रतिरोध</p>
                <p className="mb-4">132. कार्डियक आउटपुट स्ट्रोक वॉल्यूम और हृदय गति से निर्धारित होता है। हृदय गति और स्ट्रोक वॉल्यूम को प्रभावित करने वाले कारक हैं</p>
                <ul className="list-disc pl-5 mb-4">
                    <li>स्वायत्त तंत्रिका तंत्र</li>
                    <li>एड्रिनैलिन और नॉर एड्रिनैलिन जैसे परिसंचारी रसायन</li>
                    <li>एक व्यक्ति की स्थिति</li>
                    <li>व्यायाम</li>
                    <li>भावनात्मक अवस्थाएं</li>
                    <li>लिंग</li>
                    <li>आयु</li>
                    <li>तापमान</li>
                </ul>
                <p className="mb-4">उपरोक्त कारक कार्डियक आउटपुट और बदले में रक्तचाप को बढ़ा या घटा सकते हैं।</p>
                <p className="mb-4">(j) बैरोरिसेप्टर रिफ्लेक्स</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">133. परिधीय या धमनी प्रतिरोध</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>धमनीकलाओं का संकुचन और फैलाव परिधीय प्रतिरोध के मुख्य निर्धारक हैं।</li>
                    <li>वासोकोनस्ट्रिक्शन से रक्तचाप बढ़ता है और वासोडिलेशन से यह गिरता है।</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">134. बी.पी. को प्रभावित करने वाले कारक:-</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>हृदय की पम्पिंग क्रिया</li>
                    <li>परिधीय प्रतिरोध</li>
                    <li>रक्त की श्यानता</li>
                    <li>धमनी प्रणाली में रक्त की मात्रा</li>
                    <li>धमनी की दीवारों की लोच।</li>
                    <li>शिरापरक वापसी</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">135. नाड़ी: -</h3>
                <p className="mb-4">यह हृदय के संकुचन से उत्पन्न एक आवेग या धड़कन है। नाड़ी धमनी के संकुचन और विश्राम की एक लहर है। जब महाधमनी फैली हुई होती है, तो एक लहर धमनियों की दीवारों के साथ गुजरती है और किसी भी बिंदु पर महसूस की जा सकती है जहां एक सतही धमनी को हड्डी के खिलाफ धीरे से दबाया जा सकता है।</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">136. नाड़ी की विशेषताएं:-</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>जिस दर से हृदय धड़क रहा है</li>
                    <li>दिल की धड़कन की नियमितता</li>
                    <li>हृदय की मात्रा या शक्ति</li>
                    <li>तनाव - धमनी की दीवार को उंगलियों के नीचे नरम महसूस होना चाहिए।</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">137. नाड़ी को प्रभावित करने वाले कारक:-</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>स्वस्थ व्यक्ति में, नाड़ी की दर और हृदय गति समान होती है</li>
                    <li>स्वायत्त तंत्रिका तंत्र</li>
                    <li>एड्रिनैलिन और नॉर एड्रिनैलिन, थायरोक्सिन जैसे परिसंचारी रसायन</li>
                    <li>व्यायाम</li>
                    <li>भावनात्मक अवस्थाएं</li>
                    <li>लिंग</li>
                    <li>आयु</li>
                    <li>तापमान</li>
                    <li>और बैरोरिसेप्टर रिफ्लेक्स</li>
                </ul>
                <p className="mb-4">एक सामान्य नाड़ी नियमित और मजबूत होती है। वयस्कों में हृदय एक मिनट में 60-80 बार धड़कता है; बच्चों में यह 100 बार तक धड़कता है। नाड़ी की दर उम्र, लिंग, बीमारी और गतिविधियों के अनुसार बदलती रहती है। आराम करने वाले व्यक्ति की हृदय गति, और इसलिए नाड़ी की दर, लगभग 70/मिनट होती है। व्यायाम, भावना और उत्तेजना से नाड़ी की दर में वृद्धि होती है। बुखार तेज नाड़ी का सबसे आम कारण है। एथलीटों में नाड़ी की दर धीमी होती है। यह उम्र बढ़ने के साथ अपनी दर घटाता है ताकि वयस्क में लगभग 70/मिनट की दर तक पहुंच सके।</p>
            </div>
        )
    }
},
{
    "id": "lesson-5-8",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">PRESSURE POINTS</h2>
                <p className="mb-4">138. Pressure Points: - Pressure point is an area where an artery along its course can be pressed against an underlying bone to prevent the flow of blood beyond that point. Generally, pulsation can be felt at these points. It is important to know the exact site of pressure point so that bleeding from a site can be stopped by pressing on the particular pressure point.</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Carotid Pressure Points:</b> -Two in number, in neck on either side of trachea. Pressure is applied by placing the thumb, in the hollow beneath the voice box.</li>
                    <li><b>Subclavian Pressure Point:</b> - These two arteries run behind the clavicle on either side. Pressure is applied by pressing one thumb on top of the other in the hollow above and behind the middle of the collarbone.</li>
                    <li><b>Facial Pressure Point :</b> - The palm is placed across the upper part of the neck in such a way that the thumb is on the lower portion of the lower jaw and the fingers on the back of the head and neck.</li>
                    <li><b>Temporal Pressure Point :</b> - The palm is placed so that the thumb is in a line with upper margin of the ear and the rest of palm over the back of the head. Pressure is applied against temporal bone.</li>
                    <li><b>Brachial Pressure Point:</b> - The pressure is applied on the middle third of the arm, by pressing fingers over the area.</li>
                    <li><b>Radial or Ulnar Pressure Point:</b> - Can be compressed by pressing the thumb against the bone just above the wrist.</li>
                    <li><b>Palmer Arch Pressure Point:</b> - A single thumb that is placed across of the palm applies pressure and while the rest fingers are on the back of the injured palm.</li>
                    <li><b>Femoral Pressure Point:</b> - To apply pressure bend the knee slightly and grasp the thigh with both hands so that each of the thumb is at about the centre of the groin. Place the left thumb over the right and apply pressure directly backwards against the pelvis.</li>
                </ul>
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">दबाव बिंदु</h2>
                <p className="mb-4">138. दबाव बिंदु: - दबाव बिंदु एक ऐसा क्षेत्र है जहां एक धमनी को उसके पाठ्यक्रम के साथ एक अंतर्निहित हड्डी के खिलाफ दबाया जा सकता है ताकि उस बिंदु से परे रक्त के प्रवाह को रोका जा सके। आम तौर पर, इन बिंदुओं पर धड़कन महसूस की जा सकती है। दबाव बिंदु के सटीक स्थान को जानना महत्वपूर्ण है ताकि किसी साइट से रक्तस्राव को विशेष दबाव बिंदु पर दबाकर रोका जा सके।</p>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>कैरोटिड दबाव बिंदु:</b> - संख्या में दो, गर्दन में श्वासनली के दोनों ओर। आवाज बॉक्स के नीचे खोखले में अंगूठे को रखकर दबाव लगाया जाता है।</li>
                    <li><b>सबक्लेवियन दबाव बिंदु:</b> - ये दो धमनियां दोनों तरफ हंसली के पीछे चलती हैं। कॉलरबोन के बीच के ऊपर और पीछे खोखले में एक अंगूठे को दूसरे के ऊपर दबाकर दबाव लगाया जाता है।</li>
                    <li><b>चेहरे का दबाव बिंदु:</b> - हथेली को गर्दन के ऊपरी हिस्से में इस तरह रखा जाता है कि अंगूठा निचले जबड़े के निचले हिस्से पर और उंगलियां सिर और गर्दन के पिछले हिस्से पर हों।</li>
                    <li><b>टेम्पोरल दबाव बिंदु:</b> - हथेली को इस तरह रखा जाता है कि अंगूठा कान के ऊपरी मार्जिन के साथ एक पंक्ति में हो और बाकी हथेली सिर के पिछले हिस्से पर हो। टेम्पोरल हड्डी के खिलाफ दबाव लगाया जाता है।</li>
                    <li><b>ब्रेकियल दबाव बिंदु:</b> - क्षेत्र पर उंगलियों को दबाकर बांह के मध्य तीसरे पर दबाव लगाया जाता है।</li>
                    <li><b>रेडियल या उलनार दबाव बिंदु:</b> - कलाई के ठीक ऊपर हड्डी के खिलाफ अंगूठे को दबाकर संपीड़ित किया जा सकता है।</li>
                    <li><b>पाल्मर आर्च दबाव बिंदु:</b> - हथेली के पार रखा गया एक अकेला अंगूठा दबाव डालता है और जबकि बाकी उंगलियां घायल हथेली के पिछले हिस्से पर होती हैं।</li>
                    <li><b>ऊरु दबाव बिंदु:</b> - दबाव डालने के लिए घुटने को थोड़ा मोड़ें और जांघ को दोनों हाथों से पकड़ें ताकि प्रत्येक अंगूठा कमर के केंद्र के बारे में हो। बाएं अंगूठे को दाएं के ऊपर रखें और सीधे श्रोणि के खिलाफ पीछे की ओर दबाव डालें।</li>
                </ul>
            </div>
        )
    }
},
{
    "id": "lesson-5-9",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">BLOOD CELLS</h2>
                <p className="mb-4">139. The Blood: - The blood is the transport system, which plays an important role in the maintenance of life. The total volume of blood in the body is about 6 litres and constitutes about one-twentieth of the body weight. The blood is bright red thick fluid, heavier than water and has a peculiar smell.</p>
                <p className="mb-4">140. Cells: - Blood consists of cells and plasma. When blood is examined under the microscope, it is seen to consist of cells floating in yellowish fluid, the blood plasma. Normal blood contains the following types of cells:-</p>
                <ul className="list-disc pl-5 mb-4">
                    <li>Red blood cells (R B C) - 5 million/cubic mm</li>
                    <li>White blood cells (W B C) – 8000/cubic mm</li>
                    <li>Platelets – 2.5 lakh/cubic mm</li>
                </ul>
                <p className="mb-4">141. Red Blood Cells (RBC) or Erythrocytes: - These are the most numerous cells in the blood and contain a substance called hemoglobin, which gives them the red color. They are biconcave, non-nucleated discs having a diameter of 7.5 microns, are flexible and are therefore able to pass through the capillaries. Their function is to carry oxygen and carbon dioxide.</p>
                <p className="mb-4">142. Hemoglobin: - This is a complex protein, which gives red color to the erythrocytes, and it consists of a protein (globin) combined with an Iron containing pigment, haem.</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">143. Development of RBCs:</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>The RBCs are formed in the red bone marrow. In the infant the cavities of all the bones contain red marrow. In addition RBCs are also formed in liver and spleen.</li>
                    <li>In adults much of this is replaced by yellow marrow and the erythrocytes are mainly produced by red bone marrow of sternum, ribs, vertebrae, cranial bones and the proximal epiphysis of the femur and humerus.</li>
                    <li>The cells pass through various stages from proerythroblast to normoblast, reticulocyte and RBC.</li>
                    <li>Conversion from proerythroblast to normoblast requires the presence of Vit B12 and folic acid. Conversion of normoblast to reticulocyte entails synthesis of haemoglobin for which iron is essential. The life span of an RBC is 120 days.</li>
                    <li>It is destroyed by spleen thereafter.</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">144. White Blood Cells (WBC) or Leucocytes: -These are colorless irregular shaped cells containing nucleus and are little larger in size than red cells. There is one WBC for 500 RBCs (1:500). Two main varieties are found in blood-</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>Granulocytes (Polymorphonuclear Leucocytes)- They consist of about 75% of all the white cells and have three main varieties- neutrophils, eosinophils and basophils.</li>
                    <li>Nongranular leucocytes- These comprises of 25% of all white blood cells.</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">145. Granulocytes:</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>Neutrophils are 60 – 70% of total WBC. Their main function is phagocytosis and destruction of bacteria.</li>
                    <li>Eosinophils are 2 – 4% of total WBC. It combats the effects of histamine in allergic reactions.</li>
                    <li>Basophilis are 0.5 – 2.5% of total WBC. They are thought to help in overall inflammatory response</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">146. Nongranular leucocytes:</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>Lymphocytes are 20 – 25% of total white blood cells. They are of two types. ‘T’ cells and ‘B’ cells. They participate in immune responses.</li>
                    <li>Monocytes are 3 – 8% of total WBC and their main function is phagocytosis.</li>
                </ul>
                <p className="mb-4">147. The Blood Platelets (Thrombocytes):-These are minute spherical structures present in the blood. They are produced by large cells (megakaryocytes) present in the bone marrow. Their main function is concerned with the clotting of blood. In certain diseases their numbers may be seriously decreased and the patient may show bleeding tendency (purpura)</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">148. The blood plasma: - The straw coloured fluid in which the blood corpuscles float is called plasma. The composition of plasma is:</h3>
                <table className="w-full text-left border-collapse mb-4">
                    <thead>
                        <tr>
                            <th className="border p-2">S.No.</th>
                            <th className="border p-2">Composition</th>
                            <th className="border p-2">Normal values</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td className="border p-2">1.</td><td className="border p-2">Proteins</td><td className="border p-2">5.6 to 8.0 g/100 ml</td></tr>
                        <tr><td className="border p-2">2.</td><td className="border p-2">Chloride</td><td className="border p-2">100 – 108 mg/100 ml</td></tr>
                        <tr><td className="border p-2">3.</td><td className="border p-2">Phosphate</td><td className="border p-2">2.5-4.5 mg/100 ml</td></tr>
                        <tr><td className="border p-2">4.</td><td className="border p-2">Potassium</td><td className="border p-2">3.6-5.3 meq/l</td></tr>
                        <tr><td className="border p-2">5.</td><td className="border p-2">Sodium</td><td className="border p-2">135-145 meq/l</td></tr>
                        <tr><td className="border p-2">6.</td><td className="border p-2">Urea</td><td className="border p-2">15-40 mg/100 ml</td></tr>
                        <tr><td className="border p-2">7.</td><td className="border p-2">Uric acid</td><td className="border p-2">2-4 mg/100 ml</td></tr>
                        <tr><td className="border p-2">8.</td><td className="border p-2">Glucose (fasting)</td><td className="border p-2">60-100 mg/100 ml</td></tr>
                        <tr><td className="border p-2">9.</td><td className="border p-2">Water</td><td className="border p-2">90%</td></tr>
                    </tbody>
                </table>
                <p className="mb-4">Other substances like prothrombin, enzymes, vitamins, hormones, dissolved gases and antibodies are also present. The composition of plasma is as under: -</p>
                <Image src="https://picsum.photos/seed/fig34-1/600/400" alt="Components of blood" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="blood components diagram" />
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">रक्त कोशिकाएं</h2>
                <p className="mb-4">139. रक्त: - रक्त परिवहन प्रणाली है, जो जीवन के रखरखाव में एक महत्वपूर्ण भूमिका निभाती है। शरीर में रक्त की कुल मात्रा लगभग 6 लीटर होती है और यह शरीर के वजन का लगभग बीसवां हिस्सा होती है। रक्त चमकीला लाल गाढ़ा तरल पदार्थ है, जो पानी से भारी होता है और इसमें एक अजीब गंध होती है।</p>
                <p className="mb-4">140. कोशिकाएं: - रक्त में कोशिकाएं और प्लाज्मा होते हैं। जब रक्त की जांच माइक्रोस्कोप के तहत की जाती है, तो यह पीले रंग के तरल पदार्थ, रक्त प्लाज्मा में तैरती कोशिकाओं से युक्त देखा जाता है। सामान्य रक्त में निम्नलिखित प्रकार की कोशिकाएं होती हैं: -</p>
                <ul className="list-disc pl-5 mb-4">
                    <li>लाल रक्त कोशिकाएं (R B C) - 5 मिलियन/घन मिमी</li>
                    <li>श्वेत रक्त कोशिकाएं (W B C) - 8000/घन मिमी</li>
                    <li>प्लेटलेट्स - 2.5 लाख/घन मिमी</li>
                </ul>
                <p className="mb-4">141. लाल रक्त कोशिकाएं (आरबीसी) या एरिथ्रोसाइट्स: - ये रक्त में सबसे अधिक कोशिकाएं हैं और इनमें हीमोग्लोबिन नामक एक पदार्थ होता है, जो उन्हें लाल रंग देता है। वे द्विअवतल, गैर-केंद्रकित डिस्क हैं जिनका व्यास 7.5 माइक्रोन है, लचीले हैं और इसलिए केशिकाओं से गुजरने में सक्षम हैं। उनका कार्य ऑक्सीजन और कार्बन डाइऑक्साइड ले जाना है।</p>
                <p className="mb-4">142. हीमोग्लोबिन: - यह एक जटिल प्रोटीन है, जो एरिथ्रोसाइट्स को लाल रंग देता है, और इसमें एक प्रोटीन (ग्लोबिन) होता है जो एक आयरन युक्त वर्णक, हीम के साथ संयुक्त होता है।</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">143. आरबीसी का विकास:</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>आरबीसी लाल अस्थि मज्जा में बनते हैं। शिशु में सभी हड्डियों के गुहाओं में लाल मज्जा होता है। इसके अलावा आरबीसी यकृत और प्लीहा में भी बनते हैं।</li>
                    <li>वयस्कों में इसका अधिकांश भाग पीले मज्जा द्वारा प्रतिस्थापित किया जाता है और एरिथ्रोसाइट्स मुख्य रूप से उरोस्थि, पसलियों, कशेरुकाओं, कपाल की हड्डियों और फीमर और ह्यूमरस के समीपस्थ एपिफिसिस के लाल अस्थि मज्जा द्वारा निर्मित होते हैं।</li>
                    <li>कोशिकाएं प्रोएरिथ्रोब्लास्ट से नोर्मोब्लास्ट, रेटिकुलोसाइट और आरबीसी तक विभिन्न चरणों से गुजरती हैं।</li>
                    <li>प्रोएरिथ्रोब्लास्ट से नोर्मोब्लास्ट में रूपांतरण के लिए विट बी 12 और फोलिक एसिड की उपस्थिति की आवश्यकता होती है। नोर्मोब्लास्ट से रेटिकुलोसाइट में रूपांतरण में हीमोग्लोबिन का संश्लेषण होता है जिसके लिए आयरन आवश्यक है। एक आरबीसी का जीवन काल 120 दिन होता है।</li>
                    <li>इसके बाद इसे प्लीहा द्वारा नष्ट कर दिया जाता है।</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">144. श्वेत रक्त कोशिकाएं (डब्ल्यूबीसी) या ल्यूकोसाइट्स: - ये रंगहीन अनियमित आकार की कोशिकाएं हैं जिनमें नाभिक होता है और लाल कोशिकाओं की तुलना में आकार में थोड़ी बड़ी होती हैं। 500 आरबीसी के लिए एक डब्ल्यूबीसी है (1:500)। रक्त में दो मुख्य किस्में पाई जाती हैं-</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>ग्रैनुलोसाइट्स (पॉलीमॉर्फोन्यूक्लियर ल्यूकोसाइट्स) - वे सभी सफेद कोशिकाओं का लगभग 75% होते हैं और इनकी तीन मुख्य किस्में होती हैं- न्यूट्रोफिल, ईोसिनोफिल और बेसोफिल।</li>
                    <li>गैर-ग्रैनुलर ल्यूकोसाइट्स- इनमें सभी सफेद रक्त कोशिकाओं का 25% शामिल है।</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">145. ग्रैनुलोसाइट्स:</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>न्यूट्रोफिल कुल डब्ल्यूबीसी का 60 - 70% हैं। उनका मुख्य कार्य फागोसाइटोसिस और बैक्टीरिया का विनाश है।</li>
                    <li>ईोसिनोफिल कुल डब्ल्यूबीसी का 2 - 4% हैं। यह एलर्जी प्रतिक्रियाओं में हिस्टामाइन के प्रभाव का मुकाबला करता है।</li>
                    <li>बेसोफिल कुल डब्ल्यूबीसी का 0.5 - 2.5% हैं। माना जाता है कि वे समग्र भड़काऊ प्रतिक्रिया में मदद करते हैं</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">146. गैर-ग्रैनुलर ल्यूकोसाइट्स:</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li>लिम्फोसाइट्स कुल सफेद रक्त कोशिकाओं का 20 - 25% हैं। वे दो प्रकार के होते हैं। ‘टी’ कोशिकाएं और ‘बी’ कोशिकाएं। वे प्रतिरक्षा प्रतिक्रियाओं में भाग लेते हैं।</li>
                    <li>मोनोसाइट्स कुल डब्ल्यूबीसी का 3 - 8% हैं और उनका मुख्य कार्य फागोसाइटोसिस है।</li>
                </ul>
                <p className="mb-4">147. रक्त प्लेटलेट्स (थ्रोम्बोसाइट्स): - ये रक्त में मौजूद मिनट गोलाकार संरचनाएं हैं। वे अस्थि मज्जा में मौजूद बड़ी कोशिकाओं (मेगाकारियोसाइट्स) द्वारा निर्मित होते हैं। उनका मुख्य कार्य रक्त के थक्के से संबंधित है। कुछ बीमारियों में उनकी संख्या गंभीर रूप से कम हो सकती है और रोगी को रक्तस्राव की प्रवृत्ति (पुरपुरा) दिखाई दे सकती है</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">148. रक्त प्लाज्मा: - पुआल के रंग का तरल पदार्थ जिसमें रक्त कणिकाएं तैरती हैं, प्लाज्मा कहलाता है। प्लाज्मा की संरचना है:</h3>
                <table className="w-full text-left border-collapse mb-4">
                    <thead>
                        <tr>
                            <th className="border p-2">क्र.सं.</th>
                            <th className="border p-2">संरचना</th>
                            <th className="border p-2">सामान्य मान</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td className="border p-2">1.</td><td className="border p-2">प्रोटीन</td><td className="border p-2">5.6 से 8.0 ग्राम/100 मिली</td></tr>
                        <tr><td className="border p-2">2.</td><td className="border p-2">क्लोराइड</td><td className="border p-2">100 – 108 मिलीग्राम/100 मिली</td></tr>
                        <tr><td className="border p-2">3.</td><td className="border p-2">फॉस्फेट</td><td className="border p-2">2.5-4.5 मिलीग्राम/100 मिली</td></tr>
                        <tr><td className="border p-2">4.</td><td className="border p-2">पोटेशियम</td><td className="border p-2">3.6-5.3 meq/l</td></tr>
                        <tr><td className="border p-2">5.</td><td className="border p-2">सोडियम</td><td className="border p-2">135-145 meq/l</td></tr>
                        <tr><td className="border p-2">6.</td><td className="border p-2">यूरिया</td><td className="border p-2">15-40 मिलीग्राम/100 मिली</td></tr>
                        <tr><td className="border p-2">7.</td><td className="border p-2">यूरिक एसिड</td><td className="border p-2">2-4 मिलीग्राम/100 मिली</td></tr>
                        <tr><td className="border p-2">8.</td><td className="border p-2">ग्लूकोज (उपवास)</td><td className="border p-2">60-100 मिलीग्राम/100 मिली</td></tr>
                        <tr><td className="border p-2">9.</td><td className="border p-2">पानी</td><td className="border p-2">90%</td></tr>
                    </tbody>
                </table>
                <p className="mb-4">प्रोथ्रोम्बिन, एंजाइम, विटामिन, हार्मोन, घुली हुई गैसें और एंटीबॉडी जैसे अन्य पदार्थ भी मौजूद हैं। प्लाज्मा की संरचना इस प्रकार है: -</p>
                <Image src="https://picsum.photos/seed/fig34-1/600/400" alt="रक्त के घटक" width={600} height={400} className="mx-auto my-4 rounded-lg" data-ai-hint="blood components diagram" />
            </div>
        )
    }
},
{
    "id": "lesson-5-10",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">CLOTTING FACTORS</h2>
                <p className="mb-4">149. The clotting or coagulation of blood: - When any blood vessel is damaged blood will escape. To prevent blood loss the body reacts by a mechanism, which is termed the coagulation or clotting of blood. This is a very complex process. There are some substances, which must be present before clotting occurs. These are known as clotting factors. There are 12 clotting factors. Some of these are: -</p>
                <ul className="list-disc pl-5 mb-4">
                    <li>Prothrombin</li>
                    <li>Calcium</li>
                    <li>Fibrinogen</li>
                    <li>Thromboplastin</li>
                </ul>
                <p className="mb-4">150. Prothrombin, calcium and fibrinogen are all normal constituents of the blood. Thromboplastin is released only when a blood vessel and tissue cells are damaged. The release of thromboplastin starts of a series of events which will eventually produce a jelly like mass known as blood clot. Prothrombin as such is inactive but when acted upon by thromboplastin in the presence of calcium it is converted into an active substance called thrombin.</p>
                <p className="mb-4">151. Thrombin in turn acts upon fibrinogen, which is converted into an insoluble thread like structure known as fibrin. The fibrin thread enmesh the cellular contents of the blood, that is, the erythrocytes and the leucocytes. This combination of fibrin and blood cells occludes the opening in the wall of blood vessel and stops the bleeding. After some time the clot shrinks and a clear sticky fluid is released. This is serum i.e. plasma from which fibrinogen has been removed. The mechanism of clotting can be expressed simply by the following formula: -</p>
                <ul className="list-disc pl-5 mb-4">
                    <li>Serum = Plasma – Fibrinogen</li>
                    <li>Prothrombin + Calcium + Thromboplastin = Thrombin (Inactive) (From damaged tissue cells & platelets) (Active)</li>
                    <li>Thrombin + Fibrinogen = Fibrin (Inactive) (Fine thread)</li>
                    <li>Fibrin + Blood cells = Clot</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">152. Factors affecting blood clotting: -</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>Heparin:</b> - This substance, prevents the coagulation of blood and is therefore known as an anticoagulant. Heparin prevents the conversion of prothrombin to thrombin. It occurs naturally in the body but is also administered in form of drug in certain disease conditions.</li>
                    <li><b>Vit K:</b> - It is necessary for formation of prothrombin, which is made in liver. Vitamin K is some times termed as the antihemorrhagic vitamin. Deficiency of this vitamin may result in bleeding tendencies.</li>
                </ul>
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">थक्के कारक</h2>
                <p className="mb-4">149. रक्त का थक्का जमना या जमना: - जब कोई रक्त वाहिका क्षतिग्रस्त हो जाती है तो रक्त निकल जाएगा। रक्त की हानि को रोकने के लिए शरीर एक तंत्र द्वारा प्रतिक्रिया करता है, जिसे रक्त का जमाव या थक्का जमना कहा जाता है। यह एक बहुत ही जटिल प्रक्रिया है। कुछ पदार्थ हैं, जो थक्का जमने से पहले मौजूद होने चाहिए। इन्हें थक्के कारक के रूप में जाना जाता है। 12 थक्के कारक हैं। इनमें से कुछ हैं: -</p>
                <ul className="list-disc pl-5 mb-4">
                    <li>प्रोथ्रोम्बिन</li>
                    <li>कैल्शियम</li>
                    <li>फाइब्रिनोजेन</li>
                    <li>थ्रोम्बोप्लास्टिन</li>
                </ul>
                <p className="mb-4">150. प्रोथ्रोम्बिन, कैल्शियम और फाइब्रिनोजेन सभी रक्त के सामान्य घटक हैं। थ्रोम्बोप्लास्टिन केवल तभी निकलता है जब कोई रक्त वाहिका और ऊतक कोशिकाएं क्षतिग्रस्त हो जाती हैं। थ्रोम्बोप्लास्टिन की रिहाई घटनाओं की एक श्रृंखला शुरू करती है जो अंततः रक्त के थक्के के रूप में जानी जाने वाली जेली जैसी द्रव्यमान का उत्पादन करेगी। प्रोथ्रोम्बिन इस तरह निष्क्रिय है, लेकिन जब कैल्शियम की उपस्थिति में थ्रोम्बोप्लास्टिन द्वारा कार्य किया जाता है तो यह थ्रोम्बिन नामक एक सक्रिय पदार्थ में परिवर्तित हो जाता है।</p>
                <p className="mb-4">151. थ्रोम्बिन बदले में फाइब्रिनोजेन पर कार्य करता है, जो फाइब्रिन के रूप में जानी जाने वाली एक अघुलनशील धागे जैसी संरचना में परिवर्तित हो जाता है। फाइब्रिन धागा रक्त की सेलुलर सामग्री, यानी एरिथ्रोसाइट्स और ल्यूकोसाइट्स को फंसाता है। फाइब्रिन और रक्त कोशिकाओं का यह संयोजन रक्त वाहिका की दीवार में उद्घाटन को बंद कर देता है और रक्तस्राव को रोकता है। कुछ समय बाद थक्का सिकुड़ जाता है और एक स्पष्ट चिपचिपा तरल पदार्थ निकलता है। यह सीरम है यानी प्लाज्मा जिससे फाइब्रिनोजेन हटा दिया गया है। थक्के के तंत्र को निम्नलिखित सूत्र द्वारा बस व्यक्त किया जा सकता है: -</p>
                <ul className="list-disc pl-5 mb-4">
                    <li>सीरम = प्लाज्मा - फाइब्रिनोजेन</li>
                    <li>प्रोथ्रोम्बिन + कैल्शियम + थ्रोम्बोप्लास्टिन = थ्रोम्बिन (निष्क्रिय) (क्षतिग्रस्त ऊतक कोशिकाओं और प्लेटलेट्स से) (सक्रिय)</li>
                    <li>थ्रोम्बिन + फाइब्रिनोजेन = फाइब्रिन (निष्क्रिय) (ठीक धागा)</li>
                    <li>फाइब्रिन + रक्त कोशिकाएं = थक्का</li>
                </ul>
                <h3 className="text-2xl font-bold mb-2 font-headline">152. रक्त के थक्के को प्रभावित करने वाले कारक: -</h3>
                <ul className="list-disc pl-5 mb-4">
                    <li><b>हेपरिन:</b> - यह पदार्थ, रक्त के जमाव को रोकता है और इसलिए इसे एक थक्कारोधी के रूप में जाना जाता है। हेपरिन प्रोथ्रोम्बिन को थ्रोम्बिन में बदलने से रोकता है। यह शरीर में स्वाभाविक रूप से होता है लेकिन कुछ रोग स्थितियों में दवा के रूप में भी दिया जाता है।</li>
                    <li><b>विटामिन K:</b> - यह प्रोथ्रोम्बिन के निर्माण के लिए आवश्यक है, जो यकृत में बनता है। विटामिन K को कभी-कभी एंटीहेमोरेजिक विटामिन कहा जाता है। इस विटामिन की कमी से रक्तस्राव की प्रवृत्ति हो सकती है।</li>
                </ul>
            </div>
        )
    }
},
{
    "id": "lesson-5-11",
    "content": {
        "en": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">BLOOD GROUPS</h2>
                <p className="mb-4">153. Blood groups: - Grouping of blood is important for blood transfusion and it is essential that correct type of blood is employed in each transfusion. Blood in an individual may belong to any of the four groups of the ABO system and any of the two types of the Rhesus system. If blood from an unmatched donor is injected into a recipient it causes agglutination, lysis of donated red cells and damage to the kidneys. It may be severe enough to cause death.</p>
                <p className="mb-4">154. Human red cells possess a substance called agglutinogen, which has the power of stimulating the production of agglutinins. Blood serum contains a substance called agglutinin, substance which has the power of causing the red cells of persons belonging to another group to clump together or agglutinate if they are mixed with this serum.</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">155. ABO Grouping: - As per ABO system an individuals blood may be grouped as A, B, AB, or O depending upon the types of agglutinogen present as shown in the under mentioned table.</h3>
                <table className="w-full text-left border-collapse mb-4">
                    <thead>
                        <tr>
                            <th className="border p-2">Group</th>
                            <th className="border p-2">Agglutinogens (On cells)</th>
                            <th className="border p-2">Agglutinins (in serum)</th>
                            <th className="border p-2">Can donate to</th>
                            <th className="border p-2">Can receive from</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td className="border p-2">A</td><td className="border p-2">A</td><td className="border p-2">B</td><td className="border p-2">A/AB</td><td className="border p-2">A/O</td></tr>
                        <tr><td className="border p-2">B</td><td className="border p-2">B</td><td className="border p-2">A</td><td className="border p-2">B/AB</td><td className="border p-2">B/O</td></tr>
                        <tr><td className="border p-2">AB</td><td className="border p-2">A & B</td><td className="border p-2">NONE</td><td className="border p-2">AB</td><td className="border p-2">ALL</td></tr>
                        <tr><td className="border p-2">O</td><td className="border p-2">NONE</td><td className="border p-2">A + B</td><td className="border p-2">ALL</td><td className="border p-2">O ONLY</td></tr>
                    </tbody>
                </table>
                <p className="mb-4">The main point in blood transfusion is that the cell of the donor must be compatible with the serum of the recipient.</p>
                <p className="mb-4">156. Group AB serum contains no agglutinins so the persons of this blood group can receive blood from any other group by transfusions. They are universal recipients. Group O has red cells, which contains no agglutinin so that their cells can produce no reactions in the membranes of the other groups. Persons having O group are therefore universal donors. Group A & B can only receive blood from their own groups or group O. Group O can receive blood only from group O.</p>
                <p className="mb-4">157. The Rhesus (Rh) factor: - An agglutinogen known as Rh factor is also present in red blood cells of 85% of human beings in our country whereas 15% human beings are without these factors. Rh incompatibility can also give rise to reaction.</p>
                <p className="mb-4">158. Rh grouping is a mandatory requirement in pregnant women. If mother is Rh negative and her child is Rh positive, she may form antibodies (agglutinins) to the Rhesus factor in the child’s blood. This can cause Rh incompatibility in the newborn and lead to a disease called Erythroblastosis foetalis or in some cases even the death of the new born.</p>
            </div>
        ),
        "hi": (
            <div>
                <h2 className="text-3xl font-bold mb-4 font-headline">रक्त समूह</h2>
                <p className="mb-4">153. रक्त समूह: - रक्त आधान के लिए रक्त का समूहीकरण महत्वपूर्ण है और यह आवश्यक है कि प्रत्येक आधान में सही प्रकार के रक्त का उपयोग किया जाए। एक व्यक्ति में रक्त ABO प्रणाली के चार समूहों में से किसी एक और रीसस प्रणाली के दो प्रकारों में से किसी एक से संबंधित हो सकता है। यदि एक बेजोड़ दाता से रक्त एक प्राप्तकर्ता में इंजेक्ट किया जाता है तो यह समूहन, दान की गई लाल कोशिकाओं के लसीका और गुर्दे को नुकसान पहुंचाता है। यह मृत्यु का कारण बनने के लिए पर्याप्त गंभीर हो सकता है।</p>
                <p className="mb-4">154. मानव लाल कोशिकाओं में एग्लूटिनोजन नामक एक पदार्थ होता है, जिसमें एग्लूटिनिन के उत्पादन को प्रोत्साहित करने की शक्ति होती है। रक्त सीरम में एग्लूटिनिन नामक एक पदार्थ होता है, वह पदार्थ जिसमें दूसरे समूह से संबंधित व्यक्तियों की लाल कोशिकाओं को एक साथ मिलाने या समूहित करने की शक्ति होती है यदि वे इस सीरम के साथ मिश्रित होते हैं।</p>
                <h3 className="text-2xl font-bold mb-2 font-headline">155. एबीओ समूहीकरण: - एबीओ प्रणाली के अनुसार किसी व्यक्ति के रक्त को ए, बी, एबी, या ओ के रूप में समूहीकृत किया जा सकता है, जो नीचे दी गई तालिका में दिखाए गए अनुसार मौजूद एग्लूटिनोजन के प्रकारों पर निर्भर करता है।</h3>
                <table className="w-full text-left border-collapse mb-4">
                    <thead>
                        <tr>
                            <th className="border p-2">समूह</th>
                            <th className="border p-2">एग्लूटिनोजेन (कोशिकाओं पर)</th>
                            <th className="border p-2">एग्लूटिनिन (सीरम में)</th>
                            <th className="border p-2">को दान कर सकते हैं</th>
                            <th className="border p-2">से प्राप्त कर सकते हैं</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td className="border p-2">A</td><td className="border p-2">A</td><td className="border p-2">B</td><td className="border p-2">A/AB</td><td className="border p-2">A/O</td></tr>
                        <tr><td className="border p-2">B</td><td className="border p-2">B</td><td className="border p-2">A</td><td className="border p-2">B/AB</td><td className="border p-2">B/O</td></tr>
                        <tr><td className="border p-2">AB</td><td className="border p-2">A & B</td><td className="border p-2">कोई नहीं</td><td className="border p-2">AB</td><td className="border p-2">सभी</td></tr>
                        <tr><td className="border p-2">O</td><td className="border p-2">कोई नहीं</td><td className="border p-2">A + B</td><td className="border p-2">सभी</td><td className="border p-2">केवल O</td></tr>
                    </tbody>
                </table>
                <p className="mb-4">रक्त आधान में मुख्य बिंदु यह है कि दाता की कोशिका प्राप्तकर्ता के सीरम के अनुकूल होनी चाहिए।</p>
                <p className="mb-4">156. समूह एबी सीरम में कोई एग्लूटिनिन नहीं होता है, इसलिए इस रक्त समूह के व्यक्ति आधान द्वारा किसी अन्य समूह से रक्त प्राप्त कर सकते हैं। वे सार्वभौमिक प्राप्तकर्ता हैं। समूह ओ में लाल कोशिकाएं होती हैं, जिसमें कोई एग्लूटिनिन नहीं होता है ताकि उनकी कोशिकाएं अन्य समूहों की झिल्लियों में कोई प्रतिक्रिया उत्पन्न न कर सकें। इसलिए ओ समूह वाले व्यक्ति सार्वभौमिक दाता हैं। समूह ए और बी केवल अपने स्वयं के समूहों या समूह ओ से रक्त प्राप्त कर सकते हैं। समूह ओ केवल समूह ओ से रक्त प्राप्त कर सकता है।</p>
                <p className="mb-4">157. रीसस (आरएच) कारक: - आरएच कारक के रूप में जाना जाने वाला एक एग्लूटिनोजन हमारे देश में 85% मनुष्यों की लाल रक्त कोशिकाओं में भी मौजूद है जबकि 15% मनुष्य इन कारकों के बिना हैं। आरएच असंगति भी प्रतिक्रिया को जन्म दे सकती है।</p>
                <p className="mb-4">158. गर्भवती महिलाओं में आरएच समूहीकरण एक अनिवार्य आवश्यकता है। यदि मां आरएच नकारात्मक है और उसका बच्चा आरएच सकारात्मक है, तो वह बच्चे के रक्त में रीसस कारक के लिए एंटीबॉडी (एग्लूटिनिन) बना सकती है। यह नवजात शिशु में आरएच असंगति का कारण बन सकता है और एरिथ्रोब्लास्टोसिस भ्रूण नामक बीमारी का कारण बन सकता है या कुछ मामलों में नवजात की मृत्यु भी हो सकती है।</p>
            </div>
        )
    }
}
,
  {
    id: 'lesson-6-1',
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            LYMPHATIC SYSTEM
          </h2>
          <p className="mb-4">
            159. The tissues of the body are bathed in tissue fluid. This interstitial fluid is an intermediary between the blood
            and tissues; all interchange of the nourishment and waste products between them takes place through the medium
            of interstitial fluid.
          </p>
          <p className="mb-4">
            160 The lymphatic system is a subsidiary or second circulatory system, which drains the interstitial fluids.
            The lymphatic system comprises of
          </p>
          <ul className="list-disc pl-5 mb-4">
              <li>Lymph capillaries</li>
              <li>Lymphatic ducts</li>
              <li>Lymph nodes</li>
            </ul>
            <p className="mb-4">161. Lymph is the name given to the tissue fluid. Its composition is like plasma but the dissolved substances are in different concentration. It also contains material which may be damaging to the body but which is filtered by the lymph nodes and destroyed by phagocytosis.</p>
            <p className="mb-4">162. The tissues of the body are permeated by a vast network of capillaries containing blood. The walls of the capillaries consists of a single layer of cells and except for the white cells which at certain times are able to make their way through these walls the blood does not actually come into direct contact with tissue. The tissues are bathed in tissue fluid which can be regarded as intermediary between blood and tissue.</p>
            <p className="mb-4">163. From the tissue space, tissue fluid enters the lymphatic capillaries which join to form larger lymphatic vessels. These vessels are about the same thickness as a small vein and have same layers. Outer fibrous, middle smooth muscles and elastic tissue and innermost the endothelium. The propulsion of lymph occurs due to:-</p>
            <ul className="list-disc pl-5 mb-4">
                <li>Tissue fluid pressure</li>
                <li>Contraction of surrounding muscles</li>
                <li>Pulsation of adjacent arteries</li>
                <li>Negative pressure in thorax during inspiration</li>
            </ul>
            <p className="mb-4">164. Back flow is prevented by the presence of valves. The lymph vessels from lower limb and abdomen empty their contents into a dilated sac know as the cisterna chyli. Cisterna chyli also receives branches from the lymph vessels of the small intestine called lacteals. This gives rise to the thoracic duct.</p>
            <p className="mb-4">165. Thoracic Duct: -It is the main lymphatic duct, which brings the lymph from the lower limbs, abdomen and thorax. It measures 38-40 cm in adults and it extends from level of second lumbar vertebra and begins as dilation called cisterna chyli. It receives lymph from the left side of the head, neck and chest, the left upper extremity and the entire body below the ribs. It opens into left subclavian vein.</p>
            <p className="mb-4">166. Right Lymphatic Duct: -It brings lymph from the upper right side of the body. It measures about 1.25 cm in length and opens into the right innominate vein.</p>
            <p className="mb-4">167. Chyle: -The lacteals in the small intestine receive chylomicrons (or microscopic fat globules) from the intestine. This causes the lymph of lacteals to become cloudy or milky, which differ from the clear colourless lymph from other parts of the body. This cloudy or milky lymph found in the lymphatics arising from the small intestine is known as chyle. It is from this chyle that the cisterna chyli derives its name.</p>
            <p className="mb-4">168. Lymphatic Glands:- The lymphatic glands includes the following: -</p>
            <ul className="list-disc pl-5 mb-4">
                <li>Lymphnodes</li>
                <li>Tonsils and adenoids</li>
                <li>Payer’s Patches in intestine</li>
                <li>Collection of lymphatic tissues in vermiform appendix.</li>
                <li>Thymus</li>
            </ul>
            <p className="mb-4">169. Lymph nodes: - They are situated in the course of lymph vessels in groups. The important groups are as follows: -</p>
            <p className="mb-4">(a) Cervical (b) Axillary (c) Inguinal (d) Mesenteric (e) Tracheal (f) Iliac (g) Lumbar (h) Hepatic</p>
            <p className="mb-4">170 The individual lymph nodes may be oval or kidney shaped and varies in size from a size of pinhead to that of almonds. The lymph drains usually through 8 – 10 nodes before entering blood.</p>
            <p className="mb-4">171. The concave surface of the Lymph nodes is called hilum and it is here that the artery enters and the vein and efferent lymph vessel leave. Numerous afferent vessels may enter the Lymph nodes at its convex surface.</p>
            <p className="mb-4">172. Functions of the Lymph nodes are: -</p>
            <ul className="list-disc pl-5 mb-4">
                <li>Filtration and cleaning of the lymph.</li>
                <li>Multiplication of lymphocytes.</li>
                <li>Production of antibodies by lymphocytes.</li>
            </ul>
            <p className="mb-4">173. Tonsils and Adenoids: - The tonsils are two, ovoid masses of lymphoid tissue embedded in the side wall of the oral cavity and tongue. Together with the adenoids they form a ring of lymphoid tissue guarding the entrance of alimentary canal and respiratory tract.</p>
            <p className="mb-4">174. The Thymus: - This central organ of lymphoid system is situated anterior and superior to the heart, pericardium, aorta and trachea. It is relatively large at birth and increases in size till puberty after which it atrophies. It controls the lymphocyte production in both the peripheral and central lymphoid organs. It is essential for maturation of the cells responsible for cellular immunity. (T- Cells)</p>
          <Image
            src="https://picsum.photos/seed/fig37-1/600/400"
            alt="Lymphatic system"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="lymphatic system diagram"
          />
          <Image
            src="https://picsum.photos/seed/fig37-2/600/400"
            alt="Thoracic duct"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="thoracic duct anatomy"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            लसीका प्रणाली
          </h2>
          <p className="mb-4">
            159. शरीर के ऊतक ऊतक द्रव में नहाए हुए हैं। यह अंतरालीय द्रव रक्त और ऊतकों के बीच एक मध्यस्थ है; उनके बीच पोषण और अपशिष्ट उत्पादों का सभी आदान-प्रदान अंतरालीय द्रव के माध्यम से होता है।
          </p>
          <p className="mb-4">
            160 लसीका प्रणाली एक सहायक या दूसरी संचार प्रणाली है, जो अंतरालीय तरल पदार्थ को निकालती है। लसीका प्रणाली में शामिल हैं
          </p>
          <ul className="list-disc pl-5 mb-4">
              <li>लसीका केशिकाएं</li>
              <li>लसीका नलिकाएं</li>
              <li>लसीकापर्व</li>
            </ul>
            <p className="mb-4">161. लसीका ऊतक द्रव को दिया गया नाम है। इसकी संरचना प्लाज्मा की तरह है लेकिन घुले हुए पदार्थ अलग-अलग सांद्रता में हैं। इसमें ऐसी सामग्री भी होती है जो शरीर के लिए हानिकारक हो सकती है लेकिन जिसे लसीका नोड्स द्वारा फ़िल्टर किया जाता है और फागोसाइटोसिस द्वारा नष्ट कर दिया जाता है।</p>
            <p className="mb-4">162. शरीर के ऊतक रक्त युक्त केशिकाओं के एक विशाल नेटवर्क द्वारा व्याप्त हैं। केशिकाओं की दीवारें कोशिकाओं की एक परत से बनी होती हैं और सफेद कोशिकाओं को छोड़कर जो कुछ समय में इन दीवारों के माध्यम से अपना रास्ता बनाने में सक्षम होती हैं, रक्त वास्तव में ऊतक के सीधे संपर्क में नहीं आता है। ऊतक ऊतक द्रव में नहाए जाते हैं जिसे रक्त और ऊतक के बीच मध्यस्थ माना जा सकता है।</p>
            <p className="mb-4">163. ऊतक स्थान से, ऊतक द्रव लसीका केशिकाओं में प्रवेश करता है जो बड़ी लसीका वाहिकाओं को बनाने के लिए जुड़ते हैं। ये वाहिकाएं एक छोटी नस के समान मोटी होती हैं और इनकी परतें समान होती हैं। बाहरी रेशेदार, मध्य चिकनी मांसपेशियां और लोचदार ऊतक और सबसे भीतरी एंडोथेलियम। लसीका का प्रणोदन निम्न के कारण होता है: -</p>
            <ul className="list-disc pl-5 mb-4">
                <li>ऊतक द्रव दबाव</li>
                <li>आसपास की मांसपेशियों का संकुचन</li>
                <li>आसन्न धमनियों की धड़कन</li>
                <li>प्रेरणा के दौरान वक्ष में नकारात्मक दबाव</li>
            </ul>
            <p className="mb-4">164. वाल्व की उपस्थिति से पीछे का प्रवाह रोका जाता है। निचले अंग और पेट से लसीका वाहिकाएं अपनी सामग्री को सिस्टर्ना चाइली के रूप में जाने जाने वाले एक फैले हुए थैली में खाली कर देती हैं। सिस्टर्ना चाइली छोटी आंत की लसीका वाहिकाओं से शाखाएं भी प्राप्त करती है जिन्हें लैक्टियल्स कहा जाता है। यह वक्षीय वाहिनी को जन्म देता है।</p>
            <p className="mb-4">165. वक्षीय वाहिनी: - यह मुख्य लसीका वाहिनी है, जो निचले अंगों, पेट और वक्ष से लसीका लाती है। यह वयस्कों में 38-40 सेमी मापता है और यह दूसरी काठ कशेरुका के स्तर से फैली हुई है और सिस्टर्ना चाइली नामक फैलाव के रूप में शुरू होती है। यह सिर, गर्दन और छाती के बाईं ओर, बाएं ऊपरी छोर और पसलियों के नीचे पूरे शरीर से लसीका प्राप्त करता है। यह बाएं सबक्लेवियन नस में खुलता है।</p>
            <p className="mb-4">166. दाहिनी लसीका वाहिनी: - यह शरीर के ऊपरी दाहिने हिस्से से लसीका लाती है। इसकी लंबाई लगभग 1.25 सेमी है और यह दाहिनी इनोमिनेट नस में खुलती है।</p>
            <p className="mb-4">167. काइल: - छोटी आंत में लैक्टियल्स आंत से काइलोमाइक्रोन (या सूक्ष्म वसा ग्लोब्यूल्स) प्राप्त करते हैं। यह लैक्टियल्स के लसीका को बादल या दूधिया बना देता है, जो शरीर के अन्य भागों से स्पष्ट रंगहीन लसीका से भिन्न होता है। छोटी आंत से उत्पन्न होने वाले लसीका में पाया जाने वाला यह बादल या दूधिया लसीका काइल के रूप में जाना जाता है। इसी काइल से सिस्टर्ना चाइली का नाम निकला है।</p>
            <p className="mb-4">168. लसीका ग्रंथियां: - लसीका ग्रंथियों में निम्नलिखित शामिल हैं: -</p>
            <ul className="list-disc pl-5 mb-4">
                <li>लसीकापर्व</li>
                <li>टॉन्सिल और एडेनोइड</li>
                <li>आंत में पेयर के पैच</li>
                <li>कृमि रूप परिशेषिका में लसीका ऊतकों का संग्रह।</li>
                <li>थाइमस</li>
            </ul>
            <p className="mb-4">169. लसीका नोड्स: - वे समूहों में लसीका वाहिकाओं के पाठ्यक्रम में स्थित हैं। महत्वपूर्ण समूह इस प्रकार हैं: -</p>
            <p className="mb-4">(ए) ग्रीवा (बी) कक्षीय (सी) वंक्षण (डी) मेसेंटेरिक (ई) श्वासनली (एफ) इलियाक (जी) काठ (एच) यकृत</p>
            <p className="mb-4">170 व्यक्तिगत लसीका नोड्स अंडाकार या गुर्दे के आकार के हो सकते हैं और आकार में पिनहेड के आकार से लेकर बादाम के आकार तक भिन्न होते हैं। लसीका आमतौर पर रक्त में प्रवेश करने से पहले 8 - 10 नोड्स के माध्यम से निकलती है।</p>
            <p className="mb-4">171. लसीका नोड्स की अवतल सतह को हाइलम कहा जाता है और यहीं पर धमनी प्रवेश करती है और नस और अपवाही लसीका वाहिका निकलती है। कई अभिवाही वाहिकाएं लसीका नोड्स में इसकी उत्तल सतह पर प्रवेश कर सकती हैं।</p>
            <p className="mb-4">172. लसीका नोड्स के कार्य हैं: -</p>
            <ul className="list-disc pl-5 mb-4">
                <li>लसीका का निस्पंदन और सफाई।</li>
                <li>लिम्फोसाइटों का गुणन।</li>
                <li>लिम्फोसाइटों द्वारा एंटीबॉडी का उत्पादन।</li>
            </ul>
            <p className="mb-4">173. टॉन्सिल और एडेनोइड्स: - टॉन्सिल दो, अंडाकार लिम्फोइड ऊतक के द्रव्यमान हैं जो मौखिक गुहा और जीभ की साइड की दीवार में अंतर्निहित हैं। एडेनोइड्स के साथ मिलकर वे आहार नाल और श्वसन पथ के प्रवेश द्वार की रक्षा करने वाले लिम्फोइड ऊतक का एक वलय बनाते हैं।</p>
            <p className="mb-4">174. थाइमस: - लिम्फोइड प्रणाली का यह केंद्रीय अंग हृदय, पेरीकार्डियम, महाधमनी और श्वासनली के पूर्वकाल और बेहतर स्थित है। यह जन्म के समय अपेक्षाकृत बड़ा होता है और यौवन तक आकार में बढ़ता है जिसके बाद यह शोष करता है। यह परिधीय और केंद्रीय दोनों लिम्फोइड अंगों में लिम्फोसाइट उत्पादन को नियंत्रित करता है। यह सेलुलर प्रतिरक्षा के लिए जिम्मेदार कोशिकाओं की परिपक्वता के लिए आवश्यक है। (टी- कोशिकाएं)</p>
            <Image
            src="https://picsum.photos/seed/fig37-1/600/400"
            alt="लसीका प्रणाली"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="lymphatic system diagram"
          />
          <Image
            src="https://picsum.photos/seed/fig37-2/600/400"
            alt="वक्षीय वाहिनी"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="thoracic duct anatomy"
          />
        </div>
      ),
    },
  },
  {
    id: 'lesson-6-2',
    content: {
      en: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            SPLEEN
          </h2>
          <p className="mb-4">
            175. Spleen: - The spleen is oval shaped and the largest lymph gland in the body. It is situated in left side of the
            abdomen between fundus of stomach and diaphragm.
          </p>
          <p className="mb-4">
            176. Structure of Spleen:
          </p>
          <ul className="list-disc pl-5 mb-4">
              <li>It is purplish in colour and varies in size in different individuals. Usually it is about 12 cm long, 7 cm wide and 2.5 cm thick. It weighs about 200 g.</li>
              <li>It is slightly oval in shape with the helium on the lower medial border.The superior surface of the spleen is smooth and convex.</li>
              <li>The anterior surface is covered with peritoneum. A capsule of dense fibroelastic capsule surrounds it.</li>
              <li>The cellular material consisting of lymphocytes and macrophages is called splenic pulp.</li>
            </ul>
            <p className="mb-4">177. Functions:-</p>
            <ul className="list-disc pl-5 mb-4">
                <li>Phagocytosis:
                    <ul className="list-circle pl-5">
                        <li>Old and abnormal erythrocytes are destroyed in the spleen and the breakdown products bilirubin and iron are transported to the liver via splenic and portal veins.</li>
                        <li>Other cellular materials like leukocytes, platelets and microbes is phagocytosed in the spleen.</li>
                    </ul>
                </li>
                <li>Storage of blood: The spleen contains upto 350 ml of blood and in response to sympathetic stimulation can rapidly return most of this volume to the circulation.e.g. haemorrhage</li>
                <li>Immune storage: Spleen contains T and B lymphocytes, which are activated by presence of antigens, e.g. in infection</li>
                <li>Erythropoiesis: The Spleen and liver are important sites of fetal blood cell production, and the spleen can also fulfill this function in adults in times of great need.</li>
            </ul>
          <Image
            src="https://picsum.photos/seed/fig38-1/600/400"
            alt="Spleen"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="spleen anatomy"
          />
           <Image
            src="https://picsum.photos/seed/fig38-2/600/400"
            alt="Spleen location"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="spleen diagram"
          />
        </div>
      ),
      hi: (
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline">
            प्लीहा
          </h2>
          <p className="mb-4">
            175. प्लीहा: - प्लीहा अंडाकार आकार की होती है और शरीर की सबसे बड़ी लसीका ग्रंथि है। यह पेट के बाईं ओर पेट के फंडस और डायाफ्राम के बीच स्थित है।
          </p>
          <p className="mb-4">
            176. प्लीहा की संरचना:
          </p>
          <ul className="list-disc pl-5 mb-4">
              <li>यह रंग में बैंगनी है और विभिन्न व्यक्तियों में आकार में भिन्न होता है। आमतौर पर यह लगभग 12 सेमी लंबा, 7 सेमी चौड़ा और 2.5 सेमी मोटा होता है। इसका वजन लगभग 200 ग्राम है।</li>
              <li>यह निचली औसत दर्जे की सीमा पर हीलियम के साथ आकार में थोड़ा अंडाकार है। प्लीहा की बेहतर सतह चिकनी और उत्तल है।</li>
              <li>पूर्वकाल सतह पेरिटोनियम से ढकी है। घने फाइब्रोलास्टिक कैप्सूल का एक कैप्सूल इसे घेरता है।</li>
              <li>लिम्फोसाइटों और मैक्रोफेज से युक्त सेलुलर सामग्री को स्प्लेनिक पल्प कहा जाता है।</li>
            </ul>
            <p className="mb-4">177. कार्य:-</p>
            <ul className="list-disc pl-5 mb-4">
                <li>फागोसाइटोसिस:
                    <ul className="list-circle pl-5">
                        <li>प्लीहा में पुरानी और असामान्य एरिथ्रोसाइट्स नष्ट हो जाती हैं और टूटने वाले उत्पाद बिलीरुबिन और आयरन को स्प्लेनिक और पोर्टल नसों के माध्यम से यकृत में ले जाया जाता है।</li>
                        <li>प्लीहा में ल्यूकोसाइट्स, प्लेटलेट्स और रोगाणुओं जैसी अन्य सेलुलर सामग्री को फागोसाइटोज किया जाता है।</li>
                    </ul>
                </li>
                <li>रक्त का भंडारण: प्लीहा में 350 मिलीलीटर तक रक्त होता है और सहानुभूति उत्तेजना के जवाब में इस मात्रा का अधिकांश भाग तेजी से परिसंचरण में वापस आ सकता है। जैसे रक्तस्राव</li>
                <li>प्रतिरक्षा भंडारण: प्लीहा में टी और बी लिम्फोसाइट्स होते हैं, जो एंटीजन की उपस्थिति से सक्रिय होते हैं, जैसे संक्रमण में</li>
                <li>एरिथ्रोपोएसिस: प्लीहा और यकृत भ्रूण रक्त कोशिका उत्पादन के महत्वपूर्ण स्थल हैं, और प्लीहा वयस्कों में बड़ी आवश्यकता के समय में भी इस कार्य को पूरा कर सकता है।</li>
            </ul>
          <Image
            src="https://picsum.photos/seed/fig38-1/600/400"
            alt="प्लीहा"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="spleen anatomy"
          />
           <Image
            src="https://picsum.photos/seed/fig38-2/600/400"
            alt="प्लीहा का स्थान"
            width={600}
            height={400}
            className="mx-auto my-4 rounded-lg"
            data-ai-hint="spleen diagram"
          />
        </div>
      ),
    },
  }
];


export default function LessonPage({
  params,
}: {
  params: { lessonId: string };
}) {
  const lesson = modules
    .flatMap((module) => module.lessons)
    .find((lesson) => lesson.id === params.lessonId);

  const lessonContent = lessonContents.find(lc => lc.id === params.lessonId);
  const quiz = quizzes.find(q => q.lessonId === params.lessonId);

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
      <div className="flex justify-between mb-4">
        <div /> 
        {quiz && (
          <Button asChild>
            <Link href={`/quiz/${lesson.id}`} className="flex items-center">
              <BookText className="h-4 w-4 mr-2" />
              Take Quiz
            </Link>
          </Button>
        )}
      </div>
      
      <Tabs defaultValue="en" className="w-full">
        <div className="flex justify-end">
            <TabsList>
                <TabsTrigger value="en">English</TabsTrigger>
                <TabsTrigger value="hi">हिंदी</TabsTrigger>
            </TabsList>
        </div>
        <TabsContent value="en">
            <article className="prose lg:prose-xl dark:prose-invert bg-card p-8 rounded-lg shadow-md mt-4">
                {lessonContent.content.en}
            </article>
        </TabsContent>
        <TabsContent value="hi">
            <article className="prose lg:prose-xl dark:prose-invert bg-card p-8 rounded-lg shadow-md mt-4">
                {lessonContent.content.hi}
            </article>
        </TabsContent>
      </Tabs>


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
