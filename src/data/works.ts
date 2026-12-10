import type { MonographPlate, WorkMonograph } from './types';

export const HERO_PORTRAIT_PLATE: MonographPlate = {
  src: '/images/julian-bramwell.jpg',
  width: 720,
  height: 840,
  aspect: 'portrait',
  alt: {
    en: 'Portrait of architect Julian Bramwell wearing dark-rimmed glasses in his studio.',
    ar: 'صورة شخصية للمعماري جوليان برامويل بنظارة داكنة الإطار في الاستوديو.',
  },
  caption: {
    en: 'Principal Architect · Working between London & Amman',
    ar: 'المؤسس والمعماري الرئيسي · بين لندن وعمّان',
  },
  photographer: 'Foto Sushi',
  license: 'CC0 1.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gray-haired_man_portrait_(Unsplash).jpg',
};

export const HERO_STUDIO_PLATE: MonographPlate = {
  src: '/images/hero-studio.jpg',
  width: 720,
  height: 630,
  aspect: 'landscape',
  alt: {
    en: 'Hand-built basswood and birch section model of a stepped residential interior resting on a dark studio table.',
    ar: 'مجسم مقطعي يدوي من خشب الزيزفون والبتولا لداخل سكني متدرج على طاولة الاستوديو.',
  },
  caption: {
    en: 'Studio Scale Study 1:20, Timber Joinery & Spatial Threshold',
    ar: 'دراسة مجسم الاستوديو بمقياس ١:٢٠، تعشيق الخشب والعتبات المكانية',
  },
  photographer: '14GTR',
  license: 'CC0 1.0',
  sourceUrl:
    'https://commons.wikimedia.org/wiki/File:Granby_Four_Streets_terraced_house_section_model_01.jpg',
};

export const HERO_SCALE_PLATE: MonographPlate = {
  src: '/images/hero-gallery.jpg',
  width: 840,
  height: 1087,
  aspect: 'portrait',
  alt: {
    en: 'Visitors gathered inside a monumental brick-and-steel museum hall illuminated by overhead clerestory skylights.',
    ar: 'زوار داخل قاعة متحف واسعة من الفولاذ والخرسانة مضاءة بفتحات سماء علوية.',
  },
  caption: {
    en: 'Civic Volume Study, Clerestory Light & Visitor Measure',
    ar: 'دراسة الحجم المدني، الضوء العلوي ومقياس حركة الزوار',
  },
  photographer: 'chris.rycroft',
  license: 'CC BY 2.0',
  sourceUrl:
    'https://commons.wikimedia.org/wiki/File:Turbine_hall_at_the_Tate_Modern_art_gallery.jpg',
};

export const WORKS_MONOGRAPHS: WorkMonograph[] = [
  {
    id: 'dar-al-athar-annex',
    slug: 'dar-al-athar-courtyard-annex',
    indexCode: '01',
    discipline: 'architecture',
    year: '2025',
    coordinates: '31.9547° N, 35.9242° E',
    areaSqm: '680 m2',
    diagramId: 'courtyard-axis',
    coverPlate: {
      src: '/images/works/amman-01.jpg',
      width: 1200,
      height: 900,
      aspect: 'landscape',
      alt: {
        en: 'Shaded timber pergola and limestone courtyard threshold opening into an archival exhibition room in Jabal Al-Weibdeh, Amman.',
        ar: 'فناء حجري مظلل بعريشة خشبية يفتح على قاعة عرض في جبل اللويبدة، عمّان.',
      },
      caption: {
        en: 'Upper veranda gallery entrance framed in Amman limestone and painted steel.',
        ar: 'مدخل قاعة الشرفة العليا المؤطر بالحجر الجيري العمّاني والحديد المطلي.',
      },
      photographer: 'Jean-Pierre Dalbéra',
      license: 'CC BY 2.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Le_Darat_al_Funun_(Amman,_Jordanie)_(38996758462).jpg',
    },
    sequencePlates: [
      {
        src: '/images/works/amman-02.jpg',
        width: 1200,
        height: 900,
        aspect: 'landscape',
        alt: {
          en: 'Stepped hand-dressed limestone retaining terraces and external public stair connecting lower archaeological foundations.',
          ar: 'مصاطب حجرية متدرجة ودرج عام خارجي يربط الأساسات الأثرية السفلى.',
        },
        caption: {
          en: 'Terraced stair sequence following the natural slope of Jabal Al-Weibdeh.',
          ar: 'تتابع الدرج المتدرج تبعاً لانحدار التضاريس الطبيعية في جبل اللويبدة.',
        },
        photographer: "Freedom's Falcon",
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Darat_Al_Funun_Amman_29.jpg',
      },
      {
        src: '/images/works/amman-03.jpg',
        width: 1200,
        height: 674,
        aspect: 'wide',
        alt: {
          en: 'Load-bearing Ajloun limestone facade and deep recessed iron-barred windows receiving late afternoon sun.',
          ar: 'واجهة من الحجر الجيري الحامل مع نوافذ غائرة في ضوء ما بعد الظهر.',
        },
        caption: {
          en: 'Restored limestone elevation anchoring the south exhibition wing.',
          ar: 'الواجهة الحجرية المرممة التي تثبت الجناح الجنوبي للمعارض.',
        },
        photographer: 'Tarawneh',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Darat_Al_Funun_197.JPG',
      },
    ],
    en: {
      title: 'Dar Al-Athar Courtyard Annex',
      subtitle: 'Stepped Limestone Archive & Open-Air Reading Terrace',
      location: 'Jabal Al-Weibdeh, Amman',
      institution: 'Al-Weibdeh Cultural Endowment',
      role: 'Lead Architect & Spatial Strategist',
      materials: 'Hand-dressed Ajloun limestone, lime mortar, brushed basalt treads, weathered oak',
      typology: 'Adaptive Heritage Architecture',
      summary:
        'Stepping down a thirty-percent hillside grade, this annex unites an existing 1927 stone residence with an adjacent vaulted rainwater cistern to house rotating drawings and public lectures.',
      diagramLabel: 'Fig. 01 · Hillside Cistern & Solstice Section',
      diagramNote:
        'Cross section tracing winter solar penetration into the sunken courtyard and acoustic baffle alignment along the upper portico.',
      contextConstraint:
        'The endowment acquired a steep, fractured limestone terrace flanked by protected century-old olive trees and a Byzantine foundation wall. Heavy excavation was prohibited, and mechanical air conditioning inside the stone rooms threatened salt efflorescence in historic lime joints.',
      spatialDirection:
        'Rather than bridging the slope with an isolated concrete podium, the intervention cuts three stepped courtyard platforms connected by a continuous public stair. Visitors move from shaded street portico down into a naturally cooled stone study yard before entering the vaulted print room.',
      materialProcess:
        'Quarried Ajloun limestone blocks were hand-chiseled on site to match existing 1920s course heights, laid exclusively with breathable hydraulic lime mortar. Shaded timber louvers along the western veranda cut midday solar gain by sixty percent without darkening interior drawing tables.',
      impactOutcome:
        'Delivered a zero-mechanical-cooling reading room maintaining stable thermal mass throughout July and August, while expanding public lecture seating into the open terraced court.',
    },
    ar: {
      title: 'ملحق فناء دار الآثار',
      subtitle: 'أرشيف حجري متدرج وشرفة قراءة مفتوحة',
      location: 'جبل اللويبدة، عمّان',
      institution: 'وقف اللويبدة الثقافي',
      role: 'المعماري الرئيسي ومخطط الفضاء',
      materials: 'حجر عجلون المنحوت يدوياً، ملاط جيري، درجات بازلت مصقولة، خشب بلوط معالج',
      typology: 'عمارة تراثية متكيفة',
      summary:
        'يمتد هذا الملحق على منحدر بنسبة ثلاثين بالمئة ليربط منزلاً حجرياً يعود لعام ١٩٢٧ بصهريج مياه معقود مجاور، مخصصاً لحفظ المخططات المعمارية وعقد المحاضرات العامة.',
      diagramLabel: 'شكل ٠١ · مقطع الصهريج ومحور ضوء الانقلاب',
      diagramNote:
        'مقطع عرضي يوضح تدرج سقوط الشمس الشتوية داخل الفناء الغائر ومحاذاة الحواجز الصوتية على الرواق العلوي.',
      contextConstraint:
        'آلت إلى الوقف قطعة أرض صخرية شديدة الانحدار محاطة بأشجار زيتون معمرة وأساسات أثرية محمية. مُنع الحفر العميق، كما كان التكييف الميكانيكي يهدد بتملح الفواصل الجيرية في الجدران القديمة.',
      spatialDirection:
        'عوضاً عن تغطية المنحدر بمنصة خرسانية معزولة، قُسّم الموقع إلى ثلاث مصاطب متدرجة يربطها درج عام متواصل. ينتقل الزائر من الرواق المظلل على الشارع إلى فناء دراسة مبرد طبيعياً قبل دخول قاعة المطبوعات المعقودة.',
      materialProcess:
        'نُحتت كتل حجر عجلون يدوياً في الموقع لمطابقة مداميك عشرينيات القرن الماضي، وبُنيت بملاط جيري يسمح بتنفس الجدار. وخفضت كاسرات الخشب المائلة على الشرفة الغربية حرارة الظهيرة دون حجب الضوء الطبيعي عن طاولات القراءة.',
      impactOutcome:
        'وفّر المشروع قاعة مطالعة تعمل بالكتلة الحرارية الطبيعية طوال أشهر الصيف، وأضاف مدرجاً مفتوحاً لاستضافة الندوات والمناقشات الثقافية.',
    },
  },
  {
    id: 'clerkenwell-reading-room',
    slug: 'clerkenwell-folio-reading-hall',
    indexCode: '02',
    discipline: 'architecture',
    year: '2024',
    coordinates: '51.5229° N, 0.1041° W',
    areaSqm: '1,140 m2',
    diagramId: 'clerkenwell-truss',
    coverPlate: {
      src: '/images/works/clerkenwell-01.jpg',
      width: 1200,
      height: 1801,
      aspect: 'portrait',
      alt: {
        en: 'Multi-storey glass and bronze archive tower housing bound folios bathed in warm interior reading illumination.',
        ar: 'برج أرشيف متعدد الطوابق من الزجاج المدخن والبرونز يضم مجلدات نادرة بإضاءة داخلية دافئة.',
      },
      caption: {
        en: 'Six-tier smoked-glass folio core anchored beside limestone reading galleries.',
        ar: 'نواة المجلدات من الزجاج المدخن بستة مستويات بجوار قاعات القراءة الحجرية.',
      },
      photographer: 'Txllxt TxllxT',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:London_-_Euston_Road_-_British_Library_1997_by_Colin_St_John_Wilson_-_Behind_the_Smoked_Glass,_The_King%27s_Library_01.jpg',
    },
    sequencePlates: [
      {
        src: '/images/works/clerkenwell-02.jpg',
        width: 1200,
        height: 800,
        aspect: 'landscape',
        alt: {
          en: 'Radial timber study desks encircling a tall historic domed reading gallery flooded with clerestory light.',
          ar: 'مكاتب قراءة خشبية دائرية تحت قبة عالية مضاءة بنوافذ علوية واسعة.',
        },
        caption: {
          en: 'Concentric oak study bays arranged to maintain acoustic quietude.',
          ar: 'مقصورات دراسة دائرية من البلوط مرتبة لضمان الهدوء الصوتي.',
        },
        photographer: '14GTR',
        license: 'CC0 1.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:British_Museum_Reading_Room_interior,_Nov_2024.jpg',
      },
      {
        src: '/images/works/clerkenwell-03.jpg',
        width: 1200,
        height: 900,
        aspect: 'landscape',
        alt: {
          en: 'Curved English oak and leather-inlaid desk bays with brass reading lamps overlooking perimeter archival bookshelves.',
          ar: 'مكاتب منحنية من خشب البلوط والجلد مع مصابيح قراءة نحاسية تطل على خزائن الكتب.',
        },
        caption: {
          en: 'Bespoke desk detailing with integrated brass task illumination and leather inlays.',
          ar: 'تفاصيل الطاولات المصممة خصيصاً مع إضاءة نحاسية مدمجة وحشوات جلدية.',
        },
        photographer: 'Bobulous',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:British_Museum_Reading_Room,_reading_desk_F1.jpg',
      },
    ],
    en: {
      title: 'Clerkenwell Folio Reading Hall',
      subtitle: 'Adaptive Library Sanctuary & Rare Monograph Vault',
      location: 'Clerkenwell, London',
      institution: 'Sekforde Architecture & Print Trust',
      role: 'Principal Architect',
      materials: 'Smoked bronze, fumed European oak, lime plaster, patinated brass',
      typology: 'Civic Archive & Interior Architecture',
      summary:
        'A quiet architectural reorganization of an Edwardian printing warehouse into a two-level rare architectural monograph library, acoustic study hall, and climate-buffered glass book spine.',
      diagramLabel: 'Fig. 02 · North-Lit Roof Truss & Folio Bay',
      diagramNote:
        'Structural section showing existing sawtooth north-lights re-glazed for diffuse daylight over oak reading bays.',
      contextConstraint:
        'The former Clerkenwell letterpress warehouse suffered from uneven glare along its sawtooth roof bays and street noise along Sekforde Street, yet housed eighteen thousand fragile unbound architectural plates.',
      spatialDirection:
        'We inserted a freestanding central vault wrapped in bronze-tinted low-iron glass that buffers rare holdings while establishing a serene perimeter ambulatory. Sixteen radial oak study desks sit beneath acoustic plaster coffers that absorb ambient footfall.',
      materialProcess:
        'Fumed European oak joinery was fabricated off-site in numbered cassettes so every cabinet can disassemble cleanly without wall anchors. Desk reading lamps were spun from raw brass to deliver concentrated warm light across folio spreads without raising ambient room brightness.',
      impactOutcome:
        'Transformed an under-lit industrial hall into a heavily used research sanctuary hosting visiting architectural fellows, conservation workshops, and small archival exhibitions.',
    },
    ar: {
      title: 'قاعة قراءة المخطوطات في كليركينويل',
      subtitle: 'مكتبة بحثية هادئة وخزانة أرشيف معمارية',
      location: 'كليركينويل، لندن',
      institution: 'صندوق سيكفورد للعمارة والمطبوعات',
      role: 'المعماري الرئيسي',
      materials: 'برونز مدخن، بلوط أوروبي معالج، جص جيري، نحاس معتّق',
      typology: 'أرشيف مدني وعمارة داخلية',
      summary:
        'إعادة تنظيم معمارية لمستودع طباعة تاريخي وتحويله إلى مكتبة مونوغراف نادرة من طابقين مع قاعة دراسة معزولة صوتياً ونواة زجاجية لحفظ الألواح المطبوعة.',
      diagramLabel: 'شكل ٠٢ · جملون السقف الشمالي ومقصورات المطالعة',
      diagramNote:
        'مقطع إنشائي يوضح إعادة تزجيج الفتحات الشمالية المنشارية لنشر ضوء متوازن فوق طاولات البلوط.',
      contextConstraint:
        'عانى مستودع الطباعة السابق من وهج غير منتظم عبر سقفه وضوضاء الشارع المجاور، بينما احتضن ثمانية عشر ألف لوحة ومطبوعة معمارية هشة تتطلب استقراراً مناخياً.',
      spatialDirection:
        'أدرجنا خزانة مركزية مستقلة مغلفة بزجاج منخفض الحديد لحماية النوادر وتشكيل ممر محيطي هادئ للقراءة، بينما تستقر ست عشرة طاولة بلوط شعاعية تحت سقف جصي يمتص وقع الخطوات.',
      materialProcess:
        'صُنعت خزائن البلوط المدخن كوحدات مرقمة قابلة للفك دون تثبيت في الجدران الأصلية، وصيغت مصابيح الطاولات من النحاس الخام لتوجيه ضوء دافئ نحو الصفحات دون إجهاد بقية القاعة.',
      impactOutcome:
        'تحول المبنى الصناعي المعتم إلى مرجع بحثي نشط يستضيف الباحثين الزائرين وورش الترميم ومعارض المطبوعات المحدودة.',
    },
  },
  {
    id: 'venice-acoustic-chamber',
    slug: 'arsenale-acoustic-timber-chamber',
    indexCode: '03',
    discipline: 'exhibition',
    year: '2023',
    coordinates: '45.4342° N, 12.3547° E',
    areaSqm: '320 m2',
    diagramId: 'venice-baffle',
    coverPlate: {
      src: '/images/works/venice-01.jpg',
      width: 1200,
      height: 900,
      aspect: 'landscape',
      alt: {
        en: 'Travertine gallery walls and framed architectural studies opening through columns onto a walled Venetian courtyard garden.',
        ar: 'جدران معرض من الترافرتين ولوحات مؤطرة تفتح عبر أعمدة على حديقة بندقية مسورة.',
      },
      caption: {
        en: 'Garden threshold framing daylight reflections inside the Venetian stone pavilion.',
        ar: 'عتبة الحديقة التي تؤطر انعكاسات الضوء داخل الجناح البندقي الحجري.',
      },
      photographer: 'Silvana Gallio',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Palazzo_Querini_Stampalia_-_Giardino_dell%27area_Carlo_Scarpa_-Venezia.jpg',
    },
    sequencePlates: [
      {
        src: '/images/works/venice-02.jpg',
        width: 1200,
        height: 930,
        aspect: 'landscape',
        alt: {
          en: 'Monochrome silver-gelatin architectural photograph showing clean stone wall planes, concrete floor joints, and arched lattice windows.',
          ar: 'صورة معمارية بالأبيض والأسود توضح أسطح الحجر والفواصل الأرضية والنوافذ المشبكة.',
        },
        caption: {
          en: 'Archival threshold study examining brass joint lines and masonry symmetry.',
          ar: 'دراسة أرشيفية للعتبات المعمارية وخطوط الفواصل النحاسية وتناظر البناء.',
        },
        photographer: 'Paolo Monti',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Paolo_Monti_-_Servizio_fotografico_(Venezia,_1963)_-_BEIC_6337249.jpg',
      },
      {
        src: '/images/works/venice-03.jpg',
        width: 1200,
        height: 900,
        aspect: 'landscape',
        alt: {
          en: 'Dark lacquered ceiling reflecting filtered canal light through wrought-iron courtyard grilles inside a quiet exhibition hall.',
          ar: 'سقف داكن مصقول يعكس الضوء المصفى عبر مشبكات الحديد المطاوع في قاعة عرض هادئة.',
        },
        caption: {
          en: 'Low-luminance ceiling reflection amplifying natural canal shimmer across stone floors.',
          ar: 'انعكاس السقف الداكن الذي يضاعف بريق الضوء الطبيعي القادم من القناة.',
        },
        photographer: 'Silvana Gallio',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Palazzo_Querini_Stampalia_-_Area_Carlo_Scarpa.jpg',
      },
    ],
    en: {
      title: 'Venice Timber & Light Chamber',
      subtitle: 'Reversible Biennale Scenography & Acoustic Listening Room',
      location: 'Castello, Venice',
      institution: 'Adriatic Spatial Collateral Programme',
      role: 'Exhibition Architect',
      materials:
        'Alpine larch battens, weighted steel plates, brushed travertine, wool acoustic felt',
      typology: 'Biennale Exhibition Scenography',
      summary:
        'A temporary exhibition architecture suspending acoustic larch planes inside a protected Venetian ground-floor hall, calibrated to quiet crowd chatter around fragile measured drawings.',
      diagramLabel: 'Fig. 03 · Suspended 5.4m Acoustic Larch Bay',
      diagramNote:
        'Elevation mapping varied vertical baffle drop heights tuned to dampen footstep and speech reflection above vitrines.',
      contextConstraint:
        'Strict Venetian preservation rules forbid drilling into masonry piers or fixing partitions into historic terrazzo and Istrian stone floors. High humidity and bright canal reflections also complicate unframed paper display.',
      spatialDirection:
        'Every display partition stands purely on counterweighted steel ballast plates lined with uncompressed wool felt. Overhead, suspended alpine larch baffles form an intimate acoustic canopy that slows visitor pace from the threshold inward.',
      materialProcess:
        'Dry-pinned larch frames were milled in northern Italy using blind hardwood dowels so the entire pavilion could pack down onto two flatbed canal barges in forty-eight hours after closing.',
      impactOutcome:
        'Hosted four months of architectural recitals and drawing displays with zero structural impact on the historic masonry shell, with timber modules later re-assembled as workshop shelving.',
    },
    ar: {
      title: 'حجرة الخشب والضوء في البندقية',
      subtitle: 'سينوغرافيا بينالي قابلة للفك وغرفة استماع صوتية',
      location: 'كاستيلو، البندقية',
      institution: 'البرنامج الموازي للفضاء الأدرياتيكي',
      role: 'معماري المعرض',
      materials: 'ألواح خشب اللاريس الألبي، صفائح فولاذ موزونة، ترافرتين مصقول، لباد صوفي',
      typology: 'سينوغرافيا معارض البينالي',
      summary:
        'عمارة عرض مؤقتة تعلّق ألواحاً صوتية من خشب اللاريس داخل قاعة بندقية محمية، معايرة لتهدئة صدى الزوار حول المخططات المعمارية المرسومة باليد.',
      diagramLabel: 'شكل ٠٣ · تعليق الحواجز الصوتية الخشبية بمدى ٥.٤ م',
      diagramNote: 'واجهة توضح تدرج ارتفاع الحواجز المعلقة لتقليل ارتداد الأصوات فوق خزائن العرض.',
      contextConstraint:
        'تحظر قوانين الحفظ في البندقية ثقب الأعمدة التاريخية أو تثبيت أي قواطع على بلاط التيرازو والأحجار الإسترية، كما تفرض الرطوبة العالية تحدياً إضافياً عند عرض الورق.',
      spatialDirection:
        'تقف كل القواطع بالاتزان الثقلي على قواعد فولاذية مبطنة باللباد الطبيعي، بينما تشكل الشرائح الخشبية المعلقة مظلة صوتية تهدئ إيقاع الحركة منذ اللحظة الأولى لدخول القاعة.',
      materialProcess:
        'شُغّلت إطارات اللاريس باستخدام مسامير خشبية جافة فقط، ما أتاح تفكيك الجناح بالكامل وتحميله على قاربي نقل في القناة خلال ثمانٍ وأربعين ساعة بعد اختتام البينالي.',
      impactOutcome:
        'استضاف الجناح أربعة أشهر من الندوات وعروض الرسومات دون أي أثر على الجدران التراثية، وأُعيد توظيف وحداته الخشبية لاحقاً كرفوف لمشاغل التصميم.',
    },
  },
  {
    id: 'qaitbay-light-monograph',
    slug: 'qaitbay-zenithal-light-thresholds',
    indexCode: '04',
    discipline: 'strategy',
    year: '2022',
    coordinates: '30.0444° N, 31.2618° E',
    areaSqm: '910 m2',
    diagramId: 'cairo-threshold',
    coverPlate: {
      src: '/images/works/cairo-02.jpg',
      width: 1200,
      height: 2012,
      aspect: 'portrait',
      alt: {
        en: 'Monumental pointed stone arcade stretching into deep perspective with natural daylight raking along the floor slab.',
        ar: 'رواق حجري ذو عقود مدببة يمتد بعمق منظوري تحت إضاءة نهارية جانبية على البلاط.',
      },
      caption: {
        en: 'Perimeter arcade sequence where oblique courtyard sun modulates circulation.',
        ar: 'تتابع الرواق المحيطي حيث يضبط ضوء الشمس المائل حركة الزوار.',
      },
      photographer: 'Musta14494',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:The_Endless_Arcades_of_the_Ibn_Tulun_Mosque.jpg',
    },
    sequencePlates: [
      {
        src: '/images/works/cairo-01.jpg',
        width: 1200,
        height: 1600,
        aspect: 'portrait',
        alt: {
          en: 'Carved bronze threshold doors recessed beneath deep muqarnas stonework and pierced gypsum clerestory grilles.',
          ar: 'بوابة برونزية محفورة غائرة تحت المقرنصات الحجرية ونوافذ الجبس المخرمة.',
        },
        caption: {
          en: 'Deeply carved stone portal filtering direct midday heat before entry.',
          ar: 'بوابة حجرية غائرة تخفف حدة حرارة الظهيرة قبل الدخول.',
        },
        photographer: 'Hassan Hamdy wahidy',
        license: 'Public Domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Sultan_Hassan_Mosque,_Cairo,_Egypt_12.jpg',
      },
      {
        src: '/images/works/cairo-03.jpg',
        width: 1200,
        height: 675,
        aspect: 'wide',
        alt: {
          en: 'Inscribed cedarwood archival panel above glazed exhibition casework inside a historic Cairo room.',
          ar: 'لوحة خشبية منقوشة فوق خزانة عرض زجاجية داخل غرفة تراثية في القاهرة.',
        },
        caption: {
          en: 'Timber archival framing and calligraphic lintel study.',
          ar: 'تأطير خشبي أرشيفي ودراسة لعتبة خطية تراثية.',
        },
        photographer: 'Hassan Hamdy wahidy',
        license: 'Public Domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gayer-Anderson_Museum,_Cairo_09.jpg',
      },
    ],
    en: {
      title: 'Qaitbay Light Thresholds',
      subtitle: 'Passive Daylight Conservation & Heritage Strategy',
      location: 'Historic Cairo',
      institution: 'Al-Khalifa Conservation Forum',
      role: 'Cultural Strategist & Conservation Designer',
      materials: 'Carved Mukattam limestone, matte limewash plaster, turned beechwood mashrabiya',
      typology: 'Cultural Strategy & Heritage Scenography',
      summary:
        'A long-horizon curatorial framework and physical exhibition prototype demonstrating how historic Mamluk daylight shafts can illuminate rare paper collections safely without artificial blackout.',
      diagramLabel: 'Fig. 04 · Double-Bounce Thermal & Light Shaft',
      diagramNote:
        'Section calibrating zenithal bounce angles to hold manuscript vitrine exposure beneath 45 lux during solar noon.',
      contextConstraint:
        'Regional conservation trusts often darken historic stone interiors with opaque black blinds and electrical spots, breaking thermal stack ventilation and isolating artifacts from their architectural setting.',
      spatialDirection:
        'Using field lux logging across seasonal cycles, the strategy reframes existing courtyards and arcades as calibrated light attenuators. Exhibition tables align strictly with indirect bounce zones rather than direct skylight cones.',
      materialProcess:
        'Mock-ups paired mineral limewash reflectors with removable turned beechwood screens suspended inside upper stone reveals, dropping ultraviolet radiation while preserving natural twilight shifts.',
      impactOutcome:
        'Adopted as a practical conservation handbook across three Historic Cairo community museums, lowering daytime lighting power demand while preserving architectural legibility.',
    },
    ar: {
      title: 'عتبات قايتباي للضوء',
      subtitle: 'استراتيجية الحفظ بالضوء الطبيعي وسينوغرافيا التراث',
      location: 'القاهرة التاريخية',
      institution: 'منتدى الخليفة للحفظ المعماري',
      role: 'مستشار استراتيجية ثقافية ومصمم حفظ',
      materials: 'حجر المقطم المنحوت، طلاء جيري مطفأ، مشربيات خشب الزان المخروط',
      typology: 'استراتيجية ثقافية وعرض تراثي',
      summary:
        'إطار قيمي طويل المدى ونموذج عرض يبرهن على قدرة المناور المملوكية التاريخية على إضاءة المخطوطات النادرة بأمان دون إعتام الغرف بالستائر السوداء.',
      diagramLabel: 'شكل ٠٤ · المنور الحراري وارتداد الضوء المزدوج',
      diagramNote:
        'مقطع يعاير زوايا ارتداد الضوء العلوي لإبقاء شدة الإضاءة على خزائن المخطوطات دون ٤٥ لوكس وقت الظهيرة.',
      contextConstraint:
        'تلجأ مؤسسات عديدة إلى سد الفتحات الحجرية التراثية بستائر سوداء وإضاءة غامرة اصطناعية، ما يعطل التهوية الصاعدة الطبيعية ويفصل المقتنيات عن بيئتها المعمارية.',
      spatialDirection:
        'استناداً إلى قياسات إضاءة فصلية دقيقة، تعيد الاستراتيجية توظيف الأروقة والأفنية كمخففات ضوئية طبيعية، فتتوزع طاولات العرض حصراً في مناطق الانعكاس غير المباشر.',
      materialProcess:
        'اعتمدت النماذج الأولية على عاكسات من الجص الجيري المطفأ ومشربيات زان قابلة للإزالة معلقة في أعالي الفتحات الحجرية لتقليص الأشعة فوق البنفسجية مع بقاء إيقاع النهار حياً.',
      impactOutcome:
        'اعتُمدت الدراسة كدليل عملي في ثلاثة متاحف مجتمعية بالقاهرة التاريخية، ما خفض استهلاك الإنارة النهارية وحفظ قراءة الفضاء الأثري.',
    },
  },
  {
    id: 'shobak-geology-archive',
    slug: 'shobak-basalt-field-station',
    indexCode: '05',
    discipline: 'strategy',
    year: '2022',
    coordinates: '30.5214° N, 35.5608° E',
    areaSqm: '540 m2',
    diagramId: 'shobak-field',
    coverPlate: {
      src: '/images/works/shobak-01.jpg',
      width: 1200,
      height: 1800,
      aspect: 'portrait',
      alt: {
        en: 'Successive rough-hewn black basalt diaphragm arches framing crisp overhead sky apertures and ground shadows.',
        ar: 'عقود متتالية من البازلت الأسود المشذب تؤطر فتحات السماء وظلال الأرض الصحراوية.',
      },
      caption: {
        en: 'Black basalt transverse arch sequence regulating desert heat and sand drift.',
        ar: 'تتابع العقود الحاملة من البازلت الأسود لتنظيم حرارة الصحراء وزحف الرمال.',
      },
      photographer: 'Bashar Tabbah',
      license: 'CC BY-SA 4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Qasr_Azraq.jpg',
    },
    sequencePlates: [
      {
        src: '/images/works/shobak-02.jpg',
        width: 1200,
        height: 800,
        aspect: 'landscape',
        alt: {
          en: 'Dry-laid dark basalt perimeter wall and stepped terrace entry rising out of desert scrub.',
          ar: 'جدار محيطي من البازلت الداكن المرصوص ومدخل متدرج وسط تضاريس البادية.',
        },
        caption: {
          en: 'Low retaining courses anchored directly into weathered basalt bedrock.',
          ar: 'مداميك حجرية منخفضة مثبتة مباشرة فوق الصخر البازلتي.',
        },
        photographer: 'Bashar Tabbah',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Qasr_Azraq_(Outer_View).jpg',
      },
      {
        src: '/images/works/shobak-03.jpg',
        width: 1200,
        height: 665,
        aspect: 'wide',
        alt: {
          en: 'Monolithic desert limestone enclosure rising directly from arid gravel plain with narrow ventilation slits.',
          ar: 'بناء صحراوي ضخم من الحجر الكلسي ينهض من السهل الحصوي بفتحات تهوية ضيقة.',
        },
        caption: {
          en: 'Slit aperture rhythm shielding interior sample archives from wind-borne grit.',
          ar: 'إيقاع الفتحات الضيقة التي تحمي أرشيف العينات من رياح الرمل.',
        },
        photographer: 'Daniel Case',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Qasr_Kharana,_Jordan.jpg',
      },
    ],
    en: {
      title: 'Shobak Basalt Field Archive',
      subtitle: 'Desert Geological Repository & Regional Research Brief',
      location: 'Shobak Plateau, Southern Jordan',
      institution: 'Shobak Field Research Trust',
      role: 'Cultural Strategist & Concept Architect',
      materials: 'Split desert basalt, rammed calcareous earth, galvanized steel trays',
      typology: 'Cultural Infrastructure & Landscape Strategy',
      summary:
        'Institutional program, archival taxonomy, and schematic basalt pavilion anchoring core samples, Bedouin hydrological surveys, and visiting geologists along southern Jordan.',
      diagramLabel: 'Fig. 05 · Contoured Basalt Core Repository',
      diagramNote:
        'Stepped bedrock anchor plates elevating specimen racks clear of seasonal wadi flash runoff.',
      contextConstraint:
        'Field geologists working along the Jordan Rift lacked a shared local repository, forcing core samples and oral water-table maps to leave the plateau for central laboratories.',
      spatialDirection:
        'We wrote the institutional governance brief alongside a low-profile linear building nestled into natural desert contours. Narrow slit openings vent hot air without inviting windblown silt onto open mineral drawers.',
      materialProcess:
        'Locally split black basalt walls work without poured exterior concrete cladding, paired with dry-laid gravel courtyards and simple galvanized steel sample racks engineered for repair by local metalworkers.',
      impactOutcome:
        'Established a unified curatorial charter allowing visiting researchers and local school groups to inspect regional strata on site without removing collections from southern Jordan.',
    },
    ar: {
      title: 'أرشيف الشوبك الميداني للبازلت',
      subtitle: 'مستودع جيولوجي صحراوي ومخطط بحثي إقليمي',
      location: 'هضبة الشوبك، جنوب الأردن',
      institution: 'صندوق الشوبك للأبحاث الميدانية',
      role: 'مستشار استراتيجية ثقافية ومعماري التصميم الأولي',
      materials: 'بازلت صحراوي مفصول، تربة جيرية مدكوكة، رفوف فولاذ مجلفن',
      typology: 'بنية تحتية ثقافية واستراتيجية موقع',
      summary:
        'برنامج مؤسسي وتصميم أولي لجناح أبحاث من البازلت يضم عينات الصخور ومسوحات المياه الجوفية التاريخية لخدمة الجيولوجيين والباحثين في جنوب الأردن.',
      diagramLabel: 'شكل ٠٥ · مستودع عينات البازلت المتدرج مع الكنتور',
      diagramNote: 'صفائح ارتكاز صخرية ترفع خزائن العينات عن مجاري السيول الموسمية في الأودية.',
      contextConstraint:
        'افتقر الباحثون العاملون على امتداد الأخدود الأردني إلى مستودع محلي مشترك، ما اضطرهم لنقل عينات الحفر وخرائط العيون والآبار بعيداً عن الهضبة نحو المختبرات المركزية.',
      spatialDirection:
        'صغنا الميثاق المؤسسي بالتوازي مع مبنى خطي منخفض يندمج في خطوط الكنتور، مع شقوق تهوية ضيقة تطرد الهواء الساخن دون أن تسمح بدخول غبار الرياح إلى أدراج العينات.',
      materialProcess:
        'اعتمد التصميم على جدران البازلت المحلي دون تغليف خرساني، مع أفنية حصوية جافة ورفوف فولاذية مجلفنة قابلة للصيانة لدى ورش الحدادة المحلية.',
      impactOutcome:
        'أسست الخطة إطاراً واضحاً يمكّن الباحثين وطلبة المدارس من فحص طبقات المنطقة الجيولوجية في موقعها الأصلي.',
    },
  },
  {
    id: 'southbank-monolith-retrospective',
    slug: 'southbank-concrete-retrospective',
    indexCode: '06',
    discipline: 'exhibition',
    year: '2024',
    coordinates: '51.5059° N, 0.1157° W',
    areaSqm: '1,480 m2',
    diagramId: 'southbank-monolith',
    coverPlate: {
      src: '/images/works/southbank-01.jpg',
      width: 1200,
      height: 900,
      aspect: 'landscape',
      alt: {
        en: 'Broad-formed raw concrete stairwell rising toward a luminous frosted glass ceiling inside a minimalist gallery.',
        ar: 'درج خرساني خام يصعد نحو سقف زجاجي مضيء داخل صالة عرض متحفية.',
      },
      caption: {
        en: 'Axial concrete ascent modulated by diffused overhead daylighting.',
        ar: 'صعود خرساني محوري مضبوط بإضاءة نهارية موزعة من السقف.',
      },
      photographer: 'Austriantraveler',
      license: 'CC BY-SA 3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bregenz_KUB_interior.jpg',
    },
    sequencePlates: [
      {
        src: '/images/works/southbank-02.jpg',
        width: 1200,
        height: 959,
        aspect: 'landscape',
        alt: {
          en: 'Crisp pale stone and concrete staircase edge paired with a recessed patinated bronze handrail.',
          ar: 'حافة درج حجرية وخرسانية نظيفة مع درابزين غائر من البرونز المعتق.',
        },
        caption: {
          en: 'Monolithic stair tread detail and bronze shadow reveal.',
          ar: 'تفصيل درجات السلم الموحدة وتجويف الظل البرونزي.',
        },
        photographer: 'Denkmaldoktor',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Treppe_im_Kolumba_von_Peter_Zumthor.jpg',
      },
      {
        src: '/images/works/southbank-03.jpg',
        width: 1200,
        height: 1793,
        aspect: 'portrait',
        alt: {
          en: 'Perforated grey masonry facade filtering light beside a tall gallery aperture with an observer looking outward.',
          ar: 'واجهة طوب رمادي مخرمة تصفّي الضوء بجوار نافذة معرض يقف خلفها زائر.',
        },
        caption: {
          en: 'Perforated masonry filter balancing quiet interior focus and street threshold.',
          ar: 'جدار طوبي مخرم يوازن بين هدوء الداخل وإطلالة المدينة.',
        },
        photographer: 'seier+seier',
        license: 'CC BY 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Kolumba_museum,_peter_zumthor_1997-2007_(3457230236).jpg',
      },
    ],
    en: {
      title: 'Southbank Monolith Retrospective',
      subtitle: 'Exhibition Architecture Inside a Brutalist Concrete Shell',
      location: 'Southbank, London',
      institution: 'Thames Brutalist Architecture Archive',
      role: 'Lead Exhibition Architect',
      materials:
        'Unpigmented lime render, compressed mineral board, dark wool felt, galvanized strut',
      typology: 'Retrospective Exhibition Architecture',
      summary:
        'A labyrinthine seven-room retrospective pacing archival models, large-format concrete cast studies, and spoken oral histories inside a raw board-marked concrete frame.',
      diagramLabel: 'Fig. 06 · Seven-Room Plinth Circulation Loop',
      diagramNote:
        'Plan diagram mapping offset sightlines that prevent visual spill between quiet film rooms and model rooms.',
      contextConstraint:
        'Large brutalist exhibition floors frequently suffer from visual echo and gallery fatigue when visitors see the entire exhibition at once from the entrance threshold.',
      spatialDirection:
        'Instead of dividing rooms along orthogonal structural columns, free-standing mineral-rendered walls shift six degrees off the grid, creating staggered sightline pockets and intimate acoustic rooms before opening back to the main stair.',
      materialProcess:
        'Partitions were framed in reusable slotted steel strut, clad in raw gypsum-free compressed mineral board tinted slightly darker than the existing concrete so the gallery shell stayed visibly dominant.',
      impactOutcome:
        'Established a clear contemplative cadence across seven chapters without paint waste or floor damage, leaving ninety-two percent of structural hardware ready for immediate reuse.',
    },
    ar: {
      title: 'معرض ساوث بانك الاستعادي للكتلة الخرسانية',
      subtitle: 'عمارة معرض داخل هيكل خرساني وحشي خام',
      location: 'ساوث بانك، لندن',
      institution: 'أرشيف عمارة التايمز الخرسانية',
      role: 'المعماري الرئيسي للمعرض',
      materials: 'قصارة جيرية غير ملونة، ألواح معدنية مضغوطة، لباد صوفي داكن، دعامات مجلفنة',
      typology: 'عمارة معرض استعادي',
      summary:
        'معرض استعادي من سبع قاعات يوازن بين عرض المجسمات المعمارية ودراسات الصب الخرساني والتسجيلات الصوتية داخل هيكل خرساني مصبوب بألواح الخشب.',
      diagramLabel: 'شكل ٠٦ · مسار الحركة المتدرج عبر سبع قاعات',
      diagramNote:
        'مخطط مسقط يوضح انحراف خطوط الرؤية لمنع التداخل البصري والصوتي بين قاعات الأفلام وقاعات المجسمات.',
      contextConstraint:
        'كثيراً ما تعاني القاعات الخرسانية الكبرى من التشتت البصري وإرهاق الزائر حين تنكشف القاعة بأكملها منذ عتبة المدخل.',
      spatialDirection:
        'بدلاً من تقسيم الفراغ على محاور الأعمدة الإنشائية نفسها، تنحرف القواطع الحرة ست درجات عن الشبكة، فتتكون جيوب بصرية وصوتية هادئة قبل الانفتاح مجدداً على الدرج الرئيسي.',
      materialProcess:
        'بُنيت القواطع على هياكل فولاذية قابلة لإعادة الشد وكُسيت بألواح معدنية خالية من الجبس بلون أهدأ قليلاً من الخرسانة الأصلية كي يظل الهيكل المعماري حاضراً.',
      impactOutcome:
        'حقق التصميم إيقاعاً تأملياً متماسكاً عبر سبعة فصول دون هدر في الطلاء أو ضرر للأرضيات، مع استرداد ٩٢٪ من العتاد الإنشائي لإعادة الاستخدام.',
    },
  },
];
