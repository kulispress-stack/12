import { Imam, Quote, Prayer, Hadith } from './types';

export const IMAMS: Imam[] = [
  { 
    id: 1, 
    name: "Ali ibn Abi Talib", 
    title: "Ali al-Murtaza", 
    description: "The first Imam, the Lion of God. He is the cousin and son-in-law of the Prophet Muhammad, known for his wisdom, bravery, and deep spiritual knowledge. He is the central figure in Alevism and Bektashism.",
    descriptionTr: "Birinci İmam, Allah'ın Aslanı. Hz. Muhammed'in kuzeni ve damadıdır; bilgeliği, cesareti ve derin manevi bilgisiyle tanınır. Alevilik ve Bektaşiliğin merkezi figürüdür.",
    period: "600–661",
    burialPlace: "Najaf, Iraq",
    burialPlaceTr: "Necef, Irak",
    wikipediaTitle: "Ali",
    image: "https://picsum.photos/seed/imam-ali/600/400",
    images: [
      "https://picsum.photos/seed/imam-ali-1/800/500",
      "https://picsum.photos/seed/najaf-shrine/800/500",
      "https://picsum.photos/seed/kufa-mosque/800/500"
    ],
    biography: "Imam Ali is the central figure of Alevism. He was born inside the Kaaba in Mecca. He was the first person to accept the message of the Prophet Muhammad. Known for his immense wisdom, he is often called the 'Gate to the City of Knowledge'. His teachings emphasize justice, equality, and the inner spiritual meaning of Islam. His martyrdom at the mosque in Kufa is a pivotal moment in Islamic history.",
    biographyTr: "Hz. Ali, Aleviliğin merkezi figürüdür. Mekke'de Kabe'nin içinde doğmuştur. Hz. Muhammed'in mesajını kabul eden ilk kişidir. Muazzam bilgeliğiyle tanınır ve genellikle 'İlim Şehrinin Kapısı' olarak anılır. Öğretileri adaleti, eşitliği ve İslam'ın içsel manevi anlamını vurgular. Kufe'deki camide şehit edilmesi İslam tarihinde dönüm noktasıdır."
  },
  { 
    id: 2, 
    name: "Hasan ibn Ali", 
    title: "Hasan al-Mujtaba", 
    description: "The second Imam, the Chosen One. He is known for his patience, generosity, and his efforts to maintain peace within the Muslim community.",
    descriptionTr: "İkinci İmam, Seçilmiş Olan. Sabrı, cömertliği ve İslam toplumu içinde barışı koruma çabalarıyla tanınır.",
    period: "624–670",
    burialPlace: "Medina, Saudi Arabia",
    burialPlaceTr: "Medine, Suudi Arabistan",
    wikipediaTitle: "Hasan ibn Ali",
    image: "https://picsum.photos/seed/imam-hasan/600/400",
    images: [
      "https://picsum.photos/seed/imam-hasan-1/800/500",
      "https://picsum.photos/seed/medina-1/800/500",
      "https://picsum.photos/seed/baqi-1/800/500"
    ],
    biography: "Imam Hasan was known for his extreme generosity and patience. He chose peace over conflict to save the lives of the Muslim community. His teachings focused on the importance of character, kindness, and the transient nature of the material world.",
    biographyTr: "İmam Hasan, aşırı cömertliği ve sabrıyla tanınırdı. İslam toplumunun hayatını kurtarmak için çatışma yerine barışı seçti. Öğretileri karakterin önemi, nezaket ve maddi dünyanın geçici doğası üzerine odaklanmıştır."
  },
  { 
    id: 3, 
    name: "Husayn ibn Ali", 
    title: "Husayn al-Shahid", 
    description: "The third Imam, the Lord of Martyrs. His sacrifice at the Battle of Karbala is the most significant event in Alevi history, representing the struggle against injustice and tyranny.",
    descriptionTr: "Üçüncü İmam, Şehitlerin Efendisi. Kerbela Savaşı'ndaki fedakarlığı, adaletsizliğe ve zulme karşı mücadeleyi temsil eden Alevi tarihindeki en önemli olaydır.",
    period: "626–680",
    burialPlace: "Karbala, Iraq",
    burialPlaceTr: "Kerbela, Irak",
    wikipediaTitle: "Husayn ibn Ali",
    image: "https://picsum.photos/seed/imam-husayn/600/400",
    images: [
      "https://picsum.photos/seed/imam-husayn-1/800/500",
      "https://picsum.photos/seed/karbala-shrine/800/500",
      "https://picsum.photos/seed/ashura-1/800/500"
    ],
    biography: "Imam Husayn's stand at Karbala is the ultimate symbol of resistance against tyranny. He refused to pledge allegiance to an unjust ruler, sacrificing his life and the lives of his family for the sake of truth and justice. His legacy is the heartbeat of Alevi spirituality, celebrated through Muharrem mourning.",
    biographyTr: "İmam Hüseyin'in Kerbela'daki duruşu, zulme karşı direnişin nihai sembolüdür. Hakikat ve adalet uğruna canını ve ailesinin canını feda ederek adaletsiz bir hükümdara biat etmeyi reddetti. Mirası, Muharrem yasıyla kutlanan Alevi maneviyatının kalp atışıdır."
  },
  { 
    id: 4, 
    name: "Ali ibn Husayn", 
    title: "Ali Zayn al-Abidin", 
    description: "The fourth Imam, the Ornament of the Worshippers. He survived Karbala and is known for his deep spiritual devotion and his collection of prayers, Sahifa al-Sajjadiyya.",
    descriptionTr: "Dördüncü İmam, İbadet Edenlerin Süsü. Kerbela'dan sağ kurtulmuş, derin manevi bağlılığı ve dualarını içeren Sahife-i Seccadiye ile tanınır.",
    period: "659–713",
    burialPlace: "Medina, Saudi Arabia",
    burialPlaceTr: "Medine, Suudi Arabistan",
    wikipediaTitle: "Ali ibn Husayn Zayn al-Abidin",
    image: "https://picsum.photos/seed/imam-zayn/600/400",
    images: [
      "https://picsum.photos/seed/imam-zayn-1/800/500",
      "https://picsum.photos/seed/prayer-1/800/500"
    ],
    biography: "Known as the 'Ornament of Worshippers', Imam Ali Zayn al-Abidin was the only adult male from Husayn's family to survive Karbala. He spent his life in prayer and teaching. His collection of prayers, Sahifa al-Sajjadiyya, is a masterpiece of spiritual literature.",
    biographyTr: "'İbadet Edenlerin Süsü' olarak bilinen İmam Ali Zeynel Abidin, Hüseyin'in ailesinden Kerbela'dan sağ kurtulan tek yetişkin erkekti. Hayatını dua ve öğretime adadı. Dualarından oluşan Sahife-i Seccadiye, manevi edebiyatın bir şaheseridir."
  },
  { 
    id: 5, 
    name: "Muhammad ibn Ali", 
    title: "Muhammad al-Baqir", 
    description: "The fifth Imam, the Revealer of Knowledge. He was a great scholar who established the foundations of the Ja'fari school of jurisprudence.",
    descriptionTr: "Beşinci İmam, Bilgiyi Açığa Çıkaran. Caferi fıkıh okulunun temellerini atan büyük bir bilgindir.",
    period: "677–733",
    burialPlace: "Medina, Saudi Arabia",
    burialPlaceTr: "Medine, Suudi Arabistan",
    wikipediaTitle: "Muhammad al-Baqir",
    image: "https://picsum.photos/seed/imam-baqir/600/400",
    images: [
      "https://picsum.photos/seed/imam-baqir-1/800/500",
      "https://picsum.photos/seed/knowledge-1/800/500"
    ],
    biography: "Imam Muhammad al-Baqir was a pioneer in the systematization of Islamic knowledge. He opened the doors of learning to many students, laying the groundwork for the intellectual development of the community.",
    biographyTr: "İmam Muhammed Bakır, İslami bilginin sistemleştirilmesinde bir öncüydü. Birçok öğrenciye öğrenim kapılarını açarak toplumun entelektüel gelişiminin temellerini attı."
  },
  { 
    id: 6, 
    name: "Ja'far ibn Muhammad", 
    title: "Ja'far al-Sadiq", 
    description: "The sixth Imam, the Truthful One. He is the founder of the Ja'fari school and is revered as a master of both religious and scientific knowledge.",
    descriptionTr: "Altıncı İmam, Doğru Olan. Caferi okulunun kurucusudur ve hem dini hem de bilimsel bilginin üstadı olarak saygı görür.",
    period: "702–765",
    burialPlace: "Medina, Saudi Arabia",
    burialPlaceTr: "Medine, Suudi Arabistan",
    wikipediaTitle: "Ja'far al-Sadiq",
    image: "https://picsum.photos/seed/imam-sadiq/600/400",
    images: [
      "https://picsum.photos/seed/imam-sadiq-1/800/500",
      "https://picsum.photos/seed/science-1/800/500",
      "https://picsum.photos/seed/philosophy-1/800/500"
    ],
    biography: "The founder of the Ja'fari school, Imam Ja'far al-Sadiq is one of the greatest scholars in history. He taught thousands of students in various fields, including chemistry, medicine, and philosophy, alongside religious sciences.",
    biographyTr: "Caferi okulunun kurucusu olan İmam Cafer-i Sadık, tarihin en büyük bilginlerinden biridir. Dini bilimlerin yanı sıra kimya, tıp ve felsefe dahil olmak üzere çeşitli alanlarda binlerce öğrenci yetiştirmiştir."
  },
  { 
    id: 7, 
    name: "Musa ibn Ja'far", 
    title: "Musa al-Kadhim", 
    description: "The seventh Imam, the Patient One. He is known for his endurance during long periods of imprisonment and his deep spiritual resilience.",
    descriptionTr: "Yedinci İmam, Sabırlı Olan. Uzun hapis dönemlerindeki dayanıklılığı ve derin manevi direnciyle tanınır.",
    period: "745–799",
    burialPlace: "Baghdad, Iraq",
    burialPlaceTr: "Bağdat, Irak",
    wikipediaTitle: "Musa al-Kadhim",
    image: "https://picsum.photos/seed/imam-kadhim/600/400",
    images: [
      "https://picsum.photos/seed/imam-kadhim-1/800/500",
      "https://picsum.photos/seed/baghdad-1/800/500"
    ],
    biography: "Imam Musa al-Kadhim was known for his self-control and patience. He spent many years in prison under the Abbasid caliphs but never wavered in his spiritual guidance. He is a symbol of resilience and inner peace.",
    biographyTr: "İmam Musa Kazım, özdenetimi ve sabrıyla tanınırdı. Abbasi halifeleri döneminde uzun yıllar hapiste kaldı ancak manevi rehberliğinden asla ödün vermedi. Direnişin ve iç huzurun sembolüdür."
  },
  { 
    id: 8, 
    name: "Ali ibn Musa", 
    title: "Ali al-Rida", 
    description: "The eighth Imam, the Pleasing One. He is highly revered in the Islamic world and his shrine in Mashhad is a major center of pilgrimage.",
    descriptionTr: "Sekizinci İmam, Razı Olunmuş Olan. İslam dünyasında büyük saygı görür ve Meşhed'deki türbesi önemli bir hac merkezidir.",
    period: "765–818",
    burialPlace: "Mashhad, Iran",
    burialPlaceTr: "Meşhed, İran",
    wikipediaTitle: "Ali al-Rida",
    image: "https://picsum.photos/seed/imam-rida/600/400",
    images: [
      "https://picsum.photos/seed/imam-rida-1/800/500",
      "https://picsum.photos/seed/mashhad-shrine/800/500",
      "https://picsum.photos/seed/iran-1/800/500"
    ],
    biography: "Imam Ali al-Rida was a highly respected figure even among his political opponents. He was known for his deep knowledge and his ability to engage in interfaith dialogues. His shrine in Mashhad is a place of immense spiritual energy.",
    biographyTr: "İmam Ali Rıza, siyasi rakipleri arasında bile büyük saygı gören bir figürdü. Derin bilgisi ve dinler arası diyalog kurma yeteneğiyle tanınırdı. Meşhed'deki türbesi muazzam bir manevi enerji merkezidir."
  },
  { 
    id: 9, 
    name: "Muhammad ibn Ali", 
    title: "Muhammad al-Taqi", 
    description: "The ninth Imam, the Pious One. He became Imam at a very young age and is known for his extraordinary wisdom and generosity.",
    descriptionTr: "Dokuzuncu İmam, Takva Sahibi. Çok genç yaşta İmam olmuş, olağanüstü bilgeliği ve cömertliğiyle tanınmıştır.",
    period: "811–835",
    burialPlace: "Baghdad, Iraq",
    burialPlaceTr: "Bağdat, Irak",
    wikipediaTitle: "Muhammad al-Jawad",
    image: "https://picsum.photos/seed/imam-taqi/600/400",
    images: [
      "https://picsum.photos/seed/imam-taqi-1/800/500",
      "https://picsum.photos/seed/wisdom-1/800/500"
    ],
    biography: "Becoming Imam at age seven, Imam Muhammad al-Taqi demonstrated extraordinary wisdom from childhood. He was known for his generosity towards the poor and his profound answers to complex theological questions.",
    biographyTr: "Yedi yaşında İmam olan İmam Muhammed Taki, çocukluğundan itibaren olağanüstü bir bilgelik sergiledi. Yoksullara karşı cömertliği ve karmaşık teolojik sorulara verdiği derin cevaplarla tanınırdı."
  },
  { 
    id: 10, 
    name: "Ali ibn Muhammad", 
    title: "Ali al-Naqi", 
    description: "The tenth Imam, the Pure One. He spent much of his life under house arrest in Samarra but continued to guide the community through his representatives.",
    descriptionTr: "Onuncu İmam, Saf Olan. Ömrünün çoğunu Samarra'da ev hapsinde geçirmiş ancak temsilcileri aracılığıyla topluma rehberlik etmeye devam etmiştir.",
    period: "828–868",
    burialPlace: "Samarra, Iraq",
    burialPlaceTr: "Samarra, Irak",
    wikipediaTitle: "Ali al-Hadi",
    image: "https://picsum.photos/seed/imam-naqi/600/400",
    images: [
      "https://picsum.photos/seed/imam-naqi-1/800/500",
      "https://picsum.photos/seed/samarra-1/800/500"
    ],
    biography: "Imam Ali al-Naqi spent much of his life under strict surveillance in Samarra. Despite this, he managed to organize a network of representatives to guide the community. He is known for his purity and steadfastness.",
    biographyTr: "İmam Ali Naki, hayatının çoğunu Samarra'da sıkı gözetim altında geçirdi. Buna rağmen, topluma rehberlik etmek için bir temsilciler ağı kurmayı başardı. Safiyeti ve kararlılığıyla tanınır."
  },
  { 
    id: 11, 
    name: "Hasan ibn Ali", 
    title: "Hasan al-Askari", 
    description: "The eleventh Imam, the Citizen of the Garrison. He lived under strict surveillance in Samarra and is the father of the twelfth Imam.",
    descriptionTr: "On birinci İmam, Ordu Şehrinin Sakini. Samarra'da sıkı gözetim altında yaşamış ve on ikinci İmam'ın babasıdır.",
    period: "846–874",
    burialPlace: "Samarra, Iraq",
    burialPlaceTr: "Samarra, Irak",
    wikipediaTitle: "Hasan al-Askari",
    image: "https://picsum.photos/seed/imam-askari/600/400",
    images: [
      "https://picsum.photos/seed/imam-askari-1/800/500",
      "https://picsum.photos/seed/military-1/800/500"
    ],
    biography: "Imam Hasan al-Askari lived in a garrison town under military watch. He prepared the community for the occultation of his son, the twelfth Imam. His teachings emphasized the importance of community and spiritual preparation.",
    biographyTr: "İmam Hasan Askeri, askeri gözetim altındaki bir ordu şehrinde yaşadı. Toplumu oğlu olan on ikinci İmam'ın gaybetine hazırladı. Öğretileri topluluğun ve manevi hazırlığın önemini vurguladı."
  },
  { 
    id: 12, 
    name: "Muhammad ibn al-Hasan", 
    title: "Muhammad al-Mahdi", 
    description: "The twelfth Imam, the Guided One. He is believed to be in occultation and will return to establish justice and peace in the world.",
    descriptionTr: "On ikinci İmam, Hidayete Erdirilmiş Olan. Gaybette olduğuna inanılır ve dünyaya adalet ve barışı getirmek için dönecektir.",
    period: "869–Present",
    burialPlace: "Occultation",
    burialPlaceTr: "Gaybet",
    wikipediaTitle: "Muhammad al-Mahdi",
    image: "https://picsum.photos/seed/imam-mahdi/600/400",
    images: [
      "https://picsum.photos/seed/imam-mahdi-1/800/500",
      "https://picsum.photos/seed/hope-1/800/500",
      "https://picsum.photos/seed/justice-1/800/500"
    ],
    biography: "The twelfth Imam, Muhammad al-Mahdi, is believed to be in occultation (Ghaibah). He is the 'Awaited One' who will return to fill the world with justice and peace. His presence is felt spiritually by the community as a source of hope.",
    biographyTr: "On ikinci İmam Muhammed Mehdi'nin gaybette (Ghaibah) olduğuna inanılır. Dünyayı adalet ve barışla doldurmak için dönecek olan 'Beklenen Kişi'dir. Varlığı, toplum tarafından bir umut kaynağı olarak manevi olarak hissedilir."
  }
];

export const INITIAL_QUOTES: Quote[] = [
  { text: "Knowledge is the life of the mind.", textTr: "İlim aklın hayatıdır.", author: "Imam Ali" },
  { text: "The most complete gift of God is a life based on knowledge.", textTr: "Allah'ın en kamil hediyesi, ilim üzerine kurulu bir hayattır.", author: "Imam Ali" },
  { text: "He who has no knowledge has no life.", textTr: "İlmi olmayanın hayatı da yoktur.", author: "Haji Bektash Veli" },
  { text: "Do not hurt anyone, even if they hurt you.", textTr: "İncinsen de incitme.", author: "Haji Bektash Veli" }
];

export const UI_TRANSLATIONS = {
  en: {
    imams: "Twelve Imams",
    music: "Deyish & Nefes",
    places: "Cultural Places",
    prayers: "Prayers",
    nowPlaying: "Now Playing",
    shuffle: "Shuffle",
    share: "Share",
    copied: "Copied!",
    searchPlaceholder: "Search by Imam name...",
    noImamFound: "No Imam found with that name.",
    originalText: "Original Text",
    meaning: "Meaning",
    showMeaning: "Show Meaning",
    hideMeaning: "Hide Meaning",
    nearbyPlaces: "Nearby cemevis, tombs, and cultural centers.",
    scanningPlaces: "Scanning nearby places...",
    interactiveMap: "Interactive Map",
    mapDescription: "Explore the traces of our culture through the interactive map.",
    openMap: "Open Map",
    dilBizden: '"The word is from us, the breath is from the Pir..."',
    period: "Period",
    burialPlace: "Shrine / Burial Place",
    imamQuote: '"The path of the twelve imams is the path of truth."',
    playing: "Playing",
    search: "Search",
    seeMap: "See on Map",
    home: "Home",
    zikir: "Tasbih",
    zikirTarget: "Target",
    zikirReset: "Reset",
    zikirComplete: "Target Reached!",
    dailyWisdom: "Daily Wisdom",
    favorites: "Favorites",
    allSongs: "All Songs",
    noFavorites: "You haven't added any favorites yet.",
    biography: "Biography",
    transliteration: "Transliteration",
    hadiths: "Hadiths",
    hadithSource: "Source",
    news: "News",
    live: "Live Stream",
    noNews: "No news found at the moment.",
    liveDescription: "Watch live Cem ceremonies and Alevism broadcasts.",
    livePlaceholder: "Live stream will appear here when available.",
    viewOnMap: "View on Map"
  },
  tr: {
    imams: "On İki İmam",
    music: "Deyişler & Nefesler",
    places: "Kültürel Mekanlar",
    prayers: "Dualar",
    nowPlaying: "Şimdi Çalıyor",
    shuffle: "Karıştır",
    share: "Paylaş",
    copied: "Kopyalandı!",
    searchPlaceholder: "İmam ismi ile ara...",
    noImamFound: "Aradığınız isimde bir imam bulunamadı.",
    originalText: "Orijinal Metin",
    meaning: "Anlamı",
    showMeaning: "Anlamını Gör",
    hideMeaning: "Anlamını Gizle",
    nearbyPlaces: "Size en yakın cemevleri, türbeler ve kültürel merkezler.",
    scanningPlaces: "Yakındaki mekanlar taranıyor...",
    interactiveMap: "İnteraktif Harita",
    mapDescription: "Kültürümüzün izlerini sürmek için harita üzerinden keşfe çıkın.",
    openMap: "Haritayı Aç",
    dilBizden: '"Dil bizden, nefes Pir\'den ola..."',
    period: "Dönem",
    burialPlace: "Türbe / Makam",
    imamQuote: '"On iki imamın yolu, hakikat yoludur."',
    playing: "Çalıyor",
    search: "Ara",
    seeMap: "Haritada Gör",
    home: "Ana Sayfa",
    zikir: "Zikirmatik",
    zikirTarget: "Hedef",
    zikirReset: "Sıfırla",
    zikirComplete: "Hedefe Ulaşıldı!",
    dailyWisdom: "Günün Sözü",
    favorites: "Favoriler",
    allSongs: "Tüm Türküler",
    noFavorites: "Henüz favori eklemediniz.",
    biography: "Biyografi",
    transliteration: "Okunuşu",
    hadiths: "Hadisler",
    hadithSource: "Kaynak",
    news: "Haberler",
    live: "Canlı Yayın",
    noNews: "Şu an haber bulunamadı.",
    liveDescription: "Canlı Cem törenlerini ve Alevilik ile ilgili yayınları izleyin.",
    livePlaceholder: "Canlı yayın olduğunda burada görünecektir.",
    viewOnMap: "Haritada Gör"
  }
};

export const PRAYERS: Prayer[] = [
  {
    id: 'nadi-ali',
    title: 'Nadi Ali',
    content: 'نادِ علياً مظهر العجائب تجده عوناً لك في النوائب كل هم وغم سينجلي بولايتك يا علي يا علي يا علي',
    transliteration: 'Nadi Aliyyan mazharal ajaib, tajidhu awnan laka fin nawaib, kullu hammin wa gammin sayanjali bi wilayatik, ya Ali, ya Ali, ya Ali.',
    translation: 'Call upon Ali, the manifester of wonders, you will find him a helper for you in difficulties. All grief and sorrow will be removed by your guardianship, O Ali, O Ali, O Ali.'
  },
  {
    id: 'gulbenk-1',
    title: 'Sofradan Kalkış Gülbengi',
    content: 'Bism-i Şah Allah Allah! El-hamdü lillâh, el-hamdü lillâh, el-hamdü lillâh eş-şükrü lillâh. Nimet-i Celil, bereket-i Halil, şefaat-i Resul, inayet-i Ali, himmet-i Veli. Artsın eksilmesin, taşsın dökülmesin. Gittiği yerlere dert görmesin.',
    translation: 'Şah’ın adıyla Allah Allah! Hamd Allah’a, şükür Allah’adır. Celil’in nimeti, Halil’in bereketi, Resul’ün şefaati, Ali’nin inayeti, Veli’nin himmeti üzerimize olsun. Artsın eksilmesin, taşsın dökülmesin. Gittiği yerler dert görmesin.'
  },
  {
    id: 'gulbenk-2',
    title: 'Lokma Gülbengi',
    content: 'Bism-i Şah Allah Allah! Lokmalarınız kabul, muratlarınız hasıl ola. Üçlerin, Beşlerin, Yedilerin, Kırkların, On İki İmamların, On Sekiz Bin Alemin Mustafa’nın, Murtaza’nın, Hatice-i Kübra’nın, Fatıma-i Zehra’nın himmetleri üzerinizde hazır ve nazır ola.',
    translation: 'Şah’ın adıyla Allah Allah! Lokmalarınız kabul, dilekleriniz gerçek olsun. Kutsal büyüklerin himmetleri her daim üzerinizde olsun.'
  },
  {
    id: 'gulbenk-3',
    title: 'Yola Giriş Gülbengi',
    content: 'Bism-i Şah Allah Allah! Destur-u Pir, himmet-i Veli. Yolumuz açık, gönlümüz pak, özümüz hak ola. On İki İmamların nuru, On Dört Masum-u Pakların saflığı, On Yedi Kemerbestlerin bağlılığı gönlümüzde yer ede.',
    translation: 'Şah’ın adıyla Allah Allah! Pir’in izni, Veli’nin himmetiyle. Yolumuz açık, gönlümüz temiz, özümüz doğru olsun.'
  },
  {
    id: 'cerag-gulbenk',
    title: 'Çerağ Gülbengi',
    content: 'Bism-i Şah Allah Allah! Çerağımız yansın yakılsın, Hak nuruyla dolsun. On İki İmamların nuru, On Dört Masum-u Pakların saflığı, On Yedi Kemerbestlerin bağlılığı, Hünkar Hacı Bektaş Veli’nin himmetiyle çerağımız daim olsun.',
    translation: 'Şah’ın adıyla Allah Allah! May our lamp be lit and filled with the light of Truth. With the light of the Twelve Imams, the purity of the Fourteen Infallibles, the devotion of the Seventeen Kemerbest, and the grace of Hünkar Hacı Bektaş Veli, may our lamp be eternal.'
  }
];

export const HADITHS: Hadith[] = [
  {
    id: '1',
    text: "I am the city of knowledge and Ali is its gate.",
    textTr: "Ben ilim şehriyim, Ali ise onun kapısıdır.",
    source: "Tirmidhi, Manaqib, 20",
    sourceTr: "Tirmizi, Menakıb, 20"
  },
  {
    id: '2',
    text: "Ali is with the Truth and the Truth is with Ali.",
    textTr: "Ali Hak ile beraberdir, Hak da Ali ile beraberdir.",
    source: "Khatib al-Baghdadi, Tarikh Baghdad, 14/321",
    sourceTr: "Hatib el-Bağdadi, Tarih-i Bağdad, 14/321"
  },
  {
    id: '3',
    text: "Of whomsoever I am the master, Ali is his master.",
    textTr: "Ben kimin mevlası isem, Ali de onun mevlasıdır.",
    source: "Musnad Ahmad, 4/281",
    sourceTr: "Müsned-i Ahmed, 4/281"
  },
  {
    id: '4',
    text: "Husayn is from me and I am from Husayn.",
    textTr: "Hüseyin bendendir, ben de Hüseyin'denim.",
    source: "Tirmidhi, Manaqib, 31",
    sourceTr: "Tirmizi, Menakıb, 31"
  },
  {
    id: '5',
    text: "Hasan and Husayn are the masters of the youth of Paradise.",
    textTr: "Hasan ve Hüseyin cennet gençlerinin efendileridir.",
    source: "Tirmidhi, Manaqib, 31",
    sourceTr: "Tirmizi, Menakıb, 31"
  }
];

export const PLAYLISTS = [
  { id: '1', name: "Alevi Deyişleri - Erkan Oğur", url: "https://www.youtube.com/watch?v=w772_8T_n6E" },
  { id: '2', name: "Bektashi Nefesleri - Sabahat Akkiraz", url: "https://www.youtube.com/watch?v=0hX0_P9_0_o" },
  { id: '3', name: "Musa Eroğlu - Mihriban", url: "https://www.youtube.com/watch?v=Xh0_P9_0_o" }, // Placeholder for variety
  { id: '4', name: "Arif Sağ - Deyişler", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }
];

export const LIVE_STREAMS = [
  { id: '1', name: "Cem Vakfı Canlı Yayın", url: "https://www.youtube.com/embed/live_stream?channel=UC-Z-Z-Z-Z-Z-Z-Z-Z-Z-Z" }, // Placeholder
  { id: '2', name: "Alevi TV Canlı", url: "https://www.youtube.com/embed/live_stream?channel=UC-Z-Z-Z-Z-Z-Z-Z-Z-Z-Z" } // Placeholder
];

export const BACKGROUND_IMAGES = {
  sections: {
    home: "https://picsum.photos/seed/spiritual-mountain/1920/1080?blur=2",
    imams: "https://picsum.photos/seed/shrine-detail/1920/1080?blur=2",
    music: "https://picsum.photos/seed/saz-instrument/1920/1080?blur=2",
    places: "https://picsum.photos/seed/ancient-stone/1920/1080?blur=2",
    prayers: "https://picsum.photos/seed/soft-light/1920/1080?blur=2",
    zikir: "https://picsum.photos/seed/meditation-beads/1920/1080?blur=2",
    hadiths: "https://picsum.photos/seed/old-manuscript/1920/1080?blur=2",
    news: "https://picsum.photos/seed/newspaper/1920/1080?blur=2",
    live: "https://picsum.photos/seed/broadcast/1920/1080?blur=2"
  },
  times: {
    morning: "https://picsum.photos/seed/sunrise-mist/1920/1080?blur=2",
    day: "https://picsum.photos/seed/clear-sky-mountain/1920/1080?blur=2",
    evening: "https://picsum.photos/seed/sunset-warm/1920/1080?blur=2",
    night: "https://picsum.photos/seed/starry-night-desert/1920/1080?blur=2"
  }
};
