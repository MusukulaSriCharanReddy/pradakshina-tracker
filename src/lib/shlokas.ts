/**
 * Sacred verses shown in the app. A new one appears on every visit/refresh,
 * after every counted round (optional), or when tapped.
 *
 * Texts are traditional (public domain). Meanings are short, plain-English renderings.
 */

export interface Shloka {
  id: string;
  /** Deity or theme, shown as a small label */
  deity: string;
  /** Where the verse comes from */
  source: string;
  devanagari: string;
  transliteration: string;
  meaning: string;
}

export const SHLOKAS: Shloka[] = [
  {
    id: "pradakshina",
    deity: "Pradakshina",
    source: "Traditional",
    devanagari: "यानि कानि च पापानि जन्मान्तरकृतानि च ।\nतानि तानि विनश्यन्ति प्रदक्षिण पदे पदे ॥",
    transliteration: "yāni kāni ca pāpāni janmāntara-kṛtāni ca\ntāni tāni vinaśyanti pradakṣiṇa pade pade",
    meaning:
      "Whatever wrongs I have done, even in births gone by, may each one fall away with every step of this pradakshina.",
  },
  {
    id: "vakratunda",
    deity: "Shri Ganesha",
    source: "Traditional",
    devanagari: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    transliteration: "vakratuṇḍa mahākāya sūryakoṭi samaprabha\nnirvighnaṃ kuru me deva sarvakāryeṣu sarvadā",
    meaning:
      "O Lord of the curved trunk and mighty form, radiant as a million suns, keep every obstacle away from all my work, always.",
  },
  {
    id: "gajananam",
    deity: "Shri Ganesha",
    source: "Traditional",
    devanagari:
      "गजाननं भूतगणादिसेवितं कपित्थजम्बूफलसारभक्षणम् ।\nउमासुतं शोकविनाशकारकं नमामि विघ्नेश्वरपादपङ्कजम् ॥",
    transliteration:
      "gajānanaṃ bhūtagaṇādi-sevitaṃ kapittha-jambū-phala-sāra-bhakṣaṇam\numāsutaṃ śoka-vināśa-kārakaṃ namāmi vighneśvara-pāda-paṅkajam",
    meaning:
      "I bow at the lotus feet of the elephant-faced Lord of obstacles, son of Uma, served by all beings, who removes every sorrow.",
  },
  {
    id: "karpura-gauram",
    deity: "Lord Shiva",
    source: "Traditional",
    devanagari:
      "कर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम् ।\nसदा वसन्तं हृदयारविन्दे भवं भवानीसहितं नमामि ॥",
    transliteration:
      "karpūra-gauraṃ karuṇāvatāraṃ saṃsāra-sāraṃ bhujagendra-hāram\nsadā vasantaṃ hṛdayāravinde bhavaṃ bhavānī-sahitaṃ namāmi",
    meaning:
      "Fair as camphor, compassion in form, the essence of all existence, garlanded by the serpent king, I bow to Shiva with Bhavani, who always dwells in the lotus of the heart.",
  },
  {
    id: "mahamrityunjaya",
    deity: "Lord Shiva",
    source: "Ṛgveda 7.59.12",
    devanagari: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥",
    transliteration:
      "oṃ tryambakaṃ yajāmahe sugandhiṃ puṣṭi-vardhanam\nurvārukam iva bandhanān mṛtyor mukṣīya mā'mṛtāt",
    meaning:
      "We worship the three-eyed One, fragrant, who nourishes all. As a ripe fruit slips free from its vine, may we be freed from death, and never from immortality.",
  },
  {
    id: "sarva-mangala",
    deity: "Devi",
    source: "Devī Māhātmyam",
    devanagari: "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ।\nशरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥",
    transliteration: "sarva-maṅgala-māṅgalye śive sarvārtha-sādhike\nśaraṇye tryambake gauri nārāyaṇi namo'stu te",
    meaning:
      "O auspiciousness of all that is auspicious, gracious one who fulfils every aim, refuge of all, three-eyed Gauri, Narayani, salutations to you.",
  },
  {
    id: "ya-devi-shanti",
    deity: "Devi",
    source: "Devī Māhātmyam",
    devanagari: "या देवी सर्वभूतेषु शान्तिरूपेण संस्थिता ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥",
    transliteration: "yā devī sarva-bhūteṣu śānti-rūpeṇa saṃsthitā\nnamas tasyai namas tasyai namas tasyai namo namaḥ",
    meaning: "To the Goddess who dwells in every being as peace: salutations, salutations, salutations, again and again.",
  },
  {
    id: "shantakaram",
    deity: "Lord Vishnu",
    source: "Traditional",
    devanagari:
      "शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं\nविश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम् ।\nलक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यं\nवन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम् ॥",
    transliteration:
      "śāntākāraṃ bhujaga-śayanaṃ padmanābhaṃ sureśaṃ\nviśvādhāraṃ gagana-sadṛśaṃ megha-varṇaṃ śubhāṅgam\nlakṣmī-kāntaṃ kamala-nayanaṃ yogibhir dhyāna-gamyaṃ\nvande viṣṇuṃ bhava-bhaya-haraṃ sarva-lokaika-nātham",
    meaning:
      "I bow to Vishnu: serene, resting on the serpent, lotus at his navel; support of the universe, vast as the sky, dark as a rain cloud; beloved of Lakshmi, lotus-eyed, reached by yogis in meditation; remover of all fear, the one Lord of every world.",
  },
  {
    id: "vasudeva-sutam",
    deity: "Shri Krishna",
    source: "Traditional",
    devanagari: "वसुदेवसुतं देवं कंसचाणूरमर्दनम् ।\nदेवकीपरमानन्दं कृष्णं वन्दे जगद्गुरुम् ॥",
    transliteration: "vasudeva-sutaṃ devaṃ kaṃsa-cāṇūra-mardanam\ndevakī-paramānandaṃ kṛṣṇaṃ vande jagad-gurum",
    meaning:
      "I bow to Krishna, son of Vasudeva, who overcame Kamsa and Chanura, the highest joy of Devaki, teacher of the whole world.",
  },
  {
    id: "gita-9-26",
    deity: "Bhagavad Gītā",
    source: "Bhagavad Gītā 9.26",
    devanagari: "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥",
    transliteration: "patraṃ puṣpaṃ phalaṃ toyaṃ yo me bhaktyā prayacchati\ntad ahaṃ bhakty-upahṛtam aśnāmi prayatātmanaḥ",
    meaning:
      "A leaf, a flower, a fruit or a little water: whoever offers it to Me with devotion and a pure heart, that loving offering I accept.",
  },
  {
    id: "gita-2-47",
    deity: "Bhagavad Gītā",
    source: "Bhagavad Gītā 2.47",
    devanagari: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
    transliteration:
      "karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo 'stv akarmaṇi",
    meaning:
      "Your right is to the action alone, never to its fruits. Do not make the fruits your motive, and do not cling to inaction either.",
  },
  {
    id: "gita-6-5",
    deity: "Bhagavad Gītā",
    source: "Bhagavad Gītā 6.5",
    devanagari: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥",
    transliteration: "uddhared ātmanātmānaṃ nātmānam avasādayet\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ",
    meaning:
      "Lift yourself up by your own self, and never let yourself sink. The self alone is your friend, and the self alone your foe.",
  },
  {
    id: "gita-18-66",
    deity: "Bhagavad Gītā",
    source: "Bhagavad Gītā 18.66",
    devanagari: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वा सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥",
    transliteration:
      "sarva-dharmān parityajya mām ekaṃ śaraṇaṃ vraja\nahaṃ tvā sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ",
    meaning: "Setting aside all else, take refuge in Me alone. I will free you from every wrong. Do not grieve.",
  },
  {
    id: "gita-4-7",
    deity: "Bhagavad Gītā",
    source: "Bhagavad Gītā 4.7",
    devanagari: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥",
    transliteration:
      "yadā yadā hi dharmasya glānir bhavati bhārata\nabhyutthānam adharmasya tadātmānaṃ sṛjāmy aham",
    meaning: "Whenever dharma declines and adharma rises, O Bharata, then I bring Myself forth.",
  },
  {
    id: "manojavam",
    deity: "Shri Hanuman",
    source: "Rāma Rakṣā Stotram",
    devanagari:
      "मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम् ।\nवातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये ॥",
    transliteration:
      "manojavaṃ māruta-tulya-vegaṃ jitendriyaṃ buddhimatāṃ variṣṭham\nvātātmajaṃ vānara-yūtha-mukhyaṃ śrī-rāma-dūtaṃ śaraṇaṃ prapadye",
    meaning:
      "Swift as the mind, fast as the wind, master of the senses, foremost of the wise; son of the Wind, chief of the vanara host, messenger of Shri Rama: in him I take refuge.",
  },
  {
    id: "rama-nama",
    deity: "Shri Rama",
    source: "Viṣṇu Sahasranāma",
    devanagari: "श्री राम राम रामेति रमे रामे मनोरमे ।\nसहस्रनाम तत्तुल्यं रामनाम वरानने ॥",
    transliteration: "śrī rāma rāma rāmeti rame rāme manorame\nsahasranāma tat-tulyaṃ rāma-nāma varānane",
    meaning: "I delight in the lovely name of Rama, Rama, Rama. That one name equals all thousand names.",
  },
  {
    id: "saraswati",
    deity: "Devi Saraswati",
    source: "Traditional",
    devanagari: "सरस्वति नमस्तुभ्यं वरदे कामरूपिणि ।\nविद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा ॥",
    transliteration: "sarasvati namas tubhyaṃ varade kāma-rūpiṇi\nvidyārambhaṃ kariṣyāmi siddhir bhavatu me sadā",
    meaning:
      "Salutations to you, Saraswati, giver of boons. As I begin to learn, may success be with me always.",
  },
  {
    id: "karagre",
    deity: "Morning prayer",
    source: "Traditional",
    devanagari: "कराग्रे वसते लक्ष्मीः करमध्ये सरस्वती ।\nकरमूले तु गोविन्दः प्रभाते करदर्शनम् ॥",
    transliteration: "karāgre vasate lakṣmīḥ kara-madhye sarasvatī\nkara-mūle tu govindaḥ prabhāte kara-darśanam",
    meaning:
      "At the fingertips dwells Lakshmi, in the palm Saraswati, at the base Govinda. So look upon your hands at dawn.",
  },
  {
    id: "navagraha",
    deity: "Navagraha",
    source: "Traditional",
    devanagari: "नमः सूर्याय चन्द्राय मङ्गलाय बुधाय च ।\nगुरुशुक्रशनिभ्यश्च राहवे केतवे नमः ॥",
    transliteration: "namaḥ sūryāya candrāya maṅgalāya budhāya ca\nguru-śukra-śanibhyaś ca rāhave ketave namaḥ",
    meaning:
      "Salutations to the Sun, the Moon, Mars and Mercury; to Jupiter, Venus and Saturn; and to Rahu and Ketu.",
  },
  {
    id: "guru",
    deity: "Guru",
    source: "Guru Gītā",
    devanagari: "गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः ।\nगुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः ॥",
    transliteration: "gurur brahmā gurur viṣṇuḥ gurur devo maheśvaraḥ\nguruḥ sākṣāt para-brahma tasmai śrī-gurave namaḥ",
    meaning:
      "The Guru is Brahma, the Guru is Vishnu, the Guru is Maheshvara. The Guru is the Supreme itself. Salutations to that revered Guru.",
  },
  {
    id: "tvameva",
    deity: "Surrender",
    source: "Traditional",
    devanagari:
      "त्वमेव माता च पिता त्वमेव त्वमेव बन्धुश्च सखा त्वमेव ।\nत्वमेव विद्या द्रविणं त्वमेव त्वमेव सर्वं मम देव देव ॥",
    transliteration:
      "tvam eva mātā ca pitā tvam eva tvam eva bandhuś ca sakhā tvam eva\ntvam eva vidyā draviṇaṃ tvam eva tvam eva sarvaṃ mama deva deva",
    meaning:
      "You alone are my mother and my father, my kin and my friend. You are my knowledge and my wealth. You are my everything, O God of gods.",
  },
  {
    id: "kayena-vacha",
    deity: "Offering",
    source: "Traditional",
    devanagari:
      "कायेन वाचा मनसेन्द्रियैर्वा बुद्ध्यात्मना वा प्रकृतेः स्वभावात् ।\nकरोमि यद्यत्सकलं परस्मै नारायणायेति समर्पयामि ॥",
    transliteration:
      "kāyena vācā manasendriyair vā buddhyātmanā vā prakṛteḥ svabhāvāt\nkaromi yad yat sakalaṃ parasmai nārāyaṇāyeti samarpayāmi",
    meaning:
      "Whatever I do, by body, speech, mind or senses, by intellect or heart, or simply by my nature, I offer it all to Narayana, the Supreme.",
  },
  {
    id: "aparadha",
    deity: "Forgiveness",
    source: "Traditional",
    devanagari: "अपराधसहस्राणि क्रियन्तेऽहर्निशं मया ।\nदासोऽयमिति मां मत्वा क्षमस्व पुरुषोत्तम ॥",
    transliteration: "aparādha-sahasrāṇi kriyante 'har-niśaṃ mayā\ndāso 'yam iti māṃ matvā kṣamasva puruṣottama",
    meaning: "Day and night I make a thousand mistakes. Seeing me as Your own servant, forgive me, O Supreme Lord.",
  },
  {
    id: "asato-ma",
    deity: "Upaniṣad",
    source: "Bṛhadāraṇyaka Upaniṣad 1.3.28",
    devanagari: "असतो मा सद्गमय ।\nतमसो मा ज्योतिर्गमय ।\nमृत्योर्मा अमृतं गमय ॥",
    transliteration: "asato mā sad gamaya\ntamaso mā jyotir gamaya\nmṛtyor mā amṛtaṃ gamaya",
    meaning: "Lead me from the unreal to the real, from darkness to light, from death to immortality.",
  },
  {
    id: "purnamadah",
    deity: "Shanti Mantra",
    source: "Īśa Upaniṣad",
    devanagari: "ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते ।\nपूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥",
    transliteration:
      "oṃ pūrṇam adaḥ pūrṇam idaṃ pūrṇāt pūrṇam udacyate\npūrṇasya pūrṇam ādāya pūrṇam evāvaśiṣyate",
    meaning:
      "That is whole, this is whole; from the whole, the whole arises. Take the whole from the whole, and the whole alone remains.",
  },
  {
    id: "saha-navavatu",
    deity: "Shanti Mantra",
    source: "Taittirīya Upaniṣad",
    devanagari: "ॐ सह नाववतु । सह नौ भुनक्तु ।\nसह वीर्यं करवावहै ।\nतेजस्वि नावधीतमस्तु मा विद्विषावहै ॥",
    transliteration:
      "oṃ saha nāv avatu, saha nau bhunaktu\nsaha vīryaṃ karavāvahai\ntejasvi nāv adhītam astu mā vidviṣāvahai",
    meaning:
      "May we be protected together and nourished together. May we work with strength together. May our learning shine, and may there be no ill will between us.",
  },
  {
    id: "sarve-bhavantu",
    deity: "Shanti Mantra",
    source: "Traditional",
    devanagari: "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥",
    transliteration:
      "sarve bhavantu sukhinaḥ sarve santu nirāmayāḥ\nsarve bhadrāṇi paśyantu mā kaścid duḥkha-bhāg bhavet",
    meaning: "May all be happy, may all be free from illness. May all see only what is good, and may no one suffer.",
  },
  {
    id: "gayatri",
    deity: "Gāyatrī Mantra",
    source: "Ṛgveda 3.62.10",
    devanagari: "ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥",
    transliteration: "oṃ bhūr bhuvaḥ svaḥ\ntat savitur vareṇyaṃ bhargo devasya dhīmahi\ndhiyo yo naḥ pracodayāt",
    meaning: "We meditate on the adorable radiance of the divine Savitr. May it awaken and guide our minds.",
  },
];

/**
 * Picks a random shloka index that differs from the previous one, so every
 * refresh or new round shows a fresh verse. `random` is injectable for tests.
 */
export function pickNextShlokaIndex(
  previousIndex: number | null,
  total: number = SHLOKAS.length,
  random: () => number = Math.random
): number {
  if (total <= 1) return 0;
  const hasPrevious = previousIndex !== null && previousIndex >= 0 && previousIndex < total;
  if (!hasPrevious) return Math.floor(random() * total) % total;
  // Choose among the other (total - 1) verses, then skip over the previous one.
  const offset = 1 + (Math.floor(random() * (total - 1)) % (total - 1));
  return (previousIndex + offset) % total;
}

const STORAGE_KEY_LAST_SHLOKA = "pradakshina_last_shloka_v1";

function readLastShlokaIndex(): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LAST_SHLOKA);
    if (raw === null) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function rememberShlokaIndex(index: number): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY_LAST_SHLOKA, String(index));
  } catch {
    // Storage may be unavailable (private mode); a repeat verse is harmless.
  }
}

/** A fresh verse for this visit: never the same as the one shown last time. */
export function pickShlokaForThisVisit(): number {
  const next = pickNextShlokaIndex(readLastShlokaIndex());
  rememberShlokaIndex(next);
  return next;
}

/** The verse after `current`, remembered so a refresh won't repeat it. */
export function advanceShloka(current: number): number {
  const next = pickNextShlokaIndex(current);
  rememberShlokaIndex(next);
  return next;
}
