/* Medicine — Module 1: The human body, foundations (anatomy and physiology). For learning, not medical advice. */
'use strict';
(() => {
const r = String.raw;
LEARN.addPack({
  id: 'medicine-1', subject: 'medicine', module: 1, title: 'The human body: foundations', level: 'Year 1',
  lessons: [
  { id: 'med1-01', system: 'body', title: 'How the body is organized', body: r`
The body is built in levels: **cells** → **tissues** → **organs** → **organ systems** (skeletal, muscular, cardiovascular, respiratory, digestive, urinary, nervous, endocrine, immune, integumentary, reproductive).

There are only **four basic tissue types**: epithelial (linings and glands), connective (bone, blood, fat, tendons), muscle, and nervous.

Anatomy describes everything from the **anatomical position**: standing, facing forward, palms forward. "Left" and "right" are always the **patient's**.

[[fig:planes]]

Direction terms come in pairs: **anterior/posterior** (front/back), **superior/inferior** (above/below), **medial/lateral** (towards/away from the midline), **proximal/distal** (closer to/farther from where a limb attaches).

**Key idea:** a precise vocabulary avoids ambiguity: "the wrist is distal to the elbow".`,
    qs: [
      { q: 'The four basic tissue types are…', c: ['epithelial, connective, muscle, nervous', 'bone, blood, skin, muscle', 'epithelial, bone, blood, nervous', 'skin, fat, muscle, cartilage'],
        a: 0, why: 'Bone, blood and fat are all connective tissues; skin is an organ made of several tissues.' },
      { q: 'Relative to the elbow, the wrist is…', c: ['distal', 'proximal', 'medial', 'superior'],
        a: 0, why: 'It is farther from where the arm attaches to the trunk.' },
      { q: 'A transverse plane divides the body into…', c: ['upper and lower parts', 'left and right parts', 'front and back parts', 'inner and outer parts'],
        a: 0, why: 'Sagittal: left/right. Frontal (coronal): front/back. Transverse: upper/lower, like a CT slice.' }
    ] },

  { id: 'med1-02', system: 'cell', title: 'The cell', body: r`
The adult body contains roughly 30 to 40 trillion cells, of about 200 types. They share a common plan:

[[fig:cell]]

- **Plasma membrane**: a phospholipid bilayer that controls what enters and leaves.
- **Nucleus**: holds the DNA; genes are transcribed into RNA here.
- **Ribosomes**: build proteins from the RNA instructions; on the **rough endoplasmic reticulum** they make proteins for export or for membranes.
- **Golgi apparatus**: modifies, sorts and ships proteins.
- **Mitochondria**: produce most of the cell's ATP by aerobic respiration (they have their own small DNA, inherited from the mother).
- **Lysosomes**: digest worn-out components and debris.

Specialization changes this plan: mature red blood cells lose their nucleus and organelles to make room for haemoglobin.

**Key idea:** DNA → RNA → protein, powered by ATP from mitochondria.`,
    qs: [
      { q: 'Most of a cell’s ATP is produced by…', c: ['mitochondria', 'the nucleus', 'ribosomes', 'the Golgi apparatus'],
        a: 0, why: 'Aerobic respiration (Krebs cycle and electron transport chain) happens in mitochondria.' },
      { q: 'Proteins are assembled by…', c: ['ribosomes', 'lysosomes', 'mitochondria', 'the plasma membrane'],
        a: 0, why: 'Ribosomes translate messenger RNA into chains of amino acids.' },
      { q: 'Which human cell has no nucleus when mature?', c: ['the red blood cell', 'the neuron', 'the muscle fibre', 'the liver cell'],
        a: 0, why: 'It expels its nucleus as it matures, leaving more space for haemoglobin; it lives about 120 days.' }
    ] },

  { id: 'med1-03', system: 'skeletal', title: 'The skeleton', body: r`
An adult skeleton has **206 bones** (a newborn has about 270; many fuse during growth).

[[fig:skeleton]]

- **Axial skeleton** (80 bones): skull, vertebral column, ribs, sternum. It protects the brain, spinal cord, heart and lungs.
- **Appendicular skeleton** (126 bones): limbs plus the shoulder and pelvic girdles that attach them.

The **vertebral column**: 7 cervical, 12 thoracic and 5 lumbar vertebrae, then the sacrum and coccyx (fused vertebrae). The 12 pairs of ribs attach to the thoracic vertebrae.

Functions: support, protection, movement (bones are levers), **blood cell production** in red marrow, and storage of calcium and phosphate.

Records: the **femur** is the longest and strongest bone; the **stapes**, in the middle ear, the smallest (about 3 mm).

**Key idea:** axial protects, appendicular moves.`,
    qs: [
      { q: 'How many bones does an adult skeleton have?', c: ['206', '270', '180', '312'],
        a: 0, why: 'About 270 at birth, 206 after fusion of several bones.' },
      { q: 'How many cervical (neck) vertebrae do humans have?', c: ['7', '12', '5', '33'],
        a: 0, why: 'Like almost all mammals, giraffes included. 12 thoracic, 5 lumbar.' },
      { q: 'Blood cells are produced in…', c: ['red bone marrow', 'yellow bone marrow', 'compact bone', 'articular cartilage'],
        a: 0, why: 'Haematopoiesis happens in red marrow (in adults: flat bones, vertebrae, ends of long bones). Yellow marrow is mostly fat.' }
    ] },

  { id: 'med1-04', system: 'skeletal', title: 'Bone tissue and joints', body: r`
Bone is a living tissue: collagen fibres (flexibility) stiffened by calcium phosphate crystals (hardness).

[[fig:longbone]]

Three cell types maintain it: **osteoblasts** build bone, **osteoclasts** dissolve it, **osteocytes** (former osteoblasts trapped in the matrix) sense mechanical load. Constant **remodelling** renews about 10 % of the skeleton each year and adapts bone to the forces it receives.

Long bones grow in length at the **growth plates**, which turn to bone and close after puberty.

**Joints**:

- **fibrous**: immovable (sutures of the skull);
- **cartilaginous**: slightly movable (intervertebral discs);
- **synovial**: freely movable, with a capsule and lubricating fluid: hinge (elbow, knee), ball-and-socket (hip, shoulder), pivot (between the first two vertebrae).

**Key idea:** bone is constantly built and broken down; balance decides its strength.`,
    qs: [
      { q: 'Which cells resorb (dissolve) bone?', c: ['osteoclasts', 'osteoblasts', 'osteocytes', 'chondrocytes'],
        a: 0, why: 'Osteo-clast: "bone breaker". Osteoporosis appears when resorption outpaces formation.' },
      { q: 'A long bone grows in length at…', c: ['the growth plates', 'the periosteum', 'the medullary cavity', 'the articular cartilage'],
        a: 0, why: 'The periosteum adds width; length comes from cartilage growth at the plates, replaced by bone.' },
      { q: 'The hip joint is a…', c: ['synovial ball-and-socket joint', 'fibrous joint', 'cartilaginous joint', 'synovial hinge joint'],
        a: 0, why: 'The head of the femur sits in the acetabulum of the pelvis, allowing movement in all directions.' }
    ] },

  { id: 'med1-05', system: 'muscular', title: 'Muscle tissue and contraction', body: r`
Three kinds of muscle tissue:

- **skeletal**: striated, voluntary, long multinucleated fibres;
- **cardiac**: striated, involuntary, cells linked by intercalated discs so they beat together;
- **smooth**: not striated, involuntary, in the walls of vessels, gut, airways and bladder.

Striation comes from repeating **sarcomeres**.

[[fig:sarcomere]]

**Sliding filament mechanism**: a nerve impulse releases acetylcholine at the neuromuscular junction; the muscle fibre releases **Ca²⁺** from its sarcoplasmic reticulum; Ca²⁺ binds troponin, which uncovers binding sites on actin; myosin heads attach, pull (power stroke) and detach, consuming **ATP** at each cycle.

Without ATP, myosin cannot detach: this is **rigor mortis** after death.

**Key idea:** filaments do not shorten, they slide.`,
    qs: [
      { q: 'During contraction, which part of the sarcomere keeps the same length?', c: ['the A band', 'the I band', 'the H zone', 'the whole sarcomere'],
        a: 0, why: 'The A band is the length of the myosin filaments, which do not change.' },
      { q: 'What does Ca²⁺ do in muscle contraction?', c: ['binds troponin and uncovers myosin binding sites on actin', 'provides the energy for the power stroke', 'shortens the actin filaments', 'transmits the signal across the synapse'],
        a: 0, why: 'ATP provides the energy; acetylcholine carries the signal at the neuromuscular junction.' },
      { q: 'Rigor mortis happens because…', c: ['without ATP, myosin heads cannot detach from actin', 'calcium leaves the muscle', 'actin filaments break down', 'nerve impulses continue after death'],
        a: 0, why: 'ATP binding is what releases myosin from actin.' }
    ] },

  { id: 'med1-06', system: 'muscular', title: 'The main skeletal muscles', body: r`
More than 600 skeletal muscles move the skeleton. Each attaches by tendons, usually from a fixed **origin** to a moving **insertion**.

[[fig:muscles]]

Muscles can only **pull**, so they work in **antagonist pairs**: biceps brachii flexes the elbow, triceps brachii extends it; quadriceps extends the knee, hamstrings flex it.

A few to know:

- **diaphragm**: the main muscle of breathing;
- **deltoid**: lifts the arm sideways (abduction);
- **pectoralis major**: brings the arm forward and across the chest;
- **gluteus maximus**: extends the hip (standing up, climbing); the largest muscle;
- **gastrocnemius** (calf): points the foot, through the Achilles tendon;
- **masseter**: closes the jaw with remarkable force.

**Key idea:** every movement has a muscle that does it and one that undoes it.`,
    qs: [
      { q: 'The antagonist of the biceps brachii is…', c: ['the triceps brachii', 'the deltoid', 'the pectoralis major', 'the brachioradialis'],
        a: 0, why: 'Biceps flexes the elbow, triceps extends it.' },
      { q: 'The quadriceps femoris mainly…', c: ['extends the knee', 'flexes the knee', 'points the foot', 'rotates the hip inwards'],
        a: 0, why: 'Its four heads join in the patellar tendon. Hamstrings flex the knee.' },
      { q: 'The main muscle of quiet breathing is…', c: ['the diaphragm', 'the rectus abdominis', 'the pectoralis major', 'the trapezius'],
        a: 0, why: 'It contracts and flattens at each inspiration; quiet expiration is passive.' }
    ] },

  { id: 'med1-07', system: 'cardiovascular', title: 'The heart', body: r`
The heart is a muscular pump about the size of a fist (around 300 g), made of two pumps side by side.

[[fig:heart]]

- The **right** side receives deoxygenated blood from the body (venae cavae → right atrium → right ventricle) and sends it to the lungs through the **pulmonary artery**.
- The **left** side receives oxygenated blood from the lungs (pulmonary veins → left atrium → left ventricle) and sends it to the whole body through the **aorta**. Its wall is the thickest.

Four **valves** keep the flow one-way: tricuspid and mitral between atria and ventricles; pulmonary and aortic at the exits. Their closure makes the heart sounds: "lub" (atrioventricular valves) and "dub" (pulmonary and aortic).

The heart muscle itself is fed by the **coronary arteries**; blocking one causes a heart attack.

**Key idea:** right heart → lungs, left heart → body.`,
    qs: [
      { q: 'Blood leaving the right ventricle goes to…', c: ['the lungs, through the pulmonary artery', 'the body, through the aorta', 'the left atrium directly', 'the venae cavae'],
        a: 0, why: 'The right heart drives the pulmonary circulation.' },
      { q: 'The mitral valve lies between…', c: ['left atrium and left ventricle', 'right atrium and right ventricle', 'left ventricle and aorta', 'right ventricle and pulmonary artery'],
        a: 0, why: 'Its right-side counterpart is the tricuspid valve.' },
      { q: 'Which chamber has the thickest wall?', c: ['the left ventricle', 'the right ventricle', 'the left atrium', 'the right atrium'],
        a: 0, why: 'It must push blood through the whole systemic circulation, at much higher pressure than the lungs need.' }
    ] },

  { id: 'med1-08', system: 'cardiovascular', title: 'Circulation and the heartbeat', body: r`
Blood follows a **double circulation**:

[[fig:circulation]]

Arteries carry blood **away** from the heart, veins carry it **back**. So the pulmonary artery carries deoxygenated blood, and the pulmonary veins oxygenated blood.

**Cardiac output** = heart rate × stroke volume, about $70\times70$ mL $\approx5$ L/min at rest: the whole blood volume every minute.

Each beat starts in the **sinoatrial (SA) node**, the natural pacemaker in the right atrium. The impulse spreads over the atria, is delayed at the **atrioventricular (AV) node** (so the ventricles fill), then races down the bundle of His and Purkinje fibres.

[[fig:ecg]]

Normal resting blood pressure is about 120/80 mmHg: systolic (ventricles contracting) over diastolic (relaxing).

**Key idea:** electricity first, then contraction; the ECG reads the electricity.`,
    qs: [
      { q: 'The heart’s natural pacemaker is…', c: ['the sinoatrial node', 'the atrioventricular node', 'the bundle of His', 'the mitral valve'],
        a: 0, why: 'It fires spontaneously about 60 to 100 times a minute at rest.' },
      { q: 'On an ECG, the QRS complex corresponds to…', c: ['ventricular depolarization', 'atrial depolarization', 'ventricular repolarization', 'closure of the valves'],
        a: 0, why: 'P = atria depolarize, QRS = ventricles depolarize, T = ventricles repolarize.' },
      { q: 'Heart rate 60 beats/min, stroke volume 80 mL. Cardiac output?', c: ['4.8 L/min', '0.75 L/min', '48 L/min', '1.3 L/min'],
        a: 0, why: r`$60\times0.08$ L.` }
    ] },

  { id: 'med1-09', system: 'respiratory', title: 'Lungs and breathing', body: r`
Air travels nose → pharynx → larynx → **trachea** → **bronchi** → bronchioles → **alveoli**.

[[fig:lungs]]

The lungs hold about 300 to 500 million alveoli, an exchange surface of roughly 70 m². Oxygen and CO₂ cross a barrier less than a micrometre thick by **diffusion**, each moving down its partial-pressure gradient.

**Breathing in**: the diaphragm contracts and flattens (helped by the external intercostals), the thorax enlarges, its pressure drops below atmospheric pressure (Boyle's law) and air flows in. **Breathing out** at rest is passive: the lungs recoil elastically.

O₂ travels mostly bound to **haemoglobin** in red blood cells; CO₂ travels mostly as bicarbonate.

The urge to breathe is driven mainly by **CO₂** (through blood acidity), sensed in the brainstem, not by a lack of O₂.

**Key idea:** ventilation moves air; diffusion does the exchange.`,
    qs: [
      { q: 'How many lobes does the right lung have?', c: ['3', '2', '4', '5'],
        a: 0, why: 'The left lung has 2, leaving room for the heart (cardiac notch).' },
      { q: 'During quiet inspiration…', c: ['the diaphragm contracts, thoracic pressure drops and air flows in', 'the diaphragm relaxes and pushes air in', 'the lungs actively expand by themselves', 'the abdominal muscles contract'],
        a: 0, why: 'Air always flows from high to low pressure; the diaphragm creates the low pressure.' },
      { q: 'At rest, the main chemical drive to breathe is…', c: ['a rise in blood CO₂ (and acidity)', 'a fall in blood O₂', 'a rise in blood glucose', 'a fall in blood pressure'],
        a: 0, why: 'Central chemoreceptors respond to CO₂ through pH; low O₂ only becomes a strong drive at altitude or in disease.' }
    ] },

  { id: 'med1-10', system: 'digestive', title: 'The digestive system', body: r`
Digestion breaks food into molecules small enough to absorb.

[[fig:digestive]]

- **Mouth**: chewing; salivary **amylase** starts digesting starch.
- **Oesophagus**: moves food by **peristalsis**, waves of smooth muscle contraction.
- **Stomach**: hydrochloric acid (pH about 1.5 to 3.5) kills microbes and activates **pepsin**, which starts protein digestion.
- **Small intestine** (duodenum, jejunum, ileum; several metres long): most digestion and almost all absorption, across a huge surface folded into villi and microvilli.
- **Large intestine**: reabsorbs water and salts; hosts the gut microbiota.

Accessory organs: the **liver** makes **bile** (and handles metabolism, detoxification, plasma proteins, glycogen storage); the **gallbladder** stores and concentrates bile; the **pancreas** secretes digestive enzymes and bicarbonate into the duodenum, and insulin and glucagon into the blood.

Bile contains no enzymes: it **emulsifies** fats into droplets that lipase can attack.

**Key idea:** the small intestine is where food actually enters the body.`,
    qs: [
      { q: 'Most nutrient absorption takes place in…', c: ['the small intestine', 'the stomach', 'the large intestine', 'the oesophagus'],
        a: 0, why: 'Its villi and microvilli give it an enormous absorptive surface.' },
      { q: 'Bile is produced by ___ and stored in ___.', c: ['the liver; the gallbladder', 'the gallbladder; the liver', 'the pancreas; the gallbladder', 'the stomach; the duodenum'],
        a: 0, why: 'Removing the gallbladder does not stop bile production.' },
      { q: 'The role of bile in digestion is to…', c: ['emulsify fats so lipase can digest them', 'digest proteins', 'neutralize all stomach acid by itself', 'digest starch'],
        a: 0, why: 'Bile salts act like detergents; pancreatic lipase does the chemical digestion.' }
    ] },

  { id: 'med1-11', system: 'urinary', title: 'The kidneys', body: r`
Each kidney contains about a million **nephrons**.

[[fig:nephron]]

Three steps:

1. **Filtration**: blood pressure pushes plasma through the glomerulus into Bowman's capsule: about **180 L of filtrate a day** (≈ 125 mL/min, the glomerular filtration rate). Cells and large proteins stay in the blood.
2. **Reabsorption**: more than 99 % of the water comes back. The proximal tubule takes back all the glucose and amino acids and about two thirds of the salt and water.
3. **Secretion**: some substances (H⁺, K⁺, drugs) are actively added to the tubule.

The **loop of Henle** builds a salt gradient in the medulla; **ADH** (antidiuretic hormone) inserts water channels in the collecting duct, so the kidney can make concentrated urine when water is scarce. The result: about 1.5 L of urine a day.

Kidneys also regulate blood pressure (renin), red blood cell production (erythropoietin), vitamin D activation and acid–base balance.

**Key idea:** filter everything, take back what you need.`,
    qs: [
      { q: 'How much filtrate do the kidneys produce per day?', c: ['about 180 L', 'about 1.5 L', 'about 18 L', 'about 1800 L'],
        a: 0, why: 'About 125 mL/min; only around 1 % ends up as urine.' },
      { q: 'Which hormone increases water reabsorption in the collecting duct?', c: ['ADH (antidiuretic hormone)', 'insulin', 'adrenaline', 'thyroxine'],
        a: 0, why: 'ADH (vasopressin) adds aquaporin channels. Alcohol inhibits its release, hence more urine.' },
      { q: 'Glucose is normally absent from urine because…', c: ['it is fully reabsorbed in the proximal tubule', 'it is not filtered by the glomerulus', 'the bladder absorbs it', 'it is secreted back into the blood by the collecting duct'],
        a: 0, why: 'It is filtered, then reabsorbed by transporters. When blood glucose exceeds their capacity, as in uncontrolled diabetes, glucose appears in urine.' }
    ] },

  { id: 'med1-12', system: 'nervous', title: 'Neurons and the nerve impulse', body: r`
The nervous system has a **central** part (brain and spinal cord) and a **peripheral** part (nerves). Its basic unit is the **neuron**.

[[fig:neuron]]

At rest, the inside of a neuron is at about **−70 mV**, maintained by the Na⁺/K⁺ pump and K⁺ leak channels.

[[fig:ap]]

If a stimulus brings the membrane to **threshold** (about −55 mV), voltage-gated **Na⁺ channels** open, Na⁺ rushes in, and the potential flips to about +30 mV. Then Na⁺ channels close and **K⁺ channels** open: K⁺ leaves and the membrane repolarizes, briefly overshooting.

The action potential is **all-or-none**: a stronger stimulus does not make a bigger spike, but more frequent spikes. A refractory period makes the signal travel one way.

**Myelin** insulates the axon so the impulse jumps from node to node (saltatory conduction), reaching about 100 m/s. In multiple sclerosis, the immune system damages myelin and conduction falters.

At the **synapse**, the electrical signal becomes chemical: neurotransmitters (acetylcholine, glutamate, GABA, dopamine…) cross a tiny gap.

**Key idea:** information is coded in the frequency of identical spikes.`,
    qs: [
      { q: 'The rising phase of the action potential is caused by…', c: ['Na⁺ flowing into the neuron', 'K⁺ flowing into the neuron', 'K⁺ flowing out of the neuron', 'Ca²⁺ leaving the neuron'],
        a: 0, why: 'Voltage-gated Na⁺ channels open at threshold; K⁺ outflow then repolarizes.' },
      { q: 'Myelin mainly…', c: ['speeds up conduction by making the impulse jump between nodes', 'generates the action potential', 'stores neurotransmitters', 'feeds the neuron with glucose'],
        a: 0, why: 'Saltatory conduction: only the nodes of Ranvier need to fire.' },
      { q: '"All-or-none" means that…', c: ['above threshold, the spike always has the same amplitude', 'every stimulus triggers a spike', 'all neurons fire together', 'a stronger stimulus gives a taller spike'],
        a: 0, why: 'Intensity is coded by spike frequency, not spike size.' }
    ] }
  ]
});

/* Atlas: c = category, s = body system, n = name, d = description, l = related lesson */
const A = (c, s, n, d, l) => ({ c, s, n, d, l });
LEARN.addAtlas([
  /* ---- bones ---- */
  A('bone', 'skeletal', 'Skull (cranium)', 'Protects the brain; 8 cranial bones joined by immovable sutures, plus 14 facial bones.', 'med1-03'),
  A('bone', 'skeletal', 'Mandible', 'The lower jaw, the only movable bone of the skull.', 'med1-03'),
  A('bone', 'skeletal', 'Vertebral column', '7 cervical, 12 thoracic and 5 lumbar vertebrae, then the sacrum and coccyx. Protects the spinal cord.', 'med1-03'),
  A('bone', 'skeletal', 'Ribs', '12 pairs: 7 "true" (direct to the sternum), 3 "false", 2 "floating". Protect heart and lungs, move in breathing.', 'med1-03'),
  A('bone', 'skeletal', 'Sternum', 'Flat breastbone in the middle of the chest; contains red marrow.', 'med1-03'),
  A('bone', 'skeletal', 'Clavicle', 'Collarbone, a strut between sternum and scapula; one of the most often fractured bones.', 'med1-03'),
  A('bone', 'skeletal', 'Scapula', 'Shoulder blade; its socket (glenoid) receives the humerus.', 'med1-03'),
  A('bone', 'skeletal', 'Humerus', 'Upper arm bone, from shoulder to elbow.', 'med1-03'),
  A('bone', 'skeletal', 'Radius and ulna', 'Forearm bones. The radius (thumb side) rotates around the ulna to turn the palm.', 'med1-03'),
  A('bone', 'skeletal', 'Hand bones', '8 carpals (wrist), 5 metacarpals (palm), 14 phalanges (fingers): 27 bones.', 'med1-03'),
  A('bone', 'skeletal', 'Pelvis', 'Two hip bones (each fused from ilium, ischium and pubis) plus sacrum. Carries the weight of the trunk to the legs.', 'med1-03'),
  A('bone', 'skeletal', 'Femur', 'Thigh bone, the longest and strongest bone of the body.', 'med1-03'),
  A('bone', 'skeletal', 'Patella', 'Kneecap, the largest sesamoid bone (embedded in a tendon); improves the leverage of the quadriceps.', 'med1-03'),
  A('bone', 'skeletal', 'Tibia and fibula', 'Lower leg bones. The tibia (shin) carries the weight; the thin fibula mostly anchors muscles.', 'med1-03'),
  A('bone', 'skeletal', 'Foot bones', '7 tarsals (including talus and calcaneus, the heel), 5 metatarsals, 14 phalanges.', 'med1-03'),
  A('bone', 'skeletal', 'Stapes', 'The smallest bone (about 3 mm), in the middle ear; transmits sound vibrations to the inner ear.', 'med1-03'),
  /* ---- muscles ---- */
  A('muscle', 'muscular', 'Diaphragm', 'Dome-shaped sheet under the lungs; contracts at each inspiration.', 'med1-06'),
  A('muscle', 'cardiovascular', 'Myocardium', 'Cardiac muscle of the heart wall: striated, involuntary, never tires in normal conditions.', 'med1-05'),
  A('muscle', 'muscular', 'Sternocleidomastoid', 'Neck muscle from sternum and clavicle to behind the ear; turns and flexes the head.', 'med1-06'),
  A('muscle', 'muscular', 'Masseter', 'Jaw muscle that closes the mouth; very strong for its size.', 'med1-06'),
  A('muscle', 'muscular', 'Trapezius', 'Large diamond-shaped back muscle; moves and stabilizes the shoulder blades.', 'med1-06'),
  A('muscle', 'muscular', 'Deltoid', 'Caps the shoulder; raises the arm sideways (abduction).', 'med1-06'),
  A('muscle', 'muscular', 'Pectoralis major', 'Chest muscle; brings the arm forward and across the body.', 'med1-06'),
  A('muscle', 'muscular', 'Latissimus dorsi', 'Broad back muscle; pulls the arm down and back (climbing, rowing).', 'med1-06'),
  A('muscle', 'muscular', 'Biceps brachii', 'Front of the upper arm; flexes the elbow and turns the palm up (supination).', 'med1-06'),
  A('muscle', 'muscular', 'Triceps brachii', 'Back of the upper arm; extends the elbow. Antagonist of the biceps.', 'med1-06'),
  A('muscle', 'muscular', 'Rectus abdominis', 'The "six-pack"; flexes the trunk and supports the abdomen.', 'med1-06'),
  A('muscle', 'muscular', 'Gluteus maximus', 'Buttock muscle, the largest in the body; extends the hip.', 'med1-06'),
  A('muscle', 'muscular', 'Quadriceps femoris', 'Four heads at the front of the thigh; extends the knee.', 'med1-06'),
  A('muscle', 'muscular', 'Hamstrings', 'Back of the thigh; flex the knee and extend the hip.', 'med1-06'),
  A('muscle', 'muscular', 'Gastrocnemius', 'Calf muscle; points the foot (plantar flexion) through the Achilles tendon.', 'med1-06'),
  A('muscle', 'muscular', 'Tibialis anterior', 'Front of the shin; lifts the foot (dorsiflexion).', 'med1-06'),
  /* ---- organs ---- */
  A('organ', 'nervous', 'Brain', 'About 1.4 kg and 86 billion neurons; uses about 20 % of the body’s energy at rest.', 'med1-12'),
  A('organ', 'nervous', 'Spinal cord', 'Runs inside the vertebral column; carries signals between brain and body and handles reflexes.', 'med1-12'),
  A('organ', 'cardiovascular', 'Heart', 'Four-chambered muscular pump, about 300 g; pumps about 5 L/min at rest.', 'med1-07'),
  A('organ', 'respiratory', 'Lungs', 'Right lung 3 lobes, left 2; hundreds of millions of alveoli for gas exchange.', 'med1-09'),
  A('organ', 'digestive', 'Stomach', 'Stores and churns food; acid and pepsin start protein digestion.', 'med1-10'),
  A('organ', 'digestive', 'Small intestine', 'Duodenum, jejunum, ileum; most digestion and nearly all nutrient absorption.', 'med1-10'),
  A('organ', 'digestive', 'Large intestine', 'Colon and rectum; absorbs water and salts, hosts the gut microbiota.', 'med1-10'),
  A('organ', 'digestive', 'Liver', 'Largest internal organ: makes bile and plasma proteins, stores glycogen, detoxifies, regulates metabolism.', 'med1-10'),
  A('organ', 'digestive', 'Gallbladder', 'Stores and concentrates bile, releases it after fatty meals.', 'med1-10'),
  A('organ', 'digestive', 'Pancreas', 'Exocrine: digestive enzymes and bicarbonate. Endocrine: insulin and glucagon from the islets.', 'med1-10'),
  A('organ', 'urinary', 'Kidneys', 'About a million nephrons each; filter blood, balance water, salts and acidity, make urine.', 'med1-11'),
  A('organ', 'urinary', 'Bladder', 'Muscular reservoir for urine.', 'med1-11'),
  A('organ', 'immune', 'Spleen', 'Filters the blood, removes old red cells, hosts immune cells.', null),
  A('organ', 'endocrine', 'Thyroid', 'Butterfly-shaped gland in the neck; its hormones (T3, T4) set the metabolic rate.', null),
  A('organ', 'integumentary', 'Skin', 'The largest organ (about 2 m²): barrier, temperature control, sensation, vitamin D synthesis.', null),
  /* ---- mechanisms ---- */
  A('mechanism', 'cell', 'Cellular respiration', 'Mitochondria oxidize nutrients with O₂ to make ATP, releasing CO₂ and water.', 'med1-02'),
  A('mechanism', 'cell', 'Protein synthesis', 'DNA is transcribed into messenger RNA in the nucleus, then translated into protein by ribosomes.', 'med1-02'),
  A('mechanism', 'skeletal', 'Bone remodelling', 'Osteoclasts resorb old bone, osteoblasts lay down new bone; about 10 % of the skeleton is renewed each year.', 'med1-04'),
  A('mechanism', 'skeletal', 'Haematopoiesis', 'Production of all blood cells from stem cells in red bone marrow.', 'med1-03'),
  A('mechanism', 'muscular', 'Sliding filament contraction', 'Ca²⁺ uncovers actin sites, myosin heads pull actin filaments inward using ATP.', 'med1-05'),
  A('mechanism', 'muscular', 'Neuromuscular transmission', 'Motor neuron releases acetylcholine, which triggers an action potential in the muscle fibre.', 'med1-05'),
  A('mechanism', 'cardiovascular', 'Cardiac conduction', 'SA node → atria → AV node (delay) → bundle of His → Purkinje fibres → ventricles.', 'med1-08'),
  A('mechanism', 'cardiovascular', 'Cardiac cycle', 'Systole (ventricles contract and eject) then diastole (relax and fill); valves keep flow one-way.', 'med1-08'),
  A('mechanism', 'cardiovascular', 'Baroreceptor reflex', 'Pressure sensors in the carotid arteries and aorta adjust heart rate and vessel tone within seconds.', null),
  A('mechanism', 'respiratory', 'Breathing mechanics', 'The diaphragm contracts, thoracic volume rises, pressure drops and air flows in; expiration is passive at rest.', 'med1-09'),
  A('mechanism', 'respiratory', 'Gas exchange', 'O₂ and CO₂ diffuse across the alveolar wall down their partial-pressure gradients.', 'med1-09'),
  A('mechanism', 'respiratory', 'Oxygen transport', 'About 98 % of blood O₂ is bound to haemoglobin, each carrying up to four O₂ molecules.', 'med1-09'),
  A('mechanism', 'digestive', 'Peristalsis', 'Waves of smooth muscle contraction push food along the gut.', 'med1-10'),
  A('mechanism', 'digestive', 'Fat digestion', 'Bile emulsifies fats into droplets; pancreatic lipase splits them into fatty acids and glycerol.', 'med1-10'),
  A('mechanism', 'endocrine', 'Blood glucose regulation', 'Insulin lowers blood glucose (cells take it up, liver stores glycogen); glucagon raises it.', 'med1-10'),
  A('mechanism', 'urinary', 'Glomerular filtration', 'Blood pressure pushes plasma into Bowman’s capsule: about 180 L/day.', 'med1-11'),
  A('mechanism', 'urinary', 'Urine concentration', 'The loop of Henle builds a salt gradient; ADH lets water leave the collecting duct along it.', 'med1-11'),
  A('mechanism', 'nervous', 'Action potential', 'At threshold, Na⁺ rushes in (depolarization), then K⁺ flows out (repolarization). All-or-none.', 'med1-12'),
  A('mechanism', 'nervous', 'Synaptic transmission', 'An action potential releases neurotransmitters that cross the synaptic cleft and act on receptors.', 'med1-12'),
  /* ---- diseases ---- */
  A('disease', 'skeletal', 'Osteoporosis', 'Bone resorption outpaces formation: bones become porous and fracture easily (wrist, hip, vertebrae). Common after menopause.', 'med1-04'),
  A('disease', 'skeletal', 'Osteoarthritis', 'Wear of articular cartilage in synovial joints (knee, hip, hands): pain and stiffness, worsening with age.', 'med1-04'),
  A('disease', 'muscular', 'Muscular dystrophy (Duchenne)', 'Genetic lack of dystrophin, a protein that protects muscle fibres; progressive weakness from childhood.', 'med1-05'),
  A('disease', 'cardiovascular', 'Atherosclerosis', 'Fatty plaques build up in artery walls and narrow them; the root cause of most heart attacks and many strokes.', 'med1-07'),
  A('disease', 'cardiovascular', 'Myocardial infarction', 'Heart attack: a coronary artery is blocked (usually a clot on a plaque) and part of the heart muscle dies.', 'med1-07'),
  A('disease', 'cardiovascular', 'Hypertension', 'Blood pressure persistently high (thresholds of about 130–140 / 80–90 mmHg depending on guidelines). Often silent; damages vessels, heart, brain and kidneys.', 'med1-08'),
  A('disease', 'cardiovascular', 'Heart failure', 'The heart can no longer pump enough for the body’s needs: breathlessness, fatigue, swollen legs.', 'med1-08'),
  A('disease', 'cardiovascular', 'Anaemia', 'Too little haemoglobin to carry oxygen, often from iron deficiency: tiredness, pallor, breathlessness.', 'med1-09'),
  A('disease', 'respiratory', 'Asthma', 'Chronic inflammation of the airways with reversible narrowing: wheezing, cough, breathlessness.', 'med1-09'),
  A('disease', 'respiratory', 'COPD', 'Chronic obstructive pulmonary disease, mostly from smoking: airways and alveoli are damaged and airflow is permanently reduced.', 'med1-09'),
  A('disease', 'respiratory', 'Pneumonia', 'Infection filling alveoli with fluid and inflammatory cells, impairing gas exchange.', 'med1-09'),
  A('disease', 'digestive', 'Peptic ulcer', 'Sore in the stomach or duodenum lining, most often caused by the bacterium H. pylori or by anti-inflammatory drugs.', 'med1-10'),
  A('disease', 'digestive', 'Cirrhosis', 'Long-term liver damage (alcohol, viral hepatitis, fatty liver) replaced by scar tissue; the liver gradually fails.', 'med1-10'),
  A('disease', 'endocrine', 'Type 1 diabetes', 'The immune system destroys the insulin-producing cells of the pancreas; insulin must be given.', 'med1-10'),
  A('disease', 'endocrine', 'Type 2 diabetes', 'The body responds poorly to insulin and makes too little of it; linked to genetics, weight and inactivity.', 'med1-10'),
  A('disease', 'urinary', 'Chronic kidney disease', 'Progressive loss of nephrons, most often from diabetes or hypertension; filtration rate falls over years.', 'med1-11'),
  A('disease', 'urinary', 'Kidney stones', 'Mineral crystals (often calcium oxalate) form in the urinary tract; very painful when they move.', 'med1-11'),
  A('disease', 'nervous', 'Stroke', 'Part of the brain loses its blood supply (clot or bleeding); neurons die within minutes. A medical emergency.', 'med1-12'),
  A('disease', 'nervous', 'Multiple sclerosis', 'Autoimmune damage to myelin in the brain and spinal cord; nerve conduction slows or fails.', 'med1-12'),
  A('disease', 'nervous', 'Parkinson’s disease', 'Loss of dopamine-producing neurons in the substantia nigra (midbrain): tremor, stiffness, slow movements.', 'med1-12')
]);
})();
