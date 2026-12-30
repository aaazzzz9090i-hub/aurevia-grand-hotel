export const hotelData = {
  name: "AUREVIA GRAND HOTEL",
  stars: 5,
  rating: 4.8,
  reviewsCount: 2150,
  location: "North Marina Promenade, Red Sea Coast",
  phone: "1111111111",
  landline: "1111111111",
  email: "aaazzzz9090i@gmail.com",

  // 7 distinct room categories with new names, prices, and dimensions
  rooms: [
    {
      id: "aurevia-signature-sea",
      nameEn: "Aurevia Signature Sea View",
      nameAr: "غرفة أوريفيا سيجنتشر بإطلالة بحرية",
      category: "seaview",
      tagEn: "Signature Pick",
      tagAr: "الاختيار المميز",
      priceUSD: 165,
      size: 46,
      capacity: "2-3 Guests",
      bedEn: "1 Emperor King Bed",
      bedAr: "1 سرير إمبراطور كينج",
      viewEn: "Direct Horizon Sea View",
      viewAr: "إطلالة مباشرة على أفق البحر",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
      ],
      descEn: "Minimalist monochrome sanctuary facing the open sea. Features a cantilevered sun balcony, walk-in rain shower in black slate, and custom Egyptian cotton bedding.",
      descAr: "ملاذ عصري بتصميم أحادي اللون يطل مباشرة على البحر المفتوح، مع شرفة معلقة، دوش مطري من الحجر الأسود، ومفروشات قطنية فاخرة.",
      amenitiesEn: ["Direct Sea View", "Private Balcony", "High-Speed Wi-Fi", "Espresso Machine", "55\" Smart OLED TV", "In-Room Safe", "Monochrome Robes", "Acoustic Glazing"],
      amenitiesAr: ["إطلالة بحرية مباشرة", "شرفة خاصة", "واي فاي فائق السرعة", "ماكينة إسبريسو", "شاشة ذكية 55 بوصة", "خزنة رقمية", "أرواب قطنية", "عزل صوتي كامل"]
    },
    {
      id: "monolith-family-residence",
      nameEn: "Monolith Family Connected Suite",
      nameAr: "جناح مونوليث العائلي المتصل",
      category: "family",
      tagEn: "Family Choice",
      tagAr: "خيار العائلات",
      priceUSD: 235,
      size: 78,
      capacity: "4-6 Guests",
      bedEn: "1 King + 2 Twin Beds",
      bedAr: "1 سرير كينج + 2 سرير توأم",
      viewEn: "Infinity Pool & Courtyard",
      viewAr: "إطلالة على المسبح والفناء",
      image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80"
      ],
      descEn: "Two interconnecting designer suites with dual marble bathrooms and a shared lounge terrace overlooking the central infinity lagoon.",
      descAr: "جناحان متصلان بباب داخلي مع حمامين رخاميين وشرفة واسعة تطل على بحيرة الإنفينيتي الرئيسية.",
      amenitiesEn: ["2 Connected Suites", "2 Full Bathrooms", "Dual Balconies", "Near Aqua Zone", "2 Smart TVs", "Mini Fridge", "Kids Welcome Kit"],
      amenitiesAr: ["جناحان متصلان", "حمامان كاملان", "شرفتان", "قريب من الأكوا", "شاشتان ذكيتان", "ميني ثلاجة", "باقة ترحيب للأطفال"]
    },
    {
      id: "horizon-side-deluxe",
      nameEn: "Horizon Side-Sea Deluxe",
      nameAr: "غرفة هورايزون ديلوكس بإطلالة جانبية",
      category: "seaview",
      tagEn: "Architectural",
      tagAr: "تصميم معماري",
      priceUSD: 140,
      size: 40,
      capacity: "2-3 Guests",
      bedEn: "1 King or 2 Queen Beds",
      bedAr: "1 سرير كينج أو 2 كوين",
      viewEn: "Angled Sea & Promenade",
      viewAr: "إطلالة جانبية على البحر والممشى",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80"
      ],
      descEn: "Bright, crisp-lined room offering angled sea vistas and tranquil views over the minimalist palm promenade.",
      descAr: "غرفة مشرقة بخطوط تصميمية نقية توفر إطلالة جانبية على البحر وممشى النخيل الهادئ.",
      amenitiesEn: ["Side Sea View", "Sun Terrace", "Climate Control", "Smart TV", "Hairdryer", "Digital Safe", "Tea & Coffee Set"],
      amenitiesAr: ["إطلالة بحرية جانبية", "تراس مشمس", "تحكم ذكي بالمناخ", "تلفزيون ذكي", "مجفف شعر", "خزنة", "ركن شاي وقهوة"]
    },
    {
      id: "obsidian-beachfront-penthouse",
      nameEn: "Obsidian Beachfront Suite",
      nameAr: "جناح أوبسيديان الشاطئي الفاخر",
      category: "seaview",
      tagEn: "VIP Residence",
      tagAr: "إقامة كبار الشخصيات",
      priceUSD: 320,
      size: 92,
      capacity: "2-4 Guests",
      bedEn: "Super King + Lounge Sofa",
      bedAr: "سرير سوبر كينج + صالة جلوس",
      viewEn: "Direct Private Shoreline",
      viewAr: "مباشرة على الشاطئ الخاص",
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
      ],
      descEn: "Our flagship beachfront suite with private plunge terrace, outdoor soaking tub, priority dining reservations, and dedicated concierge service.",
      descAr: "جناحنا الرئيسي على الشاطئ مباشرة، يضم تراساً خاصاً، حوض استحمام خارجي، وأولوية في حجز المطاعم وخدمة الكونسيرج.",
      amenitiesEn: ["Direct Beach Access", "Private Soaking Tub", "VIP Check-In", "Daily Fruit & Espresso", "Separate Living Area", "Dedicated Concierge"],
      amenitiesAr: ["وصول مباشر للشاطئ", "حوض استحمام خاص", "تسجيل وصول VIP", "فواكه وإسبريسو يومياً", "صالة معيشة مستقلة", "كونسيرج خاص"]
    },
    {
      id: "courtyard-family-loft",
      nameEn: "Courtyard Family Loft",
      nameAr: "لوفت عائلي مطل على الفناء",
      category: "family",
      tagEn: "Spacious Loft",
      tagAr: "مساحة رحبة",
      priceUSD: 185,
      size: 58,
      capacity: "3-4 Guests",
      bedEn: "1 King + 1 Sofa Bed",
      bedAr: "1 سرير كينج + أريكة سرير",
      viewEn: "Palm Courtyard",
      viewAr: "فناء النخيل الهادئ",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
      ],
      descEn: "Generously scaled family loft steps away from the Atelier Kids Pavilion and heated family pool.",
      descAr: "لوفت عائلي واسع يقع على بُعد خطوات من نادي الأطفال والمسبح العائلي المدفأ.",
      amenitiesEn: ["Courtyard View", "Private Patio", "Free Wi-Fi", "Mini Bar", "Digital Safe", "Family Seating"],
      amenitiesAr: ["إطلالة على الفناء", "فناء خاص", "واي فاي مجاني", "ميني بار", "خزنة رقمية", "جلسة عائلية"]
    },
    {
      id: "classic-monochrome-room",
      nameEn: "Classic Monochrome Room",
      nameAr: "غرفة كلاسيك مونوكروم",
      category: "standard",
      tagEn: "Essential Luxury",
      tagAr: "فخامة عملية",
      priceUSD: 110,
      size: 34,
      capacity: "2 Guests",
      bedEn: "1 Queen or 2 Single Beds",
      bedAr: "1 سرير كوين أو 2 فردي",
      viewEn: "Architectural Atrium",
      viewAr: "الأتريوم المعماري",
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80"
      ],
      descEn: "Refined, quiet room styled in crisp white and matte black finishes, ideal for couples and solo travelers.",
      descAr: "غرفة هادئة وأنيقة بتشطيبات باللونين الأبيض والأسود المطفي، مثالية للأزواج والمسافرين.",
      amenitiesEn: ["Private Balcony", "Climate Control", "Smart TV", "Rain Shower", "Safe Box"],
      amenitiesAr: ["شرفة خاصة", "تكييف مركزي", "شاشة ذكية", "دوش مطري", "خزنة"]
    },
    {
      id: "urban-studio-room",
      nameEn: "Aurevia Studio Room",
      nameAr: "غرفة أوريفيا ستوديو",
      category: "standard",
      tagEn: "Smart Value",
      tagAr: "قيمة ذكية",
      priceUSD: 90,
      size: 30,
      capacity: "2 Guests",
      bedEn: "1 Queen Bed",
      bedAr: "1 سرير كوين",
      viewEn: "North Promenade Walk",
      viewAr: "الممشى الشمالي",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80"
      ],
      descEn: "Compact architectural studio offering full access to all AUREVIA GRAND HOTEL beaches, pools, and dining venues.",
      descAr: "استوديو عملي أنيق يتيح لك الاستمتاع بكامل مرافق وشاطئ ومطاعم فندق AUREVIA GRAND HOTEL.",
      amenitiesEn: ["Climate Control", "Free Wi-Fi", "Walk-In Shower", "Daily Housekeeping", "Safe Box"],
      amenitiesAr: ["تكييف هواء", "واي فاي مجاني", "دوش واسع", "تنظيف يومي", "خزنة"]
    }
  ],

  // 6 Culinary Kitchens with completely new names
  dining: [
    {
      id: "monolith-hall",
      nameEn: "The Monolith Dining Hall",
      nameAr: "قاعة مونوليث الرئيسية",
      cuisineEn: "Global Tasting Buffets & Live Stations",
      cuisineAr: "بوفيه عالمي ومحطات طهي حية",
      hoursEn: "Breakfast: 07:00–10:30 | Lunch: 12:30–15:00 | Dinner: 18:30–22:00",
      hoursAr: "الإفطار: 07:00–10:30 | الغداء: 12:30–15:00 | العشاء: 18:30–22:00",
      dressEn: "Smart Casual",
      dressAr: "كاجوال أنيق",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
      descEn: "Our flagship architectural dining room serving freshly baked artisan breads, live grill stations, Mediterranean salads, and nightly culinary themes.",
      descAr: "قاعة الطعام الرئيسية بتصميمها المعماري الراقي، تقدم مخبوزات طازجة، محطات شواء حية، وبوفيهات عالمية متجددة.",
      highlightsEn: ["Live Chef Stations", "Open-Air Terrace", "Artisan Bakery Corner", "Fresh Cold-Pressed Juices"],
      highlightsAr: ["محطات طهي حية", "تراس مفتوح", "ركن مخبوزات طازجة", "عصائر طبيعية باردة"]
    },
    {
      id: "bianco-nero",
      nameEn: "Bianco & Nero Trattoria",
      nameAr: "مطعم بيانكو ونيرو الإيطالي",
      cuisineEn: "Contemporary Italian & Stone-Oven Pizza",
      cuisineAr: "مطبخ إيطالي عصري وبيتزا الحطب",
      hoursEn: "Dinner: 19:00–22:30",
      hoursAr: "العشاء: 19:00–22:30",
      dressEn: "Elegant Casual",
      dressAr: "أنيق ومميز",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      descEn: "Hand-rolled pasta, truffle risotto, and crisp Neapolitan pizzas served in an intimate monochrome setting overlooking the shoreline.",
      descAr: "باستا مصنوعة يدوياً، ريزوتو الكمأة، وبيتزا نابولية مقرمشة في أجواء هادئة مطلة على الساحل.",
      highlightsEn: ["Stone Brick Oven", "Handmade Pasta", "Signature Tiramisu"],
      highlightsAr: ["فرن حجري أصلي", "باستا يدوية", "تيراميسو خاص"]
    },
    {
      id: "sel-mare",
      nameEn: "Sel & Mare Coastal Grill",
      nameAr: "مطعم سيل ومير للمأكولات البحرية",
      cuisineEn: "Fresh Catch & Charcoal Seafood",
      cuisineAr: "مأكولات بحرية طازجة ومشوية على الفحم",
      hoursEn: "Dinner: 19:00–22:30 (Beachfront)",
      hoursAr: "العشاء: 19:00–22:30 (على الشاطئ)",
      dressEn: "Resort Chic",
      dressAr: "ملابس منتجع أنيقة",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      descEn: "Line-caught sea bass, charred octopus, and jumbo prawns grilled over sea salt slabs steps from the water.",
      descAr: "أسماك طازجة وروبيان مشوي على ألواح الملح البحري على بُعد خطوات من أمواج البحر.",
      highlightsEn: ["Daily Fresh Catch", "Beachfront Seating", "Live Acoustic Strings"],
      highlightsAr: ["صيد اليوم الطازج", "جلسات على الشاطئ", "موسيقى هادئة حية"]
    },
    {
      id: "orient-noir",
      nameEn: "Orient Noir Mezze & Grill",
      nameAr: "مطعم أورينت نوار للمشاوي والمزة",
      cuisineEn: "Modern Levantine & Egyptian Grill",
      cuisineAr: "مشاوي شرقية ومصرية ومقبلات عصرية",
      hoursEn: "Dinner: 19:00–22:30",
      hoursAr: "العشاء: 19:00–22:30",
      dressEn: "Smart Casual",
      dressAr: "كاجوال أنيق",
      image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80",
      descEn: "Elevated charcoal kebabs, smoked tahina mezze, warm flatbreads, and contemporary pistachio desserts.",
      descAr: "كباب مشوي على الفحم، مزة شرقية مدخنة، خبز طازج، وحلويات فاخرة بالفستق.",
      highlightsEn: ["Open Charcoal Pit", "Artisanal Mezze", "Spiced Mint Tea"],
      highlightsAr: ["شواية فحم مفتوحة", "مزة متجددة", "شاي بالنعناع"]
    },
    {
      id: "horizon-deck-bar",
      nameEn: "Horizon Deck & Espresso Bar",
      nameAr: "لاونج هورايزون والإسبريسو بار",
      cuisineEn: "Specialty Coffee, Mocktails & Small Plates",
      cuisineAr: "قهوة مختصة، كوكتيلات منعشة ومقبلات",
      hoursEn: "08:00–00:00",
      hoursAr: "08:00–00:00",
      dressEn: "Relaxed",
      dressAr: "مريح",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
      descEn: "Minimalist seaside deck serving single-origin espresso by morning and crafted botanical drinks at dusk.",
      descAr: "تراس ساحلي بتصميم عصري يقدم القهوة المختصة صباحاً والمشروبات المنعشة عند الغروب.",
      highlightsEn: ["Single-Origin Coffee", "Sunset Terrace", "Botanical Mocktails"],
      highlightsAr: ["قهوة مختصة", "تراس الغروب", "مشروبات نباتية مبتكرة"]
    },
    {
      id: "courtyard-tea-lounge",
      nameEn: "The Courtyard Night Lounge",
      nameAr: "لاونج الفناء المسائي",
      cuisineEn: "Artisanal Teas, Arabic Coffee & Shisha",
      cuisineAr: "شاي مختص، قهوة عربية وشيشة",
      hoursEn: "18:00–01:00",
      hoursAr: "18:00–01:00",
      dressEn: "Relaxed",
      dressAr: "مريح",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
      descEn: "Open-air monochrome lounge with low fire-pit seating, herbal infusions, and quiet starlit ambiance.",
      descAr: "جلسات مسائية مفتوحة حول مواقد هادئة مع مشروبات الأعشاب والقهوة العربية تحت النجوم.",
      highlightsEn: ["Fire-Pit Courtyard", "Herbal Infusions", "Stargazing Deck"],
      highlightsAr: ["فناء بمواقد دافئة", "مشروبات أعشاب", "جلسات تحت النجوم"]
    }
  ],

  facilities: [
    {
      id: "aqua-zone",
      titleEn: "Aurevia Aqua & Lazy Channel",
      titleAr: "أوريفيا أكوا والمجرى الهادئ",
      descEn: "Eight sleek water slides, interactive splash decks, and a tranquil current channel winding through minimalist palm courtyards.",
      descAr: "ثماني زلاقات مائية عصرية، مناطق ألعاب للأطفال، ومجرى مائي هادئ يلتف وسط حدائق النخيل.",
      icon: "Waves",
      statsEn: "8 Slides • Lazy Channel • Splash Deck",
      statsAr: "8 زلاقات • مجرى هادئ • منطقة أطفال",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "pools",
      titleEn: "5 Infinity & Heated Pools",
      titleAr: "5 مسابح إنفينيتي ومدفأة",
      descEn: "50-meter lap pool, serene adults-only rooftop deck, heated winter pools, and shallow family lagoons.",
      descAr: "مسبح أولمبي بطول 50 متراً، مسبح هادئ للكبار، مسابح مدفأة شتاءً، وبحيرات ضحلة للعائلات.",
      icon: "Droplets",
      statsEn: "Heated in Winter • 2,800m² Water Area",
      statsAr: "مدفأة شتاءً • مساحة 2,800 م²",
      image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "shoreline",
      titleEn: "380m Private Coast & Pier",
      titleAr: "شاطئ خاص 380 متراً ورصيف بحري",
      descEn: "Architectural cabanas, monochrome loungers, beachside service, and a 160-meter pier reaching deep blue water.",
      descAr: "كبائن شاطئية بتصميم معماري، أسرة استرخاء مريحة، خدمة مشروبات على الرمال، ورصيف بطول 160 متراً.",
      icon: "Anchor",
      statsEn: "160m Coral Pier • Cabana Service",
      statsAr: "رصيف 160م • خدمة كبائن خاصة",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "noir-spa",
      titleEn: "Noir Spa & Hammam Sanctuary",
      titleAr: "نوار سبا والحمام التركي",
      descEn: "Black-stone Turkish hammam, deep tissue massage suites, aromatic steam room, dry sauna, and recovery lounge.",
      descAr: "حمام تركي من الحجر الأسود، غرف تدليك علاجي، غرف بخار عطرية، ساونا جافة، وصالة استرخاء.",
      icon: "Sparkles",
      statsEn: "Black-Stone Hammam • 6 Treatment Suites",
      statsAr: "حمام حجر أسود • 6 أجنحة علاجية",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "diving-pavilion",
      titleEn: "Marine & Diving Pavilion",
      titleAr: "مركز الغوص والرياضات البحرية",
      descEn: "Certified dive instructors, private yacht charters, paddleboarding, snorkeling equipment, and reef excursions.",
      descAr: "مدربو غوص معتمدون، رحلات يخوت خاصة، ألواح التجديف، ومعدات سنوركلينج متكاملة.",
      icon: "Compass",
      statsEn: "PADI Certified • Private Charters",
      statsAr: "شهادات معتمدة • رحلات خاصة",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "atelier-kids",
      titleEn: "Atelier Kids Pavilion",
      titleAr: "نادي أتولييه للأطفال",
      descEn: "Creative studio, supervised indoor playroom, evening cinema, beach games, and dedicated children's dining.",
      descAr: "استوديو إبداعي، منطقة ألعاب داخلية تحت إشراف كامل، سينما مسائية، وبوفيه مخصص للأطفال.",
      icon: "Smile",
      statsEn: "Ages 4–12 • Supervised Studio",
      statsAr: "للأعمار 4–12 • إشراف كامل",
      image: "https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&w=800&q=80"
    }
  ],

  gallery: [
    {
      id: 1,
      category: "beach",
      titleEn: "North Shoreline & Pier",
      titleAr: "الشاطئ الشمالي والرصيف",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 2,
      category: "pools",
      titleEn: "Main Infinity Lagoon",
      titleAr: "بحيرة الإنفينيتي الرئيسية",
      image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 3,
      category: "rooms",
      titleEn: "Aurevia Signature Sea Suite",
      titleAr: "جناح أوريفيا البحري",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 4,
      category: "aqua",
      titleEn: "Aurevia Aqua Slides",
      titleAr: "زلاقات أوريفيا المائية",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 5,
      category: "dining",
      titleEn: "Bianco & Nero Dining",
      titleAr: "مطعم بيانكو ونيرو",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 6,
      category: "spa",
      titleEn: "Noir Spa Sanctuary",
      titleAr: "نوار سبا والحمام التركي",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 7,
      category: "diving",
      titleEn: "House Reef Exploration",
      titleAr: "استكشاف الشعاب المرجانية",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 8,
      category: "sunset",
      titleEn: "Dusk Over Aurevia Coast",
      titleAr: "الغسق فوق ساحل أوريفيا",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
    }
  ],

  offers: [
    {
      id: "aurevia-stay-6-4",
      titleEn: "Extended Horizon: Stay 6, Pay 4",
      titleAr: "عرض الإقامة الممتدة: احجز 6 ليالٍ وادفع 4",
      descEn: "Book 6 nights in any Signature Sea View room and pay for 4. Includes private airport pickup and a complimentary Noir Spa session.",
      descAr: "احجز 6 ليالٍ في أي غرفة سيجنتشر بحرية وادفع 4 فقط. يشمل نقل خاص من المطار وجلسة سبا مجانية.",
      code: "AUREVIA64",
      discount: "Save 33%",
      discountAr: "وفر 33%",
      validUntilEn: "Valid through December 2026",
      validUntilAr: "سارٍ حتى نهاية ديسمبر 2026",
      badgeEn: "Seasonal",
      badgeAr: "موسمي"
    },
    {
      id: "monochrome-retreat",
      titleEn: "Couple's Noir Spa Retreat",
      titleAr: "باقة الاسترخاء والسبا للثنائي",
      descEn: "Includes priority upgrade to Obsidian Beachfront Suite, private seaside tasting dinner, and full-day Turkish hammam ritual.",
      descAr: "تشمل أولوية الترقية لجناح أوبسيديان الشاطئي، عشاء تذوق خاص على البحر، وطقوس الحمام التركي.",
      code: "NOIRSPA26",
      discount: "VIP Retreat",
      discountAr: "باقة VIP",
      validUntilEn: "Available Year-Round",
      validUntilAr: "متاح طوال العام",
      badgeEn: "Couples",
      badgeAr: "للثنائي"
    },
    {
      id: "family-atelier-deal",
      titleEn: "Family Monolith Suite Package",
      titleAr: "باقة جناح مونوليث العائلي",
      descEn: "Up to 2 children under 12 stay complimentary in Monolith Family Connected Suites with full Aqua Zone & Atelier Kids access.",
      descAr: "إقامة مجانية لطفلين دون 12 عاماً في الأجنحة العائلية المتصلة مع دخول كامل لمنطقة الأكوا ونادي الأطفال.",
      code: "FAMILY2026",
      discount: "2 Kids Free",
      discountAr: "طفلين مجاناً",
      validUntilEn: "All School Holidays",
      validUntilAr: "طوال العطلات",
      badgeEn: "Family",
      badgeAr: "عائلي"
    }
  ],

  reviews: [
    {
      id: 1,
      name: "Daniel & Clara Weber",
      country: "Zurich, Switzerland",
      room: "Aurevia Signature Sea View",
      rating: 5,
      date: "November 2026",
      textEn: "The black-and-white architectural aesthetic makes AUREVIA GRAND HOTEL feel like a calm gallery by the sea. Impeccable service and crystal-clear reef access.",
      textAr: "التصميم المعماري بالأبيض والأسود يجعل فندق AUREVIA GRAND HOTEL يبدو كمعرض فني هادئ على البحر. خدمة راقية وشاطئ رائع."
    },
    {
      id: 2,
      name: "كريم ونورا الشريف",
      country: "الإسكندرية، مصر",
      room: "جناح أوبسيديان الشاطئي",
      rating: 5,
      date: "أكتوبر 2026",
      textEn: "تجربة هادئة ومختلفة تماماً عن باقي المنتجعات. النظافة، جودة الطعام في مطعم سيل ومير، واهتمام فريق العمل بكل تفصيلة فوق التوقعات.",
      textAr: "تجربة هادئة ومختلفة تماماً عن باقي المنتجعات. النظافة، جودة الطعام في مطعم سيل ومير، واهتمام فريق العمل بكل تفصيلة فوق التوقعات."
    },
    {
      id: 3,
      name: "Oliver & Hannah Brooks",
      country: "Manchester, UK",
      room: "Horizon Side-Sea Deluxe",
      rating: 5,
      date: "September 2026",
      textEn: "Loved the peaceful adults-only infinity pool and the espresso bar in the mornings. Minimalist design done right without sacrificing warmth.",
      textAr: "أحببنا مسبح الإنفينيتي الهادئ وركن الإسبريسو في الصباح. تصميم بسيط وراقٍ مع ضيافة دافئة للغاية."
    },
    {
      id: 4,
      name: "Nadia Al-Mansoor",
      country: "Dubai, UAE",
      room: "Monolith Family Suite",
      rating: 5,
      date: "August 2026",
      textEn: "Our children spent hours at the Aqua slides and Atelier Club while we relaxed at the Noir Spa. The connected suites are spacious and very quiet.",
      textAr: "قضى أطفالنا وقتاً ممتعاً في الأكوا ونادي الأطفال بينما استمتعنا بنوار سبا. الأجنحة المتصلة واسعة وهادئة جداً."
    }
  ]
};
