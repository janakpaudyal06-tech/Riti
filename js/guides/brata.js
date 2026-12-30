// Vrata (brata): fasts and observances common in Nepali Hindu households.
// Dates are found in screens.js (brataDates). Rules follow common Parbatiya practice;
// families differ, so the guide keeps rules general and says so.
// Mantras are only the widely used name-mantras and the well-known Saptarishi shloka.

const BRATA_HEALTH = {
  ne: 'बिरामी, गर्भवती, सुत्केरी, मधुमेह वा रक्तचापको औषधि खाने र वृद्धवृद्धाले निराहार वा निर्जल व्रत बस्नु हुँदैन; फलफूल, दूध वा एक छाक खाएर व्रत बस्न शास्त्रले पनि छुट दिएको छ। औषधि नछोड्नुहोस्, शङ्का भए डाक्टरसँग सोध्नुहोस्।',
  en: 'People who are ill, pregnant, recently delivered, on diabetes or blood-pressure medicine, and elders should not keep a waterless or foodless fast; the shastras themselves allow a fast with fruit, milk or one meal. Do not skip medicines, and ask a doctor if unsure.',
  hi: 'बीमार, गर्भवती, प्रसूता, मधुमेह या रक्तचाप की दवा लेने वाले और बुज़ुर्ग निराहार या निर्जल व्रत न रखें; फल, दूध या एक समय भोजन से व्रत रखने की छूट शास्त्रों में भी है। दवा न छोड़ें, संदेह हो तो डॉक्टर से पूछें।'
};

const BRATAS = [
  {
    id: 'ekadashi', icon: '🌿',
    title: { ne: 'एकादशी व्रत', en: 'Ekadashi fast', hi: 'एकादशी व्रत' },
    sub: { ne: 'हरेक पक्षको एघारौं तिथि — भगवान विष्णुको व्रत', en: 'The 11th tithi of each fortnight — fast for Vishnu', hi: 'हर पक्ष की ग्यारहवीं तिथि — भगवान विष्णु का व्रत' },
    intro: { ne: 'महिनामा दुई पटक, शुक्ल र कृष्ण पक्षको एकादशीमा भगवान विष्णुको सम्झनामा व्रत बसिन्छ। हरिशयनी (असार) र हरिबोधिनी (कात्तिक) एकादशी सबैभन्दा ठूला मानिन्छन्।',
      en: 'Twice a month, on the Ekadashi of the bright and dark fortnights, people fast remembering Lord Vishnu. Harishayani (Asar) and Haribodhini (Kartik) Ekadashi are the most important.',
      hi: 'महीने में दो बार, शुक्ल और कृष्ण पक्ष की एकादशी को भगवान विष्णु के स्मरण में व्रत रखा जाता है। देवशयनी (आषाढ़) और देवउठनी (कार्तिक) एकादशी सबसे बड़ी मानी जाती हैं।' },
    // Background shown under "About". Stories are retold briefly from the Puranic tradition.
    about: [
      { title: { ne: 'हरिवासर — व्रतहरूको राजा', en: 'Hari Vasara — the king of vows', hi: 'हरिवासर — व्रतों का राजा' },
        text: { ne: 'एकादशीलाई "हरिवासर" अर्थात् भगवान हरि (विष्णु) को दिन भनिन्छ र सबै व्रतमध्ये श्रेष्ठ "व्रतराज" मानिन्छ। पद्म पुराण, स्कन्द पुराण, नारद पुराण र भागवत पुराणमा यसको महिमा वर्णन छ। यो केवल खानपानको नियम होइन — पुराणको कथा, योगको आत्मसंयम र विष्णुप्रतिको भक्ति एकै ठाउँमा जोडिएको, हरेक पन्ध्र दिनमा तन र मन शुद्ध गर्ने दिन हो।',
          en: 'Ekadashi is called “Hari Vasara”, the day of Lord Hari (Vishnu), and is held to be the best of all vows, the “Vrata-raja”. Its glory is told in the Padma, Skanda, Narada and Bhagavata Puranas. It is not just a food rule: it joins the Puranic stories, yogic self-restraint and devotion (bhakti) to Vishnu into one day that refreshes body and mind every fortnight.',
          hi: 'एकादशी को "हरिवासर" अर्थात् भगवान हरि (विष्णु) का दिन कहा जाता है और सब व्रतों में श्रेष्ठ "व्रतराज" माना जाता है। पद्म, स्कंद, नारद और भागवत पुराण में इसकी महिमा वर्णित है। यह केवल खान-पान का नियम नहीं — पुराण की कथा, योग का आत्मसंयम और विष्णु भक्ति को जोड़ने वाला, हर पंद्रह दिन में तन और मन शुद्ध करने का दिन है।' } },
      { title: { ne: 'एकादशी देवीको उत्पत्ति', en: 'How Goddess Ekadashi appeared', hi: 'एकादशी देवी की उत्पत्ति' },
        text: { ne: 'पद्म पुराणअनुसार सत्ययुगमा मुर नामको दैत्यले स्वर्ग जितेर देवताहरूलाई हराएको थियो। भगवान विष्णुले उसँग धेरै समय युद्ध गरे, अनि बदरिकाश्रमको एउटा गुफामा विश्राम गर्न गए। सुतिरहेका विष्णुलाई मार्न मुर गुफामा पस्दा विष्णुकै शरीरबाट दिव्य अस्त्रधारी एक तेजस्वी कन्या प्रकट भइन् र मुरलाई भस्म पारिन्। उनी एघारौं तिथिमा प्रकट भएकीले विष्णुले उनको नाम "एकादशी" राखे र वरदान दिए — जसले यस दिन भक्तिपूर्वक व्रत बस्छ, उसका पाप नष्ट हुन्छन् र उसले मोक्ष पाउँछ। यो कथा मार्गशीर्ष कृष्ण पक्षको उत्पन्ना एकादशीसँग जोडिएको छ।',
          en: 'The Padma Purana tells that in the Satya Yuga a demon named Mura conquered heaven and defeated the gods. Lord Vishnu fought him for a very long time and then went to rest in a cave at Badarikashrama. When Mura crept in to strike the sleeping Vishnu, a radiant maiden bearing divine weapons appeared from Vishnu’s own body and burned the demon to ashes. Because she appeared on the eleventh tithi, Vishnu named her “Ekadashi” and granted a boon: whoever fasts on her day with devotion is freed from sin and attains moksha. This story belongs to Utpanna Ekadashi, in the dark fortnight of Margashirsha.',
          hi: 'पद्म पुराण के अनुसार सत्ययुग में मुर नामक दैत्य ने स्वर्ग जीतकर देवताओं को हरा दिया था। भगवान विष्णु ने उससे बहुत समय तक युद्ध किया, फिर बदरिकाश्रम की एक गुफा में विश्राम करने गए। सोते हुए विष्णु को मारने मुर गुफा में घुसा तो विष्णु के ही शरीर से दिव्य अस्त्र धारण किए एक तेजस्वी कन्या प्रकट हुईं और मुर को भस्म कर दिया। ग्यारहवीं तिथि को प्रकट होने के कारण विष्णु ने उनका नाम "एकादशी" रखा और वरदान दिया — जो इस दिन भक्ति से व्रत रखेगा, उसके पाप नष्ट होंगे और उसे मोक्ष मिलेगा। यह कथा मार्गशीर्ष कृष्ण पक्ष की उत्पन्ना एकादशी से जुड़ी है।' } },
      { title: { ne: 'अन्न किन नखाने?', en: 'Why no grains?', hi: 'अन्न क्यों नहीं?' },
        text: { ne: 'पुराणको कथाअनुसार विष्णुले पापलाई "पापपुरुष" को रूपमा सृष्टि गरे। एकादशीको व्रतले पाप नष्ट हुन थालेपछि पापपुरुषले बस्ने ठाउँ मागे, र विष्णुले भने — एकादशीको दिन ऊ अन्न (चामल, गहुँ, दाल आदि) मा बस्नेछ। त्यसैले त्यो दिन अन्न खाँदा पाप खाए जस्तै हुन्छ भनिन्छ। परम्परागत रूपमा यो पनि भनिन्छ कि अन्न र दाल पचाउन गह्रौं हुन्छ र मनलाई सुस्त (तामसिक) बनाउँछ; फलाहारले शरीर हलुका र मन स्वच्छ (सात्त्विक) राखी जप र ध्यानमा मद्दत गर्छ।',
          en: 'A Puranic story tells that Vishnu created sin in the form of “Papapurusha”. As the Ekadashi fast began to destroy sin, Papapurusha asked for somewhere to stay, and Vishnu said that on Ekadashi he would live in grains (rice, wheat, lentils and so on). So eating grain that day is said to be like eating sin. Traditionally it is also said that grains and pulses are heavy to digest and make the mind dull (tamasic), while phalahar keeps the body light and the mind clear (sattvic) for japa and meditation.',
          hi: 'पुराण की कथा के अनुसार विष्णु ने पाप को "पापपुरुष" के रूप में रचा। एकादशी व्रत से पाप नष्ट होने लगे तो पापपुरुष ने रहने का स्थान माँगा, और विष्णु ने कहा — एकादशी के दिन वह अन्न (चावल, गेहूँ, दाल आदि) में रहेगा। इसलिए उस दिन अन्न खाना पाप खाने जैसा कहा जाता है। परंपरा से यह भी कहा जाता है कि अन्न और दाल पचने में भारी होते हैं और मन को सुस्त (तामसिक) बनाते हैं; फलाहार से शरीर हल्का और मन स्वच्छ (सात्त्विक) रहता है, जो जप और ध्यान में सहायक है।' } },
      { title: { ne: 'एघार इन्द्रियको संयम', en: 'Mastering the eleven senses', hi: 'ग्यारह इंद्रियों का संयम' },
        text: { ne: 'सांख्य र वेदान्तअनुसार मानिसका एघार इन्द्रिय छन्: पाँच ज्ञानेन्द्रिय (आँखा, कान, नाक, जिब्रो, छाला), पाँच कर्मेन्द्रिय (हात, खुट्टा, वाणी, जननेन्द्रिय र मलद्वार), र यी दसलाई चलाउने एघारौं — मन। एकादशीको व्रतले यी एघारै इन्द्रियलाई भोगबाट फर्काएर भगवानमा लगाउने अभ्यासलाई जनाउँछ।',
          en: 'In Sankhya and Vedanta a person has eleven faculties: five senses of knowing (eyes, ears, nose, tongue, skin), five organs of action (hands, feet, speech, reproduction and excretion), and the eleventh, the mind (manas), which directs the other ten. The Ekadashi fast stands for turning all eleven away from indulgence and resting them in God.',
          hi: 'सांख्य और वेदांत के अनुसार मनुष्य की ग्यारह इंद्रियाँ हैं: पाँच ज्ञानेंद्रियाँ (आँख, कान, नाक, जीभ, त्वचा), पाँच कर्मेंद्रियाँ (हाथ, पैर, वाणी, जननेंद्रिय और गुदा), और इन दस को चलाने वाला ग्यारहवाँ — मन। एकादशी व्रत इन ग्यारहों को भोग से हटाकर भगवान में लगाने के अभ्यास का प्रतीक है।' } },
      { title: { ne: 'उपवास — भगवानको नजिक बस्नु', en: 'Upavasa — sitting near God', hi: 'उपवास — भगवान के निकट बैठना' },
        text: { ne: '"उपवास" को शाब्दिक अर्थ "नजिक बस्नु" हो — भगवानको नजिक। त्यसैले एकादशीमा खाना पकाउने र खाने समय जप, भजन, गीता वा विष्णु सहस्रनाम पाठ र विष्णुलाई तुलसी चढाउनमा लगाइन्छ। तुलसीको पात अघिल्लो दिन नै टिपेर राख्ने चलन छ, किनभने एकादशीमा तुलसी टिपिँदैन।',
          en: '“Upavasa” literally means “sitting near” — near God. So on Ekadashi the time usually spent cooking and eating goes to japa, bhajans, reading the Gita or Vishnu Sahasranama, and offering tulsi to Vishnu. Tulsi leaves are picked the day before, as tulsi is not picked on Ekadashi.',
          hi: '"उपवास" का शाब्दिक अर्थ है "निकट बैठना" — भगवान के निकट। इसलिए एकादशी पर खाना बनाने और खाने का समय जप, भजन, गीता या विष्णु सहस्रनाम पाठ और विष्णु को तुलसी चढ़ाने में लगाया जाता है। तुलसी दल एक दिन पहले ही तोड़कर रखा जाता है, क्योंकि एकादशी को तुलसी नहीं तोड़ी जाती।' } },
      { title: { ne: 'वर्षभरिका एकादशी', en: 'The Ekadashis of the year', hi: 'वर्ष भर की एकादशियाँ' },
        text: { ne: 'वर्षमा २४ एकादशी हुन्छन् (अधिक मास परेको वर्ष २६)। हरेकको आफ्नै नाम र व्रतकथा छ, जुन पुराणमा श्रीकृष्णले युधिष्ठिरलाई सुनाएका छन्। हरिशयनी एकादशीदेखि भगवान विष्णु चार महिना योगनिद्रामा जान्छन् र चातुर्मास सुरु हुन्छ; हरिबोधिनी एकादशीमा उनी उठ्छन् र चातुर्मास सकिन्छ — नेपालमा यस दिन तुलसीको पूजा र तुलसी विवाह गरिन्छ। जेठको निर्जला एकादशीमा पानी पनि नपिई व्रत बसिन्छ (स्वास्थ्य हेरेर मात्र)। दक्षिण भारतमा मार्गशीर्ष शुक्ल एकादशीलाई वैकुण्ठ एकादशी भनिन्छ।',
          en: 'There are 24 Ekadashis in a year (26 when there is an adhik month). Each has its own name and vrata katha, told in the Puranas by Krishna to King Yudhishthira. From Harishayani Ekadashi Vishnu enters four months of yogic sleep and Chaturmas begins; on Haribodhini Ekadashi he wakes and Chaturmas ends — in Nepal tulsi is worshipped and Tulsi Bibaha is held that day. On Nirjala Ekadashi in Jestha the fast is kept even without water (only if health allows). In South India the Margashirsha Shukla Ekadashi is celebrated as Vaikuntha Ekadashi.',
          hi: 'वर्ष में 24 एकादशियाँ होती हैं (अधिक मास वाले वर्ष में 26)। हर एक का अपना नाम और व्रत कथा है, जो पुराणों में श्रीकृष्ण ने युधिष्ठिर को सुनाई है। देवशयनी एकादशी से भगवान विष्णु चार महीने योगनिद्रा में जाते हैं और चातुर्मास आरम्भ होता है; देवउठनी एकादशी को वे जागते हैं और चातुर्मास समाप्त होता है — नेपाल में इस दिन तुलसी पूजा और तुलसी विवाह होता है। ज्येष्ठ की निर्जला एकादशी पर जल भी नहीं पिया जाता (केवल स्वास्थ्य अनुमति दे तो)। दक्षिण भारत में मार्गशीर्ष शुक्ल एकादशी वैकुंठ एकादशी के रूप में मनाई जाती है।' } }
    ],
    // Names of the Shukla-paksha Ekadashis by lunar month (0 = Chaitra). Krishna-paksha names
    // are left out because they shift between the purnimanta and amanta ways of naming months.
    names: [
      { ne: 'कामदा', en: 'Kamada', hi: 'कामदा' },
      { ne: 'मोहिनी', en: 'Mohini', hi: 'मोहिनी' },
      { ne: 'निर्जला', en: 'Nirjala', hi: 'निर्जला' },
      { ne: 'हरिशयनी', en: 'Harishayani', hi: 'देवशयनी' },
      { ne: 'पुत्रदा', en: 'Putrada', hi: 'पुत्रदा' },
      { ne: 'परिवर्तिनी', en: 'Parivartini', hi: 'परिवर्तिनी' },
      { ne: 'पापाङ्कुशा', en: 'Papankusha', hi: 'पापांकुशा' },
      { ne: 'हरिबोधिनी', en: 'Haribodhini', hi: 'देवउठनी' },
      { ne: 'मोक्षदा', en: 'Mokshada', hi: 'मोक्षदा' },
      { ne: 'पुत्रदा', en: 'Putrada', hi: 'पुत्रदा' },
      { ne: 'जया', en: 'Jaya', hi: 'जया' },
      { ne: 'आमलकी', en: 'Amalaki', hi: 'आमलकी' }
    ],
    rules: [
      { ne: 'दशमीको राति हल्का खाना खाने; एकादशीमा चामल, दाल, गहुँ जस्ता अन्न नखाने।', en: 'Eat lightly on Dashami night; on Ekadashi avoid grains and pulses such as rice, dal and wheat.', hi: 'दशमी की रात हल्का भोजन करें; एकादशी को चावल, दाल, गेहूँ जैसे अन्न न खाएँ।' },
      { ne: 'फलफूल, दूध, दही, आलु, सख्खरखण्ड जस्ता फलाहार खान सकिन्छ; कोही निराहार बस्छन्।', en: 'Fruit, milk, yogurt, potato and sweet potato (phalahar) are allowed; some keep a full fast.', hi: 'फल, दूध, दही, आलू, शकरकंद जैसा फलाहार ले सकते हैं; कुछ लोग निराहार रहते हैं।' },
      { ne: 'प्याज, लसुन, मासु, मदिरा नखाने; झगडा र झूटबाट टाढा रहने।', en: 'No onion, garlic, meat or alcohol; stay away from quarrels and lies.', hi: 'प्याज़, लहसुन, मांस, मदिरा न लें; झगड़े और झूठ से दूर रहें।' },
      { ne: 'भोलिपल्ट द्वादशीमा बिहान स्नान र पूजा गरेर व्रत खोल्ने (पारण), सकेसम्म द्वादशी सकिनुअघि।', en: 'Break the fast (parana) next morning on Dwadashi after bath and puja, ideally before Dwadashi ends.', hi: 'अगले दिन द्वादशी को सुबह स्नान और पूजा करके व्रत खोलें (पारण), हो सके तो द्वादशी समाप्त होने से पहले।' },
      { ne: 'कहिलेकाहीँ स्मार्त र वैष्णवको एकादशी एक दिन फरक पर्छ; आफ्नो परिवारको चलन मान्नुहोस्।', en: 'Sometimes the Smarta and Vaishnava Ekadashi fall a day apart; follow your family’s custom.', hi: 'कभी-कभी स्मार्त और वैष्णव एकादशी एक दिन अलग पड़ती है; अपने परिवार की परंपरा मानें।' }
    ],
    steps: [
      { title: { ne: 'संकल्प', en: 'Resolve (sankalpa)', hi: 'संकल्प' },
        text: { ne: 'बिहान नुहाएर पूजाको ठाउँमा बसी हातमा जल, फूल र अक्षता लिएर "आज म भगवान विष्णुको प्रसन्नताका लागि एकादशी व्रत बस्छु" भनी मनमा संकल्प गर्नुहोस्।',
          en: 'Bathe in the morning, sit at the shrine with water, a flower and rice in your hand and resolve in your mind: “Today I keep the Ekadashi fast to please Lord Vishnu.”',
          hi: 'सुबह स्नान करके पूजा स्थान पर बैठें, हाथ में जल, फूल और अक्षत लेकर मन में संकल्प करें: "आज मैं भगवान विष्णु की प्रसन्नता के लिए एकादशी व्रत रखता/रखती हूँ।"' } },
      { title: { ne: 'विष्णु पूजा', en: 'Vishnu puja', hi: 'विष्णु पूजा' },
        text: { ne: 'दियो र धूप बालेर विष्णु वा कृष्णको मूर्ति/तस्बिरमा चन्दन, पहेंलो फूल, तुलसीको पात र फलफूल चढाउनुहोस्। तलको मन्त्र १०८ पटक वा सकेजति जप्नुहोस्।',
          en: 'Light the lamp and incense and offer sandalwood, yellow flowers, tulsi leaves and fruit to Vishnu or Krishna. Chant the mantra below 108 times, or as many as you can.',
          hi: 'दीपक और धूप जलाकर विष्णु या कृष्ण की मूर्ति/चित्र पर चंदन, पीले फूल, तुलसी दल और फल चढ़ाएँ। नीचे का मंत्र 108 बार या जितना हो सके जपें।' },
        mantra: 'ॐ नमो भगवते वासुदेवाय' },
      { title: { ne: 'दिनभरि', en: 'Through the day', hi: 'दिन भर' },
        text: { ne: 'सकेसम्म भजन, गीता पाठ वा विष्णु सहस्रनाम पढ्ने/सुन्ने गर्नुहोस्। साँझ फेरि दियो बालेर आरती गर्नुहोस्।',
          en: 'As far as you can, sing bhajans, read or listen to the Gita or Vishnu Sahasranama. In the evening light the lamp again and do aarti.',
          hi: 'जितना हो सके भजन, गीता पाठ या विष्णु सहस्रनाम पढ़ें/सुनें। शाम को फिर दीपक जलाकर आरती करें।' },
        aarti: 'jagdish' },
      { title: { ne: 'पारण (व्रत खोल्ने)', en: 'Parana (breaking the fast)', hi: 'पारण (व्रत खोलना)' },
        text: { ne: 'द्वादशीको बिहान नुहाएर भगवानलाई भोग चढाई, सकेमा कसैलाई दान वा भोजन गराएर मात्र आफूले खानुहोस्।',
          en: 'On Dwadashi morning, bathe, offer food to God, and if you can give something or a meal to someone, then eat yourself.',
          hi: 'द्वादशी की सुबह स्नान करके भगवान को भोग लगाएँ, हो सके तो किसी को दान या भोजन कराएँ, फिर स्वयं भोजन करें।' } }
    ]
  },
  {
    id: 'purnima', icon: '🌕',
    title: { ne: 'पूर्णिमा व्रत', en: 'Purnima fast', hi: 'पूर्णिमा व्रत' },
    sub: { ne: 'पूर्णिमाको व्रत र सत्यनारायण पूजा', en: 'Full-moon fast and Satyanarayan puja', hi: 'पूर्णिमा व्रत और सत्यनारायण पूजा' },
    intro: { ne: 'धेरै परिवारमा पूर्णिमामा व्रत बसेर साँझ सत्यनारायण भगवानको पूजा र कथा गरिन्छ, वा जुनलाई अर्घ दिइन्छ।',
      en: 'Many families fast on the full moon and in the evening do the Satyanarayan puja and katha, or offer water to the moon.',
      hi: 'बहुत से परिवारों में पूर्णिमा को व्रत रखकर शाम को सत्यनारायण भगवान की पूजा और कथा की जाती है, या चंद्रमा को अर्घ्य दिया जाता है।' },
    rules: [
      { ne: 'दिनभरि फलाहार वा एक छाक; अन्न साँझ पूजापछि मात्र।', en: 'Phalahar or one meal through the day; grains only after the evening puja.', hi: 'दिन भर फलाहार या एक समय भोजन; अन्न शाम की पूजा के बाद ही।' },
      { ne: 'प्याज, लसुन, मासु, मदिरा नखाने।', en: 'No onion, garlic, meat or alcohol.', hi: 'प्याज़, लहसुन, मांस, मदिरा न लें।' },
      { ne: 'सत्यनारायण पूजामा पञ्चामृत, केरा, तुलसी र सुजीको प्रसाद (हलुवा) चढाइन्छ।', en: 'Satyanarayan puja uses panchamrit, bananas, tulsi and a semolina prasad (halwa).', hi: 'सत्यनारायण पूजा में पंचामृत, केला, तुलसी और सूजी का प्रसाद (हलवा) चढ़ता है।' }
    ],
    steps: [
      { title: { ne: 'बिहान संकल्प', en: 'Morning resolve', hi: 'सुबह संकल्प' },
        text: { ne: 'नुहाएर दियो बाल्नुहोस् र आज पूर्णिमाको व्रत बस्ने संकल्प गर्नुहोस्।', en: 'Bathe, light the lamp and resolve to keep the Purnima fast today.', hi: 'स्नान करके दीपक जलाएँ और आज पूर्णिमा व्रत रखने का संकल्प करें।' } },
      { title: { ne: 'साँझ पूजा', en: 'Evening puja', hi: 'शाम की पूजा' },
        text: { ne: 'साँझ भगवान विष्णु/सत्यनारायणको पूजा गर्नुहोस्: जल, चन्दन, फूल, तुलसी, धूप, दियो र प्रसाद चढाउनुहोस्। कथा भएमा परिवारसँग बसेर सुन्नुहोस्।',
          en: 'In the evening worship Vishnu/Satyanarayan: offer water, sandalwood, flowers, tulsi, incense, lamp and prasad. If there is a katha, listen together as a family.',
          hi: 'शाम को भगवान विष्णु/सत्यनारायण की पूजा करें: जल, चंदन, फूल, तुलसी, धूप, दीप और प्रसाद चढ़ाएँ। कथा हो तो परिवार के साथ बैठकर सुनें।' },
        mantra: 'ॐ नमो भगवते वासुदेवाय' },
      { title: { ne: 'जुनलाई अर्घ', en: 'Water to the moon', hi: 'चंद्रमा को अर्घ्य' },
        text: { ne: 'जुन उदाएपछि लोटाबाट जल, दूध र अक्षता मिसाएर जुनतिर हेरी अर्घ दिनुहोस्।', en: 'After moonrise, face the moon and pour water mixed with a little milk and rice from a lota.', hi: 'चंद्रोदय के बाद चंद्रमा की ओर देखकर लोटे से जल, थोड़ा दूध और अक्षत मिलाकर अर्घ्य दें।' } },
      { title: { ne: 'आरती र प्रसाद', en: 'Aarti and prasad', hi: 'आरती और प्रसाद' },
        text: { ne: 'आरती गरेर सबैलाई प्रसाद बाँड्नुहोस्, अनि खाना खानुहोस्।', en: 'Do the aarti, share prasad with everyone, then eat.', hi: 'आरती करके सबको प्रसाद बाँटें, फिर भोजन करें।' },
        aarti: 'jagdish' }
    ]
  },
  {
    id: 'swasthani', icon: '📖',
    title: { ne: 'स्वस्थानी व्रत', en: 'Swasthani Brata', hi: 'स्वस्थानी व्रत' },
    sub: { ne: 'पुस पूर्णिमादेखि माघ पूर्णिमासम्म — महिनाभरि कथा', en: 'Paush Purnima to Magh Purnima — a month of katha', hi: 'पौष पूर्णिमा से माघ पूर्णिमा तक — महीने भर कथा' },
    intro: { ne: 'पुस शुक्ल पूर्णिमादेखि माघ शुक्ल पूर्णिमासम्म एक महिना श्री स्वस्थानी परमेश्वरीको पूजा गरी हरेक दिन स्वस्थानी व्रत कथाको एक अध्याय पढिन्छ। नेपालमा विशेष गरी महिलाहरूले यो व्रत बस्छन्।',
      en: 'For a month from Paush Shukla Purnima to Magh Shukla Purnima, Goddess Shree Swasthani is worshipped and one chapter of the Swasthani Brata Katha is read each day. In Nepal it is kept especially by women.',
      hi: 'पौष शुक्ल पूर्णिमा से माघ शुक्ल पूर्णिमा तक एक महीना श्री स्वस्थानी परमेश्वरी की पूजा करके हर दिन स्वस्थानी व्रत कथा का एक अध्याय पढ़ा जाता है। नेपाल में विशेषकर महिलाएँ यह व्रत रखती हैं।' },
    rules: [
      { ne: 'हरेक दिन बिहान नुहाएर पूजा गरी कथाको एक अध्याय पढ्ने वा सुन्ने; ३१ अध्याय महिनाभरिमा सकिन्छ।', en: 'Each morning bathe, do puja and read or listen to one chapter; the 31 chapters finish over the month.', hi: 'हर सुबह स्नान, पूजा करके कथा का एक अध्याय पढ़ें या सुनें; 31 अध्याय महीने भर में पूरे होते हैं।' },
      { ne: 'महिनाभरि व्रत बस्नेले प्रायः एक छाक सात्त्विक खाना खान्छन्; धेरैले नुन नखाने वा कम खाने गर्छन्।', en: 'Those fasting the whole month usually eat one sattvic meal a day; many avoid or reduce salt.', hi: 'महीने भर व्रत रखने वाले प्रायः दिन में एक बार सात्त्विक भोजन करते हैं; बहुत से नमक नहीं या कम खाते हैं।' },
      { ne: 'महिनाभरि नसक्नेले पहिलो र अन्तिम दिन मात्र व्रत बसेर कथा सुन्न सक्छन्।', en: 'If the whole month is too much, fast only on the first and last days and listen to the katha.', hi: 'महीने भर न हो सके तो केवल पहले और अंतिम दिन व्रत रखकर कथा सुनें।' },
      { ne: 'अन्तिम दिन (माघ पूर्णिमा) धेरै परिवारमा १०८ वटा रोटी, फूल, बत्ती आदि चढाएर व्रत पूरा गरिन्छ।', en: 'On the last day (Magh Purnima) many families complete the vrata by offering 108 each of rotis, flowers, wicks and so on.', hi: 'अंतिम दिन (माघ पूर्णिमा) बहुत से परिवार 108-108 रोटी, फूल, बत्ती आदि चढ़ाकर व्रत पूर्ण करते हैं।' }
    ],
    steps: [
      { title: { ne: 'पहिलो दिन: स्थापना', en: 'First day: setting up', hi: 'पहला दिन: स्थापना' },
        text: { ne: 'पुस पूर्णिमाको दिन सफा ठाउँमा कलश र स्वस्थानी माताको तस्बिर/पुस्तक राखेर गणेश, कलश र स्वस्थानी माताको पूजा गर्नुहोस् र महिनाभरि व्रत बस्ने संकल्प गर्नुहोस्।',
          en: 'On Paush Purnima set a kalash and a picture of Swasthani Mata or the book in a clean place, worship Ganesh, the kalash and the goddess, and resolve to keep the vrata for the month.',
          hi: 'पौष पूर्णिमा को स्वच्छ स्थान पर कलश और स्वस्थानी माता का चित्र/पुस्तक रखकर गणेश, कलश और स्वस्थानी माता की पूजा करें और महीने भर व्रत का संकल्प लें।' } },
      { title: { ne: 'हरेक दिन: पूजा र कथा', en: 'Every day: puja and katha', hi: 'हर दिन: पूजा और कथा' },
        text: { ne: 'दियो, धूप, फूल र प्रसाद चढाएर त्यो दिनको अध्याय पढ्नुहोस्। परिवारका अरू पनि सँगै बसेर सुन्न सक्छन्। तलको ठाउँमा आजको अध्याय देखिन्छ।',
          en: 'Offer lamp, incense, flowers and prasad, then read that day’s chapter. Others in the family can sit and listen. Today’s chapter is shown above when the month is on.',
          hi: 'दीप, धूप, फूल और प्रसाद चढ़ाकर उस दिन का अध्याय पढ़ें। परिवार के अन्य लोग भी साथ बैठकर सुन सकते हैं। महीना चल रहा हो तो आज का अध्याय ऊपर दिखता है।' } },
      { title: { ne: 'अन्तिम दिन: पूर्णाहुति', en: 'Last day: completion', hi: 'अंतिम दिन: पूर्णाहुति' },
        text: { ne: 'माघ पूर्णिमामा अन्तिम अध्याय पढी विशेष पूजा गरेर प्रसाद बाँड्नुहोस्, अनि व्रत खोल्नुहोस्। पूजा गर्ने विधि परिवार र पुरोहितअनुसार फरक पर्न सक्छ।',
          en: 'On Magh Purnima read the last chapter, do a special puja, share prasad and then end the vrata. The details vary by family and priest.',
          hi: 'माघ पूर्णिमा को अंतिम अध्याय पढ़कर विशेष पूजा करें, प्रसाद बाँटें और फिर व्रत खोलें। विधि परिवार और पुरोहित के अनुसार अलग हो सकती है।' } }
    ]
  },
  {
    id: 'teej', icon: '💃',
    title: { ne: 'हरितालिका तीज', en: 'Haritalika Teej', hi: 'हरितालिका तीज' },
    sub: { ne: 'भदौ शुक्ल तृतीया — महिलाहरूको व्रत', en: 'Bhadra Shukla Tritiya — the women’s fast', hi: 'भाद्रपद शुक्ल तृतीया — महिलाओं का व्रत' },
    intro: { ne: 'पार्वतीले शिवलाई पति पाउन गरेको तपस्याको सम्झनामा विवाहित महिलाहरू पतिको दीर्घायु र अविवाहित महिलाहरू असल वरका लागि भदौ शुक्ल तृतीयामा व्रत बस्छन्। अघिल्लो दिन दर खाइन्छ र तीजपछि ऋषि पञ्चमी आउँछ।',
      en: 'Remembering Parvati’s penance to win Shiva, married women fast for their husbands’ long life and unmarried women for a good husband on Bhadra Shukla Tritiya. The day before is the dar feast, and Rishi Panchami follows.',
      hi: 'शिव को पति रूप में पाने के लिए पार्वती की तपस्या की स्मृति में विवाहित महिलाएँ पति की दीर्घायु और अविवाहित महिलाएँ अच्छे वर के लिए भाद्रपद शुक्ल तृतीया को व्रत रखती हैं। एक दिन पहले दर खाया जाता है और तीज के बाद ऋषि पंचमी आती है।' },
    rules: [
      { ne: 'दर: अघिल्लो दिन (द्वितीया) राति मीठो खाना खाने चलन छ; आधा रातअघि सकिन्छ।', en: 'Dar: on the evening before (Dwitiya) a rich festive meal is eaten, finished before midnight.', hi: 'दर: एक दिन पहले (द्वितीया) रात को स्वादिष्ट भोजन खाने की परंपरा है, आधी रात से पहले।' },
      { ne: 'तीजको दिन धेरैले निर्जल (पानी पनि नपिउने) व्रत बस्छन्; अरूले फलफूल र पानी लिन्छन्।', en: 'On Teej many keep a waterless (nirjala) fast; others take fruit and water.', hi: 'तीज के दिन बहुत सी महिलाएँ निर्जला व्रत रखती हैं; अन्य फल और जल लेती हैं।' },
      { ne: 'रातो लुगा, पोते र चुरा लगाएर शिव–पार्वतीको पूजा र भजन गरिन्छ।', en: 'Women dress in red with pote and bangles, worship Shiva and Parvati and sing bhajans.', hi: 'लाल वस्त्र, पोते और चूड़ियाँ पहनकर शिव–पार्वती की पूजा और भजन किया जाता है।' },
      { ne: 'भोलिपल्ट (चतुर्थी) बिहान पूजा गरेर व्रत खोलिन्छ।', en: 'The fast is broken the next morning (Chaturthi) after puja.', hi: 'अगली सुबह (चतुर्थी) पूजा करके व्रत खोला जाता है।' }
    ],
    steps: [
      { title: { ne: 'बिहान स्नान र संकल्प', en: 'Morning bath and resolve', hi: 'सुबह स्नान और संकल्प' },
        text: { ne: 'बिहान सबेरै नुहाएर रातो लुगा लगाउनुहोस् र पतिको दीर्घायु (वा असल वर) का लागि तीजको व्रत बस्ने संकल्प गर्नुहोस्।', en: 'Bathe early, wear red, and resolve to keep the Teej fast for your husband’s long life (or a good husband).', hi: 'सुबह जल्दी स्नान करके लाल वस्त्र पहनें और पति की दीर्घायु (या अच्छे वर) के लिए तीज व्रत का संकल्प लें।' } },
      { title: { ne: 'शिव–पार्वती पूजा', en: 'Shiva–Parvati puja', hi: 'शिव–पार्वती पूजा' },
        text: { ne: 'घरमा वा मन्दिरमा शिवलिङ्ग र पार्वतीको पूजा गर्नुहोस्: जल, दूध, बेलपत्र, फूल, अबिर, धूप, दियो र फलफूल चढाउनुहोस्। पार्वतीलाई सिन्दूर, चुरा र रातो कपडा चढाइन्छ।',
          en: 'At home or a temple worship the Shiva linga and Parvati: offer water, milk, bel leaves, flowers, abir, incense, lamp and fruit. Parvati is offered sindoor, bangles and red cloth.',
          hi: 'घर या मंदिर में शिवलिंग और पार्वती की पूजा करें: जल, दूध, बेलपत्र, फूल, अबीर, धूप, दीप और फल चढ़ाएँ। पार्वती को सिंदूर, चूड़ियाँ और लाल वस्त्र चढ़ाया जाता है।' },
        mantra: 'ॐ नमः शिवाय\nॐ पार्वत्यै नमः' },
      { title: { ne: 'कथा र जाग्राम', en: 'Katha and night vigil', hi: 'कथा और जागरण' },
        text: { ne: 'साँझ हरितालिका तीजको कथा सुन्नुहोस्। धेरैजसो महिलाहरू राति भजन गाउँदै जाग्राम बस्छन्।', en: 'In the evening listen to the Haritalika Teej katha. Many women stay awake through the night singing bhajans.', hi: 'शाम को हरितालिका तीज की कथा सुनें। बहुत सी महिलाएँ रात भर भजन गाते हुए जागरण करती हैं।' },
        aarti: 'shiv' },
      { title: { ne: 'व्रत खोल्ने', en: 'Breaking the fast', hi: 'व्रत खोलना' },
        text: { ne: 'भोलिपल्ट बिहान नुहाएर शिव–पार्वतीको पूजा गरी प्रसाद लिएर व्रत खोल्नुहोस्।', en: 'Next morning bathe, worship Shiva and Parvati, take prasad and break the fast.', hi: 'अगली सुबह स्नान करके शिव–पार्वती की पूजा करें, प्रसाद लेकर व्रत खोलें।' } }
    ]
  },
  {
    id: 'rishi', icon: '🙏',
    title: { ne: 'ऋषि पञ्चमी', en: 'Rishi Panchami', hi: 'ऋषि पंचमी' },
    sub: { ne: 'भदौ शुक्ल पञ्चमी — सप्तर्षि पूजा', en: 'Bhadra Shukla Panchami — worship of the seven sages', hi: 'भाद्रपद शुक्ल पंचमी — सप्तर्षि पूजा' },
    intro: { ne: 'तीजको दुई दिनपछि महिलाहरूले विशेष स्नान गरी सप्तर्षि र अरुन्धतीको पूजा गर्छन्। रजस्वला अवस्थामा जानीनजानी भएका दोषबाट शुद्ध हुन यो व्रत गरिन्छ भन्ने विश्वास छ।',
      en: 'Two days after Teej, women take a special bath and worship the seven sages (Saptarishi) and Arundhati. It is believed to purify from faults committed, knowingly or not, during menstruation.',
      hi: 'तीज के दो दिन बाद महिलाएँ विशेष स्नान करके सप्तर्षि और अरुंधती की पूजा करती हैं। मान्यता है कि यह व्रत रजस्वला अवस्था में जाने-अनजाने हुए दोषों से शुद्धि के लिए है।' },
    rules: [
      { ne: 'दतिवन (अपामार्ग) को ३६५ दाँतीले दाँत माझ्ने र रातो माटो लगाएर नुहाउने चलन छ।', en: 'The custom is to clean the teeth with 365 sticks of datiwan (apamarga) and bathe with red earth.', hi: 'दतिवन (अपामार्ग) की 365 दातुन से दाँत साफ़ करने और लाल मिट्टी लगाकर स्नान करने की परंपरा है।' },
      { ne: 'हलो नलागेको (जोतेर नफलेको) अन्न र तरकारी मात्र खाने, जस्तै करकलो, फलफूल।', en: 'Eat only food not grown by ploughing, such as taro leaves (karkalo) and fruit.', hi: 'केवल बिना हल चलाए उगा अन्न और सब्ज़ी खाएँ, जैसे अरबी के पत्ते (करकलो) और फल।' },
      { ne: 'विदेशमा नदी नभए घरमै नुहाएर विधि गर्न सकिन्छ।', en: 'Abroad, without a river, the bath can be done at home.', hi: 'विदेश में नदी न हो तो घर पर ही स्नान करके विधि कर सकते हैं।' }
    ],
    steps: [
      { title: { ne: 'विशेष स्नान', en: 'The special bath', hi: 'विशेष स्नान' },
        text: { ne: 'बिहान दतिवनले दाँत माझेर, रातो माटो र गोबर/तुलसी लगाएर नुहाउनुहोस्। नदी, पोखरी वा घरमै गर्न सकिन्छ।', en: 'In the morning clean your teeth with datiwan and bathe with red earth and cow dung or tulsi — at a river, pond or at home.', hi: 'सुबह दतिवन से दाँत साफ़ करके लाल मिट्टी और गोबर/तुलसी लगाकर स्नान करें — नदी, तालाब या घर पर।' } },
      { title: { ne: 'सप्तर्षि पूजा', en: 'Saptarishi puja', hi: 'सप्तर्षि पूजा' },
        text: { ne: 'सात ऋषि र अरुन्धतीको प्रतीक (सात सुपारी वा कुशका सात मुठा) राखेर जल, चन्दन, फूल, अक्षता, धूप र दियोले पूजा गर्नुहोस् र तलको श्लोक भन्नुहोस्।',
          en: 'Set out symbols of the seven sages and Arundhati (seven betel nuts or seven bundles of kusha), worship with water, sandalwood, flowers, rice, incense and lamp, and say the shloka below.',
          hi: 'सात ऋषियों और अरुंधती के प्रतीक (सात सुपारी या कुश के सात गुच्छे) रखकर जल, चंदन, फूल, अक्षत, धूप और दीप से पूजा करें और नीचे का श्लोक बोलें।' },
        mantra: 'कश्यपोऽत्रिर्भरद्वाजो विश्वामित्रोऽथ गौतमः।\nजमदग्निर्वसिष्ठश्च सप्तैते ऋषयः स्मृताः॥',
        meaning: { ne: 'कश्यप, अत्रि, भरद्वाज, विश्वामित्र, गौतम, जमदग्नि र वसिष्ठ — यिनै सात ऋषि (सप्तर्षि) हुन्।', en: 'Kashyapa, Atri, Bharadvaja, Vishvamitra, Gautama, Jamadagni and Vasishtha — these are the seven sages.', hi: 'कश्यप, अत्रि, भरद्वाज, विश्वामित्र, गौतम, जमदग्नि और वसिष्ठ — ये सात ऋषि (सप्तर्षि) हैं।' } },
      { title: { ne: 'कथा र खाना', en: 'Katha and the meal', hi: 'कथा और भोजन' },
        text: { ne: 'ऋषि पञ्चमीको कथा सुनेर, हलो नलागेको खाना एक छाक खानुहोस्।', en: 'Listen to the Rishi Panchami katha, then eat one meal of food not grown by ploughing.', hi: 'ऋषि पंचमी की कथा सुनकर, बिना हल का उगा भोजन एक बार करें।' } }
    ]
  },
  {
    id: 'shivaratri', icon: '🔱',
    title: { ne: 'महाशिवरात्रि', en: 'Maha Shivaratri', hi: 'महाशिवरात्रि' },
    sub: { ne: 'फागुन कृष्ण चतुर्दशीको रात — शिवको व्रत र जाग्राम', en: 'Night of Falgun Krishna Chaturdashi — fast and vigil for Shiva', hi: 'फाल्गुन कृष्ण चतुर्दशी की रात — शिव का व्रत और जागरण' },
    intro: { ne: 'फागुन कृष्ण चतुर्दशीको रात भगवान शिवको महान् रात मानिन्छ। दिनभरि व्रत बसेर राति शिवलिङ्गमा अभिषेक गर्दै जाग्राम बसिन्छ। नेपालमा पशुपतिनाथमा ठूलो मेला लाग्छ।',
      en: 'The night of Falgun Krishna Chaturdashi is the great night of Lord Shiva. People fast all day and at night keep vigil, bathing the Shiva linga. In Nepal there is a great gathering at Pashupatinath.',
      hi: 'फाल्गुन कृष्ण चतुर्दशी की रात भगवान शिव की महान रात्रि मानी जाती है। दिन भर व्रत रखकर रात को शिवलिंग का अभिषेक करते हुए जागरण किया जाता है। नेपाल में पशुपतिनाथ में बड़ा मेला लगता है।' },
    rules: [
      { ne: 'दिनभरि फलाहार वा निराहार; अन्न भोलिपल्ट मात्र।', en: 'Phalahar or no food through the day; grains only the next day.', hi: 'दिन भर फलाहार या निराहार; अन्न अगले दिन ही।' },
      { ne: 'राति चार प्रहर (साँझदेखि बिहानसम्म चार पटक) पूजा गर्ने चलन छ; नसके एक पटक मात्र पनि हुन्छ।', en: 'The custom is puja in four watches of the night (four times from dusk to dawn); once is also fine.', hi: 'रात के चार प्रहर (शाम से सुबह तक चार बार) पूजा की परंपरा है; न हो सके तो एक बार भी ठीक है।' },
      { ne: 'शिवलाई बेलपत्र, धतुरो, दूध र जल प्रिय मानिन्छ; केतकी फूल र सिन्दूर चढाइँदैन।', en: 'Shiva is offered bel leaves, datura, milk and water; ketaki flowers and sindoor are not offered.', hi: 'शिव को बेलपत्र, धतूरा, दूध और जल प्रिय है; केतकी का फूल और सिंदूर नहीं चढ़ाया जाता।' },
      { ne: 'तिथि रातमा हेरिन्छ, त्यसैले पात्रोमा शिवरात्रि कहिलेकाहीँ त्रयोदशी परेको दिन पर्छ।', en: 'The tithi is taken at night, so Shivaratri sometimes falls on a day that begins as Trayodashi.', hi: 'तिथि रात में देखी जाती है, इसलिए शिवरात्रि कभी-कभी त्रयोदशी से शुरू होने वाले दिन पड़ती है।' }
    ],
    steps: [
      { title: { ne: 'बिहान संकल्प', en: 'Morning resolve', hi: 'सुबह संकल्प' },
        text: { ne: 'नुहाएर शिवको सम्झना गर्दै आज शिवरात्रिको व्रत र जाग्राम बस्ने संकल्प गर्नुहोस्।', en: 'Bathe and, remembering Shiva, resolve to keep the Shivaratri fast and vigil today.', hi: 'स्नान करके शिव का स्मरण करते हुए आज शिवरात्रि व्रत और जागरण का संकल्प लें।' } },
      { title: { ne: 'अभिषेक', en: 'Abhishek', hi: 'अभिषेक' },
        text: { ne: 'साँझ शिवलिङ्गमा जल, दूध, दही, मह र घिउले क्रमैले अभिषेक गरी फेरि सफा जलले नुहाइदिनुहोस्। चन्दन, बेलपत्र (तीन पाते), धतुरो, फूल, धूप र दियो चढाउनुहोस्।',
          en: 'In the evening bathe the Shiva linga in turn with water, milk, yogurt, honey and ghee, then clean water. Offer sandalwood, three-leaved bel leaves, datura, flowers, incense and lamp.',
          hi: 'शाम को शिवलिंग का क्रम से जल, दूध, दही, शहद और घी से अभिषेक करके फिर शुद्ध जल से स्नान कराएँ। चंदन, तीन पत्तों वाला बेलपत्र, धतूरा, फूल, धूप और दीप चढ़ाएँ।' },
        mantra: 'ॐ नमः शिवाय' },
      { title: { ne: 'जाग्राम', en: 'Night vigil', hi: 'जागरण' },
        text: { ne: 'राति "ॐ नमः शिवाय" जप, भजन र शिव आरती गर्दै जाग्राम बस्नुहोस्। धेरै ठाउँमा धुनी बालिन्छ।', en: 'Stay awake chanting “Om Namah Shivaya”, singing bhajans and the Shiva aarti. In many places a sacred fire (dhuni) is lit.', hi: 'रात को "ॐ नमः शिवाय" जप, भजन और शिव आरती करते हुए जागरण करें। कई स्थानों पर धूनी जलाई जाती है।' },
        aarti: 'shiv' },
      { title: { ne: 'पारण', en: 'Parana', hi: 'पारण' },
        text: { ne: 'भोलिपल्ट बिहान नुहाएर शिवको पूजा गरी प्रसाद लिएर व्रत खोल्नुहोस्।', en: 'Next morning bathe, worship Shiva, take prasad and break the fast.', hi: 'अगली सुबह स्नान करके शिव की पूजा करें, प्रसाद लेकर व्रत खोलें।' } }
    ]
  },
  {
    id: 'weekly', icon: '🗓️',
    title: { ne: 'साप्ताहिक व्रत', en: 'Weekly fasts', hi: 'साप्ताहिक व्रत' },
    sub: { ne: 'आइतबारदेखि शनिबारसम्म — हरेक बारको देवता र व्रत', en: 'Sunday to Saturday — the deity and fast of each day', hi: 'रविवार से शनिवार तक — हर वार के देवता और व्रत' },
    intro: { ne: 'हप्ताको हरेक बार एउटा ग्रह र देवतासँग जोडिएको छ। कोही भाकल वा मनोकामनाअनुसार कुनै एक बार नियमित व्रत बस्छन् — केही हप्ता (जस्तै १६ सोमबार) वा लामो समयसम्म। प्रायः दिनभरि फलाहार वा एक छाक सात्त्विक खाना खाइन्छ।',
      en: 'Each day of the week is linked to a planet and a deity. Some people keep a regular fast on one day for a vow or wish — for a set number of weeks (such as 16 Mondays) or longer. Usually the day is phalahar or one sattvic meal.',
      hi: 'सप्ताह का हर वार एक ग्रह और देवता से जुड़ा है। कुछ लोग मन्नत या मनोकामना के लिए किसी एक वार नियमित व्रत रखते हैं — कुछ सप्ताह (जैसे 16 सोमवार) या लंबे समय तक। प्रायः दिन भर फलाहार या एक बार सात्त्विक भोजन किया जाता है।' },
    rules: [
      { ne: 'पहिलो व्रत शुक्ल पक्षको त्यही बारबाट सुरु गर्नु राम्रो मानिन्छ।', en: 'It is considered good to begin on that weekday in the bright fortnight.', hi: 'पहला व्रत शुक्ल पक्ष के उस वार से शुरू करना अच्छा माना जाता है।' },
      { ne: 'व्रतको दिन बिहान नुहाएर, त्यो बारको देवताको पूजा गरेर संकल्प गर्ने; दिनभरि प्याज, लसुन, मासु, मदिरा नखाने।', en: 'On the fast day bathe in the morning, worship that day’s deity and make the resolve; avoid onion, garlic, meat and alcohol all day.', hi: 'व्रत के दिन सुबह स्नान करके उस वार के देवता की पूजा कर संकल्प लें; दिन भर प्याज़, लहसुन, मांस, मदिरा न लें।' },
      { ne: 'भाकल पूरा भएपछि उद्यापन (समापन पूजा) गरिन्छ; विधि पुरोहितसँग सोध्नुहोस्।', en: 'When the vow is complete, an udyapan (closing puja) is done; ask your priest for its details.', hi: 'मन्नत पूरी होने पर उद्यापन (समापन पूजा) किया जाता है; विधि पुरोहित से पूछें।' },
      { ne: 'लुगाको रङ, खाना र दानका चलन ठाउँ र परिवारअनुसार फरक हुन्छन्; यहाँ प्रचलित चलन मात्र दिइएको छ।', en: 'Colours, food and charity customs differ by region and family; the common customs are given here.', hi: 'वस्त्र के रंग, भोजन और दान की परंपराएँ स्थान और परिवार के अनुसार अलग होती हैं; यहाँ प्रचलित परंपराएँ दी गई हैं।' }
    ],
    days: [
      { wd: 0, icon: '☀️',
        deity: { ne: 'सूर्य', en: 'Surya (the Sun)', hi: 'सूर्य' },
        why: { ne: 'स्वास्थ्य (विशेष गरी आँखा र छाला), शक्ति, आत्मविश्वास र बाधा हटाउन।', en: 'For health (especially eyes and skin), vitality, confidence and overcoming obstacles.', hi: 'स्वास्थ्य (विशेषकर आँखें और त्वचा), ऊर्जा, आत्मविश्वास और बाधाएँ दूर करने के लिए।' },
        how: { ne: 'सूर्योदयअघि उठेर नुहाई तामाको लोटाबाट उदाउँदो सूर्यलाई जल (अर्घ) दिने, रातो वा सुन्तला रङ लगाउने, र आदित्य हृदय स्तोत्र वा सूर्य मन्त्र पढ्ने। सूर्यास्तअघि नुन, तेल र तारेको चीज नभएको एक छाक सात्त्विक खाना खाने।',
          en: 'Rise before sunrise, bathe and offer water (arghya) to the rising sun from a copper lota; wear red or orange and recite the Aditya Hridayam or the Surya mantra. Eat one sattvic meal before sunset, without salt, oil or fried food.',
          hi: 'सूर्योदय से पहले उठकर स्नान करें और तांबे के लोटे से उगते सूर्य को जल (अर्घ्य) दें; लाल या नारंगी पहनें और आदित्य हृदय स्तोत्र या सूर्य मंत्र पढ़ें। सूर्यास्त से पहले बिना नमक, तेल और तले भोजन के एक बार सात्त्विक भोजन करें।' },
        meaning: { ne: 'सूर्य आत्मा र जीवनशक्तिका प्रतीक हुन्। आइतबार नुन नखानाले शरीरको ताप सन्तुलित हुन्छ र सूर्यको सम्मान हुन्छ भन्ने परम्परागत विश्वास छ।', en: 'The Sun stands for the soul (atma) and life force. Avoiding salt on Sunday is traditionally believed to balance body heat and honour the Sun.', hi: 'सूर्य आत्मा और जीवनशक्ति के प्रतीक हैं। रविवार को नमक न खाने से शरीर की गर्मी संतुलित होती है और सूर्य का सम्मान होता है, ऐसी पारंपरिक मान्यता है।' },
        mantra: 'ॐ घृणिः सूर्याय नमः' },
      { wd: 1, icon: '🌙',
        deity: { ne: 'चन्द्र, र भगवान शिव–पार्वती', en: 'Chandra (the Moon), and Shiva with Parvati', hi: 'चंद्र, और भगवान शिव–पार्वती' },
        why: { ne: 'मनको शान्ति, भावनात्मक स्थिरता, ज्ञान र सम्बन्धमा मेलमिलापका लागि। अविवाहितहरू असल जीवनसाथीका लागि सोह्र सोमबार (लगातार १६ सोमबार) व्रत बस्छन्।', en: 'For peace of mind, emotional balance, wisdom and harmony in relationships. Unmarried people often keep Sorha Sombar (16 Mondays in a row) for a good life partner.', hi: 'मन की शांति, भावनात्मक स्थिरता, ज्ञान और संबंधों में मेल के लिए। अविवाहित लोग अच्छे जीवनसाथी के लिए सोलह सोमवार (लगातार 16 सोमवार) व्रत रखते हैं।' },
        how: { ne: 'सेतो लुगा लगाएर शिवलिङ्गमा जल, दूध र महले अभिषेक गर्ने, बेलपत्र चढाउने र "ॐ नमः शिवाय" जप्ने। धेरैजसो साँझ एक छाक खान्छन् वा फलफूल र दूध मात्र लिन्छन्। साउनका सोमबार विशेष मानिन्छन्।',
          en: 'Wear white, bathe the Shiva linga with water, milk and honey (abhishek), offer bel leaves and chant “Om Namah Shivaya”. Most eat one meal in the evening or take only fruit and milk. The Mondays of Shrawan are special.',
          hi: 'सफ़ेद वस्त्र पहनकर शिवलिंग का जल, दूध और शहद से अभिषेक करें, बेलपत्र चढ़ाएँ और "ॐ नमः शिवाय" जपें। अधिकतर लोग शाम को एक बार भोजन करते हैं या केवल फल और दूध लेते हैं। सावन के सोमवार विशेष माने जाते हैं।' },
        meaning: { ne: 'चन्द्रमाले मन र भावनालाई जनाउँछ। शिवले शिरमा अर्धचन्द्र धारण गर्नु भनेको चञ्चल मन र भावनामाथि विजयको प्रतीक हो।', en: 'The Moon governs the mind and emotions. Shiva wears the crescent moon on his head — a sign of mastery over a restless mind.', hi: 'चंद्रमा मन और भावनाओं का स्वामी है। शिव का सिर पर अर्धचंद्र धारण करना चंचल मन और भावनाओं पर विजय का प्रतीक है।' },
        mantra: 'ॐ नमः शिवाय', aarti: 'shiv' },
      { wd: 2, icon: '🚩',
        deity: { ne: 'मङ्गल ग्रह, र हनुमान (कतै गणेश वा मङ्गला गौरी)', en: 'Mangal (Mars), and Hanuman (in places Ganesh or Mangala Gauri)', hi: 'मंगल ग्रह, और हनुमान (कहीं गणेश या मंगला गौरी)' },
        why: { ne: 'साहस पाउन, डर हटाउन, ऋणबाट मुक्त हुन र मङ्गल दोष शान्त गर्न।', en: 'For courage, freedom from fear and debt, and to calm Mangal dosha (an affliction of Mars in the horoscope).', hi: 'साहस पाने, भय और ऋण से मुक्ति, और मंगल दोष शांत करने के लिए।' },
        how: { ne: 'रातो लुगा लगाएर हनुमानलाई रातो फूल, सिन्दूर र चमेलीको तेल चढाउने, र हनुमान चालीसा पढ्ने। गहुँ र सख्खर (गुड) को एक छाक खाना खाने; नुन र अमिलो नखाने।',
          en: 'Wear red, offer Hanuman red flowers, sindoor and jasmine oil, and read the Hanuman Chalisa. Eat one meal of wheat and jaggery (gud), without salt or sour food.',
          hi: 'लाल वस्त्र पहनकर हनुमान जी को लाल फूल, सिंदूर और चमेली का तेल चढ़ाएँ, और हनुमान चालीसा पढ़ें। गेहूँ और गुड़ का एक बार भोजन करें; नमक और खट्टा न खाएँ।' },
        meaning: { ne: 'मङ्गल आगो जस्तो ग्रह हो — ऊर्जा, आक्रोश र आवेगसँग जोडिएको। हनुमानको भक्तिले त्यो ऊर्जालाई अनुशासित शक्ति र नम्रतामा बदल्छ।', en: 'Mars is a fiery planet linked to energy, anger and impulse. Devotion to Hanuman turns that energy into disciplined strength and humility.', hi: 'मंगल अग्नि जैसा ग्रह है — ऊर्जा, क्रोध और आवेग से जुड़ा। हनुमान की भक्ति उस ऊर्जा को अनुशासित शक्ति और विनम्रता में बदलती है।' },
        mantra: 'ॐ हं हनुमते नमः', aarti: 'hanuman' },
      { wd: 3, icon: '🐘',
        deity: { ne: 'बुध ग्रह, र गणेश (कतै श्रीकृष्ण)', en: 'Budh (Mercury), and Ganesh (in places Krishna)', hi: 'बुध ग्रह, और गणेश (कहीं श्रीकृष्ण)' },
        why: { ne: 'बुद्धि तिखार्न, बोली र पढाइ राम्रो बनाउन, र व्यापार वा नयाँ काममा स्पष्टता पाउन।', en: 'For a sharp mind, good speech and studies, and clarity in business or new ventures.', hi: 'तेज़ बुद्धि, अच्छी वाणी और पढ़ाई, और व्यापार या नए काम में स्पष्टता के लिए।' },
        how: { ne: 'हरियो लुगा लगाएर गणेशलाई दुबो र मोदक/लड्डु चढाउने (वा कृष्णलाई तुलसी)। दिउँसो एक छाक खाने, प्रायः मुगीको दाल सहित।',
          en: 'Wear green, offer durva grass and modak or laddu to Ganesh (or tulsi to Krishna). Eat one meal in the afternoon, often with green gram (mung dal).',
          hi: 'हरे वस्त्र पहनकर गणेश जी को दूर्वा और मोदक/लड्डू चढ़ाएँ (या कृष्ण को तुलसी)। दोपहर को एक बार भोजन करें, प्रायः मूँग दाल के साथ।' },
        meaning: { ne: 'बुध ग्रहले बोली, विश्लेषण गर्ने क्षमता र व्यापारलाई जनाउँछ। बुधबारको व्रतले चञ्चल मनलाई शान्त गरी ध्यान केन्द्रित गर्छ भन्ने विश्वास छ।', en: 'Mercury governs speech, analytical thinking and trade. A Wednesday fast is meant to calm a busy mind and sharpen focus.', hi: 'बुध ग्रह वाणी, विश्लेषण क्षमता और व्यापार का स्वामी है। बुधवार का व्रत चंचल मन को शांत कर ध्यान केंद्रित करता है, ऐसी मान्यता है।' },
        mantra: 'ॐ गं गणपतये नमः', aarti: 'ganesh' },
      { wd: 4, icon: '🌼',
        deity: { ne: 'बृहस्पति (गुरु ग्रह), र भगवान विष्णु', en: 'Brihaspati (Jupiter), and Lord Vishnu', hi: 'बृहस्पति (गुरु ग्रह), और भगवान विष्णु' },
        why: { ne: 'ज्ञान, आध्यात्मिक उन्नति, आर्थिक स्थिरता, परिवारको समृद्धि र गुरुको आशीर्वादका लागि।', en: 'For knowledge, spiritual growth, financial stability, family prosperity and the blessing of teachers (gurus).', hi: 'ज्ञान, आध्यात्मिक उन्नति, आर्थिक स्थिरता, परिवार की समृद्धि और गुरु के आशीर्वाद के लिए।' },
        how: { ne: 'पहेंलो लुगा लगाएर भगवान विष्णु वा केराको बोटलाई पहेंलो फूल र बेसारले पूजा गर्ने, र बृहस्पति व्रत कथा वा विष्णु सहस्रनाम पढ्ने। चनाको दाल, घिउ जस्ता पहेंला चीजसहित एक छाक खाने। केराको बोट पुजिने भएकाले कतिपय परम्परामा त्यो दिन केरा खाइँदैन।',
          en: 'Wear yellow, worship Lord Vishnu or a banana plant with yellow flowers and turmeric, and read the Brihaspati Vrat Katha or Vishnu Sahasranama. Eat one meal with yellow foods such as chana dal and ghee. Because the banana plant is worshipped, some traditions do not eat bananas that day.',
          hi: 'पीले वस्त्र पहनकर भगवान विष्णु या केले के पेड़ की पीले फूल और हल्दी से पूजा करें, और बृहस्पति व्रत कथा या विष्णु सहस्रनाम पढ़ें। चना दाल, घी जैसी पीली चीज़ों के साथ एक बार भोजन करें। केले का पेड़ पूजा जाने के कारण कुछ परंपराओं में उस दिन केला नहीं खाया जाता।' },
        meaning: { ne: 'बृहस्पति देवताहरूका गुरु हुन् — धर्म, ज्ञान र वृद्धिसँग जोडिएका। पहेंलो रङ पवित्रता, विद्या र शुभको प्रतीक हो।', en: 'Brihaspati is the guru of the gods, linked to dharma, wisdom and growth. Yellow stands for purity, learning and auspiciousness.', hi: 'बृहस्पति देवताओं के गुरु हैं — धर्म, ज्ञान और वृद्धि से जुड़े। पीला रंग पवित्रता, विद्या और शुभता का प्रतीक है।' },
        mantra: 'ॐ बृं बृहस्पतये नमः', aarti: 'jagdish' },
      { wd: 5, icon: '🪷',
        deity: { ne: 'शुक्र ग्रह, र लक्ष्मी (वा सन्तोषी माता, दुर्गा)', en: 'Shukra (Venus), and Lakshmi (or Santoshi Mata, Durga)', hi: 'शुक्र ग्रह, और लक्ष्मी (या संतोषी माता, दुर्गा)' },
        why: { ne: 'धनधान्य, कला, घरमा सुख–शान्ति र सन्तोषका लागि।', en: 'For abundance, artistic grace, peace at home and contentment.', hi: 'धन-धान्य, कला, घर में सुख-शांति और संतोष के लिए।' },
        how: { ne: 'सेतो वा हल्का गुलाबी लुगा लगाउने, साँझ घिउको दियो बाल्ने, सेतो फूल र खीर जस्ता दूधका मिठाई चढाउने, र सूर्यास्तपछि एक छाक खाने। सन्तोषी माताको व्रत (१६ शुक्रबार) बस्नेले अमिलो — कागती, तितौरा, दही — पटक्कै खाँदैनन्।',
          en: 'Wear white or light pink, light a ghee lamp at dusk, offer white flowers and milk sweets such as kheer, and eat one meal after sunset. Those keeping the Santoshi Mata vrata (16 Fridays) strictly avoid sour food — lemon, tamarind, yogurt.',
          hi: 'सफ़ेद या हल्के गुलाबी वस्त्र पहनें, शाम को घी का दीपक जलाएँ, सफ़ेद फूल और खीर जैसी दूध की मिठाई चढ़ाएँ, और सूर्यास्त के बाद एक बार भोजन करें। संतोषी माता का व्रत (16 शुक्रवार) रखने वाले खट्टा — नींबू, इमली, दही — बिल्कुल नहीं खाते।' },
        meaning: { ne: 'शुक्र ग्रहले सौन्दर्य, सम्बन्ध र सुखसुविधालाई जनाउँछ। शुक्रबारको व्रतले पाएको सुखप्रति कृतज्ञता र भोगमा संयम सिकाउँछ।', en: 'Venus governs beauty, relationships and comfort. A Friday fast teaches gratitude for what we have and restraint in enjoyment.', hi: 'शुक्र ग्रह सौंदर्य, संबंध और सुख-सुविधा का स्वामी है। शुक्रवार का व्रत मिले सुख के प्रति कृतज्ञता और भोग में संयम सिखाता है।' },
        mantra: 'ॐ श्रीं महालक्ष्म्यै नमः', aarti: 'lakshmi' },
      { wd: 6, icon: '🪔',
        deity: { ne: 'शनि ग्रह, र हनुमान (कतै भैरव वा काली)', en: 'Shani (Saturn), and Hanuman (in places Bhairav or Kali)', hi: 'शनि ग्रह, और हनुमान (कहीं भैरव या काली)' },
        why: { ne: 'दुःखमा धैर्य, न्याय, र शनि दोष वा साढेसाती (शनिको साढे सात वर्षे दशा) को कष्ट कम गर्न।', en: 'For patience in hard times, justice, and to ease Shani dosha or Sade Sati (Saturn’s seven-and-a-half-year period).', hi: 'कठिन समय में धैर्य, न्याय, और शनि दोष या साढ़ेसाती (शनि की साढ़े सात वर्ष की दशा) का कष्ट कम करने के लिए।' },
        how: { ne: 'कालो वा गाढा नीलो लुगा लगाउने, साँझ पीपलको फेद वा शनि मन्दिरमा तिल वा तोरीको तेलको दियो बाल्ने, कालो तिल, मास वा फलाम दान गर्ने, र हनुमान चालीसा वा शनि स्तोत्र पढ्ने। साँझ नुन नहालेको एक छाक खाना खाने।',
          en: 'Wear black or dark blue; in the evening light a sesame or mustard-oil lamp under a peepal tree or at a Shani shrine; give black sesame, black lentils (maas) or iron in charity; read the Hanuman Chalisa or a Shani stotra. Eat one evening meal without salt.',
          hi: 'काले या गहरे नीले वस्त्र पहनें; शाम को पीपल के नीचे या शनि मंदिर में तिल या सरसों के तेल का दीपक जलाएँ; काले तिल, उड़द या लोहा दान करें; हनुमान चालीसा या शनि स्तोत्र पढ़ें। शाम को बिना नमक का एक बार भोजन करें।' },
        meaning: { ne: 'शनिले कर्म, अनुशासन, ढिलाइ र जवाफदेहीलाई जनाउँछ। शनिले अकारण दुर्भाग्य होइन, धैर्यको परीक्षा दिन्छन्; शनिबारको व्रत र दानले नम्रता र अनासक्ति बढाउँछ।', en: 'Saturn stands for karma, discipline, delay and accountability. Shani does not bring bad luck for no reason — he tests patience; fasting and charity on Saturday build humility and detachment.', hi: 'शनि कर्म, अनुशासन, विलंब और जवाबदेही के प्रतीक हैं। शनि अकारण दुर्भाग्य नहीं, धैर्य की परीक्षा देते हैं; शनिवार का व्रत और दान विनम्रता और अनासक्ति बढ़ाते हैं।' },
        mantra: 'ॐ शं शनैश्चराय नमः', aarti: 'hanuman' }
    ]
  }
];
