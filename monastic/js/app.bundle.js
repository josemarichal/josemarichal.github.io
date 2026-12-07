/**
 * ORTHOPRAXIS - STANDALONE BUNDLED JAVASCRIPT ENGINE
 * Multi-Tradition Orthopraxis, Greco-Roman Askesis & Liberation Theology Companion
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. DATA: TRADITIONS, CATEGORIES, CANONICAL HOURS & DISCIPLINES
  // =========================================================================

  const TRADITIONS = [
    {
      id: "all",
      label: "All Traditions",
      icon: "globe",
      originRegion: "Global",
      coreConcept: "Orthopraxis across World Traditions",
      summary: "Orthopraxis ('right action/practice') prioritizes lived behavioral conformity, sacred habits, embodied rituals, and ethical disciplines over mere cognitive or dogmatic assent."
    },
    {
      id: "greco-roman",
      label: "Greco-Roman Askesis & Care of Self",
      icon: "compass",
      originalScript: "Ἄσκησις (Askesis) • Ἐπιμέλεια Ἑαυτοῦ (Care of Self)",
      coreConcept: "Technologies of the Self & Existential Self-Sculpting",
      scholarRefs: "Pierre Hadot (Philosophy as a Way of Life), Michel Foucault (Care of the Self), Musonius Rufus, Seneca, Epictetus, Marcus Aurelius, Epicurus, Pythagoras, Diogenes the Cynic",
      summary: "In Greco-Roman antiquity, philosophy was not an abstract theoretical doctrine, but an askesis—a comprehensive art of living and system of rigorous spiritual and physical exercises. Through strict dietary regimens, voluntary poverty, daily journaling (hupomnemata), continuous vigilance (prosochê), and cosmic contemplation, philosophers deliberately formed their subjectivity to achieve inner freedom (autarkeia) and resist imperial decadence, consumerist distraction, and social conformity."
    },
    {
      id: "liberation",
      label: "Liberation Theology & Praxis",
      icon: "hand-heart",
      originalScript: "Praxis de Liberación / 민중신학 / Triple Dialogue",
      coreConcept: "The Horizontal Imperative & Primacy of Revolutionary Praxis",
      scholarRefs: "Gustavo Gutiérrez, Leonardo Boff, Jon Sobrino, Aloysius Pieris, Ahn Byung-Mu (Minjung)",
      summary: "Liberation theology asserts the absolute primacy of historical, transformative praxis on behalf of the poor and oppressed over abstract orthodoxy. Theology operates as a secondary, critical reflection on revolutionary action with the 'crucified peoples of history' (Sobrino), while Asian contextual theology conducts a 'triple dialogue' (Pieris) with religions, cultures, and poverty, alongside Korean Minjung theology transforming collective suffering (Han)."
    },
    {
      id: "christian",
      label: "Christian Monasticism",
      icon: "landmark",
      originalScript: "Officium Divinum / Ora et Labora",
      coreConcept: "Sanctified Time, Liturgy & Contemplation",
      scholarRefs: "St. Benedict, Desert Fathers, St. Ignatius of Loyola, Evagrius Ponticus",
      summary: "The monastic way of life sanctifies daily time through the Divine Office, interior silence, manual work, fasting, and contemplative prayer."
    },
    {
      id: "judaism",
      label: "Jewish Halakha",
      icon: "scroll",
      originalScript: "הֲלָכָה (Halakha) & 613 Mitzvot",
      coreConcept: "Revealed Legislation & Groundless Conative Commitment",
      scholarRefs: "Maimonides, Joseph Karo (Shulchan Aruch), Moses Mendelssohn (Jerusalem, 1783), Yeshayahu Leibowitz",
      summary: "In Judaism, Halakha operates as a comprehensive system where the 613 mitzvot constitute the formation of the religious subject. Moses Mendelssohn defined Judaism as 'revealed legislation' directed at action; Yeshayahu Leibowitz emphasized halakhic observance as a 'groundless conative commitment' independent of external emotional pathos or utilitarian ethics."
    },
    {
      id: "islam",
      label: "Islamic Fiqh & Sunnah",
      icon: "moon",
      originalScript: "فقه (Fiqh) & الشريعة (Sharia)",
      coreConcept: "Behavioral Rectitude & Emulated Sunnah",
      scholarRefs: "Imam Abu Hanifa, Imam Malik, Imam al-Ghazali, Wilfred Cantwell Smith",
      summary: "Islam is fundamentally orthopraxic: human life is governed by Sharia and Fiqh. As scholar Wilfred Cantwell Smith noted, Islamic rectitude is defined by rigorous behavioral conformity, fivefold daily prayer (Salah), fasting (Sawm), and embodied purification, where lived practice supersedes abstract theological speculation."
    },
    {
      id: "confucianism",
      label: "Confucian Li & Self-Cultivation",
      icon: "book-marked",
      originalScript: "禮 (Lǐ) & 修身 (Xiūshēn)",
      coreConcept: "Sacred Secularity & Ritual Propriety",
      scholarRefs: "Confucius (Analects), Mencius, Xunzi, Herbert Fingarette ('Confucius: The Secular as Sacred')",
      summary: "As Herbert Fingarette famously argued, Confucianism views 'the secular as sacred.' Li (ritual propriety) transforms ordinary social etiquette, speech, filial respect, and posture into holy instruments for cultivating moral virtue and harmonious community."
    },
    {
      id: "hinduism",
      label: "Hindu Sanātana Dharma & Sadhana",
      icon: "sun",
      originalScript: "सनातन धर्म (Sanātana Dharma) & साधना (Sādhana)",
      coreConcept: "Action-Purification (Chitta Shuddhi) & Karma Yoga",
      scholarRefs: "Bhagavad Gita, Patanjali (Yoga Sutras), Adi Shankara",
      summary: "Sanātana Dharma places massive emphasis on appropriate ritual and moral conduct (Nitya Karma, Sandhyavandanam, Puja, Japa). The disciplined execution of prescribed actions cleanses the mind (Chitta Shuddhi), conflating ritual duty directly with spiritual liberation."
    },
    {
      id: "jainism",
      label: "Jain Kriya & Mahavratas",
      icon: "shield-alert",
      originalScript: "क्रिया (Kriyā) & महाव्रत (Mahāvratas)",
      coreConcept: "Radical Embodied Non-Violence & Daily Equanimity",
      scholarRefs: "Lord Mahavira, Tirthankaras, Acharya Kundakunda (Samayasara)",
      summary: "Jain orthopraxy is rooted in ancient kriya (ascetic practices) and the five Great Vows. The uncompromising practice of Ahimsa (non-harm), Samayika (48-minute equanimity), and Pratikramana (repentance) purges karma directly through somatic discipline."
    },
    {
      id: "buddhism",
      label: "Buddhist Sīla & Zen Samu",
      icon: "circle-dot",
      originalScript: "शील (Sīla) & 作務 (Samu)",
      coreConcept: "Embodied Mindfulness & Action as Enlightenment",
      scholarRefs: "Noble Eightfold Path, Dogen Zenji (Shobogenzo), Thich Nhat Hanh",
      summary: "In Buddhism, Sīla (ethical conduct) provides the non-negotiable foundation for meditation. In Zen tradition, master Dogen taught that daily chores (Samu), bowing, and posture are not preparations for enlightenment, but the very manifestation of enlightenment itself."
    }
  ];

  const CATEGORIES = [
    { id: "all", label: "All Categories", icon: "sparkles", count: 0 },
    { id: "philosophical-audit", label: "Care of Self & Mental Vigilance", icon: "brain", count: 0 },
    { id: "embodied-ascetic", label: "Embodied Asceticism & Bodily Regimens", icon: "activity", count: 0 },
    { id: "ethical-social", label: "Social Justice & Liberation Praxis", icon: "users", count: 0 },
    { id: "foundational-practices", label: "Foundational Rites", icon: "landmark", count: 0 },
    { id: "foundational-disciplines", label: "Core Lifelong Disciplines", icon: "shield", count: 0 },
    { id: "spiritual-practices", label: "Contemplative & Prayer Methods", icon: "flame", count: 0 }
  ];

  const DEFAULT_DISCIPLINES = [
    {
      "id": "musonius-dietary-asceticism",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis",
      "name": "Musonius Rufus's Dietary Asceticism & Bodily Hardening",
      "latinName": "Δίαιτα & Ἄσκησις Σώματος (Musonius Rufus)",
      "category": "embodied-ascetic",
      "categoryLabel": "Embodied Asceticism & Bodily Regimens",
      "durationMin": 30,
      "durationLabel": "Daily Regimen",
      "frequency": "Daily Dietary & Somatic Discipline",
      "icon": "utensils-crossed",
      "shortDesc": "The rigorous physical and nutritional training of Musonius Rufus ('The Roman Socrates'): plain plant nourishment, cold water bathing, rough cloaks, and manual farming to master desire.",
      "longDesc": "Musonius Rufus, the teacher of Epictetus, insisted that philosophy must begin in the stomach and body. In his Discourses on Food, he taught that elaborate feasts, cooked meats, and luxury drinks soften the soul and breed greed and sickness. By eating simple, uncooked plant foods (fruits, raw vegetables, cheeses, whole grains), bathing in cold water, going barefoot, and laboring in agriculture, the philosopher trains the body to serve virtue and resists imperial Roman decadence.",
      "originHistory": "Musonius Rufus (Discourses, Lecture 18A/18B: 'On Food and Clothing', 1st Cent. AD).",
      "url": "https://plato.stanford.edu/entries/stoicism/",
      "tags": [
        "musonius-rufus",
        "dietary-asceticism",
        "bodily-hardening",
        "hadot",
        "care-of-self",
        "stoic"
      ],
      "habitBenefits": [
        "Shatters psychological addiction to processed culinary luxury and sensual gratification",
        "Builds vigorous somatic resilience through exposure to cold, physical labor, and simple foods",
        "Liberates substantial time and income from consumerist dining habits for contemplation and community"
      ],
      "scriptureOrQuote": "Mastery of food is the foundation of all self-control. One should choose inexpensive food that is easy to obtain, suitable for health, and requiring little cooking. — Musonius Rufus",
      "steps": [
        {
          "title": "1. The Examination of Appetite (Gaster)",
          "durationSec": 180,
          "guidance": "Observe your food desires before eating. Eliminate gourmet cravings, seeking only basic nourishment for health and strength."
        },
        {
          "title": "2. The Austere Meal (Simple Unprocessed Food)",
          "durationSec": 900,
          "guidance": "Partake of raw vegetables, whole grains, nuts, olives, and water. Eat with quiet composure without gluttonous haste."
        },
        {
          "title": "3. Somatic Hardening (Cold Exposure & Posture)",
          "durationSec": 360,
          "guidance": "Embrace physical simplicity: a cold rinse, walking barefoot on rough earth, or engaging in vigorous manual labor."
        },
        {
          "title": "4. Affirmation of Bodily Autonomy",
          "durationSec": 180,
          "guidance": "Affirm: 'My body is the instrument of reason and virtue, not a slave to imperial culinary addictions.'"
        }
      ]
    },
    {
      "id": "seneca-voluntary-poverty",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis",
      "name": "Seneca's Voluntary Poverty & Hardship Rehearsal",
      "latinName": "Inurere Paupertatem (Seneca: Letters to Lucilius 18)",
      "category": "embodied-ascetic",
      "categoryLabel": "Embodied Asceticism & Bodily Regimens",
      "durationMin": 1440,
      "durationLabel": "3 – 4 Days Monthly",
      "frequency": "Monthly 3-Day Immersion",
      "icon": "shield-alert",
      "shortDesc": "Setting aside 3 to 4 days every month to dress in rough cloth and eat cheap, stale bread, asking: 'Is this the condition that I feared?'",
      "longDesc": "Seneca instructed his student Lucilius to set aside a few days every month where he would deliberately live on the cheapest crusts of bread, drink only tap water, wear a coarse, worn cloak, and sleep on a hard pallet. By physically inhabiting the worst-case scenario of financial ruin, the philosopher inoculates the mind against constant economic panic and exposes that happiness requires almost nothing external.",
      "originHistory": "Seneca (Moral Letters to Lucilius, Letter 18: 'On Festivals and Fasting', c. 65 AD).",
      "url": "https://plato.stanford.edu/entries/seneca/",
      "tags": [
        "seneca",
        "voluntary-poverty",
        "resilience",
        "hardship-rehearsal",
        "anti-consumerism"
      ],
      "habitBenefits": [
        "Eradicates paralyzing anxiety over economic status, loss of wealth, and career instability",
        "Demonstrates somatic proof that peace of mind does not depend on luxury goods",
        "Deepens profound empathy and solidarity with the impoverished"
      ],
      "scriptureOrQuote": "Set aside a certain number of days, during which you shall be content with the scantiest and cheapest fare, with coarse and rough dress, saying to yourself the while: 'Is this the condition that I feared?' — Seneca, Letter 18.5",
      "steps": [
        {
          "title": "1. Declaring the Voluntary Hardship Days",
          "durationSec": 180,
          "guidance": "Commit to 3 days of living as if impoverished. Wear simple rough clothes and sleep on a firm floor or thin mat."
        },
        {
          "title": "2. The Scantiest Fare",
          "durationSec": 600,
          "guidance": "Eat only basic stale bread, simple broth, and water. Refrain from coffee, gourmet snacks, sweets, or dining out."
        },
        {
          "title": "3. Confronting the Imagined Catastrophe",
          "durationSec": 300,
          "guidance": "Look at your coarse food and simple surroundings, asking aloud: 'Is this the condition that I spent so many nights fearing?'"
        },
        {
          "title": "4. Deepening Gratitude & Fortitude",
          "durationSec": 180,
          "guidance": "Realize with exhilaration that your tranquility and reason remain entirely untouched."
        }
      ]
    },
    {
      "id": "hupomnemata-journaling",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis",
      "name": "Philosophical Journaling for Self-Sculpting (Hupomnēmata)",
      "latinName": "Ὑπομνήματα (Marcus Aurelius & Michel Foucault)",
      "category": "philosophical-audit",
      "categoryLabel": "Care of Self & Mental Vigilance",
      "durationMin": 20,
      "durationLabel": "15 – 30 Minutes Daily",
      "frequency": "Daily Morning & Evening",
      "icon": "book-open",
      "shortDesc": "The ancient discipline of personal notebooks (hupomnēmata) analyzed by Foucault: writing down maxims, deeds, and reflections to digest philosophy into one's very blood (in succum et sanguinem).",
      "longDesc": "In 'The Technologies of the Self,' Michel Foucault analyzed how ancient Greco-Romans used 'hupomnēmata' (personal reflection books). Marcus Aurelius's famous 'Meditations' (originally titled 'To Himself' — Ta Eis Heauton) was not written for publication, but as a spiritual exercise of daily self-dialogue. Writing down philosophical precepts, reframing grievances, and assimilating wisdom makes the truth visceral and builds an impenetrable internal citadel.",
      "originHistory": "Practiced by Hellenistic philosophers; analyzed in Michel Foucault's 'The Care of the Self' (1984).",
      "url": "https://en.wikipedia.org/wiki/Hypomnema",
      "tags": [
        "hupomnemata",
        "marcus-aurelius",
        "foucault",
        "hadot",
        "self-sculpting",
        "journaling"
      ],
      "habitBenefits": [
        "Converts passive intellectual knowledge into active, reflexive mental armor",
        "Exposes hidden rationalizations, vanity, and emotional reactivity on the written page",
        "Sculpts an autonomous, self-governing subjectivity immune to social manipulation"
      ],
      "scriptureOrQuote": "Writing is a technology of the self... It turns the gaze inwards, taking up what has been read or heard, and digesting it into the soul's own substance. — Michel Foucault",
      "steps": [
        {
          "title": "1. Gathering the Ancient Maxims",
          "durationSec": 240,
          "guidance": "Select a core philosophical principle (e.g. dichotomy of control, transience of fame, duty to human community)."
        },
        {
          "title": "2. Writing To Yourself (Self-Dialogue)",
          "durationSec": 600,
          "guidance": "Write in the second person: 'Marcus, remember that the opinions of fools cannot harm your soul...' Address your specific vulnerabilities."
        },
        {
          "title": "3. Dissecting Daily Grievances",
          "durationSec": 300,
          "guidance": "Break down external insults or frustrations into their bare physical elements, stripping them of dramatic cognitive exaggeration."
        },
        {
          "title": "4. Sealing the Precept in the Blood",
          "durationSec": 180,
          "guidance": "Re-read your handwritten words slowly, committing to act upon them throughout the day."
        }
      ]
    },
    {
      "id": "view-from-above-theoria",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis",
      "name": "The View from Above (Cosmic Theōria)",
      "latinName": "Ἡ Ἄνωθεν Θέα (Hadot & Marcus Aurelius)",
      "category": "philosophical-audit",
      "categoryLabel": "Care of Self & Mental Vigilance",
      "durationMin": 15,
      "durationLabel": "10 – 20 Minutes",
      "frequency": "Daily Contemplation",
      "icon": "globe",
      "shortDesc": "Mentally soaring into cosmic heights to look down upon human cities, wars, monuments, and dramas from the perspective of cosmic eternity.",
      "longDesc": "Documented extensively by Pierre Hadot in 'Philosophy as a Way of Life,' the 'View from Above' is an imaginative spiritual exercise practiced by Stoics, Platonists, and Epicureans. The practitioner ascends in consciousness to the stars, observing the tiny globe of Earth with its armies, courtrooms, wealth, and funerals. This radical shift in scale annihilates vanity, pettiness, and provincial hatreds, immersing the mind in cosmic brotherhood (Cosmopolitanism).",
      "originHistory": "Marcus Aurelius (Meditations 7.48, 9.30), Pierre Hadot (Philosophy as a Way of Life).",
      "url": "https://plato.stanford.edu/entries/marcus-aurelius/",
      "tags": [
        "view-from-above",
        "hadot",
        "marcus-aurelius",
        "cosmology",
        "theoria",
        "stoic"
      ],
      "habitBenefits": [
        "Dissolves acute existential panic and catastrophic overthinking in seconds",
        "Shrinks inflated ego-centric drama into proper cosmic proportion",
        "Ignites profound cosmopolitan compassion for the shared fragility of all mortals"
      ],
      "scriptureOrQuote": "Look down from above upon the countless gatherings, the thousands of ceremonies, all kinds of voyagings in calm and storm... See how tiny is the point of earth you occupy! — Marcus Aurelius, Meditations 7.48",
      "suggestedPhrases": [
        {
          "inhale": "Soaring into Cosmic Space",
          "exhale": "Earth is a Single Speck"
        },
        {
          "inhale": "Transcending Petty Grievance",
          "exhale": "Resting in Universal Nature"
        }
      ],
      "steps": [
        {
          "title": "1. Elevation of Consciousness",
          "durationSec": 180,
          "guidance": "Close your eyes. Imagine your viewpoint rising above your room, over your city, over continents, oceans, and into deep space."
        },
        {
          "title": "2. Observing Human Activity from the Stars",
          "durationSec": 360,
          "guidance": "Look down upon traffic, courtrooms, political arguments, and markets. See them as tiny ants scurrying on a small clod of earth."
        },
        {
          "title": "3. Contemplating the Abyss of Time",
          "durationSec": 300,
          "guidance": "Remember the billions of humans who walked the Earth before you, and the billions who will come after. All empires vanish into stardust."
        },
        {
          "title": "4. Returning with Cosmopolitan Serenity",
          "durationSec": 180,
          "guidance": "Descend back into your body carrying this expansive cosmic tranquility into your daily interactions."
        }
      ]
    },
    {
      "id": "epicurean-tetrapharmakos",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis",
      "name": "Epicurean Tetrapharmakos & Simple Garden Diet",
      "latinName": "Τετραφάρμακος & Καταστηματικὴ Ἡδονή (Epicurus)",
      "category": "philosophical-audit",
      "categoryLabel": "Care of Self & Mental Vigilance",
      "durationMin": 20,
      "durationLabel": "15 – 30 Minutes",
      "frequency": "Daily Contemplative Meditation",
      "icon": "trees",
      "shortDesc": "The Epicurean Fourfold Remedy for anxiety combined with a simple diet of water and barley bread to achieve pure freedom from pain (Aponia) and anxiety (Ataraxia).",
      "longDesc": "Far from the vulgar caricature of hedonism, Epicurus founded 'The Garden' as an intentional counter-cultural community that practiced radical dietary austerity (water and barley bread, with a little pot of cheese on feast days). The core mental exercise was the daily repetition of the Tetrapharmakos (The Fourfold Remedy): 1. God is not to be feared; 2. Death is nothing to worry about; 3. What is good is easy to get; 4. What is terrible is easy to endure. This disarms all artificial, consumerist cravings.",
      "originHistory": "Epicurus (Letter to Menoeceus, Principal Doctrines), Philodemus of Gadara (1st Cent. BC).",
      "url": "https://plato.stanford.edu/entries/epicurus/",
      "tags": [
        "epicurus",
        "tetrapharmakos",
        "ataraxia",
        "aponia",
        "garden",
        "simplicity"
      ],
      "habitBenefits": [
        "Extinguishes neurotic fear of death and divine punishment",
        "Demonstrates that natural and necessary pleasures (water, bread, friendship) cost almost nothing",
        "Shields against the frantic rat-race of fame, political ambition, and infinite luxury accumulation"
      ],
      "scriptureOrQuote": "Don't fear God, Don't worry about death; What is good is easy to get, and What is terrible is easy to endure. — The Epicurean Tetrapharmakos",
      "suggestedPhrases": [
        {
          "inhale": "Don't Fear God, Don't Fear Death",
          "exhale": "What is Good is Easy to Get"
        },
        {
          "inhale": "Rest in Aponia (No Pain)",
          "exhale": "Dwell in Ataraxia (Untroubled Soul)"
        }
      ],
      "steps": [
        {
          "title": "1. Remedy 1 & 2: Divine & Mortal Freedom",
          "durationSec": 300,
          "guidance": "Affirm: The gods are in bliss and do not torment us; death is the absence of sensation, so when death is here, we are not."
        },
        {
          "title": "2. Remedy 3: Simplicity of True Good",
          "durationSec": 300,
          "guidance": "Reflect: Natural and necessary desires (water, bread, warm friendship) are easily satisfied. Artificial desires have no boundary."
        },
        {
          "title": "3. Remedy 4: Endurance of Pain",
          "durationSec": 300,
          "guidance": "Affirm: Severe pain is short; chronic pain is mild. Reason can summon pleasant memories of friendship to overpower present bodily ache."
        },
        {
          "title": "4. Communal Friendship in the Garden",
          "durationSec": 180,
          "guidance": "Send loving thoughts to your philosophical companions, celebrating the joy of simple existence."
        }
      ]
    },
    {
      "id": "pythagorean-backward-audit",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis",
      "name": "Pythagorean Backward Memory Audit (Mnēmē & Echemythia)",
      "latinName": "Μνήμη & Ἐχεμυθία (Pythagorean Golden Verses)",
      "category": "philosophical-audit",
      "categoryLabel": "Care of Self & Mental Vigilance",
      "durationMin": 15,
      "durationLabel": "10 – 15 Minutes Nightly",
      "frequency": "Nightly before sleep",
      "icon": "rotate-ccw",
      "shortDesc": "The ancient Pythagorean exercise of reviewing the entire day in reverse order, asking: 'Where did I go wrong? What did I do? What duty was left undone?'",
      "longDesc": "Recorded in the Pythagorean Golden Verses, the disciple was strictly forbidden from falling asleep before mentally replaying the entire day in backwards chronological order—from the last moment before bed back to the first waking breath. This rigorous cognitive training sharpens memory (Mnēmē), catches unconscious automatic behaviors, and guarantees ethical accountability alongside the Pythagorean discipline of five-year silence (Echemythia).",
      "originHistory": "The Golden Verses of Pythagoras (lines 40–44), Iamblichus (Life of Pythagoras).",
      "url": "https://plato.stanford.edu/entries/pythagoras/",
      "tags": [
        "pythagoras",
        "golden-verses",
        "backward-audit",
        "memory",
        "silence",
        "askesis"
      ],
      "habitBenefits": [
        "Drastically improves working memory and vivid episodic recall",
        "Interrupts subconscious cognitive drift and unexamined moral hypocrisy",
        "Cultivates deliberate mindfulness by knowing every action will be audited in reverse tonight"
      ],
      "scriptureOrQuote": "Never let slumber slide upon your eyes ere you have thrice scanned the deeds of the day: Where did I slip? What did I achieve? What duty was left undone? — Pythagorean Golden Verses",
      "steps": [
        {
          "title": "1. Stilling the Mind at Bedtime",
          "durationSec": 60,
          "guidance": "Lie down in stillness. Prohibit sleep from overtaking you until the threefold audit is complete."
        },
        {
          "title": "2. Chronological Reverse Replay",
          "durationSec": 360,
          "guidance": "Replay the day backwards: from laying in bed, to dinner, to afternoon work, to morning waking. Observe every word and deed like a movie in reverse."
        },
        {
          "title": "3. The Three Questions",
          "durationSec": 300,
          "guidance": "At each scene, ask: 1. Where did I transgress? 2. What good did I accomplish? 3. What duty did I neglect?"
        },
        {
          "title": "4. Healing & Clear Resolution",
          "durationSec": 180,
          "guidance": "Grieve where you erred with a firm vow to rectify it tomorrow; rejoice in what was done well and sleep in peace."
        }
      ]
    },
    {
      "id": "proscoche-impression-testing",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis",
      "name": "Stoic Continuous Vigilance (Prosochê & Phantasia Audit)",
      "latinName": "Προσοχή & Δοκιμασία Φαντασιῶν (Epictetus: Discourses)",
      "category": "philosophical-audit",
      "categoryLabel": "Care of Self & Mental Vigilance",
      "durationMin": 15,
      "durationLabel": "Ongoing / 15 Min Practice",
      "frequency": "Continuous Mindful Vigilance",
      "icon": "eye",
      "shortDesc": "Epictetus's spiritual gymnastics: challenging every incoming impression at the gate of the mind: 'You are just an impression; are you within my control or not?'",
      "longDesc": "In the Discourses of Epictetus, 'Prosochê' is the continuous state of acute spiritual attentiveness and vigilance. Just as a night sentry challenges every stranger at the fortress gate, the philosopher stops every sensory impression (phantasia) before giving it assent (synkatathesis), testing whether it concerns things up to us (prohairesis) or things external.",
      "originHistory": "Epictetus (Discourses 3.12: 'On Training', Enchiridion 1.5).",
      "url": "https://plato.stanford.edu/entries/epictetus/",
      "tags": [
        "epictetus",
        "proscoche",
        "phantasia",
        "mindfulness",
        "vigilance",
        "stoic"
      ],
      "habitBenefits": [
        "Prevents sudden bursts of anger, panic, outrage, or addictive craving from hijacking reason",
        "Maintains an uninterrupted state of serene self-possession throughout stressful encounters",
        "Separates objective reality from emotional value-judgments"
      ],
      "scriptureOrQuote": "Practise then from the start to say to every harsh impression: 'You are an impression, and not at all what you seem to be.' Then test it: Is it about things in my power, or things not in my power? — Epictetus, Enchiridion 1.5",
      "steps": [
        {
          "title": "1. Sentry at the Gate of the Soul",
          "durationSec": 180,
          "guidance": "Imagine your consciousness as a fortified gateway. When a disturbing thought or urge approaches, yell: 'Halt!'"
        },
        {
          "title": "2. Stripping the Value Judgment",
          "durationSec": 360,
          "guidance": "Separate the raw event (e.g. spilled coffee, critical email) from your emotional story ('This is terrible!')."
        },
        {
          "title": "3. The Dichotomy of Control Filter",
          "durationSec": 240,
          "guidance": "Ask: Is this outcome in my direct control? If it is not, declare: 'Then it is nothing to me; my integrity is in my control.'"
        },
        {
          "title": "4. Withholding or Granting Assent",
          "durationSec": 120,
          "guidance": "Grant rational assent only to virtue, courage, and truth."
        }
      ]
    },
    {
      "id": "liberation-see-judge-act",
      "tradition": "liberation",
      "traditionLabel": "Liberation Theology",
      "name": "See-Judge-Act (Ver, Juzgar, Actuar)",
      "latinName": "Praxis de Concientización (Gutiérrez / Boff)",
      "category": "ethical-social",
      "categoryLabel": "Social Justice & Liberation Praxis",
      "durationMin": 20,
      "durationLabel": "15 – 30 Minutes",
      "frequency": "Weekly / Community Gatherings (CEBs)",
      "icon": "eye",
      "shortDesc": "The core 3-stage liberation methodology: analyzing socio-economic reality, judging through prophetic scripture, and committing to transformative revolutionary action.",
      "longDesc": "Pioneered by Gustavo Gutiérrez, Leonardo Boff, and base ecclesial communities (CEBs), See-Judge-Act is the premier method of liberation orthopraxis. It begins not with dogmatic abstractions, but with concrete immersion in the social suffering of the poor (See), theological discernment from the perspective of victims (Judge), and concrete collective action to dismantle structural injustice (Act).",
      "originHistory": "Gustavo Gutiérrez (A Theology of Liberation, 1971), Cardinal Cardijn, Base Ecclesial Communities.",
      "url": "https://en.wikipedia.org/wiki/Liberation_theology",
      "tags": [
        "liberation",
        "gutierrez",
        "boff",
        "see-judge-act",
        "praxis",
        "cebs"
      ],
      "habitBenefits": [
        "Shatters ideological complacency and complicity with structural violence",
        "Transforms passive prayer into courageous, transformative socio-political action",
        "Grounds spiritual reflection in the lived reality of marginalized communities"
      ],
      "scriptureOrQuote": "Theology is a critical reflection on historical praxis in the light of the Word of God. First comes praxis; theology is the second act. — Gustavo Gutiérrez",
      "suggestedPhrases": [
        {
          "inhale": "See the Crucified Poor",
          "exhale": "Act for Systemic Liberation"
        },
        {
          "inhale": "Judge with Prophetic Fire",
          "exhale": "Dismantle Structural Oppression"
        }
      ],
      "steps": [
        {
          "title": "1. VER (See the Social Reality)",
          "durationSec": 360,
          "guidance": "Examine a concrete situation of injustice or exploitation in your neighborhood or world. Who is suffering? What economic or political structures cause this pain?"
        },
        {
          "title": "2. JUZGAR (Judge in Light of God's Word)",
          "durationSec": 360,
          "guidance": "Reflect on how God and the Prophets view this oppression. Remember that God takes an irrevocable Preferential Option for the Poor."
        },
        {
          "title": "3. ACTUAR (Act for Transformation)",
          "durationSec": 360,
          "guidance": "Commit to a concrete, courageous action of solidarity, policy advocacy, mutual aid, or systemic resistance."
        },
        {
          "title": "4. EVALUAR & CELEBRAR (Evaluation & Hope)",
          "durationSec": 120,
          "guidance": "Rejoice in the small seeds of the Reign of God and renew your covenant of lifelong solidarity."
        }
      ]
    },
    {
      "id": "sobrino-crucified-accompaniment",
      "tradition": "liberation",
      "traditionLabel": "Liberation Theology",
      "name": "Accompaniment of the Crucified Peoples",
      "latinName": "Solidaritas cum Populis Crucifixis (Jon Sobrino)",
      "category": "ethical-social",
      "categoryLabel": "Social Justice & Liberation Praxis",
      "durationMin": 25,
      "durationLabel": "20 – 40 Minutes Daily",
      "frequency": "Daily Contemplative Action",
      "icon": "heart-handshake",
      "shortDesc": "Jon Sobrino's radical somatic accompaniment of the victims of history, taking them down from the cross through unyielding solidarity.",
      "longDesc": "Jesuit theologian Jon Sobrino, who lived through the Salvadoran martyrdoms, articulated that Christ continues to be crucified in the impoverished and oppressed masses—the 'crucified peoples of history.' Orthopraxis demands that we not only pity them, but somatically stand with them to take them down from their historical crosses, verifying faith through uncompromising compassion and risk.",
      "originHistory": "Jon Sobrino (Jesus the Liberator, Christ the Liberator, 1991).",
      "url": "https://en.wikipedia.org/wiki/Jon_Sobrino",
      "tags": [
        "sobrino",
        "crucified-peoples",
        "solidarity",
        "salvador",
        "victims"
      ],
      "habitBenefits": [
        "Relocates authentic Christology from ivory towers to the frontlines of human suffering",
        "Overcomes bourgeois indifference and sentimentalized spirituality",
        "Instills fierce moral courage in defense of human dignity"
      ],
      "scriptureOrQuote": "The crucified peoples are the historical continuation of Yahweh's Suffering Servant. The question is: What must we do to take them down from the cross? — Jon Sobrino",
      "steps": [
        {
          "title": "Gazing upon the Crucified Peoples",
          "durationSec": 300,
          "guidance": "Call to mind the victims of war, displacement, sweatshops, and racial violence. Recognize the Living Christ suffering in them."
        },
        {
          "title": "Letting the Pain of the Victim Penetrate",
          "durationSec": 420,
          "guidance": "Allow their agony to shatter your comfortable assumptions and inner defenses. Practice primordial compassion."
        },
        {
          "title": "Taking them Down from the Cross",
          "durationSec": 480,
          "guidance": "Identify how you will risk your resources, voice, time, and safety to advocate for and defend their lives."
        },
        {
          "title": "Receiving Salvation from the Poor",
          "durationSec": 300,
          "guidance": "Acknowledge that the marginalized bring redemption to the comfortable through their witness, hope, and resilience."
        }
      ]
    },
    {
      "id": "pieris-triple-dialogue",
      "tradition": "liberation",
      "traditionLabel": "Liberation Theology",
      "name": "The Asian Triple Dialogue & Theology of Harmony",
      "latinName": "Trialogus Asianus (Aloysius Pieris, Sri Lanka)",
      "category": "spiritual-practices",
      "categoryLabel": "Contemplative & Prayer Methods",
      "durationMin": 20,
      "durationLabel": "15 – 30 Minutes",
      "frequency": "Daily / Inter-religious Gatherings",
      "icon": "globe-2",
      "shortDesc": "Aloysius Pieris's Asian public orthopraxis: entering a triple dialogue with the continent's profound religions, immense cultures, and overwhelming poverty.",
      "longDesc": "Sri Lankan Jesuit scholar Aloysius Pieris proposed that Asian theology cannot rely on Western conceptual warfare. Instead, it must be baptized in the 'Jordan of Asian religiousness and Asian poverty.' Through the 'Triple Dialogue'—immersing in inter-religious contemplation, honoring indigenous culture, and standing alongside the destitute—a 'Theology of Harmony' is born, prioritizing subjective dialogical consistency and peaceful coexistence over dogmatic fundamentalism.",
      "originHistory": "Aloysius Pieris, S.J. (An Asian Theology of Liberation, 1988).",
      "url": "https://en.wikipedia.org/wiki/Aloysius_Pieris",
      "tags": [
        "pieris",
        "asia",
        "triple-dialogue",
        "harmony",
        "interfaith",
        "poverty"
      ],
      "habitBenefits": [
        "Overcomes colonialist religious chauvinism and doctrinal arrogance",
        "Discovers the holy presence of God across non-Christian wisdom traditions",
        "Fosters an 'optimism of the heart' and communal harmony amidst cultural tensions"
      ],
      "scriptureOrQuote": "The Asian Church must be baptized in the Jordan of Asian religiousness and in the Jordan of Asian poverty. — Aloysius Pieris",
      "suggestedPhrases": [
        {
          "inhale": "Dialogue with Ancient Faiths",
          "exhale": "Solidarity with Asian Poverty"
        },
        {
          "inhale": "Harmony of the Heart",
          "exhale": "Peace across all Peoples"
        }
      ],
      "steps": [
        {
          "title": "1. Dialogue with Asia's Religions",
          "durationSec": 300,
          "guidance": "Acknowledge the venerable spiritual depth of Buddhism, Hinduism, Islam, Daoism, and indigenous traditions. Breathe in mutual respect."
        },
        {
          "title": "2. Dialogue with Asia's Immense Cultures",
          "durationSec": 300,
          "guidance": "Honor the local customs, filial bonds, artistic traditions, and communal wisdom that preserve human dignity."
        },
        {
          "title": "3. Dialogue with Asia's Overwhelming Poverty",
          "durationSec": 360,
          "guidance": "Stand alongside the peasant farmers, garment workers, and slum dwellers, making common cause for justice."
        },
        {
          "title": "4. Resting in the Theology of Harmony",
          "durationSec": 240,
          "guidance": "Cultivate subjective dialogical consistency, rejecting sectarian hostility and resting in cosmic shalom."
        }
      ]
    },
    {
      "id": "divine-office",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Divine Office",
      "latinName": "Officium Divinum",
      "category": "foundational-practices",
      "categoryLabel": "Foundational Rites",
      "durationMin": 15,
      "durationLabel": "10 – 20 Minutes",
      "frequency": "Daily (Matins, Lauds, Terce, Sext, None, Vespers, Compline)",
      "icon": "book-open-check",
      "shortDesc": "Sing or recite liturgical prayers for different times of day, weeks, and seasons. Also called the Liturgy of the Hours or Daily Prayer.",
      "longDesc": "The Divine Office (Liturgy of the Hours) is the ancient prayer rhythm of the Christian Church. Dating back to the Desert Fathers and codified by St. Benedict in the 6th century, it sanctifies the hours of each day by praying the Psalms, scriptures, canticles, and intercessions at set times.",
      "originHistory": "Codified in the Benedictine Rule (Rule of St. Benedict, c. 516 AD).",
      "url": "https://urbanmonastic.org/practices/divine-office/",
      "tags": [
        "liturgy",
        "psalms",
        "prayer-rhythm",
        "daily-office",
        "scripture"
      ],
      "habitBenefits": [
        "Sanctifies the flow of daily time and interrupts hectic routine",
        "Forms a steady vocabulary of prayer through the Psalms",
        "Cultivates solidarity with the universal Body of Christ"
      ],
      "scriptureOrQuote": "Seven times a day I praise you for your righteous laws. — Psalm 119:164",
      "steps": [
        {
          "title": "Opening Acclamation & Invitatory",
          "durationSec": 120,
          "guidance": "Begin with the versicle: 'O Lord, open my lips, and my mouth shall declare your praise.' Dedicate this hour to God."
        },
        {
          "title": "Psalter & Canticle",
          "durationSec": 360,
          "guidance": "Read or chant the appointed Psalm(s) slowly. Pause at the asterisk (*) to let the words sink into your spirit."
        },
        {
          "title": "Scripture Reading & Silence",
          "durationSec": 240,
          "guidance": "Listen to a short passage from Scripture. Spend 2-3 minutes in silent contemplation."
        },
        {
          "title": "Intercessions & The Lord's Prayer",
          "durationSec": 180,
          "guidance": "Lift up prayers for the church, the world, those who suffer, and your community. Conclude with the Lord's Prayer."
        },
        {
          "title": "Benediction & Closing",
          "durationSec": 60,
          "guidance": "Recite the closing blessing: 'May the peace of God guard our hearts and minds in Christ Jesus.'"
        }
      ]
    },
    {
      "id": "breath-prayer",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Breath Prayer",
      "latinName": "Oratio Respiro",
      "category": "spiritual-practices",
      "categoryLabel": "Contemplative & Prayer Methods",
      "durationMin": 5,
      "durationLabel": "1 – 10 Minutes",
      "frequency": "Multiple times daily",
      "icon": "wind",
      "shortDesc": "A repeated meditative prayer where each breath brings divine truth deeper into lived reality.",
      "longDesc": "Breath prayer is an ancient contemplative practice that synchronizes short, scripture-rooted prayers with the natural rhythm of breathing.",
      "originHistory": "Evolved from the Eastern Christian Hesychast tradition and Desert Fathers.",
      "url": "https://urbanmonastic.org/practices/breath-prayer/",
      "tags": [
        "somatic",
        "hesychasm",
        "breathwork",
        "peace",
        "centering"
      ],
      "habitBenefits": [
        "Instantly lowers acute stress and regulates the autonomic nervous system",
        "Allows continuous prayer while working, walking, or resting",
        "Harmonizes somatic bodily presence with spiritual truth"
      ],
      "scriptureOrQuote": "The Lord God breathed into his nostrils the breath of life... — Genesis 2:7",
      "suggestedPhrases": [
        {
          "inhale": "Lord Jesus Christ, Son of God",
          "exhale": "have mercy on me, a sinner."
        },
        {
          "inhale": "The Lord is my Shepherd,",
          "exhale": "I lack nothing."
        },
        {
          "inhale": "Be still,",
          "exhale": "and know that I am God."
        }
      ],
      "steps": [
        {
          "title": "Centering Posture",
          "durationSec": 30,
          "guidance": "Sit with a straight spine and take three deep natural breaths."
        },
        {
          "title": "Inhalation (Receiving Grace)",
          "durationSec": 120,
          "guidance": "As you inhale (4s), silently pray the first half of your phrase."
        },
        {
          "title": "Exhalation (Surrender)",
          "durationSec": 120,
          "guidance": "As you exhale (4-6s), silently pray the second half, releasing tension."
        },
        {
          "title": "Resting in Rhythm",
          "durationSec": 60,
          "guidance": "Let the prayer flow effortlessly with your heartbeat."
        }
      ]
    },
    {
      "id": "examen",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "The Daily Examen",
      "latinName": "Examination",
      "category": "philosophical-audit",
      "categoryLabel": "Care of Self & Mental Vigilance",
      "durationMin": 15,
      "durationLabel": "5 – 15 Minutes",
      "frequency": "Daily (Midday or Evening)",
      "icon": "compass",
      "shortDesc": "A gracious Spirit-led revealing of how God was recently present in your life.",
      "longDesc": "The Daily Examen is a five-step prayerful reflection developed by St. Ignatius of Loyola to detect God's presence and discern moments of consolation and desolation.",
      "originHistory": "St. Ignatius of Loyola's Spiritual Exercises (1548 AD).",
      "url": "https://urbanmonastic.org/practices/examen/",
      "tags": [
        "discernment",
        "gratitude",
        "ignatian",
        "reflection",
        "awareness"
      ],
      "habitBenefits": [
        "Develops keen spiritual awareness throughout mundane daily routines",
        "Prevents unexamined patterns of anxiety and bitterness from taking root",
        "Closes each day with peace, gratitude, and clear purpose for tomorrow"
      ],
      "scriptureOrQuote": "Test me, Lord, and try me, examine my heart and my mind... — Psalm 26:2",
      "steps": [
        {
          "title": "1. Aware of God's Loving Presence",
          "durationSec": 120,
          "guidance": "Remember that God looks upon you with deep affection."
        },
        {
          "title": "2. Review the Day with Gratitude",
          "durationSec": 180,
          "guidance": "Walk through the past hours and give thanks for small gifts."
        },
        {
          "title": "3. Pay Attention to Emotions",
          "durationSec": 180,
          "guidance": "Where did you feel consolation (peace/love)? Where desolation (drain/fear)?"
        },
        {
          "title": "4. Pray Through One Feature",
          "durationSec": 180,
          "guidance": "Speak to Jesus as a friend about one specific breakthrough or mistake."
        },
        {
          "title": "5. Look Forward to Tomorrow",
          "durationSec": 120,
          "guidance": "Ask for specific grace and wisdom for tomorrow's challenges."
        }
      ]
    },
    {
      "id": "fruit-of-the-spirit",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Fruit of the Spirit",
      "latinName": "Fructus Spiritus",
      "category": "ethical-social",
      "categoryLabel": "Social Justice & Ritual Propriety",
      "durationMin": 15,
      "durationLabel": "10 – 15 Minutes",
      "frequency": "Daily",
      "icon": "tree-deciduous",
      "shortDesc": "Cultivating love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness, and self-control.",
      "longDesc": "The Fruit of the Spirit represents the transformative character of Christ growing within a believer. This practice involves an intentional, reflective, and active cultivation of these nine virtues (Galatians 5:22-23). Rather than relying on mere willpower, the practitioner yields to the Holy Spirit, allowing these virtues to guide their interactions and inner life.",
      "originHistory": "Apostle Paul's letter to the Galatians (Galatians 5:22-23).",
      "url": "https://en.wikipedia.org/wiki/Fruit_of_the_Holy_Spirit",
      "tags": [
        "virtue",
        "character",
        "holy-spirit",
        "sanctification",
        "love",
        "joy",
        "peace"
      ],
      "habitBenefits": [
        "Replaces destructive impulses with life-giving virtues",
        "Transforms interpersonal relationships through forbearance and kindness",
        "Grounds the soul in divine peace and self-control amid chaos"
      ],
      "scriptureOrQuote": "But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control. Against such things there is no law. — Galatians 5:22-23",
      "steps": [
        {
          "title": "Yielding (Love, Joy, Peace)",
          "durationSec": 300,
          "guidance": "Begin by resting in God's love. Ask the Spirit to fill you with a deep joy and a peace that surpasses understanding, setting the tone for the day."
        },
        {
          "title": "Relating (Forbearance, Kindness, Goodness)",
          "durationSec": 300,
          "guidance": "Consider your interactions with others today. Pray for the patience to bear with difficult people, the kindness to serve them, and the goodness to seek their true well-being."
        },
        {
          "title": "Grounding (Faithfulness, Gentleness, Self-Control)",
          "durationSec": 300,
          "guidance": "Commit to remaining faithful to your promises, responding to hostility with gentle grace, and exercising self-control over impulsive desires."
        }
      ]
    },
    {
      "id": "shabbat-observance",
      "tradition": "judaism",
      "traditionLabel": "Jewish Halakha",
      "name": "Shabbat Observance (Kavod & Oneg Shabbat)",
      "latinName": "שַׁבָּת (Shabbat)",
      "category": "foundational-practices",
      "categoryLabel": "Foundational Rites",
      "durationMin": 1440,
      "durationLabel": "25 Hours Weekly (Sunset to Nightfall)",
      "frequency": "Weekly (Friday Sunset to Saturday Havdalah)",
      "icon": "sparkles",
      "shortDesc": "Comprehensive cessation from the 39 categories of creative melakha (work) to enter sacred time (Menuchah).",
      "longDesc": "In Jewish Halakha, Shabbat is the ultimate sanctification of time. As Abraham Joshua Heschel described, it is a 'cathedral in time.' In the halakhic framework celebrated by Moses Mendelssohn and Yeshayahu Leibowitz, Shabbat is not a personal emotional retreat, but a divine legislation: ceasing all 39 melakhot (creative labor), lighting candles, reciting Kiddush, and feasting in holy delight (Oneg).",
      "originHistory": "Codified by Maimonides (Mishneh Torah) and Joseph Karo (Shulchan Aruch).",
      "url": "https://www.sefaria.org/topics/shabbat",
      "tags": [
        "halakha",
        "shabbat",
        "menuchah",
        "mitzvot",
        "sacred-time"
      ],
      "habitBenefits": [
        "Breaks the illusion of human autonomy and constant technological mastery",
        "Restores unhurried family, communal, and contemplative presence",
        "Enforces a total biological and existential boundary against consumerism"
      ],
      "scriptureOrQuote": "Six days you shall labor and do all your work, but the seventh day is a Sabbath to the Lord your God. — Exodus 20:9-10",
      "steps": [
        {
          "title": "Hadlakat Nerot (Lighting Candles)",
          "durationSec": 180,
          "guidance": "Before sunset, light the Shabbat candles, cover your eyes, and recite the blessing ushering in the holy day."
        },
        {
          "title": "Shalom Aleichem & Kiddush",
          "durationSec": 300,
          "guidance": "Welcome the ministering angels and sanctify the day over wine, proclaiming creation and deliverance."
        },
        {
          "title": "Seudat Shabbat (Festive Feast)",
          "durationSec": 1200,
          "guidance": "Partake of challah and festive food without rush, singing traditional hymns of thanksgiving."
        },
        {
          "title": "Havdalah (Separation into the Week)",
          "durationSec": 240,
          "guidance": "At Saturday nightfall, bless the braided candle, fragrant spices, and wine, carrying Shabbat peace into the week."
        }
      ]
    },
    {
      "id": "salah-five-prayers",
      "tradition": "islam",
      "traditionLabel": "Islamic Fiqh & Sunnah",
      "name": "Salah (The Five Daily Liturgical Prayers)",
      "latinName": "صَلَاة (Ṣalāh)",
      "category": "foundational-practices",
      "categoryLabel": "Foundational Rites",
      "durationMin": 15,
      "durationLabel": "10 – 15 Minutes (5x Daily)",
      "frequency": "Fajr, Dhuhr, Asr, Maghrib, Isha",
      "icon": "compass",
      "shortDesc": "The physical, rhythmic submission of body, speech, and spirit facing the Qibla in exact conformity with the Sunnah.",
      "longDesc": "Salah is the second pillar of Islam and the quintessential orthopraxic rite. Codified in Fiqh down to precise postures (Qiyam, Ruku, Sujud) and recitations (Surah Al-Fatiha, Tashahhud), it punctuates the day from dawn to night.",
      "originHistory": "Commanded in the Quran; practiced uniformly across 1,400 years.",
      "url": "https://en.wikipedia.org/wiki/Salah",
      "tags": [
        "fiqh",
        "salah",
        "sujud",
        "submission",
        "prayer-rhythm"
      ],
      "habitBenefits": [
        "Obliterates spiritual procrastination by breaking the workday into 5 sacred intervals",
        "Grounds mental and emotional state through full somatic prostration (Sujud)",
        "Unites the practitioner with a global, synchronized community facing the same axis"
      ],
      "scriptureOrQuote": "Indeed, prayer has been decreed upon the believers at specified times. — Quran 4:103",
      "steps": [
        {
          "title": "Wudu (Ritual Purification)",
          "durationSec": 180,
          "guidance": "Wash hands, mouth, nose, face, arms to elbows, wipe head, and wash feet."
        },
        {
          "title": "Niyyah & Takbirat al-Ihram",
          "durationSec": 60,
          "guidance": "Form pure intention. Raise hands to ears: 'Allahu Akbar'."
        },
        {
          "title": "Qiyam & Al-Fatiha",
          "durationSec": 180,
          "guidance": "Stand in humble stillness with hands folded over chest."
        },
        {
          "title": "Ruku & Sujud (Prostration)",
          "durationSec": 240,
          "guidance": "Bow at waist in awe, then place forehead, nose, and palms on the earth."
        },
        {
          "title": "Taslim (Peace upon World)",
          "durationSec": 60,
          "guidance": "Turn face to right and left, spreading peace."
        }
      ]
    },
    {
      "id": "confucian-li-ritual",
      "tradition": "confucianism",
      "traditionLabel": "Confucian Li & Self-Cultivation",
      "name": "Li (Ritual Propriety & Sacred Etiquette)",
      "latinName": "禮 (Lǐ)",
      "category": "ethical-social",
      "categoryLabel": "Social Justice & Liberation Praxis",
      "durationMin": 15,
      "durationLabel": "Daily Embodied Conduct",
      "frequency": "Continuous relational posture",
      "icon": "book-marked",
      "shortDesc": "Transforming every mundane human interaction (greetings, dining, speech, bows) into sacred rites of profound reverence.",
      "longDesc": "In the Confucian worldview famously analyzed by philosopher Herbert Fingarette in 'Confucius: The Secular as Sacred,' Li is not empty formalism, but the transforming power of human culture.",
      "originHistory": "The Duke of Zhou and Confucius (Analects), codified in Classic of Rites.",
      "url": "https://plato.stanford.edu/entries/confucius/",
      "tags": [
        "li",
        "confucian",
        "fingarette",
        "sacred-secularity",
        "ritual-propriety"
      ],
      "habitBenefits": [
        "Elevates clumsy, cynical, or rude interactions into graceful sacred moments",
        "Cultivates effortless social harmony and mutual human dignity",
        "Disciplines physical posture, tone of voice, and body language"
      ],
      "scriptureOrQuote": "Do not look at what is contrary to ritual; do not speak what is contrary to ritual; do not make a move that is contrary to ritual. — Analects 12.1",
      "steps": [
        {
          "title": "Adjusting Posture & Dignity",
          "durationSec": 120,
          "guidance": "Stand straight, align shoulders, and compose attire."
        },
        {
          "title": "Mindful Speech & Tone",
          "durationSec": 300,
          "guidance": "Ensure words are truthful and benevolent (Ren)."
        },
        {
          "title": "Deferential Regard (Bowing)",
          "durationSec": 180,
          "guidance": "Acknowledge elders, colleagues, guests, and family with undivided attention."
        }
      ]
    },
    {
      "id": "eucharist",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Eucharist",
      "latinName": "Eucharistia",
      "category": "foundational-practices",
      "categoryLabel": "Foundational Liturgy & Rites",
      "durationMin": 5,
      "durationLabel": "5 – 15 Minutes",
      "frequency": "Daily / Weekly / Liturgical Feasts",
      "icon": "wine",
      "shortDesc": "Partake in the sacred rite of Holy Communion that Jesus instituted on the night he was betrayed.",
      "longDesc": "The Eucharist (from the Greek eucharistia, meaning 'thanksgiving') is the heart of Christian worship and monastic devotion. It is the sacrament of real presence, deep thanksgiving, covenant renewal, and union with Christ.",
      "originHistory": "Instituted by Jesus at the Last Supper (Matthew 26, 1 Corinthians 11), practiced as the 'Breaking of Bread' from Acts 2:42 onward.",
      "url": "https://urbanmonastic.org/practices/eucharist/",
      "tags": [
        "sacrament",
        "communion",
        "thanksgiving",
        "worship",
        "covenant"
      ],
      "habitBenefits": [
        "Instills a foundational posture of thanksgiving (eucharistein) across all of life",
        "Re-centers identity on Christ's self-giving love rather than self-striving",
        "Fosters humble reconciliation with fellow believers"
      ],
      "scriptureOrQuote": "He took bread, gave thanks and broke it, and gave it to them... — Luke 22:19",
      "steps": [
        {
          "title": "Self-Examination & Confession",
          "durationSec": 90,
          "guidance": "Acknowledge where you have fallen short. Release grudges and rest in Christ's forgiveness."
        },
        {
          "title": "The Great Thanksgiving",
          "durationSec": 90,
          "guidance": "Recall God's wondrous works of creation and redemption. Lift up your heart in gratitude."
        },
        {
          "title": "Partaking / Spiritual Communion",
          "durationSec": 90,
          "guidance": "Receive the consecrated elements in reverence, or make an act of Spiritual Communion."
        },
        {
          "title": "Post-Communion Sending",
          "durationSec": 60,
          "guidance": "Offer yourself as a living sacrifice to love and serve the world in peace."
        }
      ]
    },
    {
      "id": "fasting",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Fasting",
      "latinName": "Ieiunium",
      "category": "embodied-ascetic",
      "categoryLabel": "Embodied Asceticism & Body Prayer",
      "durationMin": 1440,
      "durationLabel": "1+ Days (or 12-24 Hours)",
      "frequency": "Weekly (Wednesdays/Fridays) or Seasonal (Lent)",
      "icon": "utensils-crossed",
      "shortDesc": "To abstain from all food or certain nourishments for at least a day to feast upon God's presence.",
      "longDesc": "Fasting is voluntary abstinence from food for spiritual purposes. Far from mere self-denial, Christian fasting creates physical space and spiritual hunger, reorienting desires from earthly appetites to the Bread of Life.",
      "originHistory": "Rooted in biblical traditions (Moses, Elijah, Jesus' 40-day wilderness fast) and early church fast days (Didache, c. 100 AD).",
      "url": "https://urbanmonastic.org/practices/fasting/",
      "tags": [
        "asceticism",
        "hunger-for-god",
        "simplicity",
        "discipline",
        "humility"
      ],
      "habitBenefits": [
        "Breaks the tyranny of physical cravings and instant gratification",
        "Sharpens spiritual focus and heightens sensitivity in prayer",
        "Builds solidarity and compassion with the hungry and impoverished"
      ],
      "scriptureOrQuote": "Man shall not live on bread alone, but on every word that comes from the mouth of God. — Matthew 4:4",
      "steps": [
        {
          "title": "Setting the Sacred Intention",
          "durationSec": 180,
          "guidance": "Begin by dedicating this fast to God in secret. Define your fast boundary with grace."
        },
        {
          "title": "Transforming Hunger into Prayer",
          "durationSec": 300,
          "guidance": "Whenever you feel a hunger pang, treat it as a chime reminding you to pray: 'Lord, you are my true food.'"
        },
        {
          "title": "Almsgiving & Mercy Connection",
          "durationSec": 180,
          "guidance": "Dedicate the money and time saved toward serving someone in need or supporting the vulnerable."
        },
        {
          "title": "Breaking the Fast with Gratitude",
          "durationSec": 180,
          "guidance": "End your fast gently with wholesome nourishment, receiving every bite with conscious praise."
        }
      ]
    },
    {
      "id": "prayer",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Prayer",
      "latinName": "Ora",
      "category": "foundational-disciplines",
      "categoryLabel": "Core Lifelong Disciplines",
      "durationMin": 15,
      "durationLabel": "Ongoing / 10-30 Min",
      "frequency": "Daily / Unceasing",
      "icon": "sparkles",
      "shortDesc": "Being purposefully in God's tender and loving presence where thoughts, emotions, and words can move in both directions.",
      "longDesc": "Prayer is the fundamental heartbeat of monastic life and spiritual health. It is an honest, unvarnished dialogue of love, adoration, confession, thanksgiving, and quiet listening.",
      "originHistory": "Universal pillar of Christian monasticism modeled by the prophets, the Psalmists, and Jesus.",
      "url": "https://urbanmonastic.org/practices/prayer/",
      "tags": [
        "communion",
        "dialogue",
        "adoration",
        "intercession",
        "presence"
      ],
      "habitBenefits": [
        "Cultivates ongoing conversational intimacy with the Creator",
        "Transforms anxiety into surrendered trust",
        "Anchors emotional equilibrium in divine fidelity"
      ],
      "scriptureOrQuote": "Pray without ceasing. In everything give thanks... — 1 Thessalonians 5:17-18",
      "steps": [
        {
          "title": "Entering God's Presence (Adoration)",
          "durationSec": 180,
          "guidance": "Acknowledge God's infinite majesty and tender nearness."
        },
        {
          "title": "Honest Vulnerability (Confession)",
          "durationSec": 180,
          "guidance": "Share your unedited thoughts, fears, joys, and struggles."
        },
        {
          "title": "Intercession for Others",
          "durationSec": 180,
          "guidance": "Bring friends, family, leaders, and suffering neighbors before the throne of grace."
        },
        {
          "title": "Quiet Listening",
          "durationSec": 180,
          "guidance": "Be still. Stop talking and allow God's gentle whisper to rest your soul."
        }
      ]
    },
    {
      "id": "work",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Work",
      "latinName": "Labora",
      "category": "foundational-disciplines",
      "categoryLabel": "Core Lifelong Disciplines",
      "durationMin": 60,
      "durationLabel": "Daily Habit",
      "frequency": "Daily (Ora et Labora)",
      "icon": "hammer",
      "shortDesc": "Using our bodies and minds to play our part in sustaining and improving society and creation.",
      "longDesc": "In the monastic vision ('Ora et Labora' — Pray and Work), labor is a sacred participation in God's ongoing creative work. Work done with excellence and devotion becomes an active liturgy.",
      "originHistory": "St. Benedict (Rule of St. Benedict, Ch. 48: 'Idleness is the enemy of the soul').",
      "url": "https://urbanmonastic.org/practices/work/",
      "tags": [
        "ora-et-labora",
        "stewardship",
        "vocation",
        "craftsmanship",
        "service"
      ],
      "habitBenefits": [
        "Infuses daily routine tasks with sacred purpose and mindfulness",
        "Overcomes procrastination and idle distraction through purposeful action",
        "Contributes directly to human flourishing and creation care"
      ],
      "scriptureOrQuote": "Whatever you do, work at it with all your heart, as working for the Lord... — Colossians 3:23",
      "steps": [
        {
          "title": "Sanctifying the Task",
          "durationSec": 60,
          "guidance": "Pray: 'Lord, bless the work of my hands and mind. May this task serve your glory and bless others.'"
        },
        {
          "title": "Focused Diligence",
          "durationSec": 1800,
          "guidance": "Engage your task with single-minded attention, treating each detail as worthy of care."
        },
        {
          "title": "Offering the Fruits",
          "durationSec": 60,
          "guidance": "Yield the results to God without anxious grasping for praise or self-importance."
        }
      ]
    },
    {
      "id": "hospitality",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Hospitality",
      "latinName": "Hospitalitas",
      "category": "ethical-social",
      "categoryLabel": "Social Justice & Ritual Propriety",
      "durationMin": 30,
      "durationLabel": "Lifestyle / Daily Opportunities",
      "frequency": "Daily posture",
      "icon": "door-open",
      "shortDesc": "A spirit, heart, and life that are welcoming and loving for yourself and all that you meet.",
      "longDesc": "Monastic hospitality ('All guests who present themselves are to be welcomed as Christ') is a radical spiritual practice that dismantles our protective boundaries, turning strangers into neighbors.",
      "originHistory": "St. Benedict (Rule, Ch. 53: 'Let all guests be received as Christ').",
      "url": "https://urbanmonastic.org/practices/hospitality/",
      "tags": [
        "welcome",
        "kindness",
        "community",
        "generosity",
        "christ-in-the-stranger"
      ],
      "habitBenefits": [
        "Dismantles self-absorption and opens the soul to empathy",
        "Creates safe, healing environments for lonely and hurting people",
        "Reveals the hidden face of Christ in the vulnerable stranger"
      ],
      "scriptureOrQuote": "Do not forget to show hospitality to strangers... — Hebrews 13:2",
      "steps": [
        {
          "title": "Preparing an Open Room",
          "durationSec": 120,
          "guidance": "Cultivate an inner posture of generosity and unhurried availability."
        },
        {
          "title": "Attentive Presence",
          "durationSec": 300,
          "guidance": "Greet the person before you with genuine warmth and undivided attention."
        },
        {
          "title": "Sharing Comfort",
          "durationSec": 300,
          "guidance": "Provide physical or emotional refreshment—a cup of water, a meal, or a listening ear."
        }
      ]
    },
    {
      "id": "silence",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Silence",
      "latinName": "Silentio",
      "category": "foundational-disciplines",
      "categoryLabel": "Core Lifelong Disciplines",
      "durationMin": 10,
      "durationLabel": "5 – 30 Minutes",
      "frequency": "Daily",
      "icon": "volume-x",
      "shortDesc": "It is in the quiet of silence that we come to know our God, and ourselves.",
      "longDesc": "Silence (Silentium) is the womb of contemplation. Entering exterior and interior silence allows the storm of our inner anxieties to settle until the gentle whisper of God becomes audible.",
      "originHistory": "The Desert Fathers and Mothers of Egypt and Syria (Abba Arsenius: 'Flee, be silent, pray always').",
      "url": "https://urbanmonastic.org/practices/silence/",
      "tags": [
        "stillness",
        "interior-quiet",
        "desert-spirituality",
        "listening",
        "solitude"
      ],
      "habitBenefits": [
        "Calms the nervous system and lowers chronic cognitive overload",
        "Cultivates the ability to respond thoughtfully rather than react impulsively",
        "Allows hidden spiritual insight and self-awareness to surface"
      ],
      "scriptureOrQuote": "Be still, and know that I am God... — Psalm 46:10",
      "steps": [
        {
          "title": "Exterior Stillness",
          "durationSec": 60,
          "guidance": "Silence all digital devices, sit in an upright posture, and close your eyes."
        },
        {
          "title": "Interior Silencing",
          "durationSec": 420,
          "guidance": "Acknowledge arising thoughts gently and let them drift by like clouds."
        },
        {
          "title": "Resting in Sacred Quiet",
          "durationSec": 120,
          "guidance": "Rest without agenda in the loving quiet of God."
        }
      ]
    },
    {
      "id": "meditation",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Meditation",
      "latinName": "Meditatio",
      "category": "foundational-disciplines",
      "categoryLabel": "Core Lifelong Disciplines",
      "durationMin": 15,
      "durationLabel": "10 – 20 Minutes",
      "frequency": "Daily",
      "icon": "brain",
      "shortDesc": "Focusing your body, mind, and spirit onto or towards something in particular.",
      "longDesc": "In the Christian monastic tradition, meditation (meditatio) is the 'ruminatio' (chewing, digesting) of divine truth, scripture passages, or attributes of God.",
      "originHistory": "Hebrew practice of 'hagah' (murmuring on Torah day and night, Psalm 1).",
      "url": "https://urbanmonastic.org/practices/meditation/",
      "tags": [
        "ruminatio",
        "focus",
        "scripture-meditation",
        "wisdom",
        "contemplative"
      ],
      "habitBenefits": [
        "Deepens neural pathways of gratitude, truth, and resilience",
        "Transforms intellectual knowledge into heart-level conviction",
        "Increases daily mental focus and sustained concentration"
      ],
      "scriptureOrQuote": "May the words of my mouth and this meditation of my heart be pleasing in your sight... — Psalm 19:14",
      "steps": [
        {
          "title": "Selecting the Focus Object",
          "durationSec": 60,
          "guidance": "Choose a single short scripture verse or sacred truth."
        },
        {
          "title": "Repetition & Ruminatio",
          "durationSec": 360,
          "guidance": "Repeat the phrase softly, allowing each facet of meaning to sparkle."
        },
        {
          "title": "Heart Application",
          "durationSec": 240,
          "guidance": "Ask: 'How does this truth reshape how I see myself and my challenges today?'"
        }
      ]
    },
    {
      "id": "contemplation",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Contemplation",
      "latinName": "Contemplatio",
      "category": "foundational-disciplines",
      "categoryLabel": "Core Lifelong Disciplines",
      "durationMin": 20,
      "durationLabel": "15 – 30 Minutes",
      "frequency": "Daily / Regular practice",
      "icon": "eye",
      "shortDesc": "Opening yourself to what God may bring to your mind or spirit.",
      "longDesc": "Contemplation is simple, loving rest in God that moves beyond words, concepts, and images. It is a receptive surrender—a gaze of faith fixed on Jesus.",
      "originHistory": "Articulated by St. Gregory the Great, St. John of the Cross, St. Teresa of Ávila, and The Cloud of Unknowing.",
      "url": "https://urbanmonastic.org/practices/contemplation/",
      "tags": [
        "mysticism",
        "infused-prayer",
        "surrender",
        "pure-presence",
        "adoration"
      ],
      "habitBenefits": [
        "Dissolves spiritual ego and performance anxiety in prayer",
        "Deepens profound interior peace independent of circumstances",
        "Cultivates intuitive spiritual discernment and love for others"
      ],
      "scriptureOrQuote": "We all, who with unveiled faces contemplate the Lord's glory, are being transformed... — 2 Corinthians 3:18",
      "steps": [
        {
          "title": "Entering Receptive Silence",
          "durationSec": 120,
          "guidance": "Open your hands on your lap as a sign of radical receptivity."
        },
        {
          "title": "The Loving Gaze",
          "durationSec": 720,
          "guidance": "Look upon God who is looking upon you with infinite delight."
        },
        {
          "title": "Resting in Union",
          "durationSec": 360,
          "guidance": "Dwell in the pure mystery of divine grace."
        }
      ]
    },
    {
      "id": "centering-prayer",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Centering Prayer",
      "latinName": "Oratio Centratum",
      "category": "spiritual-practices",
      "categoryLabel": "Contemplative & Prayer Methods",
      "durationMin": 20,
      "durationLabel": "10 – 20 Minutes",
      "frequency": "1–2 times daily",
      "icon": "target",
      "shortDesc": "A contemplative prayer, focused on the presence of God through a sacred word.",
      "longDesc": "Centering Prayer is a method of silent prayer that prepares us to receive the gift of contemplation by choosing a single sacred word as the symbol of our consent to God's presence.",
      "originHistory": "Trappist monks Thomas Keating, Basil Pennington, and William Meninger, based on The Cloud of Unknowing.",
      "url": "https://urbanmonastic.org/practices/centering-prayer/",
      "tags": [
        "contemplation",
        "consent",
        "silence",
        "surrender",
        "sacred-word"
      ],
      "habitBenefits": [
        "Cultivates the practice of letting go of intrusive thoughts without judgment",
        "Fosters deep inner healing and emotional grounding",
        "Nurtures habitual awareness of God's continuous indwelling presence"
      ],
      "scriptureOrQuote": "When you pray, go into your room, close the door and pray to your Father... — Matthew 6:6",
      "steps": [
        {
          "title": "Choose a Sacred Word",
          "durationSec": 30,
          "guidance": "Select a simple word (e.g. 'Jesus', 'Peace', 'Grace', 'Abba') representing your consent."
        },
        {
          "title": "Sit in Silent Consent",
          "durationSec": 900,
          "guidance": "When thoughts arise, very gently return to your sacred word."
        },
        {
          "title": "Gentle Transition",
          "durationSec": 120,
          "guidance": "Remain in silence with eyes closed for a couple of minutes before concluding."
        }
      ]
    },
    {
      "id": "lectio-divina",
      "tradition": "christian",
      "traditionLabel": "Christian Monasticism",
      "name": "Lectio Divina",
      "latinName": "Lectio Divina (Divine Reading)",
      "category": "spiritual-practices",
      "categoryLabel": "Contemplative & Prayer Methods",
      "durationMin": 20,
      "durationLabel": "5 – 30 Minutes",
      "frequency": "Daily / Regular",
      "icon": "book-heart",
      "shortDesc": "An engaged listening to a passage of scripture over multiple readings.",
      "longDesc": "Lectio Divina ('Divine Reading') is the classic monastic art of reading Holy Scripture for transformation and communion across four movements: Lectio, Meditatio, Oratio, and Contemplatio.",
      "originHistory": "Guigo II the Carthusian (The Ladder of Monks, c. 1150 AD).",
      "url": "https://urbanmonastic.org/practices/lectio-divina/",
      "tags": [
        "scripture",
        "contemplative-reading",
        "monastic-classic",
        "listening",
        "transformation"
      ],
      "habitBenefits": [
        "Breaks the habit of superficial, rushed reading of sacred texts",
        "Cultivates an open heart that hears personal divine guidance in scripture",
        "Integrates intellectual reflection with affective adoration"
      ],
      "scriptureOrQuote": "Your words were found, and I ate them... — Jeremiah 15:16",
      "steps": [
        {
          "title": "1. Lectio (Reading)",
          "durationSec": 180,
          "guidance": "Read slowly out loud; listen for a word or phrase that shimmers."
        },
        {
          "title": "2. Meditatio (Reflecting)",
          "durationSec": 300,
          "guidance": "Ruminate on that phrase: What does this touch in your life right now?"
        },
        {
          "title": "3. Oratio (Responding)",
          "durationSec": 300,
          "guidance": "Speak back to God in authentic prayer based on what the word brought up."
        },
        {
          "title": "4. Contemplatio (Resting)",
          "durationSec": 300,
          "guidance": "Let go of all words and rest quietly in the presence of God."
        }
      ]
    },
    {
      "id": "tefillin-shema",
      "tradition": "judaism",
      "traditionLabel": "Jewish Halakha",
      "name": "Tefillin & Shema Yisrael",
      "latinName": "תְּפִלִּין וּקְרִיאַת שְׁמַע (Tefillin & Shema)",
      "category": "embodied-ascetic",
      "categoryLabel": "Embodied Asceticism & Body Prayer",
      "durationMin": 15,
      "durationLabel": "15 – 25 Minutes Daily",
      "frequency": "Daily Morning (Shacharit)",
      "icon": "target",
      "shortDesc": "Binding the sacred leather boxes to arm and head, unifying deed (hand), intellect (head), and heart in undivided devotion.",
      "longDesc": "Tefillin are black leather boxes containing parchment scrolls of the Torah, bound with leather straps upon the arm (adjacent to the heart) and above the forehead (intellect). Combined with the proclamation of the Shema ('Hear O Israel, the Lord is our God, the Lord is One'), this halakhic duty directly subjugates bodily instincts, thoughts, and physical actions to divine sovereignty.",
      "originHistory": "Deuteronomy 6:8 ('Bind them as a sign on your hand and let them be frontlets between your eyes'), codified in Shulchan Aruch Orach Chayim 25–45.",
      "url": "https://www.sefaria.org/topics/shema",
      "tags": [
        "tefillin",
        "shema",
        "halakha",
        "embodied",
        "sovereignty"
      ],
      "habitBenefits": [
        "Subjugates intellectual pride and bodily urges to sacred alignment",
        "Establishes a physical morning anchor of unity before facing chaotic worldly demands",
        "Forms an unbreakable covenantal bond between mind, heart, and action"
      ],
      "scriptureOrQuote": "Hear, O Israel: The Lord our God, the Lord is one. Love the Lord your God with all your heart and with all your soul and with all your strength. — Deuteronomy 6:4-5",
      "steps": [
        {
          "title": "Shel Yad (Binding the Arm)",
          "durationSec": 120,
          "guidance": "Place the box on the bicep facing the heart. Recite the blessing and wind the strap seven times around the forearm."
        },
        {
          "title": "Shel Rosh (Placing on the Head)",
          "durationSec": 120,
          "guidance": "Position the head box precisely above the hairline between the eyes, aligning intellect with divine truth."
        },
        {
          "title": "Proclaiming the Shema",
          "durationSec": 300,
          "guidance": "Cover your eyes with your right hand and declare the Shema with deep concentration and awe."
        },
        {
          "title": "The Three Paragraphs of Acceptance",
          "durationSec": 360,
          "guidance": "Recite the V'ahavta, accepting the yoke of the Kingdom of Heaven and the commandments."
        }
      ]
    },
    {
      "id": "berakhot-hundred-blessings",
      "tradition": "judaism",
      "traditionLabel": "Jewish Halakha",
      "name": "Me'ah Berakhot (The 100 Daily Blessings)",
      "latinName": "מֵאָה בְּרָכוֹת (100 Daily Blessings)",
      "category": "foundational-disciplines",
      "categoryLabel": "Core Lifelong Disciplines",
      "durationMin": 5,
      "durationLabel": "Intermittent throughout the day",
      "frequency": "Continuous daily rhythm",
      "icon": "sparkle",
      "shortDesc": "Reciting 100 specific blessings each day over food, natural wonders, bodily functions, and morning awakenings.",
      "longDesc": "Halakha institutes the practice of reciting at least one hundred blessings every day (Me'ah Berakhot). Before tasting a crumb of bread, sipping water, washing hands, seeing a lightning flash, or stepping out of bed (Modeh Ani), a blessing acknowledges that 'the earth is the Lord's and the fullness thereof.' It turns ordinary consumption into conscious sanctification.",
      "originHistory": "King David established the 100 daily blessings (Menachot 43b) to stay a plague; formalized in Talmudic liturgy.",
      "url": "https://www.sefaria.org/topics/berakhot",
      "tags": [
        "berakhot",
        "gratitude",
        "mindfulness",
        "halakha",
        "blessings"
      ],
      "habitBenefits": [
        "Prevents mindless, entitlement-driven consumption of food and life",
        "Transforms every sensory experience into a portal of wonder and reverence",
        "Infuses secular moments with immediate divine awareness"
      ],
      "scriptureOrQuote": "What does the Lord your God ask of you? Read not 'what' (mah) but 'one hundred' (me'ah). — Talmud Menachot 43b",
      "steps": [
        {
          "title": "Modeh Ani (First Breath Blessing)",
          "durationSec": 30,
          "guidance": "Immediately upon waking, thank God: 'I give thanks before You, living and enduring King, who has restored my soul.'"
        },
        {
          "title": "Birkat HaNehenin (Blessings of Pleasure)",
          "durationSec": 60,
          "guidance": "Before eating fruit, bread, or drinking water, pause and recite the specific blessing honoring its origin."
        },
        {
          "title": "Asher Yatzar (Bodily Anatomy Wonder)",
          "durationSec": 60,
          "guidance": "After using the restroom, bless God who formed the human body with intricate wisdom and openings."
        }
      ]
    },
    {
      "id": "hitbodedut-breslov",
      "tradition": "judaism",
      "traditionLabel": "Jewish Halakha",
      "name": "Hitbodedut (Unstructured Heart-Outpouring)",
      "latinName": "הִתְבּוֹדְדוּת (Hitbodedut)",
      "category": "spiritual-practices",
      "categoryLabel": "Contemplative & Prayer Methods",
      "durationMin": 30,
      "durationLabel": "20 – 60 Minutes Daily",
      "frequency": "Daily (often at night or in nature)",
      "icon": "trees",
      "shortDesc": "Secluded, spontaneous conversation with God in one's native mother tongue, pouring out all joys, sorrows, and aspirations.",
      "longDesc": "Championed by Rebbe Nachman of Breslov, Hitbodedut is the practice of self-seclusion in a private room or among the trees and fields, where the practitioner speaks directly and intimately to the Master of the Universe in their own everyday language, holding nothing back.",
      "originHistory": "Early Jewish mystics (Abraham Abulafia), revitalized by Rebbe Nachman of Breslov (Likkutei Moharan II:25).",
      "url": "https://en.wikipedia.org/wiki/Hitbodedut",
      "tags": [
        "hitbodedut",
        "breslov",
        "solitude",
        "spontaneous-prayer",
        "nature"
      ],
      "habitBenefits": [
        "Complements fixed formal liturgy with raw, authentic personal vulnerability",
        "Dissolves emotional repression, inner shame, and spiritual numbness",
        "Restores unshakeable intimacy with the Divine amidst nature"
      ],
      "scriptureOrQuote": "Hitbodedut is the highest virtue of all... Set aside at least an hour every day to converse with God in your own words. — Rebbe Nachman of Breslov",
      "steps": [
        {
          "title": "Finding the Secluded Sanctuary",
          "durationSec": 180,
          "guidance": "Go into an empty room, quiet park, or forest. Still your breath and know you stand before the living Creator."
        },
        {
          "title": "Speaking from the Heart",
          "durationSec": 900,
          "guidance": "Speak out loud in your own everyday words. Talk about your struggles, desires, sins, and longings as to a dearest friend."
        },
        {
          "title": "Silent Weeping or Longing",
          "durationSec": 360,
          "guidance": "If words run dry, sit in silent longing. Even a sigh or a single phrase ('Ribono shel Olam') is precious."
        }
      ]
    },
    {
      "id": "dhikr-remembrance",
      "tradition": "islam",
      "traditionLabel": "Islamic Fiqh & Sunnah",
      "name": "Dhikr & Tasbih (Rhythmic Divine Remembrance)",
      "latinName": "ذِكْر (Dhikr)",
      "category": "spiritual-practices",
      "categoryLabel": "Contemplative & Prayer Methods",
      "durationMin": 15,
      "durationLabel": "10 – 20 Minutes",
      "frequency": "Post-Salah / Morning & Evening Adhkar",
      "icon": "sparkles",
      "shortDesc": "Rhythmic repetition of sacred formulaic praises (SubhanAllah, Alhamdulillah, Allahu Akbar) using prayer beads (Misbaha) or fingers.",
      "longDesc": "Dhikr is the continuous polishing of the heart (Jala' al-Qulub) through the vocal and interior repetition of divine formulas. In Islamic contemplative tradition (Tasawwuf), rhythmic Dhikr clears away the rust of heedlessness (Ghaflah), returning the soul to its primordial covenant (Fitrah).",
      "originHistory": "The Prophetic Sunnah of reciting 33x SubhanAllah, 33x Alhamdulillah, 33x Allahu Akbar, plus morning/evening supplications.",
      "url": "https://en.wikipedia.org/wiki/Dhikr",
      "tags": [
        "dhikr",
        "tasbih",
        "remembrance",
        "heart-polishing",
        "sunnah"
      ],
      "habitBenefits": [
        "Neutralizes heedlessness, toxic gossip, and restless anxiety",
        "Builds a continuous cognitive baseline of divine presence throughout ordinary tasks",
        "Induces physiological calmness through rhythmic auditory cadence"
      ],
      "scriptureOrQuote": "Verily, in the remembrance of Allah do hearts find rest. — Quran 13:28",
      "suggestedPhrases": [
        {
          "inhale": "SubhanAllah (Glory be to God)",
          "exhale": "Alhamdulillah (All Praise is for God)"
        },
        {
          "inhale": "Allahu Akbar (God is Greater)",
          "exhale": "La ilaha illa Allah (No deity except God)"
        },
        {
          "inhale": "Astaghfirullah (I seek God's forgiveness)",
          "exhale": "Ya Hayyu Ya Qayyum (O Ever-Living, Sustainer)"
        }
      ],
      "steps": [
        {
          "title": "Centering with Istighfar",
          "durationSec": 120,
          "guidance": "Recite 'Astaghfirullah' (I seek forgiveness from God) 33 times, cleansing the slate of the mind."
        },
        {
          "title": "Tasbih (33x SubhanAllah)",
          "durationSec": 180,
          "guidance": "Praise God's perfection and transcendence above all created imperfections."
        },
        {
          "title": "Tahmid (33x Alhamdulillah)",
          "durationSec": 180,
          "guidance": "Express gratitude for every breath, blessing, and trial that draws you closer to Him."
        },
        {
          "title": "Takbir & Tahlil (33x Allahu Akbar & Kalimah)",
          "durationSec": 180,
          "guidance": "Magnify God's supreme majesty and seal the remembrance with 'La ilaha illa Allah.'"
        }
      ]
    },
    {
      "id": "muhasaba-self-accounting",
      "tradition": "islam",
      "traditionLabel": "Islamic Fiqh & Sunnah",
      "name": "Muhasaba (Nightly Self-Accounting)",
      "latinName": "مُحَاسَبَة (Muḥāsabah)",
      "category": "philosophical-audit",
      "categoryLabel": "Daily Audit & Mental Vigilance",
      "durationMin": 10,
      "durationLabel": "5 – 15 Minutes Nightly",
      "frequency": "Nightly before sleep",
      "icon": "scale",
      "shortDesc": "Auditing one's actions, intentions, speech, and transactions of the day before being audited on the Day of Judgment.",
      "longDesc": "Muhasaba is the spiritual discipline of holding one's self strictly accountable at the end of each day. Codified by Imam al-Ghazali and early ascetic masters, the practitioner reviews their deeds like a rigorous business partner: repenting for wrongs, praising God for righteous actions, and rectifying broken covenants.",
      "originHistory": "Saying of Caliph Umar ibn al-Khattab: 'Hold yourselves to account before you are held to account, and weigh your deeds before they are weighed for you.'",
      "url": "https://en.wikipedia.org/wiki/Muhasaba",
      "tags": [
        "muhasaba",
        "self-audit",
        "ghazali",
        "accountability",
        "repentance"
      ],
      "habitBenefits": [
        "Exposes hidden hypocrisy, pride, and ethical blind spots before they harden",
        "Ensures debts, apologies, and harms to others are resolved immediately",
        "Cleanses the subconscious mind for peaceful, restful sleep"
      ],
      "scriptureOrQuote": "Hold yourselves to account before you are held to account. — Umar ibn al-Khattab",
      "steps": [
        {
          "title": "Audit of Obligatory Duties (Fara'id)",
          "durationSec": 120,
          "guidance": "Review your prayers, honesty, and commitments. Were they fulfilled on time with presence?"
        },
        {
          "title": "Audit of Sins & Transgressions",
          "durationSec": 180,
          "guidance": "Did you speak ill of anyone? Did you indulge anger, gaze at the forbidden, or act out of vanity?"
        },
        {
          "title": "Tawbah & Resolution (Sincere Repentance)",
          "durationSec": 180,
          "guidance": "Ask Allah's pardon, make an immediate intention to make amends tomorrow, and rest in His mercy."
        }
      ]
    },
    {
      "id": "zengzi-threefold-examination",
      "tradition": "confucianism",
      "traditionLabel": "Confucian Li & Self-Cultivation",
      "name": "Daily Self-Examination of Master Zeng (San Xing)",
      "latinName": "吾日三省吾身 (Daily Threefold Self-Audit)",
      "category": "philosophical-audit",
      "categoryLabel": "Daily Audit & Mental Vigilance",
      "durationMin": 10,
      "durationLabel": "5 – 10 Minutes Daily",
      "frequency": "Daily Evening",
      "icon": "check-check",
      "shortDesc": "Master Zeng's daily three-question moral audit: loyalty to others, trustworthiness to friends, and practice of what has been learned.",
      "longDesc": "Recorded in the first chapter of the Analects, the disciple Zengzi practiced a daily threefold moral examination. This rigorous self-reflection guarantees that intellectual knowledge of virtue is actively translated into orthopraxic consistency in human relationships.",
      "originHistory": "Analects of Confucius (Book 1, Verse 4: 'Every day I examine myself on three points...').",
      "url": "https://en.wikipedia.org/wiki/Zengzi",
      "tags": [
        "san-xing",
        "zengzi",
        "confucian",
        "moral-audit",
        "integrity"
      ],
      "habitBenefits": [
        "Pinpoints instances where personal convenience compromised loyalty to others",
        "Verifies that words and promises match concrete actions",
        "Ensures that philosophical lessons are actively practiced rather than passively hoarded"
      ],
      "scriptureOrQuote": "Every day I examine myself on three points: Whether in counseling others I have failed to be loyal; whether in dealing with friends I have failed to be trustworthy; whether I have failed to practice what has been passed on to me. — Master Zeng (Analects 1.4)",
      "steps": [
        {
          "title": "Question 1: Loyalty in Service (Zhong)",
          "durationSec": 180,
          "guidance": "In working for others or counseling people today, was I entirely wholehearted and faithful to their highest good?"
        },
        {
          "title": "Question 2: Trustworthiness with Friends (Xin)",
          "durationSec": 180,
          "guidance": "In my communications and promises with companions today, did I speak with total honesty and reliability?"
        },
        {
          "title": "Question 3: Application of Wisdom (Xi)",
          "durationSec": 180,
          "guidance": "Have I actively practiced and embodied the wisdom and virtues that my teachers and elders passed on to me?"
        }
      ]
    },
    {
      "id": "sandhyavandanam-gayatri",
      "tradition": "hinduism",
      "traditionLabel": "Hindu Sanātana Dharma & Sadhana",
      "name": "Sandhyavandanam & Gayatri Japa",
      "latinName": "संध्यावन्दनम् (Sandhyāvandanam)",
      "category": "foundational-practices",
      "categoryLabel": "Foundational Liturgy & Rites",
      "durationMin": 20,
      "durationLabel": "15 – 30 Minutes (Thrice Daily)",
      "frequency": "Pratah (Dawn), Madhyahnika (Noon), Sayam (Sunset)",
      "icon": "sun",
      "shortDesc": "Ancient thrice-daily Vedic water ritual and Gayatri mantra recitation welcoming the solar junctions.",
      "longDesc": "Sandhyavandanam is the oldest unbroken ritual prayer tradition in Hinduism. Performed at the dawn, noon, and sunset transitions (Sandhyas), it combines breath control (Pranayama), water purification (Arghya), and the silent mental repetition of the Gayatri Mantra to illuminate the practitioner's intellect (Dhiyo Yo Nah Prachodayat). In classical Vedanta, the ritual purity of the act itself produces Chitta Shuddhi (purification of consciousness).",
      "originHistory": "Rigveda (Mandal 3, Sukta 62, Verse 10), codified in Grihya Sutras across millenia.",
      "url": "https://en.wikipedia.org/wiki/Sandhyavandanam",
      "tags": [
        "sandhyavandanam",
        "gayatri",
        "vedic",
        "pranayama",
        "chitta-shuddhi"
      ],
      "habitBenefits": [
        "Synchronizes human biological biorhythms with planetary solar transitions",
        "Purifies neural channels through synchronized Pranayama and sonic vibration",
        "Cultivates intuitive spiritual intelligence and clarity of discernment"
      ],
      "scriptureOrQuote": "Om Bhur Bhuvaḥ Swaḥ, Tat-savitur Vareṇyaṁ, Bhargo Devasya Dhīmahi, Dhiyo Yo Naḥ Prachodayāt. — Rigveda 3.62.10",
      "suggestedPhrases": [
        {
          "inhale": "Om Bhur Bhuvaḥ Swaḥ",
          "exhale": "Tat-savitur Vareṇyaṁ"
        },
        {
          "inhale": "Bhargo Devasya Dhīmahi",
          "exhale": "Dhiyo Yo Naḥ Prachodayāt"
        }
      ],
      "steps": [
        {
          "title": "Marjana & Achamana (Purification)",
          "durationSec": 180,
          "guidance": "Sip water with holy mantras, cleansing physical impurities and dedicating speech, breath, and sight."
        },
        {
          "title": "Pranayama (Breath Control)",
          "durationSec": 300,
          "guidance": "Inhale, hold, and exhale through alternate nostrils, calming the vital prana and centering the mind."
        },
        {
          "title": "Gayatri Japa",
          "durationSec": 600,
          "guidance": "Silently repeat the sacred Gayatri Mantra with devotion, praying for divine radiance to illuminate your intellect."
        },
        {
          "title": "Surya Arghya & Namaskara",
          "durationSec": 120,
          "guidance": "Offer water upward toward the sun in thanksgiving for the cosmic light sustaining all beings."
        }
      ]
    },
    {
      "id": "japa-mala-meditation",
      "tradition": "hinduism",
      "traditionLabel": "Hindu Sanātana Dharma & Sadhana",
      "name": "Japa Yoga (Mantra Repetition with 108 Mala Beads)",
      "latinName": "जप योग (Japa Yoga)",
      "category": "spiritual-practices",
      "categoryLabel": "Contemplative & Prayer Methods",
      "durationMin": 20,
      "durationLabel": "15 – 30 Minutes",
      "frequency": "Daily Morning / Evening",
      "icon": "target",
      "shortDesc": "Disciplined continuous repetition of a sacred mantra across 108 rudraksha or tulsi beads to anchor wandering thoughts.",
      "longDesc": "Japa is the spiritual practice of meditative mantra repetition. As Swami Sivananda noted, 'Japa is the rod with which the practitioner drives away the herd of wandering thoughts.' By turning the mala beads with thumb and middle finger (avoiding the index ego finger), the physical touch, mental recitation, and auditory vibration unite into concentrated focus (Dharana).",
      "originHistory": "Upanishadic and Puranic traditions, formalized in Patanjali's Yoga Sutras (1.28: 'Taj-japas tad-artha-bhavanam').",
      "url": "https://en.wikipedia.org/wiki/Japa",
      "tags": [
        "japa",
        "mala",
        "mantra",
        "dharana",
        "sadhana"
      ],
      "habitBenefits": [
        "Rewires wandering subconscious thought loops into sacred stillness",
        "Harnesses somatic tactile feedback (mala beads) to anchor concentration",
        "Generates deep emotional serenity and removes mental agitation (Rajas)"
      ],
      "scriptureOrQuote": "Of sacrifices I am the sacrifice of silent repetition (Japa-Yajna). — Lord Krishna, Bhagavad Gita 10.25",
      "steps": [
        {
          "title": "Asana & Mala Grasp",
          "durationSec": 60,
          "guidance": "Sit with upright spine. Hold the mala with your right hand, resting on the middle finger, moving bead by bead with your thumb."
        },
        {
          "title": "108 Mantras (Bead by Bead)",
          "durationSec": 900,
          "guidance": "Repeat your sacred mantra (e.g. 'Om Namah Shivaya', 'Om Namo Bhagavate Vasudevaya', 'Maha-Mantra') with every bead. Do not cross the Meru bead."
        },
        {
          "title": "Silent Absorption",
          "durationSec": 240,
          "guidance": "Touch the Meru bead to your forehead. Sit in silent reverberation, bathing in the residual stillness."
        }
      ]
    },
    {
      "id": "samayika-equanimity",
      "tradition": "jainism",
      "traditionLabel": "Jain Kriya & Mahavratas",
      "name": "Samayika (48-Minute Equanimity Practice)",
      "latinName": "सामायिक (Sāmāyika)",
      "category": "foundational-disciplines",
      "categoryLabel": "Core Lifelong Disciplines",
      "durationMin": 48,
      "durationLabel": "Exact 1 Muhurta (48 Minutes)",
      "frequency": "Daily / Regular practice",
      "icon": "shield-alert",
      "shortDesc": "A complete 48-minute cessation of all attachment, aversion, and worldly identity to dwell in pure soul-equanimity (Samabhava).",
      "longDesc": "Samayika is the fundamental ritual kriya of Jainism. For exactly one 'muhurta' (48 minutes), the practitioner renounces all possessions, resentments, and worldly business, sitting in white garments to cultivate pure neutrality toward pleasure and pain, friends and foes. In doing so, the inflow of new karma is completely arrested.",
      "originHistory": "Practiced by Lord Mahavira and the 24 Tirthankaras; codified in ancient Jain canonical Agamas.",
      "url": "https://en.wikipedia.org/wiki/S%C4%81m%C4%81yika",
      "tags": [
        "samayika",
        "jain",
        "equanimity",
        "kriya",
        "ahimsa"
      ],
      "habitBenefits": [
        "Directly halts the emotional oscillation between craving and repulsion",
        "Creates an impenetrable mental sanctuary of profound stillness and peace",
        "Develops radical detachment from external status and material possessions"
      ],
      "scriptureOrQuote": "I renounce all harmful activities for the duration of two ghadis (48 minutes)... I shall maintain equanimity toward all living beings. — Karemi Bhante (Samayika Vow)",
      "steps": [
        {
          "title": "Karemi Bhante (The Vow of Equanimity)",
          "durationSec": 120,
          "guidance": "Recite the ancient Prakrit formula, renouncing all violent actions in thought, speech, and body for 48 minutes."
        },
        {
          "title": "Iriyavahiya & Navkar Meditation",
          "durationSec": 360,
          "guidance": "Seek forgiveness for any harm caused to microscopic organisms while walking; recite the Navkar Mantra."
        },
        {
          "title": "Kayotsarga & Pure Soul Contemplation",
          "durationSec": 2160,
          "guidance": "Stand or sit motionless, casting aside body-consciousness. Contemplate the soul (Jiva) as pure, eternal, and peaceful."
        },
        {
          "title": "Closing Dedication",
          "durationSec": 240,
          "guidance": "Conclude by wishing spiritual peace and liberation for every living creature in the cosmos."
        }
      ]
    },
    {
      "id": "pratikramana-confession",
      "tradition": "jainism",
      "traditionLabel": "Jain Kriya & Mahavratas",
      "name": "Pratikramana & Micchami Dukkadam",
      "latinName": "प्रतिक्रमण (Pratikramaṇa)",
      "category": "philosophical-audit",
      "categoryLabel": "Daily Audit & Mental Vigilance",
      "durationMin": 30,
      "durationLabel": "20 – 45 Minutes Daily / Seasonal",
      "frequency": "Daily (Morning & Evening) and Paryushana",
      "icon": "hand-heart",
      "shortDesc": "Returning from misdeeds back to purity through structured self-examination and asking universal forgiveness (Micchami Dukkadam).",
      "longDesc": "Pratikramana (literally 'turning back') is the sacred Jain kriya where the practitioner turns back from the path of violence, carelessness, and passion to the path of truth. It culminates in the universal declaration: 'I forgive all living beings, may all living beings forgive me; I have friendship with all, enmity toward none.'",
      "originHistory": "Codified in the Tattvartha Sutra and classical Jain ascetic manuals.",
      "url": "https://en.wikipedia.org/wiki/Pratikramana",
      "tags": [
        "pratikramana",
        "forgiveness",
        "micchami-dukkadam",
        "ahimsa",
        "repentance"
      ],
      "habitBenefits": [
        "Eradicates bitter grudges and subconscious animosity toward anyone",
        "Promotes radical accountability for the consequences of one's smallest actions",
        "Instills universal empathy for all sentient life"
      ],
      "scriptureOrQuote": "Khamemi Savve Jiva, Savve Jiva Khamantu Me; Mitti Me Savva Bhuesu, Veram Majjham Na Kenai. (I forgive all beings, may all forgive me; my friendship is with all, enmity with none.)",
      "steps": [
        {
          "title": "Alochna (Review of Transgressions)",
          "durationSec": 300,
          "guidance": "Examine your actions, speech, and thoughts: where did you cause harm, speak harshly, or act out of greed?"
        },
        {
          "title": "Repentance of the Six Passions",
          "durationSec": 300,
          "guidance": "Acknowledge anger (Krodha), pride (Mana), deceit (Maya), and greed (Lobha), consciously dissolving them."
        },
        {
          "title": "Micchami Dukkadam (Universal Forgiveness)",
          "durationSec": 300,
          "guidance": "Proclaim friendship with all creation: 'If I have caused offense in thought, word, or deed, may all my faults be forgiven.'"
        }
      ]
    },
    {
      "id": "zen-samu-work",
      "tradition": "buddhism",
      "traditionLabel": "Buddhist Sīla & Zen Samu",
      "name": "Samu (Mindful Manual Labor in Zen)",
      "latinName": "作務 (Samu)",
      "category": "foundational-disciplines",
      "categoryLabel": "Core Lifelong Disciplines",
      "durationMin": 45,
      "durationLabel": "30 – 60 Minutes Daily",
      "frequency": "Daily (Zen Monastic Life)",
      "icon": "brush",
      "shortDesc": "Manual chores (sweeping, chopping, weeding, cooking) performed with absolute silence and undivided Zen presence.",
      "longDesc": "In Zen Buddhism, Samu is physical work practiced with meditative mindfulness. Master Baizhang Huaihai famously instituted the rule: 'A day without work is a day without food.' Master Dogen taught that sweeping the temple garden or washing vegetables is not separate from seated meditation (Zazen)—it is the living reality of Buddha-nature in direct physical action.",
      "originHistory": "Zen master Baizhang Huaihai (8th century) and Dogen Zenji (Instructions for the Cook / Tenzo Kyokun, 1237 AD).",
      "url": "https://en.wikipedia.org/wiki/Samu_(Zen)",
      "tags": [
        "samu",
        "zen",
        "dogen",
        "mindful-work",
        "everyday-zen"
      ],
      "habitBenefits": [
        "Eliminates the false dualism between 'spiritual time' and 'boring chore time'",
        "Fosters uncomplaining diligence and physical coordination",
        "Leaves physical surroundings clean, ordered, and beautiful"
      ],
      "scriptureOrQuote": "When you prepare food, never view the ingredients with ordinary eyes... wash the rice with single-minded attention as if caring for your own child. — Dogen Zenji (Tenzo Kyokun)",
      "steps": [
        {
          "title": "Gassho (Bow of Dedication)",
          "durationSec": 60,
          "guidance": "Bow with hands together toward your broom, tools, or cleaning area, honoring the task."
        },
        {
          "title": "Silent Single-Minded Action",
          "durationSec": 2400,
          "guidance": "Sweep, scrub, or organize in complete silence. Be one with the motion of the broom, the sound of water, and the feel of the cloth."
        },
        {
          "title": "Orderly Return & Gratitude",
          "durationSec": 180,
          "guidance": "Return all tools cleanly to their precise places. Bow in quiet gratitude for the clean space."
        }
      ]
    },
    {
      "id": "stoic-evening-audit",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis & Care of Self",
      "name": "The Stoic Evening Audit (Sextius / Seneca)",
      "latinName": "Askesis: Examen Vespertinum",
      "category": "philosophical-audit",
      "categoryLabel": "Daily Audit & Mental Vigilance",
      "durationMin": 10,
      "durationLabel": "5 – 15 Minutes Nightly",
      "frequency": "Nightly before sleep",
      "icon": "moon",
      "shortDesc": "Seneca's nightly courtroom of the soul: What bad habit have I cured today? What temptation resisted? In what respect am I better?",
      "longDesc": "In the Hellenistic tradition documented by philosopher Pierre Hadot in 'Philosophy as a Way of Life,' philosophy was not an academic theory, but an ongoing spiritual exercise (askesis). Every night in the dark, Seneca questioned his day without concealment, auditing where his temper flared, where his speech was reckless, and how to improve tomorrow.",
      "originHistory": "Pythagorean Golden Verses, practiced by Sextius, Seneca (On Anger 3.36), and Marcus Aurelius (Meditations).",
      "url": "https://plato.stanford.edu/entries/seneca/",
      "tags": [
        "stoic",
        "seneca",
        "askesis",
        "evening-audit",
        "pierre-hadot"
      ],
      "habitBenefits": [
        "Develops fearless self-honesty without paralyzing neurotic self-loathing",
        "Guarantees daily incremental improvement in emotional self-control",
        "Prepares the mind for a restorative, tranquil sleep free of unexamined guilt"
      ],
      "scriptureOrQuote": "When the light has been removed and my wife has fallen silent... I examine my entire day and retrace my deeds and words; I hide nothing from myself, I pass nothing by. — Seneca, On Anger 3.36",
      "steps": [
        {
          "title": "Retracing the Course of the Day",
          "durationSec": 120,
          "guidance": "Step mentally through your day from waking to nightfall. What situations challenged your calm?"
        },
        {
          "title": "The Three Inquiries",
          "durationSec": 300,
          "guidance": "Ask yourself: 1. What bad habit did I check today? 2. What temptation did I resist? 3. In what respect am I better?"
        },
        {
          "title": "Pardon & Strategy for Tomorrow",
          "durationSec": 180,
          "guidance": "Grant yourself philosophical pardon: 'See that you do not repeat this, but for now, I forgive you.' Plan tomorrow's posture."
        }
      ]
    },
    {
      "id": "premeditatio-malorum",
      "tradition": "greco-roman",
      "traditionLabel": "Greco-Roman Askesis & Care of Self",
      "name": "Premeditatio Malorum (Pre-Meditation of Adversity)",
      "latinName": "Premeditatio Malorum",
      "category": "philosophical-audit",
      "categoryLabel": "Daily Audit & Mental Vigilance",
      "durationMin": 10,
      "durationLabel": "5 – 10 Minutes Morning",
      "frequency": "Daily Morning",
      "icon": "shield-check",
      "shortDesc": "Mentally rehearsing potential obstacles, rude encounters, and unforeseen trials in the morning so nothing catches you off guard.",
      "longDesc": "Premeditatio Malorum is the Stoic cognitive rehearsal of potential hardships. By anticipating difficult people, delays, loss, or pain in advance, the shock of sudden adversity is defused, and the soul is armed with preemptive virtue (patience, courage, and equanimity).",
      "originHistory": "Marcus Aurelius (Meditations 2.1: 'When you wake in the morning, tell yourself...'), Epictetus (Enchiridion 4).",
      "url": "https://plato.stanford.edu/entries/stoicism/",
      "tags": [
        "stoic",
        "marcus-aurelius",
        "premeditatio",
        "resilience",
        "prosochê"
      ],
      "habitBenefits": [
        "Immunizes against reactive outrage and surprise when people behave selfishly",
        "Eliminates panic by mentally pre-solving challenging scenarios",
        "Heightens profound daily gratitude for whatever goes smoothly"
      ],
      "scriptureOrQuote": "When you wake up in the morning, tell yourself: The people I deal with today will be meddling, ungrateful, arrogant, dishonest, jealous, and surly... none of them can hurt me. — Marcus Aurelius, Meditations 2.1",
      "steps": [
        {
          "title": "Morning Awakening & Grounding",
          "durationSec": 60,
          "guidance": "Sit quietly. Notice that a new day of life has been granted to you."
        },
        {
          "title": "Anticipating Difficult Encounters",
          "durationSec": 300,
          "guidance": "Imagine meeting someone difficult, experiencing traffic, or receiving bad news. See yourself responding with calm reason, dignity, and patience."
        },
        {
          "title": "Dichotomy of Control Recommitment",
          "durationSec": 180,
          "guidance": "Affirm: 'External events are not in my control; my reasoned response, integrity, and virtues are entirely in my control.'"
        }
      ]
    }
  ];

  const CANONICAL_HOURS = [
    { id: "matins", name: "Matins / Vigils (Prosochê & Fajr)", latinName: "Ad Matutinum", hourTime: "05:00", typicalHour: 5, disciplineId: "proscoche-impression-testing", desc: "Pre-dawn watch, Prosochê sentry vigilance & Fajr" },
    { id: "lauds", name: "Lauds (Morning Hupomnēmata & Shema)", latinName: "Ad Laudes", hourTime: "07:00", typicalHour: 7, disciplineId: "hupomnemata-journaling", desc: "Morning self-dialogue & Psalms of praise" },
    { id: "terce", name: "Terce (See-Judge-Act / Musonius Diet)", latinName: "Ad Tertiam", hourTime: "09:00", typicalHour: 9, disciplineId: "musonius-dietary-asceticism", desc: "Somatic mastery, simple diet & prophetic action" },
    { id: "sext", name: "Sext (Midday View from Above / Theōria)", latinName: "Ad Sextam", hourTime: "12:00", typicalHour: 12, disciplineId: "view-from-above-theoria", desc: "Midday cosmic elevation & solidarity" },
    { id: "none", name: "None (Asian Triple Dialogue / Asr)", latinName: "Ad Nonam", hourTime: "15:00", typicalHour: 15, disciplineId: "pieris-triple-dialogue", desc: "Harmony with religions, cultures & poverty" },
    { id: "vespers", name: "Vespers (Epicurean Garden / Maghrib)", latinName: "Ad Vesperas", hourTime: "18:00", typicalHour: 18, disciplineId: "epicurean-tetrapharmakos", desc: "Tetrapharmakos tranquility & evening gratitude" },
    { id: "compline", name: "Compline (Pythagorean & Stoic Audit)", latinName: "Ad Completorium", hourTime: "21:30", typicalHour: 21, disciplineId: "pythagorean-backward-audit", desc: "Threefold reverse memory audit before sleep" }
  ];

  // =========================================================================
  // 2. AUDIO SYNTHESIZER
  // =========================================================================

  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.ambientGain = null;
      this.ambientNodes = [];
      this.isMuted = false;
      this.volume = 0.75;
      this.ambientVolume = 0.35;
      this.currentAmbient = "none";
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
          this.masterGain.connect(this.ctx.destination);

          this.ambientGain = this.ctx.createGain();
          this.ambientGain.gain.setValueAtTime(this.isMuted ? 0 : this.ambientVolume, this.ctx.currentTime);
          this.ambientGain.connect(this.ctx.destination);
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, val));
      if (this.masterGain && this.ctx && !this.isMuted) {
        this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
      }
    }

    setAmbientVolume(val) {
      this.ambientVolume = Math.max(0, Math.min(1, val));
      if (this.ambientGain && this.ctx && !this.isMuted) {
        this.ambientGain.gain.setTargetAtTime(this.ambientVolume, this.ctx.currentTime, 0.05);
      }
    }

    playCathedralBell(fundamental = 220) {
      this.init();
      if (!this.ctx || this.isMuted) return;

      const now = this.ctx.currentTime;
      const partials = [
        { mult: 0.5, gain: 0.4, decay: 6.0 },
        { mult: 1.0, gain: 0.8, decay: 4.5 },
        { mult: 1.189, gain: 0.6, decay: 3.5 },
        { mult: 1.5, gain: 0.5, decay: 3.0 },
        { mult: 2.0, gain: 0.4, decay: 2.2 },
        { mult: 2.76, gain: 0.25, decay: 1.5 },
        { mult: 4.0, gain: 0.15, decay: 0.8 }
      ];

      partials.forEach(({ mult, gain, decay }) => {
        const osc = this.ctx.createOscillator();
        const pGain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(fundamental * mult, now);

        pGain.gain.setValueAtTime(0, now);
        pGain.gain.linearRampToValueAtTime(gain * 0.4, now + 0.015);
        pGain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

        osc.connect(pGain);
        pGain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + decay + 0.1);
      });
    }

    playTibetanBowl(fundamental = 293.66) {
      this.init();
      if (!this.ctx || this.isMuted) return;

      const now = this.ctx.currentTime;
      const modes = [
        { freq: fundamental, gain: 0.6, decay: 7.0 },
        { freq: fundamental * 2.76, gain: 0.35, decay: 5.5 },
        { freq: fundamental * 5.4, gain: 0.15, decay: 4.0 }
      ];

      modes.forEach(({ freq, gain, decay }) => {
        const osc = this.ctx.createOscillator();
        const pGain = this.ctx.createGain();

        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.setValueAtTime(2.5, now);
        lfoGain.gain.setValueAtTime(freq * 0.015, now);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(now);
        lfo.stop(now + decay + 0.2);

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        pGain.gain.setValueAtTime(0, now);
        pGain.gain.linearRampToValueAtTime(gain * 0.35, now + 0.08);
        pGain.gain.exponentialRampToValueAtTime(0.00005, now + decay);

        osc.connect(pGain);
        pGain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + decay + 0.2);
      });
    }

    playSoftChime() {
      this.init();
      if (!this.ctx || this.isMuted) return;

      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25];
      notes.forEach((freq, i) => {
        const startTime = now + (i * 0.12);
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.18, startTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.8);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(startTime);
        osc.stop(startTime + 2.0);
      });
    }

    setAmbientSound(type) {
      this.stopAmbient();
      this.currentAmbient = type;
      if (type === "none" || !type) return;

      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      if (type === "chapel-drone") {
        const freqs = [110, 164.81, 220, 329.63];
        freqs.forEach(freq => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const filter = this.ctx.createBiquadFilter();

          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(450, now);

          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.08, now + 2.0);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.ambientGain);

          osc.start(now);
          this.ambientNodes.push({ osc, gain });
        });
      } else if (type === "monastery-rain") {
        const bufferSize = this.ctx.sampleRate * 2;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;

        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5;
        }

        const whiteNoise = this.ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(800, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.12, now + 2.0);

        whiteNoise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ambientGain);

        whiteNoise.start(now);
        this.ambientNodes.push({ osc: whiteNoise, gain });
      }
    }

    stopAmbient() {
      if (this.ambientNodes && this.ambientNodes.length > 0) {
        const now = this.ctx ? this.ctx.currentTime : 0;
        this.ambientNodes.forEach(node => {
          try {
            if (node.gain && this.ctx) {
              node.gain.gain.linearRampToValueAtTime(0, now + 0.5);
            }
            setTimeout(() => {
              if (node.osc && node.osc.stop) {
                node.osc.stop();
              }
            }, 600);
          } catch (e) {}
        });
        this.ambientNodes = [];
      }
      this.currentAmbient = "none";
    }
  }

  const sound = new AudioEngine();

  // =========================================================================
  // 3. STORAGE LAYER
  // =========================================================================

  const STORAGE_KEYS = {
    CUSTOM_DISCIPLINES: "orthopraxis_custom_disciplines",
    HISTORY: "orthopraxis_history",
    SESSION_LOGS: "orthopraxis_session_logs",
    JOURNAL_ENTRIES: "orthopraxis_journal_entries",
    HORARIUM: "orthopraxis_horarium",
    SETTINGS: "orthopraxis_settings",
    RL_POLICY: "orthopraxis_rl_policy"
  };

  const DEFAULT_SETTINGS = {
    theme: "theme-midnight",
    bellType: "tibetan-bowl",
    audioVolume: 0.75,
    ambientSound: "none",
    ambientVolume: 0.35,
    soundEnabled: true
  };

  class StorageManager {
    constructor() {
      this.init();
    }

    init() {
      if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
        this.saveSettings(DEFAULT_SETTINGS);
      }
    }

    formatLocalDate(d) {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }

    getTodayStr() {
      return this.formatLocalDate(new Date());
    }

    getAllDisciplines() {
      const custom = this.getCustomDisciplines();
      return [...DEFAULT_DISCIPLINES, ...custom];
    }

    getDisciplineById(id) {
      return this.getAllDisciplines().find(d => d.id === id) || null;
    }

    getCustomDisciplines() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_DISCIPLINES);
        return data ? JSON.parse(data) : [];
      } catch (e) {
        return [];
      }
    }

    saveCustomDiscipline(disc) {
      const current = this.getCustomDisciplines();
      const existingIndex = current.findIndex(d => d.id === disc.id);
      if (existingIndex >= 0) {
        current[existingIndex] = disc;
      } else {
        current.push(disc);
      }
      localStorage.setItem(STORAGE_KEYS.CUSTOM_DISCIPLINES, JSON.stringify(current));
      return disc;
    }

    getHistory() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
        return data ? JSON.parse(data) : {};
      } catch (e) {
        return {};
      }
    }

    getTodayCompletedIds() {
      const history = this.getHistory();
      const today = this.getTodayStr();
      return history[today] || [];
    }

    toggleComplete(disciplineId, dateStr = null) {
      const history = this.getHistory();
      const targetDate = dateStr || this.getTodayStr();
      const dayList = history[targetDate] || [];

      const index = dayList.indexOf(disciplineId);
      let isNowCompleted = false;

      if (index >= 0) {
        dayList.splice(index, 1);
        isNowCompleted = false;
      } else {
        dayList.push(disciplineId);
        isNowCompleted = true;
        const discipline = this.getDisciplineById(disciplineId);
        const logSecs = Math.min(discipline ? discipline.durationMin : 10, 60) * 60;
        this.logSession(disciplineId, logSecs, targetDate);
      }

      history[targetDate] = dayList;
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
      return isNowCompleted;
    }

    markCompleted(disciplineId, durationSec = null) {
      const history = this.getHistory();
      const today = this.getTodayStr();
      const dayList = history[today] || [];

      if (!dayList.includes(disciplineId)) {
        dayList.push(disciplineId);
        history[today] = dayList;
        localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
      }

      const discipline = this.getDisciplineById(disciplineId);
      const secs = durationSec != null ? durationSec : Math.min(discipline ? discipline.durationMin : 10, 60) * 60;
      this.logSession(disciplineId, secs, today);
    }

    getSessionLogs() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.SESSION_LOGS);
        return data ? JSON.parse(data) : [];
      } catch (e) {
        return [];
      }
    }

    logSession(disciplineId, durationSec, dateStr = null) {
      const logs = this.getSessionLogs();
      const session = {
        id: "sess_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5),
        disciplineId,
        durationSec,
        timestamp: Date.now(),
        dateStr: dateStr || this.getTodayStr()
      };
      logs.unshift(session);
      if (logs.length > 500) logs.length = 500;
      localStorage.setItem(STORAGE_KEYS.SESSION_LOGS, JSON.stringify(logs));
      return session;
    }

    getMetrics() {
      const history = this.getHistory();
      const sessionLogs = this.getSessionLogs();
      const today = this.getTodayStr();
      const dates = Object.keys(history).sort();

      let totalCompletedSessions = 0;
      Object.values(history).forEach(list => {
        totalCompletedSessions += list.length;
      });

      let totalMinutes = 0;
      sessionLogs.forEach(s => {
        totalMinutes += Math.round((s.durationSec || 0) / 60);
      });

      let currentStreak = 0;
      let checkDate = new Date();
      
      const todayPracticed = history[today] && history[today].length > 0;
      if (todayPracticed) {
        currentStreak = 1;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yStr = this.formatLocalDate(yesterday);
        if (history[yStr] && history[yStr].length > 0) {
          currentStreak = 1;
          checkDate = yesterday;
          checkDate.setDate(checkDate.getDate() - 1);
        }
      }

      if (currentStreak > 0) {
        while (true) {
          const dStr = this.formatLocalDate(checkDate);
          if (history[dStr] && history[dStr].length > 0) {
            currentStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }
      }

      let longestStreak = currentStreak;
      let tempStreak = 0;
      let prevTimestamp = null;

      dates.forEach(dStr => {
        if (history[dStr] && history[dStr].length > 0) {
          const curr = new Date(dStr + "T00:00:00").getTime();
          if (prevTimestamp === null) {
            tempStreak = 1;
          } else {
            const diffDays = Math.round((curr - prevTimestamp) / (1000 * 60 * 60 * 24));
            if (diffDays === 1) {
              tempStreak++;
            } else if (diffDays > 1) {
              tempStreak = 1;
            }
          }
          prevTimestamp = curr;
          if (tempStreak > longestStreak) {
            longestStreak = tempStreak;
          }
        }
      });

      const counts = {};
      Object.values(history).forEach(list => {
        list.forEach(id => {
          counts[id] = (counts[id] || 0) + 1;
        });
      });

      const topDisciplines = Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([id, count]) => ({
          discipline: this.getDisciplineById(id),
          count
        }))
        .filter(item => item.discipline !== null);

      return {
        currentStreak,
        longestStreak,
        totalCompletedSessions,
        totalMinutes,
        completedTodayCount: (history[today] || []).length,
        topDisciplines
      };
    }

    getLastNDaysData(days = 14) {
      const history = this.getHistory();
      const result = [];
      const now = new Date();

      for (let i = days - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(now.getDate() - i);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const dateStr = `${year}-${month}-${day}`;
        const completed = history[dateStr] || [];

        result.push({
          dateStr,
          dayName: d.toLocaleDateString(undefined, { weekday: "short" }),
          dayNum: d.getDate(),
          isToday: i === 0,
          count: completed.length,
          items: completed
        });
      }
      return result;
    }

    getJournalEntries() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.JOURNAL_ENTRIES);
        return data ? JSON.parse(data) : [];
      } catch (e) {
        return [];
      }
    }

    saveJournalEntry(entry) {
      const entries = this.getJournalEntries();
      const newEntry = {
        id: entry.id || "journal_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5),
        disciplineId: entry.disciplineId || null,
        title: entry.title || "Spiritual Reflection",
        content: entry.content || "",
        mood: entry.mood || "Peaceful",
        tags: entry.tags || [],
        timestamp: entry.timestamp || Date.now(),
        dateStr: entry.dateStr || this.getTodayStr()
      };

      const existingIndex = entries.findIndex(e => e.id === newEntry.id);
      if (existingIndex >= 0) {
        entries[existingIndex] = newEntry;
      } else {
        entries.unshift(newEntry);
      }

      localStorage.setItem(STORAGE_KEYS.JOURNAL_ENTRIES, JSON.stringify(entries));
      return newEntry;
    }

    deleteJournalEntry(id) {
      const entries = this.getJournalEntries().filter(e => e.id !== id);
      localStorage.setItem(STORAGE_KEYS.JOURNAL_ENTRIES, JSON.stringify(entries));
    }

    getHorarium() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.HORARIUM);
        return data ? JSON.parse(data) : CANONICAL_HOURS.map(h => ({ ...h }));
      } catch (e) {
        return CANONICAL_HOURS.map(h => ({ ...h }));
      }
    }

    saveHorarium(hours) {
      if (!Array.isArray(hours)) return false;
      localStorage.setItem(STORAGE_KEYS.HORARIUM, JSON.stringify(hours));
      return true;
    }

    getRLPolicy() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.RL_POLICY);
        return data ? JSON.parse(data) : null;
      } catch (e) {
        return null;
      }
    }

    saveRLPolicy(policy) {
      localStorage.setItem(STORAGE_KEYS.RL_POLICY, JSON.stringify(policy));
      return policy;
    }

    getSettings() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
      } catch (e) {
        return DEFAULT_SETTINGS;
      }
    }

    saveSettings(settings) {
      const current = this.getSettings();
      const merged = { ...current, ...settings };
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(merged));
      return merged;
    }

    exportAllData() {
      return {
        version: "1.1",
        exportDate: new Date().toISOString(),
        customDisciplines: this.getCustomDisciplines(),
        history: this.getHistory(),
        sessionLogs: this.getSessionLogs(),
        journalEntries: this.getJournalEntries(),
        horarium: this.getHorarium(),
        settings: this.getSettings(),
        rlPolicy: this.getRLPolicy()
      };
    }

    importAllData(data) {
      if (!data || typeof data !== "object") return false;
      try {
        if (Array.isArray(data.customDisciplines)) {
          localStorage.setItem(STORAGE_KEYS.CUSTOM_DISCIPLINES, JSON.stringify(data.customDisciplines));
        }
        if (data.history && typeof data.history === "object" && !Array.isArray(data.history)) {
          localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(data.history));
        }
        if (Array.isArray(data.sessionLogs)) {
          localStorage.setItem(STORAGE_KEYS.SESSION_LOGS, JSON.stringify(data.sessionLogs));
        }
        if (Array.isArray(data.journalEntries)) {
          localStorage.setItem(STORAGE_KEYS.JOURNAL_ENTRIES, JSON.stringify(data.journalEntries));
        }
        if (Array.isArray(data.horarium)) {
          localStorage.setItem(STORAGE_KEYS.HORARIUM, JSON.stringify(data.horarium));
        }
        if (data.settings && typeof data.settings === "object" && !Array.isArray(data.settings)) {
          this.saveSettings(data.settings);
        }
        if (data.rlPolicy && typeof data.rlPolicy === "object" && !Array.isArray(data.rlPolicy)) {
          localStorage.setItem(STORAGE_KEYS.RL_POLICY, JSON.stringify(data.rlPolicy));
        }
        if (window.rlEngine && typeof window.rlEngine.reload === "function") {
          window.rlEngine.reload();
        }
        return true;
      } catch (e) {
        return false;
      }
    }

    clearAllData() {
      Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
      this.init();
      if (window.rlEngine && typeof window.rlEngine.reload === "function") {
        window.rlEngine.reload();
      }
    }
  }

  const storage = new StorageManager();

  // =========================================================================
  // 4. PRACTICE STUDIO ENGINE
  // =========================================================================

  class PracticeEngine {
    constructor() {
      this.onTick = () => {};
      this.onStepChange = () => {};
      this.onComplete = () => {};
      this.onBreathCycle = () => {};

      this.activeDiscipline = null;
      this.currentStepIndex = 0;
      this.totalSteps = 0;
      this.stepTimeRemaining = 0;
      this.totalTimeRemaining = 0;
      this.totalDuration = 0;
      this.isPaused = false;
      this.isRunning = false;
      this.timerId = null;

      this.breathState = "idle";
      this.breathPhaseTimer = null;
      this.breathCadence = { inhale: 4, holdIn: 2, exhale: 5, holdOut: 2 };
      this.currentPhraseIndex = 0;
    }

    startPractice(discipline, customDurationSec = null) {
      this.stopPractice();
      this.activeDiscipline = discipline;
      this.currentStepIndex = 0;
      this.isPaused = false;
      this.isRunning = true;

      const fallbackMin = Math.max(1, discipline.durationMin || 10);
      const fallbackTotalSec = fallbackMin * 60;
      const introSec = fallbackMin <= 2 ? Math.max(15, Math.floor(fallbackTotalSec * 0.25)) : 60;
      const closingSec = fallbackMin <= 2 ? Math.max(15, Math.floor(fallbackTotalSec * 0.25)) : 60;
      const activeSec = Math.max(30, fallbackTotalSec - introSec - closingSec);

      const steps = (discipline.steps && discipline.steps.length > 0)
        ? discipline.steps
        : [
            {
              title: "Entering Stillness & Setting Intention",
              durationSec: introSec,
              guidance: "Quiet your thoughts, take a slow deep breath, and dedicate this practice to holy alignment."
            },
            {
              title: "Main Contemplation / Recitation",
              durationSec: activeSec,
              guidance: discipline.longDesc || discipline.shortDesc
            },
            {
              title: "Closing & Universal Dedication",
              durationSec: closingSec,
              guidance: "Rest in gratitude and offer peace to all beings before returning to the day."
            }
          ];

      this.steps = steps;
      this.totalSteps = steps.length;

      if (customDurationSec && customDurationSec > 0) {
        const stepPortion = Math.floor(customDurationSec / this.totalSteps);
        this.steps = steps.map(s => ({ ...s, durationSec: stepPortion }));
      }

      this.totalDuration = this.steps.reduce((sum, s) => sum + s.durationSec, 0);
      this.totalTimeRemaining = this.totalDuration;
      this.stepTimeRemaining = this.steps[0].durationSec;

      const settings = storage.getSettings();
      if (settings.soundEnabled) {
        if (settings.bellType === "cathedral-bell") {
          sound.playCathedralBell();
        } else {
          sound.playTibetanBowl();
        }
      }

      this.startBreathCycle();
      this.startTimer();
      this.onStepChange(this.getCurrentState());
    }

    startTimer() {
      if (this.timerId) clearInterval(this.timerId);

      this.timerId = setInterval(() => {
        if (this.isPaused || !this.isRunning) return;

        this.stepTimeRemaining--;
        this.totalTimeRemaining--;

        if (this.stepTimeRemaining <= 0) {
          this.nextStep(false);
        } else {
          this.onTick(this.getCurrentState());
        }
      }, 1000);
    }

    togglePause() {
      if (!this.isRunning) return false;
      this.isPaused = !this.isPaused;
      return this.isPaused;
    }

    nextStep() {
      if (this.currentStepIndex < this.totalSteps - 1) {
        this.currentStepIndex++;
        this.stepTimeRemaining = this.steps[this.currentStepIndex].durationSec;
        
        const settings = storage.getSettings();
        if (settings.soundEnabled) sound.playSoftChime();

        this.onStepChange(this.getCurrentState());
      } else {
        this.finishPractice();
      }
    }

    prevStep() {
      if (this.currentStepIndex > 0) {
        this.currentStepIndex--;
        this.stepTimeRemaining = this.steps[this.currentStepIndex].durationSec;
        this.onStepChange(this.getCurrentState());
      }
    }

    finishPractice() {
      this.stopPractice();
      const settings = storage.getSettings();
      if (settings.soundEnabled) {
        if (settings.bellType === "cathedral-bell") {
          sound.playCathedralBell();
        } else {
          sound.playTibetanBowl();
        }
      }

      if (this.activeDiscipline) {
        const durationCompleted = this.totalDuration - Math.max(0, this.totalTimeRemaining);
        storage.markCompleted(this.activeDiscipline.id, durationCompleted);
        this.onComplete({
          discipline: this.activeDiscipline,
          durationSec: durationCompleted
        });
      }
    }

    stopPractice() {
      this.isRunning = false;
      this.isPaused = false;
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
      this.stopBreathCycle();
    }

    isBreathDriven() {
      if (!this.activeDiscipline) return false;
      return ["breath-prayer", "view-from-above-theoria", "epicurean-tetrapharmakos", "liberation-see-judge-act", "pieris-triple-dialogue", "dhikr-remembrance"].includes(this.activeDiscipline.id);
    }

    startBreathCycle() {
      this.stopBreathCycle();
      if (!this.isBreathDriven()) return;

      let phaseIndex = 0;
      const phases = [
        { name: "inhale", duration: this.breathCadence.inhale, label: "Inhale (Receiving Reason & Solidarity)" },
        { name: "hold-in", duration: this.breathCadence.holdIn, label: "Hold (Deepening Self-Mastery)" },
        { name: "exhale", duration: this.breathCadence.exhale, label: "Exhale (Releasing False Attachments)" },
        { name: "hold-out", duration: this.breathCadence.holdOut, label: "Rest in Imperturbable Peace" }
      ];

      const runPhase = () => {
        if (!this.isRunning) return;
        if (this.isPaused) {
          this.breathPhaseTimer = setTimeout(runPhase, 500);
          return;
        }

        const currentPhase = phases[phaseIndex];
        this.breathState = currentPhase.name;

        this.onBreathCycle({
          phase: currentPhase.name,
          label: currentPhase.label,
          duration: currentPhase.duration,
          phrase: this.getActivePhrase()
        });

        phaseIndex = (phaseIndex + 1) % phases.length;
        this.breathPhaseTimer = setTimeout(runPhase, currentPhase.duration * 1000);
      };

      runPhase();
    }

    stopBreathCycle() {
      if (this.breathPhaseTimer) {
        clearTimeout(this.breathPhaseTimer);
        this.breathPhaseTimer = null;
      }
      this.breathState = "idle";
    }

    getActivePhrase() {
      if (!this.activeDiscipline || !this.activeDiscipline.suggestedPhrases) {
        return { inhale: "Receive Sacred Peace", exhale: "Release all burden" };
      }
      const phrases = this.activeDiscipline.suggestedPhrases;
      return phrases[this.currentPhraseIndex % phrases.length];
    }

    setPhraseIndex(idx) {
      this.currentPhraseIndex = idx;
      this.onBreathCycle({
        phase: this.breathState,
        phrase: this.getActivePhrase(),
        label: ""
      });
    }

    getCurrentState() {
      const currentStep = (this.steps && this.steps[this.currentStepIndex]) ? this.steps[this.currentStepIndex] : null;
      const stepDuration = currentStep ? currentStep.durationSec : 1;
      const stepProgress = Math.max(0, Math.min(1, 1 - (this.stepTimeRemaining / stepDuration)));
      const totalProgress = Math.max(0, Math.min(1, 1 - (this.totalTimeRemaining / (this.totalDuration || 1))));

      return {
        discipline: this.activeDiscipline,
        currentStep,
        stepIndex: this.currentStepIndex,
        totalSteps: this.totalSteps,
        stepTimeRemaining: this.stepTimeRemaining,
        totalTimeRemaining: this.totalTimeRemaining,
        stepProgress,
        totalProgress,
        isPaused: this.isPaused,
        isRunning: this.isRunning,
        isBreath: this.isBreathDriven(),
        breathState: this.breathState,
        phrase: this.getActivePhrase()
      };
    }
  }

  const practice = new PracticeEngine();

  // =========================================================================
  // 5. HORARIUM MANAGER
  // =========================================================================

  class HorariumManager {
    getHours() {
      return storage.getHorarium();
    }

    getCurrentMonasticHour() {
      const hours = this.getHours();
      const now = new Date();
      const currentHourDecimal = now.getHours() + (now.getMinutes() / 60);

      const sorted = [...hours].sort((a, b) => {
        const [hA, mA] = a.hourTime.split(":").map(Number);
        const [hB, mB] = b.hourTime.split(":").map(Number);
        return (hA + mA / 60) - (hB + mB / 60);
      });

      let activeHour = sorted[sorted.length - 1];

      for (let i = 0; i < sorted.length; i++) {
        const [h, m] = sorted[i].hourTime.split(":").map(Number);
        const timeVal = h + (m / 60);
        if (currentHourDecimal >= timeVal) {
          activeHour = sorted[i];
        }
      }

      return activeHour;
    }
  }

  const horarium = new HorariumManager();

  // =========================================================================
  // 5B. ADAPTIVE POLICY ENGINE (CONTEXTUAL BANDIT + PAIRWISE RLHF)
  // =========================================================================

  const MOOD_PRIORS = {
    anxious: { "spiritual-practices": 0.25, "philosophical-audit": 0.2 },
    scattered: { "philosophical-audit": 0.25, "foundational-practices": 0.18 },
    depleted: { "embodied-ascetic": 0.22, "spiritual-practices": 0.2 },
    seeking: { "ethical-social": 0.25, "philosophical-audit": 0.18 },
    grounded: { "foundational-disciplines": 0.22, "ethical-social": 0.18 }
  };

  class AdaptivePolicyEngine {
    constructor() {
      this.state = this.loadState();
    }

    defaultState() {
      return {
        totalUpdates: 0,
        sessionsRated: 0,
        pairwiseVotes: 0,
        weeklyBoosts: 0,
        explorationAlpha: 0.65,
        weights: {
          tradition: {},
          category: {},
          moodCategory: {},
          timeCategory: {}
        },
        elo: {},
        pulls: {},
        feedbackLog: []
      };
    }

    loadState() {
      const def = this.defaultState();
      const saved = storage.getRLPolicy();
      if (!saved || typeof saved !== "object") return def;
      return {
        totalUpdates: Number(saved.totalUpdates) || 0,
        sessionsRated: Number(saved.sessionsRated) || 0,
        pairwiseVotes: Number(saved.pairwiseVotes) || 0,
        weeklyBoosts: Number(saved.weeklyBoosts) || 0,
        explorationAlpha: typeof saved.explorationAlpha === "number" ? saved.explorationAlpha : 0.65,
        weights: {
          tradition: (saved.weights && saved.weights.tradition) || {},
          category: (saved.weights && saved.weights.category) || {},
          moodCategory: (saved.weights && saved.weights.moodCategory) || {},
          timeCategory: (saved.weights && saved.weights.timeCategory) || {}
        },
        elo: saved.elo || {},
        pulls: saved.pulls || {},
        feedbackLog: Array.isArray(saved.feedbackLog) ? saved.feedbackLog.slice(0, 60) : []
      };
    }

    reload() {
      this.state = this.loadState();
      return this.state;
    }

    saveState() {
      storage.saveRLPolicy(this.state);
      return this.state;
    }

    resetPolicy() {
      this.state = this.defaultState();
      this.saveState();
      return this.state;
    }

    setExplorationAlpha(val) {
      const num = parseFloat(val);
      if (!Number.isNaN(num)) {
        this.state.explorationAlpha = Math.max(0.1, Math.min(1.5, num));
        this.saveState();
      }
      return this.state.explorationAlpha;
    }

    detectTimeOfDay() {
      const h = new Date().getHours();
      if (h >= 5 && h < 11) return "morning";
      if (h >= 11 && h < 17) return "midday";
      return "evening";
    }

    priorMoodCategoryBoost(mood, category) {
      return (MOOD_PRIORS[mood] && MOOD_PRIORS[mood][category]) ? MOOD_PRIORS[mood][category] : 0;
    }

    regMean(bucket, key) {
      const entry = bucket && bucket[key];
      if (!entry) return 0;
      return entry.sum / (entry.n + 2);
    }

    updateBucket(bucket, key, reward) {
      if (!key) return;
      if (!bucket[key]) bucket[key] = { sum: 0, n: 0 };
      bucket[key].sum += reward;
      bucket[key].n += 1;
    }

    scoreDiscipline(disc, ctx = {}) {
      const st = this.state;
      const mood = ctx.mood || "grounded";
      const timeOfDay = ctx.timeOfDay || this.detectTimeOfDay();
      const timeBudget = Number(ctx.timeBudget) || 20;

      const tScore = this.regMean(st.weights.tradition, disc.tradition);
      const cScore = this.regMean(st.weights.category, disc.category);
      const mcScore = this.regMean(st.weights.moodCategory, `${mood}::${disc.category}`);
      const tcScore = this.regMean(st.weights.timeCategory, `${timeOfDay}::${disc.category}`);

      const elo = st.elo[disc.id] != null ? st.elo[disc.id] : 1500;
      const eloTerm = 0.45 * ((elo - 1500) / 200);

      const durMin = disc.durationMin || 15;
      const durFit = durMin <= timeBudget ? 0.25 : (durMin <= timeBudget * 1.5 ? 0 : -0.35);

      const rawPrior = this.priorMoodCategoryBoost(mood, disc.category);
      const prior = rawPrior * (2 / (st.totalUpdates + 2));

      const pulls = st.pulls[disc.id] || 0;
      const exploreBonus = st.explorationAlpha * Math.sqrt(Math.log(st.totalUpdates + 2) / (pulls + 1));

      const exploitScore = (tScore * 0.9) + (cScore * 0.9) + (mcScore * 1.15) + (tcScore * 0.85) + eloTerm + durFit + prior;
      const totalScore = exploitScore + exploreBonus;

      const reasons = [];
      if (elo >= 1515) {
        reasons.push(`high pairwise preference (Elo ${Math.round(elo)})`);
      }
      if (mcScore > 0.12 || tScore > 0.12 || cScore > 0.12 || tcScore > 0.12) {
        reasons.push(`learned fit for ${mood} / ${timeOfDay} ${disc.categoryLabel || disc.category}`);
      } else if (rawPrior > 0 && st.totalUpdates < 8) {
        reasons.push(`contextual prior for ${mood} state`);
      }
      if (durMin <= timeBudget) {
        reasons.push(`fits ${durMin}m budget`);
      }
      if (reasons.length === 0) {
        reasons.push(`${disc.traditionLabel || disc.tradition} (${durMin}m)`);
      }

      const reason = reasons.join(" · ");
      const capitalizedReason = reason.charAt(0).toUpperCase() + reason.slice(1);

      return {
        discipline: disc,
        totalScore,
        exploitScore,
        exploreBonus,
        elo,
        pulls,
        reason: capitalizedReason
      };
    }

    getRecommendations(ctx = {}) {
      const all = storage.getAllDisciplines();
      const scored = all.map(d => this.scoreDiscipline(d, ctx));
      const byExploit = [...scored].sort((a, b) => b.exploitScore - a.exploitScore || a.discipline.name.localeCompare(b.discipline.name));

      const exploit = [];
      if (byExploit.length > 0) {
        exploit.push(byExploit[0]);
      }
      if (byExploit.length > 1) {
        const firstTrad = byExploit[0].discipline.tradition;
        const distinctAlt = byExploit.slice(1).find(item =>
          item.discipline.tradition !== firstTrad &&
          (byExploit[1].exploitScore - item.exploitScore) <= 0.3
        );
        exploit.push(distinctAlt || byExploit[1]);
      }

      const chosenIds = new Set(exploit.map(x => x.discipline.id));
      const explorePool = scored
        .filter(x => !chosenIds.has(x.discipline.id))
        .sort((a, b) => {
          const scoreA = a.exploreBonus + (0.5 * a.exploitScore);
          const scoreB = b.exploreBonus + (0.5 * b.exploitScore);
          if (scoreB !== scoreA) return scoreB - scoreA;
          return a.pulls - b.pulls;
        });

      const explore = [];
      if (explorePool.length > 0) {
        const pick = { ...explorePool[0] };
        const tLabel = pick.discipline.traditionLabel || pick.discipline.tradition;
        pick.reason = `High discovery bonus — ${pick.pulls === 0 ? "untried" : "lightly explored"} ${tLabel} practice`;
        explore.push(pick);
      }

      const allRanked = [...scored].sort((a, b) => b.totalScore - a.totalScore);
      return { exploit, explore, allRanked };
    }

    recordSessionFeedback({ disciplineId, value = 4, challenge = 3, mood = "grounded", timeOfDay = null, note = "", isWeeklyBoost = false } = {}) {
      const disc = storage.getDisciplineById(disciplineId);
      if (!disc) return false;

      const st = this.state;
      const tod = timeOfDay || this.detectTimeOfDay();
      const valNum = Math.max(1, Math.min(5, Number(value) || 4));
      const chNum = Math.max(1, Math.min(5, Number(challenge) || 3));
      const cleanNote = (note || "").trim();

      let reward = isWeeklyBoost ? 0.85 : ((valNum - 3) / 2);
      if (cleanNote.length >= 12) reward += 0.1;

      this.updateBucket(st.weights.tradition, disc.tradition, reward);
      this.updateBucket(st.weights.category, disc.category, reward);
      this.updateBucket(st.weights.moodCategory, `${mood}::${disc.category}`, reward);
      this.updateBucket(st.weights.timeCategory, `${tod}::${disc.category}`, reward);

      const curElo = st.elo[disciplineId] != null ? st.elo[disciplineId] : 1500;
      st.elo[disciplineId] = Math.round((curElo + reward * 24) * 10) / 10;
      st.pulls[disciplineId] = (st.pulls[disciplineId] || 0) + 1;
      st.totalUpdates += 1;

      if (isWeeklyBoost) {
        st.weeklyBoosts += 1;
      } else {
        st.sessionsRated += 1;
      }

      st.feedbackLog.unshift({
        id: "fb_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        disciplineId,
        disciplineName: disc.name,
        type: isWeeklyBoost ? "weekly_boost" : "session",
        value: valNum,
        challenge: chNum,
        mood,
        timeOfDay: tod,
        note: cleanNote,
        timestamp: Date.now(),
        dateStr: storage.getTodayStr()
      });
      if (st.feedbackLog.length > 60) st.feedbackLog.length = 60;

      this.saveState();
      return true;
    }

    recordPairwiseChoice(winnerId, loserId, ctx = {}) {
      if (!winnerId || !loserId || winnerId === loserId) return false;
      const win = storage.getDisciplineById(winnerId);
      const lose = storage.getDisciplineById(loserId);
      if (!win || !lose) return false;

      const st = this.state;
      const mood = ctx.mood || "grounded";
      const tod = ctx.timeOfDay || this.detectTimeOfDay();

      const eloW = st.elo[winnerId] != null ? st.elo[winnerId] : 1500;
      const eloL = st.elo[loserId] != null ? st.elo[loserId] : 1500;
      const expW = 1 / (1 + Math.pow(10, (eloL - eloW) / 400));
      const K = 36;
      const delta = K * (1 - expW);

      st.elo[winnerId] = Math.round((eloW + delta) * 10) / 10;
      st.elo[loserId] = Math.round((eloL - delta) * 10) / 10;

      this.updateBucket(st.weights.tradition, win.tradition, 0.35);
      this.updateBucket(st.weights.category, win.category, 0.35);
      this.updateBucket(st.weights.moodCategory, `${mood}::${win.category}`, 0.35);
      this.updateBucket(st.weights.timeCategory, `${tod}::${win.category}`, 0.35);

      this.updateBucket(st.weights.tradition, lose.tradition, -0.35);
      this.updateBucket(st.weights.category, lose.category, -0.35);
      this.updateBucket(st.weights.moodCategory, `${mood}::${lose.category}`, -0.35);
      this.updateBucket(st.weights.timeCategory, `${tod}::${lose.category}`, -0.35);

      st.pulls[winnerId] = (st.pulls[winnerId] || 0) + 1;
      st.pulls[loserId] = (st.pulls[loserId] || 0) + 1;
      st.totalUpdates += 1;
      st.pairwiseVotes += 1;

      st.feedbackLog.unshift({
        id: "pw_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        disciplineId: winnerId,
        disciplineName: win.name,
        loserId,
        loserName: lose.name,
        type: "pairwise",
        value: 5,
        challenge: 3,
        mood,
        timeOfDay: tod,
        note: `Preferred over ${lose.name}`,
        timestamp: Date.now(),
        dateStr: storage.getTodayStr()
      });
      if (st.feedbackLog.length > 60) st.feedbackLog.length = 60;

      this.saveState();
      return true;
    }

    recordJournalSignal(disciplineId, moodLabel = "Contemplative", contentLength = 0) {
      const disc = storage.getDisciplineById(disciplineId);
      if (!disc) return false;

      const lower = String(moodLabel || "").toLowerCase();
      let mappedMood = "grounded";
      if (lower.includes("struggl") || lower.includes("dry") || lower.includes("han")) mappedMood = "anxious";
      else if (lower.includes("audit") || lower.includes("contemplat")) mappedMood = "seeking";

      const st = this.state;
      const reward = contentLength >= 80 ? 0.45 : 0.25;
      const tod = this.detectTimeOfDay();

      this.updateBucket(st.weights.tradition, disc.tradition, reward);
      this.updateBucket(st.weights.category, disc.category, reward);
      this.updateBucket(st.weights.moodCategory, `${mappedMood}::${disc.category}`, reward);
      this.updateBucket(st.weights.timeCategory, `${tod}::${disc.category}`, reward);

      const curElo = st.elo[disciplineId] != null ? st.elo[disciplineId] : 1500;
      st.elo[disciplineId] = Math.round((curElo + reward * 16) * 10) / 10;
      st.pulls[disciplineId] = (st.pulls[disciplineId] || 0) + 1;
      st.totalUpdates += 1;

      st.feedbackLog.unshift({
        id: "jr_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        disciplineId,
        disciplineName: disc.name,
        type: "journal",
        value: contentLength >= 80 ? 5 : 4,
        challenge: 3,
        mood: mappedMood,
        timeOfDay: tod,
        note: `Journal reflection (${contentLength} chars)`,
        timestamp: Date.now(),
        dateStr: storage.getTodayStr()
      });
      if (st.feedbackLog.length > 60) st.feedbackLog.length = 60;

      this.saveState();
      return true;
    }

    getNextPairwiseMatchup(excludeKey = null) {
      const all = storage.getAllDisciplines();
      if (all.length < 2) return null;

      const st = this.state;
      const historyIds = new Set();
      Object.values(storage.getHistory()).forEach(arr => {
        if (Array.isArray(arr)) arr.forEach(id => historyIds.add(id));
      });

      const anchors = all.filter(d => (st.pulls[d.id] || 0) > 0 || historyIds.has(d.id));
      const poolA = anchors.length > 0 ? anchors : all;
      const shuffledA = [...poolA].sort(() => Math.random() - 0.5);
      const discA = shuffledA[0];
      const eloA = st.elo[discA.id] != null ? st.elo[discA.id] : 1500;

      const candidatesB = all
        .filter(d => d.id !== discA.id)
        .map(d => {
          const eloB = st.elo[d.id] != null ? st.elo[d.id] : 1500;
          const pairKey = [discA.id, d.id].sort().join("::");
          const penalty = pairKey === excludeKey ? 1000 : 0;
          const tradBonus = d.tradition !== discA.tradition ? -80 : 0;
          const eloGap = Math.abs(eloA - eloB);
          return { d, score: penalty + tradBonus + eloGap + (Math.random() * 65) };
        })
        .sort((a, b) => a.score - b.score);

      const discB = candidatesB[0].d;
      return [discA, discB];
    }

    generatePersonalizedRule(options = {}) {
      const timeBudget = Number(options.timeBudgetPerSlot) || 20;
      const enforceDiversity = options.enforceDiversity !== false;
      const includeDiscovery = options.includeDiscovery !== false;
      const all = storage.getAllDisciplines();

      const slotSpecs = [
        { id: "lauds", name: "Lauds (Morning)", hourTime: "07:00", timeOfDay: "morning", mood: "scattered" },
        { id: "sext", name: "Sext (Midday)", hourTime: "12:00", timeOfDay: "midday", mood: "grounded" },
        { id: "vespers", name: "Vespers (Evening)", hourTime: "18:00", timeOfDay: "evening", mood: "depleted" },
        { id: "compline", name: "Compline (Night Audit)", hourTime: "21:30", timeOfDay: "evening", mood: "anxious" }
      ];

      const usedIds = new Set();
      const usedCategories = new Set();
      const slots = [];

      slotSpecs.forEach((spec, idx) => {
        const isDiscoverySlot = includeDiscovery && idx === 2;
        const scored = all
          .filter(d => !usedIds.has(d.id))
          .map(d => this.scoreDiscipline(d, { mood: spec.mood, timeOfDay: spec.timeOfDay, timeBudget }));

        let pool = scored;
        if (enforceDiversity) {
          const unusedCatPool = scored.filter(s => !usedCategories.has(s.discipline.category));
          if (unusedCatPool.length > 0) pool = unusedCatPool;
        }

        if (isDiscoverySlot) {
          pool.sort((a, b) => (b.exploreBonus + 0.45 * b.exploitScore) - (a.exploreBonus + 0.45 * a.exploitScore));
        } else {
          pool.sort((a, b) => b.exploitScore - a.exploitScore || a.discipline.name.localeCompare(b.discipline.name));
        }

        const chosen = pool[0];
        if (chosen) {
          usedIds.add(chosen.discipline.id);
          usedCategories.add(chosen.discipline.category);
          slots.push({
            id: spec.id,
            name: spec.name,
            hourTime: spec.hourTime,
            isDiscovery: isDiscoverySlot,
            discipline: chosen.discipline,
            elo: chosen.elo,
            rationale: isDiscoverySlot
              ? `Discovery slot: ${chosen.discipline.traditionLabel || chosen.discipline.tradition} widens your weekly horizons`
              : chosen.reason
          });
        }
      });

      return {
        slots,
        diverseCategories: usedCategories.size
      };
    }

    applyRuleToHorarium(ruleSlots) {
      if (!Array.isArray(ruleSlots) || ruleSlots.length === 0) return false;
      const hours = storage.getHorarium().map(h => ({ ...h }));
      const slotMap = new Map(ruleSlots.map(s => [s.id, s]));

      const updated = hours.map(h => {
        const match = slotMap.get(h.id);
        if (!match || !match.discipline) return h;
        return {
          ...h,
          disciplineId: match.discipline.id,
          desc: `${match.discipline.name} (${match.isDiscovery ? "Discovery" : "Adaptive Rule"})`
        };
      });

      return storage.saveHorarium(updated);
    }

    getInspectorSummary() {
      const st = this.state;
      const all = storage.getAllDisciplines();
      const exploredCount = all.filter(d => (st.pulls[d.id] || 0) > 0).length;

      const traditionAffinities = TRADITIONS
        .filter(t => t.id !== "all")
        .map(t => ({
          id: t.id,
          label: t.label,
          score: this.regMean(st.weights.tradition, t.id),
          count: (st.weights.tradition[t.id] && st.weights.tradition[t.id].n) || 0
        }))
        .sort((a, b) => b.score - a.score);

      const categoryAffinities = CATEGORIES
        .filter(c => c.id !== "all")
        .map(c => ({
          id: c.id,
          label: c.label,
          score: this.regMean(st.weights.category, c.id),
          count: (st.weights.category[c.id] && st.weights.category[c.id].n) || 0
        }))
        .sort((a, b) => b.score - a.score);

      const topPractices = all
        .map(d => ({
          discipline: d,
          elo: st.elo[d.id] != null ? st.elo[d.id] : 1500,
          pulls: st.pulls[d.id] || 0,
          score: this.scoreDiscipline(d, { mood: "grounded", timeOfDay: this.detectTimeOfDay(), timeBudget: 25 }).exploitScore
        }))
        .sort((a, b) => (b.elo - a.elo) || (b.score - a.score))
        .slice(0, 6);

      return {
        totalUpdates: st.totalUpdates,
        sessionsRated: st.sessionsRated,
        pairwiseVotes: st.pairwiseVotes,
        weeklyBoosts: st.weeklyBoosts,
        explorationAlpha: st.explorationAlpha,
        exploredCount,
        totalDisciplines: all.length,
        traditionAffinities,
        categoryAffinities,
        topPractices,
        recentFeedback: st.feedbackLog.slice(0, 8)
      };
    }
  }

  const rlEngine = new AdaptivePolicyEngine();

  // =========================================================================
  // 6. MAIN APPLICATION ORCHESTRATOR
  // =========================================================================

  class OrthopraxisApp {
    constructor() {
      this.activeTab = "catalog";
      this.activeTradition = "all";
      this.activeCategory = "all";
      this.searchQuery = "";
      this.selectedDiscipline = null;

      this.rlMood = "grounded";
      this.rlTimeBudget = 20;
      this.rlTimeOfDay = rlEngine.detectTimeOfDay();
      this.rlCurrentPair = null;
      this.rlDraftRule = null;
      this.postRlValue = 4;
      this.postRlChallenge = 3;

      this.init();
    }

    init() {
      this.applySavedTheme();
      this.setupEventListeners();
      this.setupPracticeCallbacks();
      this.renderAll();
      this.startHorariumClock();
      this.refreshLucideIcons();
    }

    applySavedTheme() {
      const settings = storage.getSettings();
      document.body.className = settings.theme || "theme-midnight";
      sound.setVolume(settings.audioVolume || 0.75);
      sound.setAmbientVolume(settings.ambientVolume || 0.35);
      if (settings.ambientSound && settings.ambientSound !== "none") {
        sound.setAmbientSound(settings.ambientSound);
      }
    }

    setTheme(themeName) {
      document.body.className = themeName;
      storage.saveSettings({ theme: themeName });
      this.showToast(`Theme set to ${this.getThemeDisplayName(themeName)}`);
    }

    getThemeDisplayName(themeName) {
      switch (themeName) {
        case "theme-midnight": return "Monastery Midnight";
        case "theme-parchment": return "Vatican Parchment";
        case "theme-hermitage": return "Forest Hermitage";
        case "theme-celestial": return "Celestial Solitude";
        default: return themeName;
      }
    }

    switchTab(tabId) {
      this.activeTab = tabId;
      document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tabId);
      });

      document.querySelectorAll(".tab-view").forEach(view => {
        view.classList.toggle("active", view.id === `tab-${tabId}`);
      });

      if (tabId === "adaptive") {
        this.renderAdaptive();
      } else if (tabId === "grecoroman") {
        this.renderGrecoRoman();
      } else if (tabId === "liberation") {
        this.renderLiberation();
      } else if (tabId === "tracker") {
        this.renderTracker();
      } else if (tabId === "horarium") {
        this.renderHorarium();
      } else if (tabId === "journal") {
        this.renderJournal();
      } else if (tabId === "philosophy") {
        this.renderPhilosophy();
      } else if (tabId === "catalog") {
        this.renderCatalog();
      }

      this.refreshLucideIcons();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    setupEventListeners() {
      // Nav Tabs
      document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.addEventListener("click", () => this.switchTab(btn.dataset.tab));
      });

      // Header Hour Pill
      document.getElementById("header-hour-pill")?.addEventListener("click", () => this.switchTab("horarium"));

      // Search Bar
      document.getElementById("catalog-search")?.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderCatalog();
      });

      // Traditions Chips
      document.getElementById("traditions-chips-wrap")?.addEventListener("click", (e) => {
        const chip = e.target.closest(".tradition-chip-btn");
        if (chip) {
          this.activeTradition = chip.dataset.tradition;
          document.querySelectorAll(".tradition-chip-btn").forEach(c => c.classList.remove("active"));
          chip.classList.add("active");
          this.renderCatalog();
        }
      });

      // Category Chips
      document.getElementById("category-chips-wrap")?.addEventListener("click", (e) => {
        const chip = e.target.closest(".chip-btn");
        if (chip) {
          this.activeCategory = chip.dataset.category;
          document.querySelectorAll(".chip-btn").forEach(c => c.classList.remove("active"));
          chip.classList.add("active");
          this.renderCatalog();
        }
      });

      // Theme toggle
      document.getElementById("theme-toggle-btn")?.addEventListener("click", () => this.openModal("modal-theme-select"));

      // Sound settings
      document.getElementById("sound-settings-btn")?.addEventListener("click", () => {
        this.openModal("modal-sound-settings");
        this.populateSoundSettings();
      });

      // Add Custom
      document.getElementById("btn-add-custom")?.addEventListener("click", () => this.openModal("modal-custom-discipline"));

      // New Journal
      document.getElementById("btn-new-journal")?.addEventListener("click", () => this.openJournalModal());

      // Data Manage
      document.getElementById("btn-data-manage")?.addEventListener("click", () => this.openModal("modal-data-manage"));

      document.getElementById("btn-import-json")?.addEventListener("click", () => {
        document.getElementById("import-json-input")?.click();
      });

      document.getElementById("import-json-input")?.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const parsed = JSON.parse(ev.target.result);
            if (storage.importAllData(parsed)) {
              this.applySavedTheme();
              this.renderAll();
              this.closeAllModals();
              this.showToast("Backup restored successfully!");
            } else {
              this.showToast("Invalid backup JSON format.");
            }
          } catch (err) {
            this.showToast("Failed to parse backup JSON file.");
          } finally {
            e.target.value = "";
          }
        };
        reader.readAsText(file);
      });

      document.getElementById("btn-clear-data")?.addEventListener("click", () => {
        if (confirm("Are you sure you want to permanently clear all Orthopraxis data, completions, custom habits, and journal entries?")) {
          storage.clearAllData();
          sound.setAmbientSound("none");
          this.applySavedTheme();
          this.renderAll();
          this.closeAllModals();
          this.showToast("All local Orthopraxis data cleared.");
        }
      });

      // Modal Close
      document.querySelectorAll(".modal-close-btn, .modal-overlay").forEach(el => {
        el.addEventListener("click", (e) => {
          if (e.target === el || e.target.closest(".modal-close-btn")) {
            this.closeAllModals();
          }
        });
      });

      document.querySelectorAll(".modal-content").forEach(content => {
        content.addEventListener("click", e => e.stopPropagation());
      });

      // Form Submissions
      document.getElementById("form-custom-discipline")?.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleCustomDisciplineSubmit();
      });

      document.getElementById("form-journal-entry")?.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleJournalSubmit();
      });

      // Test Bell
      document.getElementById("btn-test-bell")?.addEventListener("click", () => {
        const type = document.getElementById("setting-bell-type").value;
        if (type === "cathedral-bell") sound.playCathedralBell();
        else sound.playTibetanBowl();
      });

      // Adaptive Guide Controls
      document.getElementById("rl-mood-pills")?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-mood]");
        if (!btn) return;
        this.rlMood = btn.dataset.mood;
        document.querySelectorAll("#rl-mood-pills .chip-btn").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        this.renderAdaptiveRecs();
      });

      document.getElementById("rl-time-pills")?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-time]");
        if (!btn) return;
        this.rlTimeBudget = parseInt(btn.dataset.time, 10) || 20;
        document.querySelectorAll("#rl-time-pills .chip-btn").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        this.rlDraftRule = null;
        this.renderAdaptiveRecs();
        this.renderAdaptiveRule();
      });

      document.getElementById("rl-tod-pills")?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-tod]");
        if (!btn) return;
        this.rlTimeOfDay = btn.dataset.tod;
        document.querySelectorAll("#rl-tod-pills .chip-btn").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        this.renderAdaptiveRecs();
      });

      document.getElementById("rl-explore-slider")?.addEventListener("input", (e) => {
        const alpha = rlEngine.setExplorationAlpha(e.target.value);
        const valEl = document.getElementById("rl-explore-val");
        if (valEl) valEl.textContent = alpha.toFixed(2);
        this.rlDraftRule = null;
        this.renderAdaptiveRecs();
        this.renderAdaptiveRule();
        this.renderAdaptiveInspector();
      });

      document.getElementById("btn-rl-regen-rule")?.addEventListener("click", () => {
        this.rlDraftRule = null;
        this.renderAdaptiveRule();
        this.showToast("Generated a fresh personalized Rule of Life!");
      });

      document.getElementById("btn-rl-apply-rule")?.addEventListener("click", () => {
        if (!this.rlDraftRule) {
          this.rlDraftRule = this.buildDraftRuleFromUi();
        }
        if (this.rlDraftRule && rlEngine.applyRuleToHorarium(this.rlDraftRule.slots)) {
          this.renderHorarium();
          this.showToast("Personalized Rule applied to Rule of Life (Horarium)!");
        }
      });

      document.getElementById("rl-rule-diverse")?.addEventListener("change", () => {
        this.rlDraftRule = null;
        this.renderAdaptiveRule();
      });

      document.getElementById("rl-rule-discovery")?.addEventListener("change", () => {
        this.rlDraftRule = null;
        this.renderAdaptiveRule();
      });

      document.getElementById("btn-rl-reset-policy")?.addEventListener("click", () => {
        if (confirm("Reset all learned Adaptive Guide preferences, Elo rankings, and feedback signals?")) {
          rlEngine.resetPolicy();
          this.rlCurrentPair = null;
          this.rlDraftRule = null;
          this.renderAdaptive();
          this.showToast("Adaptive Guide policy reset.");
        }
      });

      document.getElementById("post-rl-value-group")?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-val]");
        if (!btn) return;
        this.postRlValue = parseInt(btn.dataset.val, 10) || 4;
        document.querySelectorAll("#post-rl-value-group .rl-rate-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });

      document.getElementById("post-rl-challenge-group")?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-val]");
        if (!btn) return;
        this.postRlChallenge = parseInt(btn.dataset.val, 10) || 3;
        document.querySelectorAll("#post-rl-challenge-group .rl-rate-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });

      // Keyboard Shortcuts
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this.closeAllModals();
        if (e.code === "Space" && this.activeTab === "practice" && practice.isRunning && e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA") {
          e.preventDefault();
          document.getElementById("studio-btn-toggle")?.click();
        }
      });
    }

    printRule() {
      this.closeAllModals();
      this.switchTab("horarium");
      setTimeout(() => window.print(), 150);
    }

    setupPracticeCallbacks() {
      practice.onTick = (state) => this.updateStudioTimerDisplay(state);
      practice.onStepChange = (state) => this.renderStudioActiveState(state);
      practice.onBreathCycle = (breathInfo) => this.updateBreathOrb(breathInfo);
      practice.onComplete = ({ discipline, durationSec }) => {
        this.renderStudio();
        this.renderCatalog();
        this.openPostPracticeReflection(discipline, durationSec);
      };
    }

    syncAdaptiveContextPills() {
      document.querySelectorAll("#rl-mood-pills .chip-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.mood === this.rlMood);
      });
      document.querySelectorAll("#rl-time-pills .chip-btn").forEach(btn => {
        btn.classList.toggle("active", parseInt(btn.dataset.time, 10) === this.rlTimeBudget);
      });
      document.querySelectorAll("#rl-tod-pills .chip-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tod === this.rlTimeOfDay);
      });
      const slider = document.getElementById("rl-explore-slider");
      const valEl = document.getElementById("rl-explore-val");
      const alpha = rlEngine.state.explorationAlpha || 0.65;
      if (slider) slider.value = String(alpha);
      if (valEl) valEl.textContent = alpha.toFixed(2);
    }

    buildDraftRuleFromUi() {
      const divEl = document.getElementById("rl-rule-diverse");
      const discEl = document.getElementById("rl-rule-discovery");
      return rlEngine.generatePersonalizedRule({
        timeBudgetPerSlot: this.rlTimeBudget,
        enforceDiversity: divEl ? divEl.checked !== false : true,
        includeDiscovery: discEl ? discEl.checked !== false : true
      });
    }

    renderAdaptive() {
      const heroBadge = document.getElementById("rl-hero-status");
      if (heroBadge) {
        const n = rlEngine.state.totalUpdates;
        heroBadge.textContent = n > 0 ? `${n} Reflection Signal${n === 1 ? "" : "s"} Learned` : "Cold-Start Policy Ready";
      }
      this.syncAdaptiveContextPills();
      this.renderAdaptiveRecs();
      this.renderAdaptivePairwise();
      this.renderAdaptiveWeekly();
      this.renderAdaptiveRule();
      this.renderAdaptiveInspector();
      this.refreshLucideIcons();
    }

    renderAdaptiveRecs() {
      const grid = document.getElementById("adaptive-recs-grid");
      if (!grid) return;

      const { exploit, explore } = rlEngine.getRecommendations({
        mood: this.rlMood,
        timeOfDay: this.rlTimeOfDay,
        timeBudget: this.rlTimeBudget
      });

      const cards = [
        ...exploit.map(item => ({ ...item, mode: "exploit" })),
        ...explore.map(item => ({ ...item, mode: "explore" }))
      ];

      grid.innerHTML = cards.map(item => {
        const d = item.discipline;
        const isExplore = item.mode === "explore";
        const badgeCls = isExplore ? "rl-badge-explore" : "rl-badge-exploit";
        const badgeLabel = isExplore ? "Discovery Pick (Explore)" : "Best Fit (Exploit)";
        return `
          <div class="rl-rec-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="${badgeCls}">${badgeLabel}</span>
              <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">Elo ${Math.round(item.elo)} &middot; ${d.durationMin || 15}m</span>
            </div>

            <div>
              <h4 style="font-family:var(--font-serif); font-size:1.08rem; color:var(--text-primary); margin-bottom:0.2rem;">${this.escapeHtml(d.name)}</h4>
              <div style="font-size:0.78rem; color:var(--accent-gold);">${this.escapeHtml(d.traditionLabel || d.tradition)} &middot; ${this.escapeHtml(d.categoryLabel || d.category)}</div>
            </div>

            <p style="font-size:0.84rem; color:var(--text-secondary); line-height:1.45; margin:0;">${this.escapeHtml(d.shortDesc || "")}</p>

            <div class="rl-rec-reason">
              <strong>Why selected:</strong> ${this.escapeHtml(item.reason)}
            </div>

            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn-primary" data-action="rl-start" data-id="${this.escapeHtml(d.id)}" style="flex:1; justify-content:center; padding:0.45rem 0.7rem; font-size:0.82rem;">
                <i data-lucide="play"></i>
                Start Practice
              </button>
              <button type="button" class="btn-secondary" data-action="rl-details" data-id="${this.escapeHtml(d.id)}" style="padding:0.45rem 0.7rem; font-size:0.82rem;">
                Guide
              </button>
            </div>

            <div style="border-top:1px solid var(--border-subtle); padding-top:0.55rem; display:flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap;">
              <span style="font-size:0.73rem; color:var(--text-muted); font-weight:600;">Quick Value Rate:</span>
              <div class="rl-rating-row">
                ${[1, 2, 3, 4, 5].map(v => `<button type="button" class="rl-rate-btn" data-action="rl-quick-rate" data-id="${this.escapeHtml(d.id)}" data-val="${v}" title="Rate value ${v}/5">${v}</button>`).join("")}
              </div>
            </div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll("[data-action='rl-start']").forEach(btn => {
        btn.addEventListener("click", () => this.launchPractice(btn.dataset.id));
      });
      grid.querySelectorAll("[data-action='rl-details']").forEach(btn => {
        btn.addEventListener("click", () => this.openDisciplineDetail(btn.dataset.id));
      });
      grid.querySelectorAll("[data-action='rl-quick-rate']").forEach(btn => {
        btn.addEventListener("click", () => {
          const val = parseInt(btn.dataset.val, 10) || 4;
          rlEngine.recordSessionFeedback({
            disciplineId: btn.dataset.id,
            value: val,
            challenge: 3,
            mood: this.rlMood,
            timeOfDay: this.rlTimeOfDay
          });
          this.rlDraftRule = null;
          this.renderAdaptive();
          this.showToast(`Recorded value rating (${val}/5) — policy updated!`);
        });
      });
    }

    renderAdaptivePairwise() {
      const box = document.getElementById("rl-pairwise-box");
      if (!box) return;

      if (!this.rlCurrentPair || !this.rlCurrentPair[0] || !this.rlCurrentPair[1]) {
        this.rlCurrentPair = rlEngine.getNextPairwiseMatchup();
      }
      if (!this.rlCurrentPair) {
        box.innerHTML = `<p style="color:var(--text-muted); font-size:0.88rem;">Add at least two disciplines to train pairwise preferences.</p>`;
        return;
      }

      const [a, b] = this.rlCurrentPair;
      const eloA = Math.round(rlEngine.state.elo[a.id] != null ? rlEngine.state.elo[a.id] : 1500);
      const eloB = Math.round(rlEngine.state.elo[b.id] != null ? rlEngine.state.elo[b.id] : 1500);

      box.innerHTML = `
        <div class="rl-pairwise-grid">
          <div class="rl-vs-card">
            <div>
              <div style="font-size:0.74rem; color:var(--accent-gold); font-weight:700; margin-bottom:0.25rem;">${this.escapeHtml(a.traditionLabel || a.tradition)} &middot; Elo ${eloA}</div>
              <h4 style="font-family:var(--font-serif); font-size:1.02rem; color:var(--text-primary); margin-bottom:0.35rem;">${this.escapeHtml(a.name)}</h4>
              <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">${this.escapeHtml(a.shortDesc || "")}</p>
            </div>
            <button type="button" class="btn-primary" data-action="rl-vote-pair" data-winner="${this.escapeHtml(a.id)}" data-loser="${this.escapeHtml(b.id)}" style="justify-content:center; width:100%;">
              Prefer This Practice
            </button>
          </div>

          <div class="rl-vs-card">
            <div>
              <div style="font-size:0.74rem; color:var(--accent-gold); font-weight:700; margin-bottom:0.25rem;">${this.escapeHtml(b.traditionLabel || b.tradition)} &middot; Elo ${eloB}</div>
              <h4 style="font-family:var(--font-serif); font-size:1.02rem; color:var(--text-primary); margin-bottom:0.35rem;">${this.escapeHtml(b.name)}</h4>
              <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">${this.escapeHtml(b.shortDesc || "")}</p>
            </div>
            <button type="button" class="btn-primary" data-action="rl-vote-pair" data-winner="${this.escapeHtml(b.id)}" data-loser="${this.escapeHtml(a.id)}" style="justify-content:center; width:100%;">
              Prefer This Practice
            </button>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span style="font-size:0.78rem; color:var(--text-muted);">Votes update Bradley&ndash;Terry Elo &amp; tradition weights immediately.</span>
          <button type="button" class="btn-secondary" id="btn-rl-skip-pair" style="padding:0.35rem 0.75rem; font-size:0.8rem;">
            Skip / New Pair
          </button>
        </div>
      `;

      const pairKey = [a.id, b.id].sort().join("::");
      box.querySelectorAll("[data-action='rl-vote-pair']").forEach(btn => {
        btn.addEventListener("click", () => {
          rlEngine.recordPairwiseChoice(btn.dataset.winner, btn.dataset.loser, {
            mood: this.rlMood,
            timeOfDay: this.rlTimeOfDay
          });
          this.rlCurrentPair = rlEngine.getNextPairwiseMatchup(pairKey);
          this.rlDraftRule = null;
          this.renderAdaptive();
          this.showToast("Preference recorded — Elo ratings & policy updated!");
        });
      });

      document.getElementById("btn-rl-skip-pair")?.addEventListener("click", () => {
        this.rlCurrentPair = rlEngine.getNextPairwiseMatchup(pairKey);
        this.renderAdaptivePairwise();
      });
    }

    renderAdaptiveWeekly() {
      const box = document.getElementById("rl-weekly-box");
      if (!box) return;

      const candidateIds = [];
      const seen = new Set();
      storage.getSessionLogs().forEach(log => {
        if (log.disciplineId && !seen.has(log.disciplineId)) {
          seen.add(log.disciplineId);
          candidateIds.push(log.disciplineId);
        }
      });
      rlEngine.state.feedbackLog.forEach(fb => {
        if (fb.disciplineId && !seen.has(fb.disciplineId)) {
          seen.add(fb.disciplineId);
          candidateIds.push(fb.disciplineId);
        }
      });
      Object.values(storage.getHistory()).forEach(arr => {
        if (Array.isArray(arr)) {
          arr.forEach(id => {
            if (!seen.has(id)) {
              seen.add(id);
              candidateIds.push(id);
            }
          });
        }
      });

      const recentDiscs = candidateIds.slice(0, 4).map(id => storage.getDisciplineById(id)).filter(Boolean);
      const logs = rlEngine.state.feedbackLog.slice(0, 4);

      const boostHtml = recentDiscs.length > 0
        ? recentDiscs.map(d => `
            <div class="rl-weekly-item">
              <div style="min-width:0;">
                <div style="font-weight:600; color:var(--text-primary); font-size:0.86rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${this.escapeHtml(d.name)}</div>
                <div style="font-size:0.74rem; color:var(--text-muted);">${this.escapeHtml(d.traditionLabel || d.tradition)}</div>
              </div>
              <button type="button" class="btn-secondary" data-action="rl-weekly-boost" data-id="${this.escapeHtml(d.id)}" style="padding:0.3rem 0.65rem; font-size:0.76rem; flex-shrink:0;">
                + Lasting Value
              </button>
            </div>
          `).join("")
        : `<p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:0.5rem;">Complete a practice session or quick-rate one to unlock delayed retrospective boosts.</p>`;

      const historyHtml = logs.length > 0
        ? `
          <div style="margin-top:0.9rem; border-top:1px solid var(--border-subtle); padding-top:0.75rem;">
            <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--text-muted); font-weight:700; margin-bottom:0.45rem;">Recent Training Signals</div>
            ${logs.map(fb => `
              <div style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:0.35rem; line-height:1.35;">
                <strong style="color:var(--text-primary);">${this.escapeHtml(fb.disciplineName || fb.disciplineId)}</strong>
                &middot; ${this.escapeHtml(fb.type.replace("_", " "))}
                ${fb.note ? `— <em>${this.escapeHtml(fb.note)}</em>` : ""}
              </div>
            `).join("")}
          </div>
        `
        : "";

      box.innerHTML = `<div class="rl-weekly-list">${boostHtml}</div>${historyHtml}`;

      box.querySelectorAll("[data-action='rl-weekly-boost']").forEach(btn => {
        btn.addEventListener("click", () => {
          rlEngine.recordSessionFeedback({
            disciplineId: btn.dataset.id,
            value: 5,
            challenge: 4,
            mood: this.rlMood,
            timeOfDay: this.rlTimeOfDay,
            note: "Delayed retrospective boost",
            isWeeklyBoost: true
          });
          this.rlDraftRule = null;
          this.renderAdaptive();
          this.showToast("Delayed value boost applied to your policy!");
        });
      });
    }

    renderAdaptiveRule() {
      const grid = document.getElementById("rl-rule-grid");
      if (!grid) return;

      if (!this.rlDraftRule) {
        this.rlDraftRule = this.buildDraftRuleFromUi();
      }
      const { slots } = this.rlDraftRule;

      grid.innerHTML = slots.map(slot => `
        <div class="rl-rule-slot">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <strong style="font-size:0.84rem; color:var(--accent-gold);">${this.escapeHtml(slot.name)} &middot; ${this.escapeHtml(slot.hourTime)}</strong>
            <span class="${slot.isDiscovery ? "rl-badge-explore" : "rl-badge-exploit"}">${slot.isDiscovery ? "Discovery" : "Anchor"}</span>
          </div>
          <h4 style="font-family:var(--font-serif); font-size:1.05rem; color:var(--text-primary); margin:0.15rem 0;">${this.escapeHtml(slot.discipline.name)}</h4>
          <div style="font-size:0.78rem; color:var(--text-muted);">${this.escapeHtml(slot.discipline.traditionLabel || "")} &middot; ${this.escapeHtml(slot.discipline.categoryLabel || "")} &middot; ${slot.discipline.durationMin || 15}m</div>
          <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4; margin:0.25rem 0;">${this.escapeHtml(slot.rationale)}</p>
          <div style="margin-top:auto; padding-top:0.35rem; display:flex; gap:0.5rem;">
            <button type="button" class="btn-secondary" data-action="rule-practice" data-id="${this.escapeHtml(slot.discipline.id)}" style="padding:0.35rem 0.75rem; font-size:0.78rem;">
              <i data-lucide="play"></i>
              Practice Now
            </button>
          </div>
        </div>
      `).join("");

      grid.querySelectorAll("[data-action='rule-practice']").forEach(btn => {
        btn.addEventListener("click", () => this.launchPractice(btn.dataset.id));
      });
    }

    renderAdaptiveInspector() {
      const wrap = document.getElementById("rl-inspector-wrap");
      if (!wrap) return;

      const sum = rlEngine.getInspectorSummary();
      const renderAffinityBars = (list) => list.slice(0, 6).map(item => {
        const pct = Math.max(8, Math.min(100, Math.round(((item.score + 1) / 2) * 100)));
        const sign = item.score >= 0 ? "+" : "";
        return `
          <div class="rl-bar-row">
            <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--text-secondary);" title="${this.escapeHtml(item.label)}">${this.escapeHtml(item.label)}</span>
            <div class="rl-bar-track"><div class="rl-bar-fill" style="width:${pct}%;"></div></div>
            <span style="text-align:right; color:var(--text-primary); font-weight:700;">${sign}${item.score.toFixed(2)}</span>
          </div>
        `;
      }).join("");

      wrap.innerHTML = `
        <div class="rl-stat-strip">
          <div class="rl-stat-tile">
            <div style="font-size:1.35rem; font-weight:700; color:var(--accent-gold);">${sum.totalUpdates}</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">Total Training Signals</div>
          </div>
          <div class="rl-stat-tile">
            <div style="font-size:1.35rem; font-weight:700; color:var(--text-primary);">${sum.sessionsRated}</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">Sessions Rated</div>
          </div>
          <div class="rl-stat-tile">
            <div style="font-size:1.35rem; font-weight:700; color:var(--text-primary);">${sum.pairwiseVotes}</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">Pairwise Votes</div>
          </div>
          <div class="rl-stat-tile">
            <div style="font-size:1.35rem; font-weight:700; color:#38BDF8;">${sum.exploredCount} / ${sum.totalDisciplines}</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">Disciplines Explored</div>
          </div>
        </div>

        <div class="rl-inspector-grid">
          <div>
            <h4 style="font-size:0.82rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--text-muted); margin-bottom:0.65rem;">Tradition Affinities</h4>
            ${renderAffinityBars(sum.traditionAffinities)}
          </div>
          <div>
            <h4 style="font-size:0.82rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--text-muted); margin-bottom:0.65rem;">Category Weights</h4>
            ${renderAffinityBars(sum.categoryAffinities)}
          </div>
          <div>
            <h4 style="font-size:0.82rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--text-muted); margin-bottom:0.65rem;">Top Learned Practices (Elo)</h4>
            ${sum.topPractices.map(p => `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; font-size:0.8rem; padding:0.32rem 0; border-bottom:1px solid var(--border-subtle);">
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--text-primary);">${this.escapeHtml(p.discipline.name)}</span>
                <span style="color:var(--accent-gold); font-weight:700; flex-shrink:0;">Elo ${Math.round(p.elo)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    renderCatalog() {
      const grid = document.getElementById("disciplines-grid");
      if (!grid) return;

      const all = storage.getAllDisciplines();
      let filtered = all;

      if (this.activeTradition !== "all") {
        filtered = filtered.filter(d => d.tradition === this.activeTradition);
      }

      if (this.activeCategory !== "all") {
        filtered = filtered.filter(d => d.category === this.activeCategory);
      }

      if (this.searchQuery) {
        filtered = filtered.filter(d => {
          const text = `${d.name} ${d.latinName || ""} ${d.traditionLabel || ""} ${d.shortDesc || ""} ${(d.tags || []).join(" ")} ${(d.habitBenefits || []).join(" ")}`.toLowerCase();
          return text.includes(this.searchQuery);
        });
      }

      TRADITIONS.forEach(trad => {
        const countEl = document.getElementById(`count-trad-${trad.id}`);
        if (countEl) {
          const tCount = trad.id === "all" ? all.length : all.filter(d => d.tradition === trad.id).length;
          countEl.textContent = tCount;
        }
      });

      CATEGORIES.forEach(cat => {
        const countEl = document.getElementById(`count-${cat.id}`);
        if (countEl) {
          const cCount = cat.id === "all" ? all.length : all.filter(d => d.category === cat.id).length;
          countEl.textContent = cCount;
        }
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
            <i data-lucide="search-x" style="width: 48px; height: 48px; margin-bottom: 1rem; color: var(--accent-gold);"></i>
            <h3 style="font-family: var(--font-serif); font-size: 1.3rem; color: var(--text-primary);">No Disciplines Found</h3>
            <p style="margin-top: 0.5rem;">Try adjusting your tradition filter, search query, or category selection.</p>
          </div>
        `;
        this.refreshLucideIcons();
        return;
      }

      const todayCompleted = storage.getTodayCompletedIds();

      grid.innerHTML = filtered.map(disc => {
        const isCompleted = todayCompleted.includes(disc.id);
        const iconName = disc.icon || "sparkles";

        return `
          <div class="discipline-card ${isCompleted ? "completed-today" : ""}" data-id="${disc.id}">
            <div class="card-top">
              <div class="card-header-left">
                <div class="card-icon-box">
                  <i data-lucide="${iconName}"></i>
                </div>
                <div class="card-titles">
                  <h3 class="card-title">${disc.name}</h3>
                  ${disc.latinName ? `<span class="card-latin">${disc.latinName}</span>` : ""}
                </div>
              </div>
              <div class="card-actions-top">
                <button class="habit-check-btn" title="${isCompleted ? "Marked Complete Today" : "Mark Complete for Today"}" data-action="toggle-complete" data-id="${disc.id}">
                  <i data-lucide="check"></i>
                </button>
              </div>
            </div>

            <div class="card-body">
              <p class="card-desc">${disc.shortDesc || ""}</p>
              
              <div class="card-meta-pills">
                <span class="meta-pill tradition">
                  <i data-lucide="globe"></i>
                  ${disc.traditionLabel || "Orthopraxis"}
                </span>
                <span class="meta-pill duration">
                  <i data-lucide="clock"></i>
                  ${disc.durationLabel || disc.durationMin + " Min"}
                </span>
                <span class="meta-pill">
                  <i data-lucide="tag"></i>
                  ${disc.categoryLabel || "Practice"}
                </span>
              </div>

              ${disc.tags && disc.tags.length > 0 ? `
                <div class="card-tags">
                  ${disc.tags.slice(0, 4).map(t => `<span class="tag-pill">#${t}</span>`).join("")}
                </div>
              ` : ""}
            </div>

            <div class="card-footer">
              <button class="btn-secondary" data-action="view-details" data-id="${disc.id}">
                <i data-lucide="info"></i>
                Origin & Guidance
              </button>
              <button class="btn-primary" data-action="start-practice" data-id="${disc.id}">
                <i data-lucide="play"></i>
                Practice
              </button>
            </div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll("[data-action='toggle-complete']").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = btn.dataset.id;
          const isNowDone = storage.toggleComplete(id);
          if (isNowDone) {
            sound.playSoftChime();
            this.showToast("Discipline marked completed for today! 🕊️");
          }
          this.renderCatalog();
          this.renderTracker();
        });
      });

      grid.querySelectorAll("[data-action='view-details']").forEach(btn => {
        btn.addEventListener("click", () => this.openDisciplineDetail(btn.dataset.id));
      });

      grid.querySelectorAll("[data-action='start-practice']").forEach(btn => {
        btn.addEventListener("click", () => this.launchPractice(btn.dataset.id));
      });

      this.refreshLucideIcons();
    }

    renderGrecoRoman() {
      const container = document.getElementById("grecoroman-view-content");
      if (!container) return;

      container.innerHTML = `
        <div class="greco-hero-card">
          <div class="theologian-badge-row">
            <span class="theologian-pill" style="border-color: rgba(56, 189, 248, 0.4); color: #38BDF8;">Pierre Hadot</span>
            <span class="theologian-pill" style="border-color: rgba(56, 189, 248, 0.4); color: #38BDF8;">Michel Foucault</span>
            <span class="theologian-pill">Musonius Rufus</span>
            <span class="theologian-pill">Seneca</span>
            <span class="theologian-pill">Marcus Aurelius</span>
            <span class="theologian-pill">Epictetus</span>
            <span class="theologian-pill">Epicurus</span>
            <span class="theologian-pill">Pythagoras</span>
          </div>

          <h2 class="greco-title">
            <i data-lucide="compass" style="color: #38BDF8;"></i>
            Greco-Roman Askesis & The Care of the Self (Epimeleia Heautou)
          </h2>

          <p style="font-size: 1.05rem; color: var(--text-secondary); line-height: 1.7;">
            In classical Greco-Roman antiquity, philosophy was not an abstract academic theory or armchair discourse, but a lived <strong>askēsis</strong> (spiritual and bodily training). As illuminated by <strong>Pierre Hadot</strong> (<em>Philosophy as a Way of Life</em>) and <strong>Michel Foucault</strong> (<em>The Care of the Self / Technologies of the Self</em>), ancient philosophers undertook rigorous dietary regimens, voluntary hardship, daily journaling notebooks (<em>hupomnēmata</em>), and cosmic meditations to deliberately shape their subjectivity and resist pervasive imperial decadence, consumerist distraction, and societal coercion.
          </p>

          <div class="greco-banner-quote">
            "Philosophy in antiquity was an art of living... Spiritual exercises (askēsis) were meant to transform the soul, forging an autonomous subjectivity capable of absolute self-mastery."
            <div style="font-size: 0.88rem; font-family: var(--font-sans); font-style: normal; color: #38BDF8; margin-top: 0.5rem;">
              — Pierre Hadot & Michel Foucault
            </div>
          </div>
        </div>

        <!-- 3-Column Detailed Matrix of Hellenistic Practices -->
        <div class="greco-grid">

          <!-- Card 1: Musonius Rufus & Dietary Regimens -->
          <div class="greco-section-card">
            <div class="greco-card-header">
              <div class="greco-icon-box">
                <i data-lucide="utensils-crossed"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">Dietary Asceticism & Body</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #38BDF8; font-style: italic;">Musonius Rufus ('The Roman Socrates')</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              Musonius taught that moral discipline starts in the stomach. He prescribed uncooked plant foods, olives, cold water bathing, barefoot walking, and agricultural labor to master bodily urges and fortify physical endurance.
            </p>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-greco" data-action="launch-greco-praxis" data-id="musonius-dietary-asceticism" style="justify-content: center;">
                <i data-lucide="play"></i>
                Launch Dietary Regimen
              </button>
            </div>
          </div>

          <!-- Card 2: Seneca's Voluntary Poverty Rehearsal -->
          <div class="greco-section-card">
            <div class="greco-card-header">
              <div class="greco-icon-box">
                <i data-lucide="shield-alert"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">Voluntary Poverty Rehearsal</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #38BDF8; font-style: italic;">Inurere Paupertatem (Seneca)</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              Setting aside 3 to 4 days every month to dress in rough cloth, sleep on a hard pallet, and eat cheap stale crusts, confronting financial fears head-on: <em>"Is this the condition that I feared?"</em>
            </p>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-greco" data-action="launch-greco-praxis" data-id="seneca-voluntary-poverty" style="justify-content: center;">
                <i data-lucide="play"></i>
                Practice Voluntary Poverty
              </button>
            </div>
          </div>

          <!-- Card 3: Hupomnemata & Journaling (Foucault & Marcus) -->
          <div class="greco-section-card">
            <div class="greco-card-header">
              <div class="greco-icon-box">
                <i data-lucide="book-open"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">Self-Sculpting Notebooks</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #38BDF8; font-style: italic;">Ὑπομνήματα (Marcus Aurelius & Foucault)</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              Daily handwritten philosophical notebooks (<em>Ta Eis Heauton</em>) digesting precepts into the very bloodstream (<em>in succum et sanguinem</em>), reframing grievances, and building the impenetrable Inner Citadel.
            </p>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-greco" data-action="launch-greco-praxis" data-id="hupomnemata-journaling" style="justify-content: center;">
                <i data-lucide="play"></i>
                Hupomnēmata Journaling
              </button>
            </div>
          </div>

          <!-- Card 4: View from Above (Hadot & Marcus) -->
          <div class="greco-section-card">
            <div class="greco-card-header">
              <div class="greco-icon-box">
                <i data-lucide="globe"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">The View from Above</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #38BDF8; font-style: italic;">Ἡ Ἄνωθεν Θέα (Cosmic Theōria)</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              Soaring in consciousness to the stars to observe human wars, cities, courts, and wealth as mere dust motes in eternal time, dissolving petty outrage and cultivating Cosmopolitan brotherhood.
            </p>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-greco" data-action="launch-greco-praxis" data-id="view-from-above-theoria" style="justify-content: center;">
                <i data-lucide="play"></i>
                Ascend to View from Above
              </button>
            </div>
          </div>

          <!-- Card 5: Epicurean Tetrapharmakos & Garden -->
          <div class="greco-section-card">
            <div class="greco-card-header">
              <div class="greco-icon-box">
                <i data-lucide="trees"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">Epicurean Tetrapharmakos</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #38BDF8; font-style: italic;">The Fourfold Remedy & Simple Diet</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              The Garden community's simple water-and-barley diet paired with meditation on the 4-part cure: <em>Don't fear God, Don't fear death, What is good is easy to get, What is terrible is easy to endure.</em>
            </p>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-greco" data-action="launch-greco-praxis" data-id="epicurean-tetrapharmakos" style="justify-content: center;">
                <i data-lucide="play"></i>
                Epicurean 4-Remedy
              </button>
            </div>
          </div>

          <!-- Card 6: Pythagorean Backward Audit -->
          <div class="greco-section-card">
            <div class="greco-card-header">
              <div class="greco-icon-box">
                <i data-lucide="rotate-ccw"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">Pythagorean Backward Audit</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #38BDF8; font-style: italic;">Μνήμη & Ἐχεμυθία (Golden Verses)</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              The strict bedtime discipline of scanning the entire day backwards in reverse chronological order: <em>"Where did I slip? What did I achieve? What duty was left undone?"</em> alongside 5-year vows of silence.
            </p>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-greco" data-action="launch-greco-praxis" data-id="pythagorean-backward-audit" style="justify-content: center;">
                <i data-lucide="play"></i>
                Pythagorean Audit
              </button>
            </div>
          </div>

        </div>
      `;

      container.querySelectorAll("[data-action='launch-greco-praxis']").forEach(btn => {
        btn.addEventListener("click", () => this.launchPractice(btn.dataset.id));
      });

      this.refreshLucideIcons();
    }

    renderLiberation() {
      const container = document.getElementById("liberation-view-content");
      if (!container) return;

      container.innerHTML = `
        <div class="liberation-hero-card">
          <div class="theologian-badge-row">
            <span class="theologian-pill">Gustavo Gutiérrez</span>
            <span class="theologian-pill">Leonardo Boff</span>
            <span class="theologian-pill">Jon Sobrino</span>
            <span class="theologian-pill">Aloysius Pieris</span>
            <span class="theologian-pill">Ahn Byung-Mu (Minjung)</span>
          </div>

          <h2 class="liberation-title">
            <i data-lucide="flame" style="color: #FB7185;"></i>
            The Horizontal Imperative & Primacy of Revolutionary Praxis
          </h2>

          <p style="font-size: 1.05rem; color: var(--text-secondary); line-height: 1.7;">
            Pioneered by Latin American theologians such as <strong>Gustavo Gutiérrez</strong>, <strong>Leonardo Boff</strong>, and <strong>Jon Sobrino</strong>, and expanded in Asia by <strong>Aloysius Pieris</strong> and Korean <strong>Minjung theologians</strong>, liberation theology fundamentally dismantles abstract, bourgeois orthodoxy in favor of the <strong>primacy of praxis</strong>. Authentic faith is verified solely through transformative, socio-political solidarity with the oppressed—what Sobrino termed the <em>"crucified peoples of history."</em>
          </p>

          <div class="liberation-banner-quote">
            "Theology is a critical reflection on historical praxis in the light of the Word. First comes historical commitment to the liberation of the poor (the first act); theology is only the second act."
            <div style="font-size: 0.88rem; font-family: var(--font-sans); font-style: normal; color: #FB7185; margin-top: 0.5rem;">
              — Gustavo Gutiérrez, <em>A Theology of Liberation (1971)</em>
            </div>
          </div>
        </div>

        <!-- 3-Column Detailed Matrix of Thinkers and Praxis -->
        <div class="liberation-grid">
          
          <!-- Column 1: Latin American Foundation -->
          <div class="liberation-section-card">
            <div class="liberation-card-header">
              <div class="liberation-icon-box">
                <i data-lucide="scale"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">Latin American Liberation</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #FB7185; font-style: italic;">The Preferential Option for the Poor</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              Utilizing Marxist sociological tools to uncover the root causes of structural exploitation, Latin American liberation theology asserts that correct belief is morally bankrupt if complicit with capitalist violence and state terror.
            </p>

            <div class="see-judge-act-box">
              <strong style="color: var(--text-primary); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em;">The Core Tripartite Methodology:</strong>
              <div class="sja-step">
                <div class="sja-num">1</div>
                <div><strong>VER (See):</strong> Critical socio-economic analysis of systemic oppression.</div>
              </div>
              <div class="sja-step">
                <div class="sja-num">2</div>
                <div><strong>JUZGAR (Judge):</strong> Discernment through prophetic scripture from the victim's vantage.</div>
              </div>
              <div class="sja-step">
                <div class="sja-num">3</div>
                <div><strong>ACTUAR (Act):</strong> Direct, organized transformative political action & mutual aid.</div>
              </div>
            </div>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-liberation" data-action="launch-praxis" data-id="liberation-see-judge-act" style="justify-content: center;">
                <i data-lucide="play"></i>
                Practice See-Judge-Act
              </button>
            </div>
          </div>

          <!-- Column 2: Jon Sobrino & The Crucified Peoples -->
          <div class="liberation-section-card">
            <div class="liberation-card-header">
              <div class="liberation-icon-box">
                <i data-lucide="heart-handshake"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">Jon Sobrino & Martyrs</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #FB7185; font-style: italic;">The Crucified Peoples of History</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              Writing in the crucible of El Salvador amidst the martyrdom of Óscar Romero, Ignacio Ellacuría, and campesinos, Jon Sobrino declared that Christ continues to be physically crucified in oppressed populations.
            </p>

            <div style="background: var(--bg-surface-raised); border-left: 3px solid var(--accent-gold); padding: 0.85rem 1rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0; font-size: 0.88rem; color: var(--text-primary); font-style: italic;">
              "The crucified peoples are not mere objects of charity; they carry the suffering servant's potential to awaken, judge, and redeem the comfortable oppressor."
            </div>

            <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5;">
              <strong>Praxis Demands:</strong> Bodily accompaniment, exposing state terror, risk-bearing solidarity, and active measures to 'take victims down from the cross.'
            </p>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-liberation" data-action="launch-praxis" data-id="sobrino-crucified-accompaniment" style="justify-content: center;">
                <i data-lucide="play"></i>
                Practice Accompaniment
              </button>
            </div>
          </div>

          <!-- Column 3: Asian Contextual Theology & Pieris's Triple Dialogue -->
          <div class="liberation-section-card">
            <div class="liberation-card-header">
              <div class="liberation-icon-box">
                <i data-lucide="globe-2"></i>
              </div>
              <div>
                <h3 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary);">Asian Public Theology</h3>
                <span style="font-family: var(--font-sacred); font-size: 1rem; color: #FB7185; font-style: italic;">Aloysius Pieris & Minjung Theology</span>
              </div>
            </div>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              In Asia, Sri Lankan theologian <strong>Aloysius Pieris</strong> rejected Western aggressive dialectics in favor of a <em>"Theology of Harmony"</em> and the <strong>Triple Dialogue</strong>: immersion in Asia's diverse religions, immense cultures, and overwhelming poverty.
            </p>

            <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
              Meanwhile, Korean <strong>Minjung Theology</strong> (Ahn Byung-Mu) discovered Christ in the <em>Ochlos</em> (the oppressed multitude), establishing the praxis of <strong>Dan-Han</strong>—communal rituals resolving and liberating accumulated historical grief (<em>Han</em>).
            </p>

            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
              <button class="btn-liberation" data-action="launch-praxis" data-id="pieris-triple-dialogue" style="justify-content: center;">
                <i data-lucide="play"></i>
                Practice Triple Dialogue
              </button>
            </div>
          </div>

        </div>

        <!-- Comparative Framework: Orthodoxy vs. Liberation Orthopraxis -->
        <div style="background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 2rem;">
          <h3 style="font-family: var(--font-serif); font-size: 1.4rem; color: var(--text-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            <i data-lucide="arrow-left-right" style="color: var(--accent-gold);"></i>
            Theological Inversion: Abstract Orthodoxy vs. Revolutionary Liberation Praxis
          </h3>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
            <div style="background: var(--bg-surface-raised); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.25rem;">
              <h4 style="font-family: var(--font-serif); color: var(--text-muted); font-size: 1.1rem; margin-bottom: 0.5rem;">Traditional Abstract Orthodoxy</h4>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.88rem; color: var(--text-secondary);">
                <li>• <strong>Starting Point:</strong> Universal dogmas, metaphysical propositions, ivory-tower academies.</li>
                <li>• <strong>Verification:</strong> Intellectual and verbal adherence to creedal formulations.</li>
                <li>• <strong>Socio-Political Posture:</strong> Passive accommodation of existing hierarchies, empire, and capitalism.</li>
                <li>• <strong>View of the Poor:</strong> Objects of occasional patronizing charity or individual moral salvation.</li>
              </ul>
            </div>

            <div style="background: var(--bg-surface-raised); border: 1px solid rgba(225, 29, 72, 0.4); border-radius: var(--radius-md); padding: 1.25rem;">
              <h4 style="font-family: var(--font-serif); color: #FB7185; font-size: 1.1rem; margin-bottom: 0.5rem;">Liberationist Orthopraxis</h4>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.88rem; color: var(--text-primary);">
                <li>• <strong>Starting Point:</strong> The cries of the oppressed masses and the concrete wounds of history.</li>
                <li>• <strong>Verification:</strong> Lived revolutionary solidarity, policy resistance, taking victims down from crosses.</li>
                <li>• <strong>Socio-Political Posture:</strong> Prophetic dismantling of structural sin and economic exploitation.</li>
                <li>• <strong>View of the Poor:</strong> The historical subjects and living bearers of divine revelation and redemption.</li>
              </ul>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-action='launch-praxis']").forEach(btn => {
        btn.addEventListener("click", () => this.launchPractice(btn.dataset.id));
      });

      this.refreshLucideIcons();
    }

    renderPhilosophy() {
      const container = document.getElementById("philosophy-view-content");
      if (!container) return;

      container.innerHTML = `
        <div class="philosophy-hero-card">
          <h2 style="font-family: var(--font-serif); font-size: 1.85rem; color: var(--text-primary); display: flex; align-items: center; gap: 0.75rem;">
            <i data-lucide="scale" style="color: var(--accent-gold);"></i>
            The Primacy of Practice: Orthopraxis, Askesis & Technologies of the Self
          </h2>
          
          <p style="font-size: 1.05rem; color: var(--text-secondary); line-height: 1.7;">
            While Western modernity has frequently privileged <em>orthodoxy</em> (right cognitive belief), ancient wisdom and revolutionary traditions operate as systems of <strong>orthopraxis</strong> (right practice) and <strong>askesis</strong> (spiritual exercises). In these frameworks, the deliberate performance of bodily disciplines, self-audits, and prophetic solidarity directly forms human subjectivity.
          </p>

          <div class="philosophy-quote-highlight">
            "Philosophy in antiquity was an art of living, a concrete attitude and determinate lifestyle. Spiritual exercises (askēsis) transformed the vision of the world and metamorphosed one's inner being."
            <div style="font-size: 0.88rem; font-family: var(--font-sans); font-style: normal; color: var(--accent-gold); margin-top: 0.5rem;">
              — Pierre Hadot, <em>Philosophy as a Way of Life</em>
            </div>
          </div>

          <div class="philosophy-quote-highlight" style="border-left-color: var(--accent-purple);">
            "Care of the self (epimeleia heautou) is not a narcissistic retreat, but a practice of freedom: forging through bodily and mental exercises an autonomous subjectivity capable of resisting pervasive power, imperial decadence, and sovereign coercion."
            <div style="font-size: 0.88rem; font-family: var(--font-sans); font-style: normal; color: var(--accent-purple); margin-top: 0.5rem;">
              — Michel Foucault, <em>The Hermeneutics of the Subject / Technologies of the Self</em>
            </div>
          </div>
        </div>

        <div class="traditions-matrix-grid">
          ${TRADITIONS.filter(t => t.id !== "all").map(t => `
            <div class="tradition-matrix-card">
              <div class="tradition-card-header">
                <div class="tradition-icon-wrap">
                  <i data-lucide="${t.icon}"></i>
                </div>
                <div class="tradition-name-wrap">
                  <h3 class="tradition-title">${t.label}</h3>
                  <span class="tradition-script">${t.originalScript || ""}</span>
                </div>
              </div>

              <div class="tradition-scholars">
                <strong>Key Scholars & Sages:</strong> ${t.scholarRefs || "Tradition Codifiers"}
              </div>

              <p class="tradition-summary-text">${t.summary}</p>

              <button class="btn-secondary" data-action="filter-tradition-quick" data-tradition="${t.id}" style="margin-top: auto; justify-content: center;">
                <i data-lucide="book-open"></i>
                Explore ${t.label} Disciplines
              </button>
            </div>
          `).join("")}
        </div>
      `;

      container.querySelectorAll("[data-action='filter-tradition-quick']").forEach(btn => {
        btn.addEventListener("click", () => {
          const trad = btn.dataset.tradition;
          if (trad === "greco-roman") {
            this.switchTab("grecoroman");
          } else if (trad === "liberation") {
            this.switchTab("liberation");
          } else {
            this.activeTradition = trad;
            document.querySelectorAll(".tradition-chip-btn").forEach(c => {
              c.classList.toggle("active", c.dataset.tradition === trad);
            });
            this.switchTab("catalog");
          }
        });
      });

      this.refreshLucideIcons();
    }

    launchPractice(disciplineId) {
      const discipline = storage.getDisciplineById(disciplineId);
      if (!discipline) return;

      this.selectedDiscipline = discipline;
      this.switchTab("practice");
      practice.startPractice(discipline);
      this.renderStudio();
    }

    renderStudio() {
      const studioWrap = document.getElementById("practice-studio-content");
      if (!studioWrap) return;

      if (!practice.isRunning) {
        studioWrap.innerHTML = `
          <div class="studio-idle-card">
            <div class="studio-idle-icon">
              <i data-lucide="flame"></i>
            </div>
            <h2 style="font-family: var(--font-serif); font-size: 1.8rem; color: var(--text-primary);">Contemplative Studio Idle</h2>
            <p style="max-width: 540px; color: var(--text-secondary); line-height: 1.6;">
              Select any spiritual discipline or orthopraxis habit from the catalog, Greco-Roman tab, Liberation tab, Horarium, or traditions matrix to begin a guided session with sacred bells and timers.
            </p>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.5rem;">
              <button class="btn-greco" id="btn-studio-theoria">
                <i data-lucide="globe"></i>
                View from Above (15 Min)
              </button>
              <button class="btn-primary" id="btn-studio-hupomnemata">
                <i data-lucide="book-open"></i>
                Hupomnēmata Journal (20 Min)
              </button>
              <button class="btn-liberation" id="btn-studio-see-judge-act">
                <i data-lucide="scale"></i>
                See-Judge-Act (20 Min)
              </button>
              <button class="btn-secondary" id="btn-studio-tetrapharmakos">
                <i data-lucide="trees"></i>
                Epicurean 4-Remedy (20 Min)
              </button>
            </div>
          </div>
        `;

        document.getElementById("btn-studio-theoria")?.addEventListener("click", () => this.launchPractice("view-from-above-theoria"));
        document.getElementById("btn-studio-hupomnemata")?.addEventListener("click", () => this.launchPractice("hupomnemata-journaling"));
        document.getElementById("btn-studio-see-judge-act")?.addEventListener("click", () => this.launchPractice("liberation-see-judge-act"));
        document.getElementById("btn-studio-tetrapharmakos")?.addEventListener("click", () => this.launchPractice("epicurean-tetrapharmakos"));

        this.refreshLucideIcons();
        return;
      }

      const state = practice.getCurrentState();
      this.renderStudioActiveState(state);
    }

    renderStudioActiveState(state) {
      const studioWrap = document.getElementById("practice-studio-content");
      if (!studioWrap || !state.discipline) return;

      const disc = state.discipline;
      const isBreath = state.isBreath;

      studioWrap.innerHTML = `
        <div class="studio-active-wrapper">
          <div class="studio-header">
            <div class="studio-discipline-info">
              <h2>${disc.name}</h2>
              ${disc.latinName ? `<span class="latin-tag">${disc.latinName}</span>` : ""}
              <div style="margin-top: 4px;">
                <span class="meta-pill tradition">${disc.traditionLabel || "Orthopraxis"}</span>
              </div>
            </div>
            <div class="studio-top-controls">
              <button class="btn-secondary" id="studio-btn-bell" title="Ring Sacred Bell">
                <i data-lucide="bell"></i>
              </button>
              <button class="btn-secondary" id="studio-btn-exit" title="Exit Practice">
                <i data-lucide="x"></i>
                End Session
              </button>
            </div>
          </div>

          <div class="studio-center-stage">
            ${isBreath ? `
              <div class="breathing-orb-container">
                <div class="breathing-orb ${state.breathState}" id="breathing-orb-el">
                  <span class="orb-inner-text" id="orb-text">Breathe In</span>
                </div>
                <div class="breath-phrase-card">
                  <span class="breath-phrase-title">Current Sacred Phrase / Prophetic Formula</span>
                  <span class="breath-phrase-text" id="breath-phrase-display">
                    "${state.phrase.inhale} ... ${state.phrase.exhale}"
                  </span>
                  ${disc.suggestedPhrases && disc.suggestedPhrases.length > 1 ? `
                    <div style="margin-top: 0.5rem;">
                      <select id="select-breath-phrase" class="form-select" style="font-size: 0.85rem; padding: 0.35rem 0.75rem;">
                        ${disc.suggestedPhrases.map((p, idx) => `
                          <option value="${idx}">Phrase ${idx + 1}: ${p.inhale} / ${p.exhale}</option>
                        `).join("")}
                      </select>
                    </div>
                  ` : ""}
                </div>
              </div>
            ` : `
              <div class="timer-circle-wrap">
                <svg class="timer-svg" viewBox="0 0 260 260">
                  <circle class="timer-circle-bg" cx="130" cy="130" r="120"></circle>
                  <circle class="timer-circle-progress" id="timer-circle-progress-el" cx="130" cy="130" r="120"></circle>
                </svg>
                <div class="timer-center-content">
                  <div class="timer-digits" id="timer-step-digits">${this.formatTime(state.stepTimeRemaining)}</div>
                  <div class="timer-label" id="timer-label-text">Step ${state.stepIndex + 1} of ${state.totalSteps}</div>
                </div>
              </div>
            `}

            <div class="studio-step-box">
              <div class="step-indicator-bar">
                <span>Step ${state.stepIndex + 1} / ${state.totalSteps}</span>
                <span>Total Remaining: <strong id="total-remaining-digits">${this.formatTime(state.totalTimeRemaining)}</strong></span>
              </div>
              <h3 class="step-title">${state.currentStep ? state.currentStep.title : "Contemplation"}</h3>
              <p class="step-guidance">${state.currentStep ? state.currentStep.guidance : ""}</p>
            </div>
          </div>

          <div class="studio-controls-bar">
            <button class="control-btn-md" id="studio-btn-prev" title="Previous Step">
              <i data-lucide="skip-back"></i>
            </button>
            <button class="control-btn-lg" id="studio-btn-toggle" title="Play / Pause">
              <i data-lucide="${state.isPaused ? "play" : "pause"}" id="studio-toggle-icon"></i>
            </button>
            <button class="control-btn-md" id="studio-btn-next" title="Next Step">
              <i data-lucide="skip-forward"></i>
            </button>
          </div>
        </div>
      `;

      document.getElementById("studio-btn-toggle")?.addEventListener("click", () => {
        const isPaused = practice.togglePause();
        const icon = document.getElementById("studio-toggle-icon");
        if (icon) {
          icon.setAttribute("data-lucide", isPaused ? "play" : "pause");
          this.refreshLucideIcons();
        }
      });

      document.getElementById("studio-btn-prev")?.addEventListener("click", () => practice.prevStep());
      document.getElementById("studio-btn-next")?.addEventListener("click", () => practice.nextStep());
      document.getElementById("studio-btn-exit")?.addEventListener("click", () => {
        practice.stopPractice();
        this.renderStudio();
      });

      document.getElementById("studio-btn-bell")?.addEventListener("click", () => {
        const settings = storage.getSettings();
        if (settings.bellType === "cathedral-bell") {
          sound.playCathedralBell();
        } else {
          sound.playTibetanBowl();
        }
      });

      document.getElementById("select-breath-phrase")?.addEventListener("change", (e) => {
        practice.setPhraseIndex(parseInt(e.target.value, 10));
      });

      this.refreshLucideIcons();
    }

    updateStudioTimerDisplay(state) {
      const digits = document.getElementById("timer-step-digits");
      if (digits) digits.textContent = this.formatTime(state.stepTimeRemaining);

      const totalDigits = document.getElementById("total-remaining-digits");
      if (totalDigits) totalDigits.textContent = this.formatTime(state.totalTimeRemaining);

      const circle = document.getElementById("timer-circle-progress-el");
      if (circle) {
        const circumference = 2 * Math.PI * 120;
        const offset = circumference * (1 - state.stepProgress);
        circle.style.strokeDashoffset = offset;
      }
    }

    updateBreathOrb(breathInfo) {
      const orb = document.getElementById("breathing-orb-el");
      const text = document.getElementById("orb-text");
      if (!orb || !text) return;

      orb.className = `breathing-orb ${breathInfo.phase}`;
      text.textContent = breathInfo.label || "Breathe";

      const phraseEl = document.getElementById("breath-phrase-display");
      if (phraseEl && breathInfo.phrase) {
        if (breathInfo.phase === "inhale" || breathInfo.phase === "hold-in") {
          phraseEl.innerHTML = `<span style="color: var(--accent-gold); font-weight: 600;">[Inhale]</span> ${breathInfo.phrase.inhale}`;
        } else {
          phraseEl.innerHTML = `<span style="color: var(--accent-blue); font-weight: 600;">[Exhale]</span> ${breathInfo.phrase.exhale}`;
        }
      }
    }

    formatTime(seconds) {
      const s = Math.max(0, Math.floor(seconds));
      const mins = Math.floor(s / 60);
      const remSecs = s % 60;
      return `${mins}:${String(remSecs).padStart(2, "0")}`;
    }

    startHorariumClock() {
      const update = () => {
        const activeHour = horarium.getCurrentMonasticHour();
        const pill = document.getElementById("header-hour-pill");
        if (pill && activeHour) {
          pill.innerHTML = `
            <div class="hour-dot"></div>
            <span>${activeHour.name} (${activeHour.hourTime})</span>
          `;
        }
      };
      update();
      setInterval(update, 30000);
    }

    renderHorarium() {
      const listWrap = document.getElementById("horarium-list-wrap");
      if (!listWrap) return;

      const hours = horarium.getHours();
      const activeHour = horarium.getCurrentMonasticHour();

      listWrap.innerHTML = hours.map(h => {
        const isCurrent = activeHour && activeHour.id === h.id;
        const disc = storage.getDisciplineById(h.disciplineId);

        return `
          <div class="hour-card ${isCurrent ? "current-hour" : ""}">
            <div class="hour-badge-circle">
              <span class="hour-time-text">${h.hourTime}</span>
            </div>

            <div class="hour-info">
              <h3 class="hour-name">
                ${h.name}
                ${isCurrent ? `<span class="badge-gold">Current Hour</span>` : ""}
              </h3>
              <span class="hour-latin">${h.latinName || ""}</span>
              <p class="hour-desc">${h.desc || ""}</p>
              ${disc ? `
                <div style="margin-top: 0.35rem; font-size: 0.85rem; color: var(--accent-gold);">
                  <i data-lucide="sparkles" style="width: 14px; height: 14px; display: inline-block; vertical-align: middle;"></i>
                  Assigned Practice: <strong>${disc.name}</strong> (${disc.durationLabel}) — <em>${disc.traditionLabel || ""}</em>
                </div>
              ` : ""}
            </div>

            <div class="hour-actions">
              ${disc ? `
                <button class="btn-primary" data-action="horarium-practice" data-id="${disc.id}">
                  <i data-lucide="play"></i>
                  Practice
                </button>
              ` : ""}
            </div>
          </div>
        `;
      }).join("");

      listWrap.querySelectorAll("[data-action='horarium-practice']").forEach(btn => {
        btn.addEventListener("click", () => this.launchPractice(btn.dataset.id));
      });

      this.refreshLucideIcons();
    }

    renderTracker() {
      const metrics = storage.getMetrics();
      const daysData = storage.getLastNDaysData(14);

      document.getElementById("metric-current-streak").textContent = metrics.currentStreak;
      document.getElementById("metric-longest-streak").textContent = metrics.longestStreak;
      document.getElementById("metric-completed-today").textContent = metrics.completedTodayCount;
      document.getElementById("metric-total-minutes").textContent = metrics.totalMinutes;

      const gridEl = document.getElementById("days-consistency-grid");
      if (gridEl) {
        gridEl.innerHTML = daysData.map(day => `
          <div class="day-cell ${day.isToday ? "active" : ""} ${day.count > 0 ? "has-practice" : ""}" title="${day.dateStr}: ${day.count} practices">
            <span>${day.dayName}</span>
            <strong class="day-cell-count">${day.dayNum}</strong>
            <span>${day.count > 0 ? `${day.count}✓` : "·"}</span>
          </div>
        `).join("");
      }

      const topListEl = document.getElementById("top-disciplines-list");
      if (topListEl) {
        if (metrics.topDisciplines.length === 0) {
          topListEl.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No practice history recorded yet. Complete a practice session to build your orthopraxis stats!</p>`;
        } else {
          const maxCount = metrics.topDisciplines[0].count || 1;
          topListEl.innerHTML = metrics.topDisciplines.map(({ discipline, count }) => {
            const pct = Math.round((count / maxCount) * 100);
            return `
              <div class="top-item">
                <div class="top-item-header">
                  <strong>${discipline.name}</strong>
                  <span>${count} session${count > 1 ? "s" : ""}</span>
                </div>
                <div class="top-item-bar">
                  <div class="top-item-fill" style="width: ${pct}%;"></div>
                </div>
              </div>
            `;
          }).join("");
        }
      }
    }

    renderJournal() {
      const listEl = document.getElementById("journal-entries-list");
      if (!listEl) return;

      const entries = storage.getJournalEntries();
      if (entries.length === 0) {
        listEl.innerHTML = `
          <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
            <i data-lucide="book-open" style="width: 48px; height: 48px; color: var(--accent-gold); margin-bottom: 1rem;"></i>
            <h3 style="font-family: var(--font-serif); font-size: 1.3rem; color: var(--text-primary);">No Reflections Recorded</h3>
            <p style="margin-top: 0.5rem;">After completing a practice session, record your interior movements, consolations, and prayers here.</p>
          </div>
        `;
        this.refreshLucideIcons();
        return;
      }

      listEl.innerHTML = entries.map(entry => {
        const disc = entry.disciplineId ? storage.getDisciplineById(entry.disciplineId) : null;
        return `
          <div class="journal-entry-card" data-id="${entry.id}">
            <div class="entry-header">
              <h3 class="entry-title">${entry.title}</h3>
              <div class="entry-meta">
                <span>${entry.dateStr}</span>
                <span class="entry-mood-badge">${entry.mood || "Contemplative"}</span>
                <button class="action-icon-btn" data-action="delete-journal" data-id="${entry.id}" title="Delete Reflection" style="width: 28px; height: 28px;">
                  <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                </button>
              </div>
            </div>

            ${disc ? `
              <div style="font-size: 0.85rem; color: var(--accent-gold);">
                <i data-lucide="sparkles" style="width: 14px; height: 14px; display: inline-block; vertical-align: middle;"></i>
                Discipline: <strong>${disc.name}</strong> (${disc.traditionLabel || "Orthopraxis"})
              </div>
            ` : ""}

            <div class="entry-content">${this.escapeHtml(entry.content)}</div>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll("[data-action='delete-journal']").forEach(btn => {
        btn.addEventListener("click", () => {
          if (confirm("Are you sure you want to delete this reflection?")) {
            storage.deleteJournalEntry(btn.dataset.id);
            this.renderJournal();
            this.showToast("Reflection deleted");
          }
        });
      });

      this.refreshLucideIcons();
    }

    openJournalModal(disciplineId = null, defaultTitle = "Spiritual Reflection") {
      const form = document.getElementById("form-journal-entry");
      if (!form) return;
      form.reset();

      const select = document.getElementById("journal-discipline-select");
      if (select) {
        const all = storage.getAllDisciplines();
        select.innerHTML = `<option value="">-- General Reflection (No specific discipline) --</option>` +
          all.map(d => `<option value="${d.id}" ${d.id === disciplineId ? "selected" : ""}>${d.name} (${d.traditionLabel || ""})</option>`).join("");
      }

      const titleInput = document.getElementById("journal-title-input");
      if (titleInput) titleInput.value = defaultTitle;

      this.openModal("modal-journal");
    }

    handleJournalSubmit() {
      const disciplineId = document.getElementById("journal-discipline-select").value || null;
      const title = document.getElementById("journal-title-input").value.trim() || "Spiritual Reflection";
      const mood = document.getElementById("journal-mood-select").value;
      const content = document.getElementById("journal-content-input").value.trim();

      if (!content) {
        alert("Please write a reflection before saving.");
        return;
      }

      storage.saveJournalEntry({
        disciplineId,
        title,
        mood,
        content
      });

      if (disciplineId) {
        rlEngine.recordJournalSignal(disciplineId, mood, content.length);
        this.rlDraftRule = null;
        this.renderAdaptive();
      }

      this.closeAllModals();
      this.showToast("Spiritual reflection saved! 📖");
      this.renderJournal();
    }

    openPostPracticeReflection(discipline, durationSec) {
      const modal = document.getElementById("modal-post-practice");
      if (!modal) return;

      document.getElementById("post-practice-title").textContent = `Session Complete: ${discipline.name}`;
      document.getElementById("post-practice-subtext").textContent = `You dedicated ${Math.round(durationSec / 60)} minutes to ${discipline.name} (${discipline.latinName || ""}). Take a moment to capture what was revealed.`;

      this.postRlValue = 4;
      this.postRlChallenge = 3;
      document.querySelectorAll("#post-rl-value-group .rl-rate-btn").forEach(b => {
        b.classList.toggle("active", parseInt(b.dataset.val, 10) === 4);
      });
      document.querySelectorAll("#post-rl-challenge-group .rl-rate-btn").forEach(b => {
        b.classList.toggle("active", parseInt(b.dataset.val, 10) === 3);
      });
      const noteInput = document.getElementById("post-rl-note");
      if (noteInput) noteInput.value = "";

      const recordFeedback = () => {
        rlEngine.recordSessionFeedback({
          disciplineId: discipline.id,
          value: this.postRlValue,
          challenge: this.postRlChallenge,
          mood: this.rlMood,
          timeOfDay: this.rlTimeOfDay,
          note: noteInput ? noteInput.value : ""
        });
        this.rlDraftRule = null;
        this.renderAdaptive();
      };

      const saveBtn = document.getElementById("btn-post-rl-save");
      if (saveBtn) {
        saveBtn.onclick = () => {
          recordFeedback();
          this.closeAllModals();
          this.showToast("Reflection recorded — Adaptive Guide updated!");
        };
      }

      const journalBtn = document.getElementById("btn-post-practice-journal");
      if (journalBtn) {
        journalBtn.onclick = () => {
          recordFeedback();
          this.closeAllModals();
          this.openJournalModal(discipline.id, `Reflection on ${discipline.name}`);
        };
      }

      const skipBtn = document.getElementById("btn-post-practice-skip");
      if (skipBtn) {
        skipBtn.onclick = () => {
          this.closeAllModals();
        };
      }

      this.openModal("modal-post-practice");
    }

    openDisciplineDetail(id) {
      const disc = storage.getDisciplineById(id);
      if (!disc) return;

      document.getElementById("detail-modal-title").textContent = disc.name;
      document.getElementById("detail-modal-latin").textContent = disc.latinName || "";
      document.getElementById("detail-modal-tradition").textContent = disc.traditionLabel || "World Orthopraxis";
      document.getElementById("detail-modal-category").textContent = disc.categoryLabel || "Orthopraxis";
      document.getElementById("detail-modal-duration").textContent = disc.durationLabel || disc.durationMin + " Min";
      document.getElementById("detail-modal-desc").textContent = disc.longDesc || disc.shortDesc;

      const quoteBox = document.getElementById("detail-modal-quote");
      if (quoteBox) {
        if (disc.scriptureOrQuote) {
          quoteBox.style.display = "block";
          quoteBox.textContent = `"${disc.scriptureOrQuote}"`;
        } else {
          quoteBox.style.display = "none";
        }
      }

      const originBox = document.getElementById("detail-modal-origin");
      if (originBox) {
        originBox.textContent = disc.originHistory || "Orthopraxis tradition.";
      }

      const benefitsList = document.getElementById("detail-modal-benefits");
      if (benefitsList && disc.habitBenefits) {
        benefitsList.innerHTML = disc.habitBenefits.map(b => `
          <li style="display: flex; gap: 0.5rem; align-items: flex-start;">
            <i data-lucide="check-circle-2" style="color: var(--accent-gold); width: 16px; height: 16px; flex-shrink: 0; margin-top: 3px;"></i>
            <span>${b}</span>
          </li>
        `).join("");
      }

      const stepsList = document.getElementById("detail-modal-steps");
      if (stepsList && disc.steps) {
        stepsList.innerHTML = disc.steps.map((s, idx) => `
          <div class="detail-step-item">
            <div class="step-num-badge">${idx + 1}</div>
            <div>
              <strong style="color: var(--text-primary); font-size: 0.95rem;">${s.title}</strong>
              <p style="font-size: 0.88rem; color: var(--text-secondary); margin-top: 0.2rem;">${s.guidance}</p>
            </div>
          </div>
        `).join("");
      }

      const refLink = document.getElementById("detail-modal-ref-link");
      if (refLink) {
        if (disc.url) {
          refLink.href = disc.url;
          refLink.rel = "noopener noreferrer";
          refLink.style.display = "inline-flex";
        } else {
          refLink.style.display = "none";
        }
      }

      const practiceBtn = document.getElementById("detail-modal-start-practice");
      if (practiceBtn) {
        practiceBtn.onclick = () => {
          this.closeAllModals();
          this.launchPractice(disc.id);
        };
      }

      this.openModal("modal-discipline-detail");
      this.refreshLucideIcons();
    }

    handleCustomDisciplineSubmit() {
      const name = document.getElementById("custom-name").value.trim();
      const latinName = document.getElementById("custom-latin").value.trim();
      const tradition = document.getElementById("custom-tradition")?.value || "greco-roman";
      const category = document.getElementById("custom-category").value;
      const durationMin = Math.max(1, parseInt(document.getElementById("custom-duration").value, 10) || 10);
      const shortDesc = document.getElementById("custom-desc").value.trim();
      const habitBenefit = document.getElementById("custom-benefit").value.trim();

      if (!name || !shortDesc) {
        alert("Please provide at least a name and short description.");
        return;
      }

      const tradObj = TRADITIONS.find(t => t.id === tradition);
      const totalSec = durationMin * 60;
      const introSec = durationMin <= 2 ? Math.max(15, Math.floor(totalSec * 0.25)) : 60;
      const closingSec = durationMin <= 2 ? Math.max(15, Math.floor(totalSec * 0.25)) : 60;
      const activeSec = Math.max(30, totalSec - introSec - closingSec);

      const newDisc = {
        id: "custom-" + Date.now(),
        name,
        latinName,
        tradition,
        traditionLabel: tradObj ? tradObj.label : "Custom Orthopraxis",
        category,
        categoryLabel: CATEGORIES.find(c => c.id === category)?.label || "Custom Orthopraxis",
        durationMin,
        durationLabel: `${durationMin} Minutes`,
        icon: "bookmark-check",
        shortDesc,
        longDesc: shortDesc,
        originHistory: "Personal custom orthopraxis rule.",
        tags: ["custom", "personal-rule"],
        habitBenefits: habitBenefit ? [habitBenefit] : ["Fosters personal spiritual intentionality"],
        steps: [
          { title: "Preparation & Stillness", durationSec: introSec, guidance: "Quiet your mind and set sacred intention." },
          { title: "Active Practice", durationSec: activeSec, guidance: shortDesc },
          { title: "Closing Dedication", durationSec: closingSec, guidance: "Offer gratitude and return with peace." }
        ]
      };

      storage.saveCustomDiscipline(newDisc);
      this.closeAllModals();
      this.showToast(`Created discipline "${name}"!`);
      this.renderCatalog();
    }

    populateSoundSettings() {
      const settings = storage.getSettings();
      const bellSelect = document.getElementById("setting-bell-type");
      if (bellSelect) bellSelect.value = settings.bellType || "tibetan-bowl";

      const volSlider = document.getElementById("setting-audio-volume");
      if (volSlider) volSlider.value = Math.round((settings.audioVolume || 0.75) * 100);

      const ambientSelect = document.getElementById("setting-ambient-type");
      if (ambientSelect) ambientSelect.value = settings.ambientSound || "none";

      const soundEnabled = document.getElementById("setting-sound-enabled");
      if (soundEnabled) soundEnabled.checked = settings.soundEnabled !== false;

      if (!this._soundListenersBound) {
        this._soundListenersBound = true;
        bellSelect?.addEventListener("change", (e) => storage.saveSettings({ bellType: e.target.value }));
        volSlider?.addEventListener("input", (e) => {
          const v = parseInt(e.target.value, 10) / 100;
          sound.setVolume(v);
          storage.saveSettings({ audioVolume: v });
        });
        ambientSelect?.addEventListener("change", (e) => {
          sound.setAmbientSound(e.target.value);
          storage.saveSettings({ ambientSound: e.target.value });
        });
        soundEnabled?.addEventListener("change", (e) => storage.saveSettings({ soundEnabled: e.target.checked }));
      }
    }

    openModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add("open");
        this.refreshLucideIcons();
      }
    }

    closeAllModals() {
      document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("open"));
    }

    showToast(message) {
      const container = document.getElementById("toast-container");
      if (!container) return;

      const toast = document.createElement("div");
      toast.className = "toast";
      toast.innerHTML = `<i data-lucide="sparkles" style="color: var(--accent-gold); width: 16px; height: 16px;"></i> <span>${message}</span>`;
      container.appendChild(toast);
      this.refreshLucideIcons();

      setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(15px)";
        setTimeout(() => toast.remove(), 300);
      }, 3200);
    }

    refreshLucideIcons() {
      if (window.lucide && window.lucide.createIcons) {
        window.lucide.createIcons();
      }
    }

    escapeHtml(text) {
      const div = document.createElement("div");
      div.textContent = text;
      return div.innerHTML;
    }

    renderAll() {
      this.renderCatalog();
      this.renderAdaptive();
      this.renderGrecoRoman();
      this.renderLiberation();
      this.renderPhilosophy();
      this.renderStudio();
      this.renderHorarium();
      this.renderTracker();
      this.renderJournal();
    }
  }

  // Attach global instances
  window.TRADITIONS = TRADITIONS;
  window.CATEGORIES = CATEGORIES;
  window.DEFAULT_DISCIPLINES = DEFAULT_DISCIPLINES;
  window.storage = storage;
  window.sound = sound;
  window.practice = practice;
  window.horarium = horarium;
  window.rlEngine = rlEngine;

  // Boot on DOM Ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.app = new OrthopraxisApp();
    });
  } else {
    window.app = new OrthopraxisApp();
  }

})();
