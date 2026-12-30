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
    sub: { ne: 'सोमबार, मङ्गलबार र शनिबारको व्रत', en: 'Monday, Tuesday and Saturday fasts', hi: 'सोमवार, मंगलवार और शनिवार व्रत' },
    intro: { ne: 'कोही हप्ताको एक दिन नियमित व्रत बस्छन्। प्रायः भाकल वा मनोकामनाअनुसार केही हप्ता (जस्तै १६ वटा सोमबार) वा लामो समय बसिन्छ। दिनभरि फलाहार र साँझ एक छाक नुन नहालेको वा सात्त्विक खाना खाने चलन छ।',
      en: 'Some people fast one day a week, often for a vow or wish, for a set number of weeks (such as 16 Mondays) or longer. The usual custom is phalahar by day and one sattvic meal, often without salt, in the evening.',
      hi: 'कुछ लोग सप्ताह में एक दिन नियमित व्रत रखते हैं, प्रायः मन्नत या मनोकामना के लिए कुछ सप्ताह (जैसे 16 सोमवार) या लंबे समय तक। दिन में फलाहार और शाम को एक बार सात्त्विक, प्रायः बिना नमक का भोजन करने की परंपरा है।' },
    rules: [
      { ne: 'पहिलो व्रत शुक्ल पक्षको त्यही बारबाट सुरु गर्नु राम्रो मानिन्छ।', en: 'It is considered good to begin on that weekday in the bright fortnight.', hi: 'पहला व्रत शुक्ल पक्ष के उस वार से शुरू करना अच्छा माना जाता है।' },
      { ne: 'भाकल पूरा भएपछि उद्यापन (समापन पूजा) गरिन्छ; विधि पुरोहितसँग सोध्नुहोस्।', en: 'When the vow is complete, an udyapan (closing puja) is done; ask your priest for its details.', hi: 'मन्नत पूरी होने पर उद्यापन (समापन पूजा) किया जाता है; विधि पुरोहित से पूछें।' }
    ],
    steps: [
      { title: { ne: 'सोमबार — शिव', en: 'Monday — Shiva', hi: 'सोमवार — शिव' },
        text: { ne: 'शिवलिङ्गमा जल र दूध चढाई बेलपत्र, फूल र धूप-दियोले पूजा गर्नुहोस्। साउनका सोमबार विशेष मानिन्छन्।', en: 'Offer water and milk to the Shiva linga and worship with bel leaves, flowers, incense and lamp. The Mondays of Shrawan are special.', hi: 'शिवलिंग पर जल और दूध चढ़ाकर बेलपत्र, फूल, धूप-दीप से पूजा करें। सावन के सोमवार विशेष माने जाते हैं।' },
        mantra: 'ॐ नमः शिवाय', aarti: 'shiv' },
      { title: { ne: 'मङ्गलबार — हनुमान', en: 'Tuesday — Hanuman', hi: 'मंगलवार — हनुमान' },
        text: { ne: 'हनुमानजीलाई सिन्दूर, रातो फूल र लड्डु वा गुड-चना चढाउनुहोस्, र हनुमान चालीसा पढ्नुहोस्।', en: 'Offer Hanuman sindoor, red flowers and laddu or jaggery and chickpeas, and read the Hanuman Chalisa.', hi: 'हनुमान जी को सिंदूर, लाल फूल और लड्डू या गुड़-चना चढ़ाएँ, और हनुमान चालीसा पढ़ें।' },
        mantra: 'ॐ हं हनुमते नमः', aarti: 'hanuman' },
      { title: { ne: 'शनिबार — शनिदेव', en: 'Saturday — Shani', hi: 'शनिवार — शनिदेव' },
        text: { ne: 'साँझ पीपलको फेदमा तोरीको तेलको दियो बाल्नुहोस्, कालो तिल र तेल चढाउनुहोस्, र सकेमा गरिबलाई दान गर्नुहोस्।', en: 'In the evening light a mustard-oil lamp under a peepal tree, offer black sesame and oil, and give to the needy if you can.', hi: 'शाम को पीपल के नीचे सरसों के तेल का दीपक जलाएँ, काले तिल और तेल चढ़ाएँ, और हो सके तो ज़रूरतमंदों को दान दें।' },
        mantra: 'ॐ शं शनैश्चराय नमः' }
    ]
  }
];
