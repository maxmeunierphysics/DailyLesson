/* Médecine — module 1 en français : schémas, leçons, questions et atlas.
   Chargé avant figs-medicine-1.js (qui lit LEARN.figFR pour dessiner les schémas en français). */
'use strict';
(() => {
const r = String.raw;

/* ---------- libellés et légendes des schémas ---------- */
LEARN.figFR = {
  'Anatomical position (facing forward, palms forward) and the three reference planes.': 'Position anatomique (face à l’observateur, paumes vers l’avant) et les trois plans de référence.',
  'sagittal: left | right': 'sagittal : gauche | droite', 'transverse:': 'transversal :', 'upper | lower': 'haut | bas',
  'frontal (coronal):': 'frontal (coronal) :', 'front | back': 'avant | arrière', 'front view': 'vue de face', 'side view': 'vue de profil',
  'A typical animal cell and its main organelles (schematic, not to scale).': 'Une cellule animale typique et ses principaux organites (schéma, sans échelle).',
  'nucleus': 'noyau', 'nucleolus': 'nucléole', 'rough ER': 'RE rugueux', 'mitochondrion': 'mitochondrie', 'Golgi apparatus': 'appareil de Golgi',
  'lysosome': 'lysosome', 'plasma membrane': 'membrane plasmique', 'dots: ribosomes': 'points : ribosomes',
  'The adult skeleton (simplified front view). Axial skeleton: skull, vertebral column, ribs, sternum. Appendicular: limbs and their girdles.': 'Le squelette adulte (vue de face simplifiée). Squelette axial : crâne, colonne vertébrale, côtes, sternum. Appendiculaire : membres et ceintures.',
  'skull (cranium)': 'crâne', 'mandible': 'mandibule', 'clavicle': 'clavicule', 'humerus': 'humérus', 'radius & ulna': 'radius et ulna',
  'hand bones': 'os de la main', 'sternum': 'sternum', 'ribs (12 pairs)': 'côtes (12 paires)', 'vertebral column': 'colonne vertébrale',
  'pelvis': 'bassin', 'femur': 'fémur', 'patella': 'patella (rotule)', 'tibia & fibula': 'tibia et fibula',
  'Section of a long bone (here a femur). Length growth happens at the growth plates until they close after puberty.': 'Coupe d’un os long (ici un fémur). La croissance en longueur se fait aux cartilages de croissance, jusqu’à leur fermeture après la puberté.',
  'articular cartilage': 'cartilage articulaire', 'epiphysis: spongy bone,\nred marrow': 'épiphyse : os spongieux,\nmoelle rouge',
  'growth plate': 'cartilage de croissance', 'diaphysis: compact bone': 'diaphyse : os compact',
  'medullary cavity:\nyellow marrow (fat)': 'cavité médullaire :\nmoelle jaune (graisse)', 'periosteum': 'périoste',
  'A sarcomere, the contractile unit of striated muscle. Contraction slides thin (actin) filaments past thick (myosin) ones: the I band and H zone shrink, the A band keeps its length.': 'Un sarcomère, l’unité contractile du muscle strié. La contraction fait glisser les filaments fins (actine) le long des épais (myosine) : la bande I et la zone H rétrécissent, la bande A garde sa longueur.',
  'Z line': 'strie Z', 'M line': 'ligne M', 'A band (myosin length)': 'bande A (longueur de la myosine)', 'I band': 'bande I', 'H zone': 'zone H',
  'relaxed': 'relâché', 'contracted': 'contracté', 'blue: actin (thin)': 'bleu : actine (fin)', 'red: myosin (thick)': 'rouge : myosine (épais)',
  'Some major skeletal muscles (front view, simplified). Muscles only pull, so they work in antagonist pairs.': 'Quelques grands muscles squelettiques (vue de face simplifiée). Un muscle ne peut que tirer : ils travaillent par paires antagonistes.',
  'sternocleidomastoid': 'sterno-cléido-mastoïdien', 'deltoid': 'deltoïde', 'biceps brachii': 'biceps brachial', 'pectoralis major': 'grand pectoral',
  'rectus abdominis': 'grand droit', 'quadriceps femoris': 'quadriceps', 'tibialis anterior': 'tibial antérieur',
  'The heart in four chambers (as if facing the patient: their right side is on your left). Blue: deoxygenated blood; red: oxygenated. Black bars: the four valves (tricuspid and mitral between atria and ventricles; pulmonary and aortic at the exits).': 'Le cœur et ses quatre cavités (vu de face : la droite du patient est à votre gauche). Bleu : sang pauvre en oxygène ; rouge : sang oxygéné. Traits noirs : les quatre valves (tricuspide et mitrale entre oreillettes et ventricules ; pulmonaire et aortique aux sorties).',
  'right atrium': 'oreillette\ndroite', 'left atrium': 'oreillette\ngauche', 'right\nventricle': 'ventricule\ndroit', 'left\nventricle': 'ventricule\ngauche',
  'tricuspid': 'tricuspide', 'mitral': 'mitrale', 'venae cavae\n(from body)': 'veines caves\n(du corps)', 'pulmonary veins\n(from lungs)': 'veines pulmonaires\n(des poumons)',
  'pulmonary artery → lungs': 'artère pulmonaire → poumons', 'aorta → body': 'aorte → corps', 'thick wall of the left ventricle': 'paroi épaisse du ventricule gauche',
  'Double circulation: the right heart pumps blood through the lungs, the left heart pumps it through the body.': 'Double circulation : le cœur droit envoie le sang dans les poumons, le cœur gauche dans tout le corps.',
  'lungs: blood takes up O₂': 'poumons : le sang capte l’O₂', 'body: tissues use O₂': 'corps : les tissus utilisent l’O₂',
  'RA': 'OD', 'RV': 'VD', 'LA': 'OG', 'LV': 'VG', 'pulmonary\nartery': 'artère\npulmonaire', 'pulmonary\nveins': 'veines\npulmonaires', 'venae\ncavae': 'veines\ncaves', 'aorta': 'aorte',
  'One heartbeat on an electrocardiogram (lead II): P = atrial depolarization, QRS = ventricular depolarization, T = ventricular repolarization.': 'Un battement sur un électrocardiogramme (dérivation II) : P = dépolarisation des oreillettes, QRS = dépolarisation des ventricules, T = repolarisation des ventricules.',
  'The airways branch about 23 times, from the trachea to hundreds of millions of alveoli, where O₂ and CO₂ cross a barrier under a micrometre thick.': 'Les voies aériennes se ramifient environ 23 fois, de la trachée à des centaines de millions d’alvéoles, où l’O₂ et le CO₂ traversent une barrière de moins d’un micromètre.',
  'trachea': 'trachée', 'bronchi': 'bronches', 'right lung:': 'poumon droit :', '3 lobes': '3 lobes', 'left lung:': 'poumon gauche :', '2 lobes': '2 lobes',
  'diaphragm': 'diaphragme', 'one alveolus': 'une alvéole', 'capillary': 'capillaire',
  'The digestive tract (mouth to anus) and its accessory organs: liver, gallbladder and pancreas.': 'Le tube digestif (de la bouche à l’anus) et ses glandes annexes : foie, vésicule biliaire et pancréas.',
  'oesophagus': 'œsophage', 'liver': 'foie', 'gallbladder': 'vésicule biliaire', 'stomach': 'estomac', 'pancreas': 'pancréas',
  'small intestine': 'intestin grêle', 'large intestine': 'gros intestin', 'rectum': 'rectum',
  'A nephron, the filtering unit of the kidney (about a million per kidney). It filters plasma, then takes back what the body needs.': 'Un néphron, l’unité de filtration du rein (environ un million par rein). Il filtre le plasma, puis récupère ce dont le corps a besoin.',
  'afferent / efferent arterioles': 'artérioles afférente / efférente',
  'glomerulus in\nBowman’s capsule:\nfiltration (~180 L/day)': 'glomérule dans la\ncapsule de Bowman :\nfiltration (~180 L/jour)',
  'proximal tubule: reabsorbs glucose,\namino acids, ~2/3 of water and Na⁺': 'tube proximal : réabsorbe le glucose,\nles acides aminés, ~2/3 de l’eau et du Na⁺',
  'loop of\nHenle:\nbuilds the salt\ngradient': 'anse de\nHenle :\ncrée le\ngradient de sel', 'distal tubule': 'tube distal',
  'collecting\nduct: ADH\nadds water\nchannels': 'tube\ncollecteur :\nl’ADH ajoute\ndes canaux\nà eau', '→ urine': '→ urine',
  'A motor neuron. Signals enter through the dendrites and leave along the axon; myelin lets the signal jump from node to node.': 'Un neurone moteur. Le signal entre par les dendrites et repart le long de l’axone ; la myéline le fait sauter de nœud en nœud.',
  'dendrites': 'dendrites', 'cell body': 'corps cellulaire', 'myelin sheath': 'gaine de myéline', 'node of Ranvier': 'nœud de Ranvier', 'axon terminals': 'terminaisons', 'axon': 'axone',
  'An action potential: voltage-gated Na⁺ channels open (depolarization), then K⁺ channels (repolarization). About 1–2 ms in total.': 'Un potentiel d’action : les canaux Na⁺ voltage-dépendants s’ouvrent (dépolarisation), puis les canaux K⁺ (repolarisation). Environ 1 à 2 ms au total.',
  'resting potential': 'potentiel de repos', 'threshold': 'seuil', 'peak': 'pic', 'Na⁺ in': 'entrée de Na⁺', 'K⁺ out': 'sortie de K⁺',
  'hyperpolarization': 'hyperpolarisation', 'time (ms)': 'temps (ms)'
};

/* ---------- sujet, catégories, systèmes ---------- */
LEARN.addTr('fr', {
  subjects: { medicine: { name: 'Médecine', note: 'Pour apprendre uniquement, ce n’est pas un avis médical.', modules: {
    1: 'Le corps humain : les bases', 2: 'Biologie cellulaire, génétique et histologie', 3: 'Anatomie de l’appareil locomoteur', 4: 'Physiologie cardiovasculaire',
    5: 'Physiologie respiratoire', 6: 'Physiologie rénale et équilibre acido-basique', 7: 'Digestion et métabolisme', 8: 'Neurosciences', 9: 'Endocrinologie',
    10: 'Immunologie', 11: 'Pharmacologie', 12: 'Pathologie', 13: 'Raisonnement clinique' }, levels: { 'Year 1': '1re année', 'Year 1–2': '1re–2e année', 'Year 2': '2e année', 'Year 2–3': '2e–3e année', 'Year 3': '3e année', 'Year 3–4': '3e–4e année', 'Year 4': '4e année', 'Year 5–6': '5e–6e année' } } },
  cats: { bone: 'Os', muscle: 'Muscles', organ: 'Organes', mechanism: 'Mécanismes', disease: 'Maladies' },
  systems: { body: 'Corps entier', cell: 'Cellule', skeletal: 'Squelettique', muscular: 'Musculaire', cardiovascular: 'Cardiovasculaire', respiratory: 'Respiratoire',
    digestive: 'Digestif', urinary: 'Urinaire', nervous: 'Nerveux', endocrine: 'Endocrinien', immune: 'Immunitaire', integumentary: 'Peau' },

  /* ---------- leçons (même ordre de questions et de réponses que l’anglais) ---------- */
  lessons: {
  'med1-01': { title: 'Comment le corps est organisé', body: r`
Le corps est construit par niveaux : **cellules** → **tissus** → **organes** → **systèmes** (squelettique, musculaire, cardiovasculaire, respiratoire, digestif, urinaire, nerveux, endocrinien, immunitaire, tégumentaire, reproducteur).

Il n’existe que **quatre tissus fondamentaux** : épithélial (revêtements et glandes), conjonctif (os, sang, graisse, tendons), musculaire et nerveux.

L’anatomie décrit tout à partir de la **position anatomique** : debout, face à l’observateur, paumes vers l’avant. « Gauche » et « droite » sont toujours ceux du **patient**.

[[fig:planes]]

Les termes de direction vont par paires : **antérieur/postérieur** (avant/arrière), **supérieur/inférieur** (au-dessus/au-dessous), **médial/latéral** (vers la ligne médiane / en s’en éloignant), **proximal/distal** (plus près / plus loin de l’attache d’un membre).

**À retenir :** un vocabulaire précis évite toute ambiguïté : « le poignet est distal par rapport au coude ».`,
    qs: [
      { q: 'Les quatre tissus fondamentaux sont…', c: ['épithélial, conjonctif, musculaire, nerveux', 'os, sang, peau, muscle', 'épithélial, osseux, sanguin, nerveux', 'peau, graisse, muscle, cartilage'], why: 'L’os, le sang et la graisse sont des tissus conjonctifs ; la peau est un organe fait de plusieurs tissus.' },
      { q: 'Par rapport au coude, le poignet est…', c: ['distal', 'proximal', 'médial', 'supérieur'], why: 'Il est plus éloigné de l’endroit où le bras s’attache au tronc.' },
      { q: 'Un plan transversal sépare le corps en…', c: ['parties haute et basse', 'parties gauche et droite', 'parties avant et arrière', 'parties interne et externe'], why: 'Sagittal : gauche/droite. Frontal (coronal) : avant/arrière. Transversal : haut/bas, comme une coupe de scanner.' }
    ] },

  'med1-02': { title: 'La cellule', body: r`
Le corps adulte compte environ 30 à 40 000 milliards de cellules, d’environ 200 types. Elles partagent un plan commun :

[[fig:cell]]

- **Membrane plasmique** : une bicouche de phospholipides qui contrôle ce qui entre et sort.
- **Noyau** : contient l’ADN ; les gènes y sont transcrits en ARN.
- **Ribosomes** : fabriquent les protéines d’après l’ARN ; sur le **réticulum endoplasmique rugueux**, ils produisent les protéines destinées à l’export ou aux membranes.
- **Appareil de Golgi** : modifie, trie et expédie les protéines.
- **Mitochondries** : produisent l’essentiel de l’ATP par respiration aérobie (elles ont leur propre petit ADN, transmis par la mère).
- **Lysosomes** : digèrent les composants usés et les débris.

La spécialisation modifie ce plan : les globules rouges matures perdent leur noyau et leurs organites pour faire place à l’hémoglobine.

**À retenir :** ADN → ARN → protéine, grâce à l’ATP des mitochondries.`,
    qs: [
      { q: 'L’essentiel de l’ATP d’une cellule est produit par…', c: ['les mitochondries', 'le noyau', 'les ribosomes', 'l’appareil de Golgi'], why: 'La respiration aérobie (cycle de Krebs et chaîne respiratoire) a lieu dans les mitochondries.' },
      { q: 'Les protéines sont assemblées par…', c: ['les ribosomes', 'les lysosomes', 'les mitochondries', 'la membrane plasmique'], why: 'Les ribosomes traduisent l’ARN messager en chaînes d’acides aminés.' },
      { q: 'Quelle cellule humaine n’a plus de noyau une fois mature ?', c: ['le globule rouge', 'le neurone', 'la fibre musculaire', 'la cellule du foie'], why: 'Il expulse son noyau en mûrissant, ce qui laisse plus de place à l’hémoglobine ; il vit environ 120 jours.' }
    ] },

  'med1-03': { title: 'Le squelette', body: r`
Un squelette adulte compte **206 os** (un nouveau-né en a environ 270 ; beaucoup fusionnent pendant la croissance).

[[fig:skeleton]]

- **Squelette axial** (80 os) : crâne, colonne vertébrale, côtes, sternum. Il protège le cerveau, la moelle épinière, le cœur et les poumons.
- **Squelette appendiculaire** (126 os) : les membres et les ceintures (scapulaire et pelvienne) qui les rattachent au tronc.

La **colonne vertébrale** : 7 vertèbres cervicales, 12 thoraciques et 5 lombaires, puis le sacrum et le coccyx (vertèbres soudées). Les 12 paires de côtes s’articulent avec les vertèbres thoraciques.

Fonctions : soutien, protection, mouvement (les os sont des leviers), **production des cellules sanguines** dans la moelle rouge, réserve de calcium et de phosphate.

Records : le **fémur** est l’os le plus long et le plus solide ; l’**étrier**, dans l’oreille moyenne, le plus petit (environ 3 mm).

**À retenir :** le squelette axial protège, l’appendiculaire permet de bouger.`,
    qs: [
      { q: 'Combien d’os compte un squelette adulte ?', c: ['206', '270', '180', '312'], why: 'Environ 270 à la naissance, 206 après la fusion de plusieurs os.' },
      { q: 'Combien l’être humain a-t-il de vertèbres cervicales (cou) ?', c: ['7', '12', '5', '33'], why: 'Comme presque tous les mammifères, girafe comprise. 12 thoraciques, 5 lombaires.' },
      { q: 'Les cellules sanguines sont produites dans…', c: ['la moelle osseuse rouge', 'la moelle osseuse jaune', 'l’os compact', 'le cartilage articulaire'], why: 'L’hématopoïèse a lieu dans la moelle rouge (chez l’adulte : os plats, vertèbres, extrémités des os longs). La moelle jaune est surtout de la graisse.' }
    ] },

  'med1-04': { title: 'Le tissu osseux et les articulations', body: r`
L’os est un tissu vivant : des fibres de collagène (souplesse) rigidifiées par des cristaux de phosphate de calcium (dureté).

[[fig:longbone]]

Trois types de cellules l’entretiennent : les **ostéoblastes** fabriquent l’os, les **ostéoclastes** le dissolvent, les **ostéocytes** (anciens ostéoblastes emmurés dans la matrice) perçoivent les contraintes mécaniques. Un **remodelage** permanent renouvelle environ 10 % du squelette chaque année et adapte l’os aux forces qu’il subit.

Les os longs grandissent en longueur au niveau des **cartilages de croissance**, qui s’ossifient et se ferment après la puberté.

**Articulations** :

- **fibreuses** : immobiles (sutures du crâne) ;
- **cartilagineuses** : peu mobiles (disques intervertébraux) ;
- **synoviales** : très mobiles, avec une capsule et un liquide lubrifiant : charnière (coude, genou), sphérique (hanche, épaule), pivot (entre les deux premières vertèbres).

**À retenir :** l’os est sans cesse construit et détruit ; l’équilibre entre les deux fait sa solidité.`,
    qs: [
      { q: 'Quelles cellules résorbent (dissolvent) l’os ?', c: ['les ostéoclastes', 'les ostéoblastes', 'les ostéocytes', 'les chondrocytes'], why: 'Ostéo-claste : « qui brise l’os ». L’ostéoporose apparaît quand la résorption dépasse la formation.' },
      { q: 'Un os long grandit en longueur au niveau…', c: ['des cartilages de croissance', 'du périoste', 'de la cavité médullaire', 'du cartilage articulaire'], why: 'Le périoste fait grandir l’os en épaisseur ; la longueur vient du cartilage de croissance, remplacé par de l’os.' },
      { q: 'L’articulation de la hanche est…', c: ['une articulation synoviale sphérique', 'une articulation fibreuse', 'une articulation cartilagineuse', 'une articulation synoviale en charnière'], why: 'La tête du fémur s’emboîte dans l’acétabulum du bassin, ce qui permet des mouvements dans toutes les directions.' }
    ] },

  'med1-05': { title: 'Le tissu musculaire et la contraction', body: r`
Trois sortes de tissu musculaire :

- **squelettique** : strié, volontaire, longues fibres à plusieurs noyaux ;
- **cardiaque** : strié, involontaire, cellules reliées par des disques intercalaires pour battre ensemble ;
- **lisse** : non strié, involontaire, dans la paroi des vaisseaux, du tube digestif, des bronches et de la vessie.

Les stries viennent de la répétition des **sarcomères**.

[[fig:sarcomere]]

**Mécanisme des filaments glissants** : un influx nerveux libère de l’acétylcholine à la jonction neuromusculaire ; la fibre libère du **Ca²⁺** depuis son réticulum sarcoplasmique ; le Ca²⁺ se fixe à la troponine, qui découvre des sites de liaison sur l’actine ; les têtes de myosine s’y accrochent, tirent (coup de rame) et se détachent, en consommant de l’**ATP** à chaque cycle.

Sans ATP, la myosine ne peut plus se détacher : c’est la **rigidité cadavérique**.

**À retenir :** les filaments ne raccourcissent pas, ils glissent.`,
    qs: [
      { q: 'Pendant la contraction, quelle partie du sarcomère garde la même longueur ?', c: ['la bande A', 'la bande I', 'la zone H', 'le sarcomère entier'], why: 'La bande A a la longueur des filaments de myosine, qui ne changent pas.' },
      { q: 'Quel est le rôle du Ca²⁺ dans la contraction ?', c: ['il se fixe à la troponine et découvre les sites de liaison de la myosine sur l’actine', 'il fournit l’énergie du coup de rame', 'il raccourcit les filaments d’actine', 'il transmet le signal à travers la synapse'], why: 'L’énergie vient de l’ATP ; l’acétylcholine transmet le signal à la jonction neuromusculaire.' },
      { q: 'La rigidité cadavérique s’explique par le fait que…', c: ['sans ATP, les têtes de myosine ne peuvent plus se détacher de l’actine', 'le calcium quitte le muscle', 'les filaments d’actine se dégradent', 'les influx nerveux continuent après la mort'], why: 'C’est la fixation de l’ATP qui libère la myosine de l’actine.' }
    ] },

  'med1-06': { title: 'Les principaux muscles squelettiques', body: r`
Plus de 600 muscles squelettiques mettent le squelette en mouvement. Chacun s’attache par des tendons, en général d’une **origine** fixe à une **insertion** mobile.

[[fig:muscles]]

Un muscle ne peut que **tirer** ; les muscles travaillent donc en **paires antagonistes** : le biceps brachial fléchit le coude, le triceps brachial l’étend ; le quadriceps étend le genou, les ischio-jambiers le fléchissent.

Quelques muscles à connaître :

- **diaphragme** : le principal muscle de la respiration ;
- **deltoïde** : écarte le bras sur le côté (abduction) ;
- **grand pectoral** : porte le bras en avant et en travers de la poitrine ;
- **grand fessier** : étend la hanche (se lever, monter) ; le plus volumineux ;
- **gastrocnémien** (mollet) : tend le pied, par le tendon d’Achille ;
- **masséter** : ferme la mâchoire avec une force remarquable.

**À retenir :** chaque mouvement a un muscle qui le fait et un autre qui le défait.`,
    qs: [
      { q: 'L’antagoniste du biceps brachial est…', c: ['le triceps brachial', 'le deltoïde', 'le grand pectoral', 'le brachio-radial'], why: 'Le biceps fléchit le coude, le triceps l’étend.' },
      { q: 'Le quadriceps fémoral sert surtout à…', c: ['étendre le genou', 'fléchir le genou', 'tendre le pied', 'tourner la hanche vers l’intérieur'], why: 'Ses quatre chefs se rejoignent dans le tendon rotulien. Les ischio-jambiers fléchissent le genou.' },
      { q: 'Le principal muscle de la respiration calme est…', c: ['le diaphragme', 'le grand droit de l’abdomen', 'le grand pectoral', 'le trapèze'], why: 'Il se contracte et s’aplatit à chaque inspiration ; l’expiration calme est passive.' }
    ] },

  'med1-07': { title: 'Le cœur', body: r`
Le cœur est une pompe musculaire de la taille d’un poing (environ 300 g), faite de deux pompes côte à côte.

[[fig:heart]]

- Le côté **droit** reçoit le sang pauvre en oxygène venant du corps (veines caves → oreillette droite → ventricule droit) et l’envoie aux poumons par l’**artère pulmonaire**.
- Le côté **gauche** reçoit le sang oxygéné venant des poumons (veines pulmonaires → oreillette gauche → ventricule gauche) et l’envoie dans tout le corps par l’**aorte**. Sa paroi est la plus épaisse.

Quatre **valves** imposent un sens unique : tricuspide et mitrale entre oreillettes et ventricules ; pulmonaire et aortique aux sorties. Leur fermeture produit les bruits du cœur : « toum » (valves auriculo-ventriculaires) puis « ta » (valves pulmonaire et aortique).

Le muscle cardiaque est lui-même nourri par les **artères coronaires** ; l’obstruction de l’une d’elles provoque un infarctus.

**À retenir :** cœur droit → poumons, cœur gauche → corps.`,
    qs: [
      { q: 'Le sang qui sort du ventricule droit va…', c: ['aux poumons, par l’artère pulmonaire', 'dans le corps, par l’aorte', 'directement dans l’oreillette gauche', 'dans les veines caves'], why: 'Le cœur droit assure la circulation pulmonaire.' },
      { q: 'La valve mitrale se trouve entre…', c: ['l’oreillette gauche et le ventricule gauche', 'l’oreillette droite et le ventricule droit', 'le ventricule gauche et l’aorte', 'le ventricule droit et l’artère pulmonaire'], why: 'Son équivalent à droite est la valve tricuspide.' },
      { q: 'Quelle cavité a la paroi la plus épaisse ?', c: ['le ventricule gauche', 'le ventricule droit', 'l’oreillette gauche', 'l’oreillette droite'], why: 'Il doit propulser le sang dans toute la circulation générale, à une pression bien plus élevée que celle dont les poumons ont besoin.' }
    ] },

  'med1-08': { title: 'La circulation et le battement cardiaque', body: r`
Le sang suit une **double circulation** :

[[fig:circulation]]

Les artères emportent le sang **depuis** le cœur, les veines le **ramènent**. L’artère pulmonaire transporte donc du sang pauvre en oxygène, et les veines pulmonaires du sang oxygéné.

**Débit cardiaque** = fréquence cardiaque × volume d’éjection systolique, environ $70\times70$ mL $\approx5$ L/min au repos : tout le volume sanguin chaque minute.

Chaque battement naît dans le **nœud sinusal**, le stimulateur naturel situé dans l’oreillette droite. L’influx se propage aux oreillettes, est retardé au **nœud auriculo-ventriculaire** (pour laisser les ventricules se remplir), puis file le long du faisceau de His et des fibres de Purkinje.

[[fig:ecg]]

Au repos, la pression artérielle normale est d’environ 120/80 mmHg : systolique (ventricules qui se contractent) sur diastolique (ventricules qui se relâchent).

**À retenir :** d’abord l’électricité, puis la contraction ; l’ECG lit l’électricité.`,
    qs: [
      { q: 'Le stimulateur naturel du cœur est…', c: ['le nœud sinusal', 'le nœud auriculo-ventriculaire', 'le faisceau de His', 'la valve mitrale'], why: 'Il se dépolarise spontanément 60 à 100 fois par minute au repos.' },
      { q: 'Sur un ECG, le complexe QRS correspond à…', c: ['la dépolarisation des ventricules', 'la dépolarisation des oreillettes', 'la repolarisation des ventricules', 'la fermeture des valves'], why: 'P = dépolarisation des oreillettes, QRS = dépolarisation des ventricules, T = repolarisation des ventricules.' },
      { q: 'Fréquence cardiaque 60 battements/min, volume d’éjection 80 mL. Débit cardiaque ?', c: ['4,8 L/min', '0,75 L/min', '48 L/min', '1,3 L/min'], why: r`$60\times0{,}08$ L.` }
    ] },

  'med1-09': { title: 'Les poumons et la respiration', body: r`
L’air passe par le nez → le pharynx → le larynx → la **trachée** → les **bronches** → les bronchioles → les **alvéoles**.

[[fig:lungs]]

Les poumons contiennent environ 300 à 500 millions d’alvéoles, soit une surface d’échange d’environ 70 m². L’oxygène et le CO₂ traversent une barrière de moins d’un micromètre par **diffusion**, chacun selon son gradient de pression partielle.

**Inspiration** : le diaphragme se contracte et s’aplatit (aidé par les intercostaux externes), le thorax s’agrandit, sa pression descend sous la pression atmosphérique (loi de Boyle-Mariotte) et l’air entre. **L’expiration** au repos est passive : les poumons se rétractent élastiquement.

L’O₂ voyage surtout fixé à l’**hémoglobine** des globules rouges ; le CO₂ surtout sous forme de bicarbonate.

Le besoin de respirer est déclenché surtout par le **CO₂** (via l’acidité du sang), détecté dans le tronc cérébral, et non par le manque d’O₂.

**À retenir :** la ventilation déplace l’air ; la diffusion fait l’échange.`,
    qs: [
      { q: 'Combien de lobes compte le poumon droit ?', c: ['3', '2', '4', '5'], why: 'Le poumon gauche en a 2, ce qui laisse de la place au cœur (incisure cardiaque).' },
      { q: 'Pendant l’inspiration calme…', c: ['le diaphragme se contracte, la pression thoracique baisse et l’air entre', 'le diaphragme se relâche et pousse l’air vers l’intérieur', 'les poumons se dilatent activement d’eux-mêmes', 'les muscles abdominaux se contractent'], why: 'L’air va toujours des hautes vers les basses pressions ; le diaphragme crée la basse pression.' },
      { q: 'Au repos, le principal stimulus chimique de la respiration est…', c: ['une hausse du CO₂ (et de l’acidité) du sang', 'une baisse de l’O₂ du sang', 'une hausse du glucose sanguin', 'une baisse de la pression artérielle'], why: 'Les chémorécepteurs centraux réagissent au CO₂ via le pH ; le manque d’O₂ ne devient un stimulus fort qu’en altitude ou en cas de maladie.' }
    ] },

  'med1-10': { title: 'L’appareil digestif', body: r`
La digestion découpe les aliments en molécules assez petites pour être absorbées.

[[fig:digestive]]

- **Bouche** : mastication ; l’**amylase** salivaire commence à digérer l’amidon.
- **Œsophage** : fait avancer les aliments par **péristaltisme**, des vagues de contraction des muscles lisses.
- **Estomac** : l’acide chlorhydrique (pH d’environ 1,5 à 3,5) tue les microbes et active la **pepsine**, qui commence la digestion des protéines.
- **Intestin grêle** (duodénum, jéjunum, iléon ; plusieurs mètres de long) : l’essentiel de la digestion et presque toute l’absorption, à travers une immense surface repliée en villosités et microvillosités.
- **Gros intestin** : réabsorbe l’eau et les sels ; abrite le microbiote intestinal.

Organes annexes : le **foie** fabrique la **bile** (et gère le métabolisme, la détoxification, les protéines du plasma, les réserves de glycogène) ; la **vésicule biliaire** stocke et concentre la bile ; le **pancréas** sécrète des enzymes digestives et du bicarbonate dans le duodénum, et l’insuline et le glucagon dans le sang.

La bile ne contient pas d’enzymes : elle **émulsionne** les graisses en gouttelettes que la lipase peut attaquer.

**À retenir :** c’est dans l’intestin grêle que les aliments entrent vraiment dans le corps.`,
    qs: [
      { q: 'L’essentiel de l’absorption des nutriments a lieu dans…', c: ['l’intestin grêle', 'l’estomac', 'le gros intestin', 'l’œsophage'], why: 'Ses villosités et microvillosités lui donnent une énorme surface d’absorption.' },
      { q: 'La bile est produite par ___ et stockée dans ___.', c: ['le foie ; la vésicule biliaire', 'la vésicule biliaire ; le foie', 'le pancréas ; la vésicule biliaire', 'l’estomac ; le duodénum'], why: 'Retirer la vésicule biliaire n’arrête pas la production de bile.' },
      { q: 'Dans la digestion, la bile sert à…', c: ['émulsionner les graisses pour que la lipase puisse les digérer', 'digérer les protéines', 'neutraliser à elle seule toute l’acidité gastrique', 'digérer l’amidon'], why: 'Les sels biliaires agissent comme des détergents ; c’est la lipase pancréatique qui fait la digestion chimique.' }
    ] },

  'med1-11': { title: 'Les reins', body: r`
Chaque rein contient environ un million de **néphrons**.

[[fig:nephron]]

Trois étapes :

1. **Filtration** : la pression sanguine pousse le plasma à travers le glomérule dans la capsule de Bowman : environ **180 L de filtrat par jour** (≈ 125 mL/min, le débit de filtration glomérulaire). Les cellules et les grosses protéines restent dans le sang.
2. **Réabsorption** : plus de 99 % de l’eau est récupérée. Le tube contourné proximal reprend tout le glucose et les acides aminés, et environ deux tiers du sel et de l’eau.
3. **Sécrétion** : certaines substances (H⁺, K⁺, médicaments) sont activement ajoutées dans le tubule.

L’**anse de Henle** crée un gradient de sel dans la médullaire ; l’**ADH** (hormone antidiurétique) insère des canaux à eau dans le tube collecteur, ce qui permet de produire une urine concentrée quand l’eau manque. Résultat : environ 1,5 L d’urine par jour.

Les reins régulent aussi la pression artérielle (rénine), la production des globules rouges (érythropoïétine), l’activation de la vitamine D et l’équilibre acido-basique.

**À retenir :** tout filtrer, puis reprendre ce dont on a besoin.`,
    qs: [
      { q: 'Quelle quantité de filtrat les reins produisent-ils par jour ?', c: ['environ 180 L', 'environ 1,5 L', 'environ 18 L', 'environ 1 800 L'], why: 'Environ 125 mL/min ; seulement 1 % environ finit en urine.' },
      { q: 'Quelle hormone augmente la réabsorption d’eau dans le tube collecteur ?', c: ['l’ADH (hormone antidiurétique)', 'l’insuline', 'l’adrénaline', 'la thyroxine'], why: 'L’ADH (vasopressine) ajoute des aquaporines. L’alcool inhibe sa sécrétion, d’où davantage d’urine.' },
      { q: 'Le glucose est normalement absent de l’urine car…', c: ['il est entièrement réabsorbé dans le tube contourné proximal', 'il n’est pas filtré par le glomérule', 'la vessie l’absorbe', 'le tube collecteur le renvoie dans le sang'], why: 'Il est filtré, puis réabsorbé par des transporteurs. Quand la glycémie dépasse leur capacité, comme dans un diabète non contrôlé, du glucose apparaît dans les urines.' }
    ] },

  'med1-12': { title: 'Les neurones et l’influx nerveux', body: r`
Le système nerveux comprend une partie **centrale** (encéphale et moelle épinière) et une partie **périphérique** (les nerfs). Son unité de base est le **neurone**.

[[fig:neuron]]

Au repos, l’intérieur d’un neurone est à environ **−70 mV**, grâce à la pompe Na⁺/K⁺ et aux canaux de fuite K⁺.

[[fig:ap]]

Si un stimulus amène la membrane au **seuil** (environ −55 mV), des **canaux Na⁺** voltage-dépendants s’ouvrent, le Na⁺ entre en masse et le potentiel bascule à environ +30 mV. Puis les canaux Na⁺ se ferment et des **canaux K⁺** s’ouvrent : le K⁺ sort et la membrane se repolarise, en dépassant brièvement le niveau de repos.

Le potentiel d’action obéit à la loi du **tout ou rien** : un stimulus plus fort ne donne pas un pic plus grand, mais des pics plus fréquents. Une période réfractaire fait voyager le signal dans un seul sens.

La **myéline** isole l’axone pour que l’influx saute d’un nœud à l’autre (conduction saltatoire), jusqu’à environ 100 m/s. Dans la sclérose en plaques, le système immunitaire endommage la myéline et la conduction se dégrade.

À la **synapse**, le signal électrique devient chimique : des neurotransmetteurs (acétylcholine, glutamate, GABA, dopamine…) traversent un espace minuscule.

**À retenir :** l’information est codée par la fréquence de pics identiques.`,
    qs: [
      { q: 'La phase ascendante du potentiel d’action est due…', c: ['à l’entrée de Na⁺ dans le neurone', 'à l’entrée de K⁺ dans le neurone', 'à la sortie de K⁺ du neurone', 'à la sortie de Ca²⁺ du neurone'], why: 'Les canaux Na⁺ voltage-dépendants s’ouvrent au seuil ; la sortie de K⁺ repolarise ensuite.' },
      { q: 'La myéline sert surtout à…', c: ['accélérer la conduction en faisant sauter l’influx d’un nœud à l’autre', 'générer le potentiel d’action', 'stocker les neurotransmetteurs', 'nourrir le neurone en glucose'], why: 'Conduction saltatoire : seuls les nœuds de Ranvier ont besoin de se dépolariser.' },
      { q: '« Tout ou rien » signifie que…', c: ['au-delà du seuil, le pic a toujours la même amplitude', 'tout stimulus déclenche un pic', 'tous les neurones s’activent ensemble', 'un stimulus plus fort donne un pic plus haut'], why: 'L’intensité est codée par la fréquence des pics, pas par leur taille.' }
    ] }
  },

  /* ---------- atlas (clé : nom anglais) ---------- */
  atlas: {
    'Skull (cranium)': ['Crâne', 'Protège le cerveau ; 8 os crâniens unis par des sutures immobiles, plus 14 os de la face.'],
    'Mandible': ['Mandibule', 'La mâchoire inférieure, seul os mobile du crâne.'],
    'Vertebral column': ['Colonne vertébrale', '7 vertèbres cervicales, 12 thoraciques et 5 lombaires, puis le sacrum et le coccyx. Protège la moelle épinière.'],
    'Ribs': ['Côtes', '12 paires : 7 « vraies » (reliées directement au sternum), 3 « fausses », 2 « flottantes ». Protègent cœur et poumons, bougent avec la respiration.'],
    'Sternum': ['Sternum', 'Os plat au milieu de la poitrine ; contient de la moelle rouge.'],
    'Clavicle': ['Clavicule', 'Entretoise entre le sternum et la scapula ; l’un des os les plus souvent fracturés.'],
    'Scapula': ['Scapula (omoplate)', 'Sa cavité glénoïde reçoit la tête de l’humérus.'],
    'Humerus': ['Humérus', 'L’os du bras, de l’épaule au coude.'],
    'Radius and ulna': ['Radius et ulna', 'Les os de l’avant-bras. Le radius (côté pouce) tourne autour de l’ulna pour retourner la paume.'],
    'Hand bones': ['Os de la main', '8 os du carpe (poignet), 5 métacarpiens (paume), 14 phalanges (doigts) : 27 os.'],
    'Pelvis': ['Bassin', 'Deux os coxaux (chacun issu de la fusion de l’ilium, de l’ischium et du pubis) et le sacrum. Transmet le poids du tronc aux jambes.'],
    'Femur': ['Fémur', 'L’os de la cuisse, le plus long et le plus solide du corps.'],
    'Patella': ['Patella (rotule)', 'Le plus grand os sésamoïde (inclus dans un tendon) ; améliore le bras de levier du quadriceps.'],
    'Tibia and fibula': ['Tibia et fibula', 'Les os de la jambe. Le tibia porte le poids ; la fine fibula (péroné) sert surtout d’attache aux muscles.'],
    'Foot bones': ['Os du pied', '7 os du tarse (dont le talus et le calcanéus, le talon), 5 métatarsiens, 14 phalanges.'],
    'Stapes': ['Étrier', 'Le plus petit os (environ 3 mm), dans l’oreille moyenne ; transmet les vibrations sonores à l’oreille interne.'],
    'Diaphragm': ['Diaphragme', 'Coupole musculaire sous les poumons ; se contracte à chaque inspiration.'],
    'Myocardium': ['Myocarde', 'Le muscle cardiaque de la paroi du cœur : strié, involontaire, infatigable en conditions normales.'],
    'Sternocleidomastoid': ['Sterno-cléido-mastoïdien', 'Muscle du cou, du sternum et de la clavicule jusque derrière l’oreille ; tourne et fléchit la tête.'],
    'Masseter': ['Masséter', 'Muscle de la mâchoire qui ferme la bouche ; très puissant pour sa taille.'],
    'Trapezius': ['Trapèze', 'Grand muscle du dos en losange ; bouge et stabilise les omoplates.'],
    'Deltoid': ['Deltoïde', 'Coiffe l’épaule ; lève le bras sur le côté (abduction).'],
    'Pectoralis major': ['Grand pectoral', 'Muscle de la poitrine ; porte le bras en avant et en travers du corps.'],
    'Latissimus dorsi': ['Grand dorsal', 'Large muscle du dos ; tire le bras vers le bas et l’arrière (grimper, ramer).'],
    'Biceps brachii': ['Biceps brachial', 'Face avant du bras ; fléchit le coude et tourne la paume vers le haut (supination).'],
    'Triceps brachii': ['Triceps brachial', 'Face arrière du bras ; étend le coude. Antagoniste du biceps.'],
    'Rectus abdominis': ['Grand droit de l’abdomen', 'Les « abdos » ; fléchit le tronc et soutient l’abdomen.'],
    'Gluteus maximus': ['Grand fessier', 'Muscle de la fesse, le plus volumineux du corps ; étend la hanche.'],
    'Quadriceps femoris': ['Quadriceps fémoral', 'Quatre chefs à l’avant de la cuisse ; étend le genou.'],
    'Hamstrings': ['Ischio-jambiers', 'Arrière de la cuisse ; fléchissent le genou et étendent la hanche.'],
    'Gastrocnemius': ['Gastrocnémien', 'Muscle du mollet ; tend le pied (flexion plantaire) par le tendon d’Achille.'],
    'Tibialis anterior': ['Tibial antérieur', 'Avant de la jambe ; relève le pied (flexion dorsale).'],
    'Brain': ['Encéphale (cerveau)', 'Environ 1,4 kg et 86 milliards de neurones ; consomme environ 20 % de l’énergie du corps au repos.'],
    'Spinal cord': ['Moelle épinière', 'Dans le canal vertébral ; relaie les signaux entre le cerveau et le corps et gère les réflexes.'],
    'Heart': ['Cœur', 'Pompe musculaire à quatre cavités, environ 300 g ; débite environ 5 L/min au repos.'],
    'Lungs': ['Poumons', 'Poumon droit 3 lobes, gauche 2 ; des centaines de millions d’alvéoles pour les échanges gazeux.'],
    'Stomach': ['Estomac', 'Stocke et brasse les aliments ; l’acide et la pepsine commencent la digestion des protéines.'],
    'Small intestine': ['Intestin grêle', 'Duodénum, jéjunum, iléon ; l’essentiel de la digestion et presque toute l’absorption des nutriments.'],
    'Large intestine': ['Gros intestin', 'Côlon et rectum ; absorbe l’eau et les sels, abrite le microbiote intestinal.'],
    'Liver': ['Foie', 'Le plus gros organe interne : fabrique la bile et les protéines du plasma, stocke le glycogène, détoxifie, régule le métabolisme.'],
    'Gallbladder': ['Vésicule biliaire', 'Stocke et concentre la bile, la libère après les repas gras.'],
    'Pancreas': ['Pancréas', 'Exocrine : enzymes digestives et bicarbonate. Endocrine : insuline et glucagon des îlots.'],
    'Kidneys': ['Reins', 'Environ un million de néphrons chacun ; filtrent le sang, équilibrent l’eau, les sels et l’acidité, produisent l’urine.'],
    'Bladder': ['Vessie', 'Réservoir musculaire de l’urine.'],
    'Spleen': ['Rate', 'Filtre le sang, élimine les vieux globules rouges, abrite des cellules immunitaires.'],
    'Thyroid': ['Thyroïde', 'Glande en papillon dans le cou ; ses hormones (T3, T4) règlent le métabolisme.'],
    'Skin': ['Peau', 'Le plus grand organe (environ 2 m²) : barrière, régulation de la température, sensibilité, synthèse de la vitamine D.'],
    'Cellular respiration': ['Respiration cellulaire', 'Les mitochondries oxydent les nutriments avec l’O₂ pour produire de l’ATP, en libérant CO₂ et eau.'],
    'Protein synthesis': ['Synthèse des protéines', 'L’ADN est transcrit en ARN messager dans le noyau, puis traduit en protéine par les ribosomes.'],
    'Bone remodelling': ['Remodelage osseux', 'Les ostéoclastes résorbent l’os ancien, les ostéoblastes déposent de l’os neuf ; environ 10 % du squelette est renouvelé chaque année.'],
    'Haematopoiesis': ['Hématopoïèse', 'Production de toutes les cellules sanguines à partir de cellules souches de la moelle osseuse rouge.'],
    'Sliding filament contraction': ['Contraction par glissement des filaments', 'Le Ca²⁺ découvre les sites de l’actine, les têtes de myosine tirent les filaments d’actine vers le centre grâce à l’ATP.'],
    'Neuromuscular transmission': ['Transmission neuromusculaire', 'Le motoneurone libère de l’acétylcholine, qui déclenche un potentiel d’action dans la fibre musculaire.'],
    'Cardiac conduction': ['Conduction cardiaque', 'Nœud sinusal → oreillettes → nœud auriculo-ventriculaire (retard) → faisceau de His → fibres de Purkinje → ventricules.'],
    'Cardiac cycle': ['Cycle cardiaque', 'Systole (les ventricules se contractent et éjectent) puis diastole (ils se relâchent et se remplissent) ; les valves imposent un sens unique.'],
    'Baroreceptor reflex': ['Baroréflexe', 'Des capteurs de pression dans les carotides et l’aorte ajustent la fréquence cardiaque et le tonus des vaisseaux en quelques secondes.'],
    'Breathing mechanics': ['Mécanique ventilatoire', 'Le diaphragme se contracte, le volume thoracique augmente, la pression baisse et l’air entre ; l’expiration est passive au repos.'],
    'Gas exchange': ['Échanges gazeux', 'L’O₂ et le CO₂ diffusent à travers la paroi alvéolaire selon leurs gradients de pression partielle.'],
    'Oxygen transport': ['Transport de l’oxygène', 'Environ 98 % de l’O₂ du sang est fixé à l’hémoglobine, chacune portant jusqu’à quatre molécules d’O₂.'],
    'Peristalsis': ['Péristaltisme', 'Vagues de contraction des muscles lisses qui font avancer les aliments dans le tube digestif.'],
    'Fat digestion': ['Digestion des graisses', 'La bile émulsionne les graisses en gouttelettes ; la lipase pancréatique les coupe en acides gras et glycérol.'],
    'Blood glucose regulation': ['Régulation de la glycémie', 'L’insuline fait baisser la glycémie (les cellules captent le glucose, le foie le stocke en glycogène) ; le glucagon la fait monter.'],
    'Glomerular filtration': ['Filtration glomérulaire', 'La pression sanguine pousse le plasma dans la capsule de Bowman : environ 180 L par jour.'],
    'Urine concentration': ['Concentration de l’urine', 'L’anse de Henle crée un gradient de sel ; l’ADH laisse l’eau quitter le tube collecteur en suivant ce gradient.'],
    'Action potential': ['Potentiel d’action', 'Au seuil, le Na⁺ entre (dépolarisation), puis le K⁺ sort (repolarisation). Tout ou rien.'],
    'Synaptic transmission': ['Transmission synaptique', 'Un potentiel d’action libère des neurotransmetteurs qui traversent la fente synaptique et agissent sur des récepteurs.'],
    'Osteoporosis': ['Ostéoporose', 'La résorption osseuse dépasse la formation : les os deviennent poreux et se fracturent facilement (poignet, hanche, vertèbres). Fréquente après la ménopause.'],
    'Osteoarthritis': ['Arthrose', 'Usure du cartilage articulaire des articulations synoviales (genou, hanche, mains) : douleur et raideur, qui s’aggravent avec l’âge.'],
    'Muscular dystrophy (Duchenne)': ['Myopathie de Duchenne', 'Absence génétique de dystrophine, une protéine qui protège les fibres musculaires ; faiblesse progressive dès l’enfance.'],
    'Atherosclerosis': ['Athérosclérose', 'Des plaques graisseuses s’accumulent dans la paroi des artères et les rétrécissent ; cause de la plupart des infarctus et de nombreux AVC.'],
    'Myocardial infarction': ['Infarctus du myocarde', 'Crise cardiaque : une artère coronaire est bouchée (le plus souvent par un caillot sur une plaque) et une partie du muscle cardiaque meurt.'],
    'Hypertension': ['Hypertension artérielle', 'Pression artérielle durablement élevée (seuils d’environ 130–140 / 80–90 mmHg selon les recommandations). Souvent silencieuse ; abîme les vaisseaux, le cœur, le cerveau et les reins.'],
    'Heart failure': ['Insuffisance cardiaque', 'Le cœur ne pompe plus assez pour les besoins du corps : essoufflement, fatigue, jambes gonflées.'],
    'Anaemia': ['Anémie', 'Trop peu d’hémoglobine pour transporter l’oxygène, souvent par manque de fer : fatigue, pâleur, essoufflement.'],
    'Asthma': ['Asthme', 'Inflammation chronique des bronches avec rétrécissement réversible : sifflements, toux, essoufflement.'],
    'COPD': ['BPCO', 'Bronchopneumopathie chronique obstructive, surtout due au tabac : bronches et alvéoles abîmées, débit d’air réduit de façon permanente.'],
    'Pneumonia': ['Pneumonie', 'Infection qui remplit les alvéoles de liquide et de cellules inflammatoires, ce qui gêne les échanges gazeux.'],
    'Peptic ulcer': ['Ulcère gastroduodénal', 'Plaie de la muqueuse de l’estomac ou du duodénum, le plus souvent due à la bactérie H. pylori ou aux anti-inflammatoires.'],
    'Cirrhosis': ['Cirrhose', 'Atteinte prolongée du foie (alcool, hépatites virales, foie gras) remplacée par du tissu cicatriciel ; le foie défaille peu à peu.'],
    'Type 1 diabetes': ['Diabète de type 1', 'Le système immunitaire détruit les cellules du pancréas qui produisent l’insuline ; il faut apporter de l’insuline.'],
    'Type 2 diabetes': ['Diabète de type 2', 'Le corps répond mal à l’insuline et en produit trop peu ; lié à la génétique, au poids et à la sédentarité.'],
    'Chronic kidney disease': ['Maladie rénale chronique', 'Perte progressive de néphrons, le plus souvent due au diabète ou à l’hypertension ; le débit de filtration baisse au fil des années.'],
    'Kidney stones': ['Calculs rénaux', 'Des cristaux minéraux (souvent d’oxalate de calcium) se forment dans les voies urinaires ; très douloureux quand ils migrent.'],
    'Stroke': ['Accident vasculaire cérébral (AVC)', 'Une partie du cerveau n’est plus irriguée (caillot ou saignement) ; les neurones meurent en quelques minutes. Urgence médicale.'],
    'Multiple sclerosis': ['Sclérose en plaques', 'Atteinte auto-immune de la myéline dans le cerveau et la moelle épinière ; la conduction nerveuse ralentit ou s’interrompt.'],
    'Parkinson’s disease': ['Maladie de Parkinson', 'Perte des neurones à dopamine de la substance noire (mésencéphale) : tremblements, raideur, lenteur des mouvements.']
  }
});
})();
