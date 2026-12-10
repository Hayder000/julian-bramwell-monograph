import type { JourneyChapter } from './types';

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'london-training',
    indexCode: 'I',
    period: '2011 - 2015',
    coordinates: '51.5194° N, 0.1302° W',
    en: {
      city: 'London',
      eraTitle: 'Architectural Training & Timber Scenography',
      summary:
        'Formative architectural education in Bloomsbury and early practice inside Clerkenwell workshops, studying how daylighting and acoustic timber enclosures alter institutional reading and gallery rooms.',
    },
    ar: {
      city: 'لندن',
      eraTitle: 'التكوين المعماري وصياغة فضاءات الخشب والضوء',
      summary:
        'سنوات التأسيس المعماري في بلومزبري وبدايات العمل في مشاغل كليركينويل، لدراسة كيف يشكّل الضوء الطبيعي والحواجز الخشبية الصوتية إيقاع قاعات القراءة والمعارض.',
    },
    entries: [
      {
        year: '2011',
        type: 'practice',
        en: {
          title: 'Diploma in Architecture & Spatial Studies',
          institution: 'Bartlett School of Architecture, UCL',
          note: 'Thesis on north-lit brick reading rooms and acoustic timber soffits in post-industrial London.',
        },
        ar: {
          title: 'دبلوم العمارة والدراسات المكانية',
          institution: 'مدرسة بارتليت للعمارة، كلية لندن الجامعية',
          note: 'أطروحة حول قاعات القراءة الطوبية المضاءة شمالاً والأسقف الخشبية الماصة للصوت في لندن.',
        },
      },
      {
        year: '2013',
        type: 'practice',
        en: {
          title: 'Project Architect, Civic Interiors',
          institution: 'Alder & Finch Architects, Clerkenwell',
          note: 'Led exhibition casework, oak reading bays, and daylight louver retrofits for independent archive collections.',
        },
        ar: {
          title: 'معماري مشاريع، الفضاءات المدنية الداخلية',
          institution: 'مكتب ألدَر وفينش للعمارة، كليركينويل',
          note: 'قيادة تصميم خزائن العرض ومقصورات القراءة من خشب البلوط وتعديلات كاسرات الضوء لمجموعات الأرشفة المستقلة.',
        },
      },
      {
        year: '2015',
        type: 'teaching',
        en: {
          title: 'Visiting Critic, Material Assemblies',
          institution: 'Central Saint Martins Spatial Practices',
          note: 'Co-convened a studio unit investigating reversible exhibition walls built from dry-jointed British larch.',
        },
        ar: {
          title: 'ناقد زائر في تراكيب المواد',
          institution: 'كلية سنترال سانت مارتينز، الممارسات المكانية',
          note: 'إشراف مشترك على وحدة تصميمية لبحث جدران المعارض القابلة للفك وإعادة التركيب من خشب الصنوبر الجاف.',
        },
      },
    ],
  },
  {
    id: 'venice-pavilion',
    indexCode: 'II',
    period: '2016 - 2018',
    coordinates: '45.4342° N, 12.3547° E',
    en: {
      city: 'Venice',
      eraTitle: 'Biennale Commissions & Exhibition Architecture',
      summary:
        'Moved into full-scale exhibition architecture at the Arsenale and Giardini, designing temporary acoustic chambers and lightweight masonry thresholds built to leave historic Venetian fabric untouched.',
    },
    ar: {
      city: 'البندقية',
      eraTitle: 'تكليفات البينالي وعمارة المعارض المؤقتة',
      summary:
        'الانتقال إلى عمارة المعارض الكبرى في الأرسينالي والجارديني، عبر تصميم حجرات صوتية مؤقتة وقواطع خفيفة تحافظ على النسيج البندقي التاريخي دون مساس.',
    },
    entries: [
      {
        year: '2016',
        type: 'exhibition',
        en: {
          title: 'Spatial Scenographer, Adriatic Materiality Collateral',
          institution: 'Magazzini del Sale, Dorsoduro',
          note: 'Designed suspended tension-wire display frames for 19th-century Mediterranean survey drawings.',
        },
        ar: {
          title: 'مصمم سينوغرافيا، معرض مادية البحر الأدرياتيكي',
          institution: 'ماغازيني ديل سالي، دورسودورو',
          note: 'تصميم إطارات عرض معلقة بأسلاك الشد لخرائط ومسوحات البحر المتوسط من القرن التاسع عشر.',
        },
      },
      {
        year: '2018',
        type: 'exhibition',
        en: {
          title: 'Lead Exhibition Architect, Timber & Resonance Chamber',
          institution: 'Arsenale North Bays, Venice Architecture Biennale',
          note: 'Constructed an acoustic larch listening room within a brick shipyard bay using zero floor anchors.',
        },
        ar: {
          title: 'المعماري الرئيسي، حجرة الخشب والرنين',
          institution: 'قاعات الأرسينالي الشمالية، بينالي البندقية للعمارة',
          note: 'تشييد غرفة استماع صوتية من خشب اللاريس داخل حوض سفن طوبي دون تثبيت مسمار واحد في الأرضية التاريخية.',
        },
      },
    ],
  },
  {
    id: 'cairo-thresholds',
    indexCode: 'III',
    period: '2019 - 2021',
    coordinates: '30.0444° N, 31.2357° E',
    en: {
      city: 'Cairo',
      eraTitle: 'Heritage Thresholds & Light Conservation',
      summary:
        'Collaborated with conservators and cultural trusts in Historic Cairo, translating passive thermal shafts and stone screens into non-invasive daylight filters for fragile paper and textile archives.',
    },
    ar: {
      city: 'القاهرة',
      eraTitle: 'عتبات التراث وحفظ المخطوطات بالضوء الطبيعي',
      summary:
        'تعاون وثيق مع مرمّمي الآثار والمؤسسات الثقافية في القاهرة التاريخية لتحويل الملاقف الهوائية والمشربيات الحجرية إلى مصافٍ ضوئية غير متطفلة للمخطوطات والمنسوجات الهشة.',
    },
    entries: [
      {
        year: '2019',
        type: 'recognition',
        en: {
          title: 'Senior Fellowship in Heritage Scenography',
          institution: 'Al-Khalifa Conservation Forum, Cairo',
          note: 'Awarded field residency examining filtered zenithal daylight inside Mamluk limestone courtyards.',
        },
        ar: {
          title: 'زمالة البحث المتقدم في سينوغرافيا التراث',
          institution: 'منتدى الخليفة للحفظ المعماري، القاهرة',
          note: 'إقامة ميدانية لدراسة تصفية الضوء السماوي داخل الأفنية المملوكية المبنية بالحجر الجيري.',
        },
      },
      {
        year: '2021',
        type: 'exhibition',
        en: {
          title: 'Qaitbay Thresholds: Filtered Daylight Exhibition',
          institution: 'Mamluk Masonry Pavilion, Historic Cairo',
          note: 'Curated and built reversible lime-plaster partitions guiding natural circulation across a 15th-century courtyard.',
        },
        ar: {
          title: 'عتبات قايتباي: معرض الضوء المصفّى',
          institution: 'جناح الحجر المملوكي، القاهرة التاريخية',
          note: 'تنسيق وتنفيذ قواطع جيرية قابلة للفك توجه حركة الزوار والضوء الطبيعي عبر فناء يعود للقرن الخامس عشر.',
        },
      },
    ],
  },
  {
    id: 'amman-london-practice',
    indexCode: 'IV',
    period: '2022 - Present',
    coordinates: '31.9539° N, 35.9106° E',
    en: {
      city: 'Amman & London',
      eraTitle: 'Dual-City Practice & Cultural Strategy',
      summary:
        'Established a permanent desk in Jabal Al-Weibdeh, Amman alongside Clerkenwell, London, advising museums, geological archives, and cultural foundations on long-term spatial planning and monograph exhibitions.',
    },
    ar: {
      city: 'عمّان ولندن',
      eraTitle: 'الممارسة المزدوجة والاستراتيجية الثقافية',
      summary:
        'تأسيس مكتب دائم في جبل اللويبدة بعمّان بالتوازي مع مكتب كليركينويل في لندن، لتقديم الاستشارات المكانية للمتاحف وأرشيفات الجيولوجيا والمؤسسات الثقافية وتنفيذ المعارض الكبرى.',
    },
    entries: [
      {
        year: '2022',
        type: 'practice',
        en: {
          title: 'Principal, Julian Bramwell Studio',
          institution: 'Jabal Al-Weibdeh, Amman / Clerkenwell, London',
          note: 'Founded an independent practice focused exclusively on cultural institutions, pavilions, and exhibition architecture.',
        },
        ar: {
          title: 'المؤسس والمعماري الرئيسي، استوديو جوليان برامويل',
          institution: 'جبل اللويبدة، عمّان / كليركينويل، لندن',
          note: 'تأسيس ممارسة مستقلة مكرسة للمؤسسات الثقافية والأجنحة البحثية وعمارة المعارض.',
        },
      },
      {
        year: '2024',
        type: 'teaching',
        en: {
          title: 'Adjunct Seminar Leader, Curatorial Space',
          institution: 'Levant Architecture & Heritage Symposium, Amman',
          note: 'Directed comparative studio seminars connecting stone masonry conservation in Amman with brutalist exhibition shells in London.',
        },
        ar: {
          title: 'محاضر مشارك في الفضاء القيمي للمعارض',
          institution: 'ندوة العمارة والتراث المشرقي، عمّان',
          note: 'إدارة حلقات بحثية تربط بين ترميم العمارة الحجرية في عمّان واستثمار الهياكل الخرسانية للمعارض في لندن.',
        },
      },
      {
        year: '2025',
        type: 'recognition',
        en: {
          title: 'Shortlisted, Mediterranean Civic Craft Distinction',
          institution: 'Council for Architectural Monographs, Lisbon',
          note: 'Recognized for the Dar Al-Athar Courtyard Annex in Jabal Amman and its dry-stacked basalt retaining sequence.',
        },
        ar: {
          title: 'القائمة القصيرة لجائزة الحِرفة المدنية المتوسطية',
          institution: 'مجلس المونوغراف المعماري، لشبونة',
          note: 'تقدير لملحق دار الآثار في جبل عمّان وتدرج الجدران الاستنادية من البازلت والحجر الجيري المحلي.',
        },
      },
    ],
  },
];
