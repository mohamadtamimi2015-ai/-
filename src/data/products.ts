export type SkinTypeId = 'dry' | 'oily' | 'combination' | 'sensitive' | 'normal';

export type SkinNeedId =
  | 'hydration'
  | 'sun_protection'
  | 'daily_care'
  | 'soothing'
  | 'oil_control'
  | 'radiance';

export type ProductCategory = 'cleanser' | 'hydration' | 'sunscreen' | 'treatment';

export type UsageTiming = 'am' | 'pm' | 'both';

export interface SkinTypeOption {
  id: SkinTypeId;
  label: string;
  description: string;
}

export interface SkinNeedOption {
  id: SkinNeedId;
  label: string;
  description: string;
}

export interface SafetyContext {
  pregnantOrNursing: boolean;
  highSunExposure: boolean;
  usingExfoliants: boolean;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  lineName: string;
  category: ProductCategory;
  categoryLabel: string;
  volume: string;
  phLevel: string;
  paoMonths: number;
  texture: string;
  summary: string;
  image: string;
  imageAlt: string;
  skinTypes: SkinTypeId[];
  primaryNeeds: SkinNeedId[];
  activeIngredients: {
    name: string;
    concentration: string;
    role: string;
  }[];
  routineStep: 1 | 2 | 3 | 4;
  stepTitle: string;
  timing: UsageTiming;
  timingLabel: string;
  dosage: string;
  frequency: string;
  usageSteps: string[];
  warnings: string[];
  contraindications: string[];
  pregnancySafe: boolean;
  pregnancyNote: string;
  sunSensitivity: boolean;
  storage: string;
}

export interface RecommendedStep {
  product: Product;
  reason: string;
  adaptedNote?: string;
}

export interface SafetyAdvisory {
  id: string;
  severity: 'caution' | 'important' | 'info';
  title: string;
  detail: string;
}

export const HERO_IMAGE =
  '/src/assets/images/hero_skincare_lab_line_1796067018095.jpg';

const IMG_SERUM =
  '/src/assets/images/product_hydrating_serum_1796067019872.jpg';
const IMG_SUNSCREEN =
  '/src/assets/images/product_sunscreen_fluid_1796067022234.jpg';
const IMG_CREAM =
  '/src/assets/images/product_barrier_cream_1796067021488.jpg';
const IMG_CLEANSER =
  '/src/assets/images/product_gentle_cleanser_1796067021662.jpg';
const IMG_TREATMENT =
  '/src/assets/images/product_daily_treatment_1796067024758.jpg';

export const SKIN_TYPES: SkinTypeOption[] = [
  {
    id: 'dry',
    label: 'بشرة جافة',
    description: 'شدّ متكرر، قشور خفيفة، وتحتاج إلى تعويض الدهون والماء.',
  },
  {
    id: 'oily',
    label: 'بشرة دهنية',
    description: 'لمعان سريع وإفراز دهني مرتفع مع مسام واسعة.',
  },
  {
    id: 'combination',
    label: 'بشرة مختلطة',
    description: 'إفراز دهني في منطقة T مع جفاف أو توازن في الخدّين.',
  },
  {
    id: 'sensitive',
    label: 'بشرة حساسة',
    description: 'احمرار سريع وتفاعل مرتفع مع العطور أو العوامل الجوية.',
  },
  {
    id: 'normal',
    label: 'بشرة عادية',
    description: 'توازن جيد وتحتاج إلى وقاية يومية للحفاظ على النضارة.',
  },
];

export const SKIN_NEEDS: SkinNeedOption[] = [
  {
    id: 'hydration',
    label: 'ترطيب عميق',
    description: 'حبس الرطوبة ومنع فقدان الماء عبر طبقات البشرة.',
  },
  {
    id: 'sun_protection',
    label: 'حماية من الشمس',
    description: 'وقاية واسعة الطيف ضد أشعة UVA و UVB دون أثر أبيض.',
  },
  {
    id: 'daily_care',
    label: 'عناية يومية متوازنة',
    description: 'روتين أساسي لطيف يحافظ على صحة الحاجز الجلدي.',
  },
  {
    id: 'soothing',
    label: 'تهدئة وتقوية الحاجز',
    description: 'تخفيف التهيّج والاحمرار ودعم ترميم البشرة.',
  },
  {
    id: 'oil_control',
    label: 'تنظيم الدهون والمسام',
    description: 'تنقية المسام وتقليل اللمعان دون تجفيف قاسٍ.',
  },
  {
    id: 'radiance',
    label: 'توحيد اللون والإشراقة',
    description: 'تقليل البهتان وتوحيد مظهر التصبغات السطحية.',
  },
];

export const CATEGORY_FILTERS: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'جميع الخطوط' },
  { id: 'cleanser', label: 'التنظيف الطبي' },
  { id: 'hydration', label: 'الترطيب والترميم' },
  { id: 'sunscreen', label: 'الحماية من الشمس' },
  { id: 'treatment', label: 'العناية المركّزة' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'nd-101',
    code: 'ND-101',
    name: 'غسول جل مهدّئ بالبانثينول والأحماض الأمينية',
    lineName: 'خط التنظيف اللطيف',
    category: 'cleanser',
    categoryLabel: 'التنظيف الطبي',
    volume: '200 مل',
    phLevel: '5.5',
    paoMonths: 12,
    texture: 'جل مائي شفاف منخفض الرغوة',
    summary:
      'ينظف الشوائب وبقايا واقي الشمس بلطف دون سلب الدهون الطبيعية أو التسبب في شدّ البشرة.',
    image: IMG_CLEANSER,
    imageAlt: 'عبوة غسول جل مهدئ بمضخة خضراء داكنة على حجر فاتح',
    skinTypes: ['dry', 'sensitive', 'normal', 'combination'],
    primaryNeeds: ['daily_care', 'hydration', 'soothing'],
    activeIngredients: [
      {
        name: 'بانثينول (برو فيتامين B5)',
        concentration: '2.0%',
        role: 'يهدئ البشرة ويحافظ على نعومتها أثناء الغسل.',
      },
      {
        name: 'منظفات الأحماض الأمينية',
        concentration: '8.5%',
        role: 'تنظيف متوازن يحترم درجة الحموضة الفسيولوجية.',
      },
      {
        name: 'جليسرين نباتي نقي',
        concentration: '5.0%',
        role: 'يمنع الجفاف المباشر بعد الشطف.',
      },
    ],
    routineStep: 1,
    stepTitle: 'التنظيف اللطيف',
    timing: 'both',
    timingLabel: 'صباحاً ومساءً',
    dosage: 'ضغطة واحدة كاملة (حجم حبة بندق)',
    frequency: 'مرتان يومياً (أو مساءً فقط للبشرة شديدة الجفاف)',
    usageSteps: [
      'بلّل الوجه والرقبة بماء فاتر (تجنب الماء الساخن).',
      'ضع ضغطة واحدة على راحتي اليد واصنع رغوة خفيفة بالماء.',
      'دلّك البشرة بحركات دائرية لطيفة لمدة 30 إلى 45 ثانية دون فرك عنيف.',
      'اشطف جيداً بالماء الفاتر وجفف الوجه بالتربيت بمنشفة قطنية نظيفة.',
    ],
    warnings: [
      'للاستخدام الخارجي فقط؛ تجنب ملامسة داخل العينين مباشرة.',
      'في حال دخول المستحضر إلى العين، يُشطف فوراً بكمية وافرة من الماء الفاتر.',
      'أوقف الاستخدام واستشر مختصاً إذا ظهر احمرار مستمر أو تحسس نادر.',
    ],
    contraindications: [
      'لا يُستخدم على الجروح المفتوحة أو الجلد المتشقق النازف.',
    ],
    pregnancySafe: true,
    pregnancyNote: 'آمن للاستخدام اليومي أثناء فترتي الحمل والرضاعة.',
    sunSensitivity: false,
    storage: 'يُحفظ في درجة حرارة الغرفة (15–25°م) بعيداً عن أشعة الشمس المباشرة.',
  },
  {
    id: 'nd-102',
    code: 'ND-102',
    name: 'غسول منقّي بالزنك وحمض الساليسيليك اللطيف',
    lineName: 'خط توازن الدهون',
    category: 'cleanser',
    categoryLabel: 'التنظيف الطبي',
    volume: '200 مل',
    phLevel: '5.2',
    paoMonths: 12,
    texture: 'جل رغوي خفيف سهل الشطف',
    summary:
      'يفكك الإفرازات الدهنية المتراكمة داخل المسام ويقلل اللمعان مع الحفاظ على توازن الميكروبيوم.',
    image: IMG_CLEANSER,
    imageAlt: 'عبوة غسول منقي للدهون والمسام بتركيب جل شفاف',
    skinTypes: ['oily', 'combination'],
    primaryNeeds: ['oil_control', 'daily_care'],
    activeIngredients: [
      {
        name: 'زنك PCA',
        concentration: '1.0%',
        role: 'ينظم إفراز الدهون ويحد من اللمعان.',
      },
      {
        name: 'حمض الساليسيليك (BHA)',
        concentration: '0.5%',
        role: 'ينظف المسام بلطف ويمنع تراكم الشوائب.',
      },
      {
        name: 'نياسيناميد',
        concentration: '2.0%',
        role: 'يدعم مرونة الحاجز الجلدي أثناء التنظيف.',
      },
    ],
    routineStep: 1,
    stepTitle: 'التنظيف المنقّي',
    timing: 'both',
    timingLabel: 'صباحاً ومساءً',
    dosage: 'ضغطة واحدة إلى ضغطتين حسب كثافة الدهون',
    frequency: 'مرتان يومياً، أو مرة واحدة مساءً عند استخدام مقشرات أخرى',
    usageSteps: [
      'بلّل البشرة بماء فاتر لتليين الإفرازات السطحية.',
      'وزّع المستحضر مع التركيز على الجبهة والأنف والذقن (منطقة T).',
      'اترك الرغوة تلامس البشرة لمدة 45 ثانية ليعمل الزنك والساليسيليك بفاعلية.',
      'اشطف جيداً بالماء الفاتر واتبعه بمرطب خفيف غير سادّ للمسام.',
    ],
    warnings: [
      'تجنب محيط العينين والشفاه لتفادي الجفاف الموضعي.',
      'لا تفرط في غسل الوجه أكثر من مرتين يومياً لأن ذلك يحفز إفرازاً دهنياً عكسياً.',
      'عند استخدام مقشرات قوية بالتوازي، اكتفِ به مرة واحدة يومياً أو استبدله بغسول مهدئ.',
    ],
    contraindications: [
      'غير مناسب لمن لديهم حساسية معروفة تجاه مركبات الساليسيلات (الأسبرين).',
      'يُفضّل استشارة الطبيب قبل استخدام مستحضرات الساليسيليك أثناء الحمل.',
    ],
    pregnancySafe: false,
    pregnancyNote:
      'يحتوي على حمض الساليسيليك (0.5%)؛ يُنصح أثناء الحمل باستبداله بغسول البانثينول ND-101.',
    sunSensitivity: false,
    storage: 'يُحفظ محكم الإغلاق في مكان جاف بدرجة حرارة أقل من 25°م.',
  },
  {
    id: 'nd-201',
    code: 'ND-201',
    name: 'سيروم الهيالورونيك متعدد الأوزان 2% + B5',
    lineName: 'خط الترطيب السريري',
    category: 'hydration',
    categoryLabel: 'الترطيب والترميم',
    volume: '30 مل',
    phLevel: '5.8',
    paoMonths: 6,
    texture: 'سيروم مائي حريري سريع الامتصاص',
    summary:
      'يجمع ثلاثة أوزان جزيئية من حمض الهيالورونيك لترطيب الطبقات السطحية والعميقة وملء خطوط الجفاف.',
    image: IMG_SERUM,
    imageAlt: 'عبوة سيروم زجاجية مصنفرة بقطارة لترطيب البشرة بحمض الهيالورونيك',
    skinTypes: ['dry', 'oily', 'combination', 'sensitive', 'normal'],
    primaryNeeds: ['hydration', 'daily_care', 'soothing'],
    activeIngredients: [
      {
        name: 'حمض الهيالورونيك ثلاثي الأوزان',
        concentration: '2.0%',
        role: 'يجذب الرطوبة ويحافظ على امتلاء ومرونة البشرة.',
      },
      {
        name: 'بانثينول B5',
        concentration: '3.0%',
        role: 'يهدئ الجفاف ويقلل الإحساس بالشدّ.',
      },
      {
        name: 'مستخلص الشوفان الغروي',
        concentration: '1.5%',
        role: 'يلطف البشرة المجهدة.',
      },
    ],
    routineStep: 2,
    stepTitle: 'الترطيب المركّز',
    timing: 'both',
    timingLabel: 'صباحاً ومساءً',
    dosage: '3 إلى 4 قطرات للوجه والرقبة',
    frequency: 'مرتان يومياً على بشرة رطبة قليلاً',
    usageSteps: [
      'بعد الغسول مباشرة، اترك البشرة رطبة قليلاً دون تجفيفها بالكامل.',
      'ضع 3–4 قطرات على أطراف الأصابع دون ملامسة القطارة للجلد مباشرة.',
      'اضغط برفق على الوجه والرقبة حتى الامتصاص خلال 20 ثانية.',
      'أغلق الترطيب فوراً بكريم مرطب مناسب لحبس الرطوبة داخل الجلد.',
    ],
    warnings: [
      'لا تضعه على بشرة جافة تماماً في بيئة شديدة الجفاف دون اتباعه بكريم مرطب؛ فقد يسحب الرطوبة للخارج.',
      'تجنب ملامسة فوهة القطارة للجلد للحفاظ على نقاء التركيبة وخلوها من التلوث.',
      'يُحفظ بعيداً عن متناول الأطفال وللاستخدام الظاهري فقط.',
    ],
    contraindications: [
      'لا توجد تعارضات شائعة مع المواد الفعالة الأخرى؛ ينسجم مع جميع الروتينات.',
    ],
    pregnancySafe: true,
    pregnancyNote: 'آمن تماماً للاستخدام خلال فترتي الحمل والرضاعة.',
    sunSensitivity: false,
    storage: 'يُحفظ في مكان بارد ومظلم بعيداً عن الحرارة العالية والرطوبة.',
  },
  {
    id: 'nd-202',
    code: 'ND-202',
    name: 'كريم ترميم الحاجز بالسيراميد الثلاثي والسكوالين',
    lineName: 'خط الترطيب السريري',
    category: 'hydration',
    categoryLabel: 'الترطيب والترميم',
    volume: '50 مل',
    phLevel: '5.6',
    paoMonths: 9,
    texture: 'كريم مخملي غني سريع التجانس دون لمعان دهني',
    summary:
      'يعيد بناء الحاجز الدهني للبشرة الجافة والحساسة ويقلل فقدان الماء عبر البشرة لمدة تصل إلى 24 ساعة.',
    image: IMG_CREAM,
    imageAlt: 'عبوة كريم زجاجية مصنفرة بغطاء أخضر داكن مع مسحة كريم ناعمة',
    skinTypes: ['dry', 'sensitive', 'normal'],
    primaryNeeds: ['hydration', 'soothing', 'daily_care'],
    activeIngredients: [
      {
        name: 'مركّب السيراميد (NP / AP / EOP)',
        concentration: '1.5%',
        role: 'يعوض الدهون البينية المفقودة ويقوّي جدار الحماية.',
      },
      {
        name: 'سكوالين نباتي نقي',
        concentration: '6.0%',
        role: 'ينعم الملمس ويمنع تبخر الرطوبة دون سد المسام.',
      },
      {
        name: 'ماديكاسوسيد (مستخلص السنتيلا)',
        concentration: '0.5%',
        role: 'يهدئ الاحمرار ويدعم التهدئة العميقة.',
      },
    ],
    routineStep: 3,
    stepTitle: 'قفل الترطيب وترميم الحاجز',
    timing: 'both',
    timingLabel: 'صباحاً ومساءً',
    dosage: 'كمية بحجم حبة لوز للوجه والرقبة',
    frequency: 'مرتان يومياً، ويمكن زيادة الطبقة مساءً في الأجواء الباردة',
    usageSteps: [
      'استخدم الملعقة المرفقة أو أصابع نظيفة تماماً لأخذ كمية مناسبة.',
      'دفّئ الكريم قليلاً بين أطراف الأصابع لسهولة التوزيع.',
      'وزّعه بضربات لطيفة من منتصف الوجه باتجاه الخارج ثم الرقبة.',
      'في الصباح، انتظر دقيقتين حتى يستقر تماماً قبل وضع واقي الشمس.',
    ],
    warnings: [
      'قد يكون قوامه غنياً أكثر من اللازم للبشرة شديدة الدهنية في الأجواء الحارة.',
      'أحكم إغلاق الغطاء مباشرة بعد كل استخدام للحفاظ على ثبات السيراميد.',
      'أوقف الاستخدام في حال ملاحظة تهيّج غير معتاد خلال الأيام الأولى.',
    ],
    contraindications: [
      'لا يُطبّق فوق التهابات جلدية نشطة أو عدوى فطرية دون إشراف طبي.',
    ],
    pregnancySafe: true,
    pregnancyNote: 'تركيبة خالية من العطور والرتينويدات، آمنة للحمل والرضاعة.',
    sunSensitivity: false,
    storage: 'يُحفظ في درجة حرارة 15–25°م مع إبعاد العبوة عن الحمامات عالية البخار.',
  },
  {
    id: 'nd-203',
    code: 'ND-203',
    name: 'مستحلب جل مرطب خفيف بالنياسيناميد والبيتا جلوكان',
    lineName: 'خط توازن الدهون',
    category: 'hydration',
    categoryLabel: 'الترطيب والترميم',
    volume: '50 مل',
    phLevel: '5.7',
    paoMonths: 9,
    texture: 'جل-كريم مائي خالٍ من الزيوت الثقيلة',
    summary:
      'يرطّب البشرة الدهنية والمختلطة بفاعلية عالية ويترك لمسة نهائية متوازنة غير لامعة.',
    image: IMG_TREATMENT,
    imageAlt: 'عبوة مستحلب مرطب خفيف بمضخة هوائية محكمة',
    skinTypes: ['oily', 'combination', 'normal'],
    primaryNeeds: ['hydration', 'oil_control', 'daily_care'],
    activeIngredients: [
      {
        name: 'نياسيناميد نقي',
        concentration: '4.0%',
        role: 'يوازن إفراز الدهون ويحسّن مظهر المسام.',
      },
      {
        name: 'بيتا جلوكان',
        concentration: '2.0%',
        role: 'يرطب البشرة ويهدئ التوتر السطحي دون ثقل.',
      },
      {
        name: 'هيالورونات الصوديوم',
        concentration: '1.0%',
        role: 'يحفظ الماء داخل البشرة الدهنية.',
      },
    ],
    routineStep: 3,
    stepTitle: 'الترطيب المتوازن الخفيف',
    timing: 'both',
    timingLabel: 'صباحاً ومساءً',
    dosage: 'ضغطة إلى ضغطتين',
    frequency: 'مرتان يومياً بعد الغسول أو السيروم',
    usageSteps: [
      'اضغط ضغطة واحدة على ظهر اليد لتوزيع متجانس.',
      'مرر المستحلب على كامل الوجه والرقبة بحركات ناعمة.',
      'يُمتص خلال ثوانٍ ويمكن وضع واقي الشمس فوقه صباحاً بسهولة.',
    ],
    warnings: [
      'الجمع بين عدة منتجات عالية التركيز بالنياسيناميد (فوق 10% إجمالاً) قد يسبب احمراراً مؤقتاً للبشرة الحساسة.',
      'للاستخدام الخارجي فقط مع تجنب ملامسة العينين.',
    ],
    contraindications: [
      'لا يغني عن واقي الشمس في ساعات النهار.',
    ],
    pregnancySafe: true,
    pregnancyNote: 'آمن للاستخدام أثناء الحمل والرضاعة.',
    sunSensitivity: false,
    storage: 'يُحفظ بعيداً عن الحرارة المباشرة بدرجة أقل من 25°م.',
  },
  {
    id: 'nd-301',
    code: 'ND-301',
    name: 'سائل حماية من الشمس SPF 50+ PA++++ غير مرئي',
    lineName: 'خط الوقاية الشمسية المتقدمة',
    category: 'sunscreen',
    categoryLabel: 'الحماية من الشمس',
    volume: '50 مل',
    phLevel: '6.2',
    paoMonths: 6,
    texture: 'سائل حليبي فائق الخفة بلمسة غير لامعة',
    summary:
      'يوفر حماية عالية واسعة الطيف ضد أشعة UVA الطويلة وUVB دون ترك أثر أبيض أو انسداد للمسام.',
    image: IMG_SUNSCREEN,
    imageAlt: 'عبوة واقي شمس سائل أبيض مطفي بغطاء أخضر داكن على حجر طبيعي',
    skinTypes: ['oily', 'combination', 'normal'],
    primaryNeeds: ['sun_protection', 'daily_care', 'oil_control'],
    activeIngredients: [
      {
        name: 'فلاتر ضوئية حديثة واسعة الطيف (Tinosorb S & Uvinul A Plus)',
        concentration: '14.0%',
        role: 'امتصاص مستقر للأشعة فوق البنفسجية طوال فترة التعرض.',
      },
      {
        name: 'سيليكا ماصّة للدهون',
        concentration: '2.5%',
        role: 'تحافظ على مظهر متوازن غير لامع طوال النهار.',
      },
      {
        name: 'فيتامين E (توكوفيرول)',
        concentration: '0.5%',
        role: 'مضاد أكسدة يدعم مقاومة الجذور الحرة الناتجة عن الشمس.',
      },
    ],
    routineStep: 4,
    stepTitle: 'الحماية اليومية من الشمس',
    timing: 'am',
    timingLabel: 'صباحاً فقط',
    dosage: 'كمية إصبعين كاملين (حوالي 1.25 مل) للوجه والرقبة والأذنين',
    frequency: 'يومياً صباحاً مع التجديد كل ساعتين عند التعرض المباشر',
    usageSteps: [
      'رجّ العبوة جيداً لمدة 5 ثوانٍ قبل كل استخدام لضمان تجانس الفلاتر.',
      'ضعه كآخر خطوة في الروتين الصباحي قبل التعرض للشمس بـ 15 دقيقة على الأقل.',
      'وزّع كمية خطّين على طول إصبعي السبابة والوسطى على الوجه والرقبة بالتساوي.',
      'جدّد الطبقة كل ساعتين عند التواجد خارجاً، أو فوراً بعد السباحة والتعرق الغزير.',
    ],
    warnings: [
      'تقليل الكمية المستخدمة يخفض معامل الحماية الفعلي بدرجة كبيرة عن SPF 50+.',
      'لا يوفر أي واقي شمس حماية بنسبة 100%؛ يُنصح بتجنب ذروة الشمس المباشرة (11 صباحاً – 3 عصراً).',
      'يجب إزالته جيداً في المساء باستخدام الغسول المناسب لمنع تراكم البقايا.',
      'تجنب ملامسة العينين مباشرة؛ وفي حال حدوث حرقة تُشطف العين فوراً بالماء.',
    ],
    contraindications: [
      'يُحفظ بعيداً عن الأقمشة البيضاء حتى يجف تماماً لتجنب البقع السطحية.',
    ],
    pregnancySafe: true,
    pregnancyNote: 'آمن للاستخدام اليومي، ويمكن للبشرة شديدة الحساسية تفضيل الواقي المعدني ND-302.',
    sunSensitivity: false,
    storage: 'لا يُترك داخل السيارة أو في درجات حرارة تتجاوز 30°م لأن الحرارة تضعف ثبات الفلاتر.',
  },
  {
    id: 'nd-302',
    code: 'ND-302',
    name: 'كريم حماية معدني 100% بأكسيد الزنك SPF 50+',
    lineName: 'خط الوقاية الشمسية المتقدمة',
    category: 'sunscreen',
    categoryLabel: 'الحماية من الشمس',
    volume: '50 مل',
    phLevel: '6.5',
    paoMonths: 6,
    texture: 'لوشن معدني ناعم مرطّب لطيف على العينين',
    summary:
      'واقي شمس فيزيائي خالٍ من الفلاتر الكيميائية والعطور، مصمم خصيصاً للبشرة الحساسة والجافة وبعد الإجراءات الجلدية.',
    image: IMG_SUNSCREEN,
    imageAlt: 'عبوة واقي شمس معدني لطيف للبشرة الحساسة والجافة',
    skinTypes: ['sensitive', 'dry', 'normal'],
    primaryNeeds: ['sun_protection', 'soothing', 'hydration'],
    activeIngredients: [
      {
        name: 'أكسيد الزنك غير النانوي',
        concentration: '18.0%',
        role: 'يعكس ويشتت أشعة UVA وUVB فوراً بأقل احتمالية للتهيّج.',
      },
      {
        name: 'إكتوين طبيعي',
        concentration: '1.0%',
        role: 'يحمي الخلايا من الإجهاد الحراري والجفاف الشمسي.',
      },
      {
        name: 'بيسابولول نباتي',
        concentration: '0.5%',
        role: 'يهدئ البشرة سريعة الاحمرار تحت الشمس.',
      },
    ],
    routineStep: 4,
    stepTitle: 'الحماية المعدنية اللطيفة',
    timing: 'am',
    timingLabel: 'صباحاً فقط',
    dosage: 'كمية إصبعين كاملين للوجه والرقبة',
    frequency: 'يومياً صباحاً مع إعادة التطبيق كل ساعتين تحت الشمس',
    usageSteps: [
      'ضع نقاطاً صغيرة متفرقة من المستحضر على الجبهة والخدّين والذقن والرقبة.',
      'ادمج الكريم بلطف بحركات تربيت متتابعة حتى يختفي اللون الأبيض تدريجياً.',
      'يبدأ مفعوله فور الاستقرار على البشرة ويمكن وضعه بأمان قرب محيط العين.',
      'جدّده كل ساعتين عند التعرض المستمر للشمس أو بعد مسح الوجه.',
    ],
    warnings: [
      'قد يترك لمعاناً خفيفاً أو مسحة بيضاء مؤقتة تزول خلال دقيقتين بعد الاندماج التام.',
      'التعرض المباشر المطول للشمس يشكل خطراً على البشرة حتى مع استخدام واقي الشمس.',
      'أزل المستحضر مساءً بغسول لطيف (مثل ND-101) لضمان تنظيف المعادن بالكامل.',
    ],
    contraindications: [
      'يُفضّل اختباره على منطقة صغيرة إن كانت البشرة تعاني من التهاب حاد مفتوح.',
    ],
    pregnancySafe: true,
    pregnancyNote: 'الخيار الأول والمثالي طبياً أثناء فترتي الحمل والرضاعة.',
    sunSensitivity: false,
    storage: 'يُحفظ في مكان معتدل الحرارة (أقل من 25°م) بعيداً عن الشمس المباشرة.',
  },
  {
    id: 'nd-401',
    code: 'ND-401',
    name: 'سيروم التفتيح والإشراقة بفيتامين C 12% وحمض الفيروليك',
    lineName: 'خط العناية اليومية المركّزة',
    category: 'treatment',
    categoryLabel: 'العناية المركّزة',
    volume: '30 مل',
    phLevel: '4.2',
    paoMonths: 3,
    texture: 'سيروم خفيف مضاد للأكسدة في عبوة معتمة',
    summary:
      'يعزز إشراقة البشرة الباهتة، يوحّد مظهر التصبغات السطحية، ويضاعف الحماية المضادة للأكسدة صباحاً.',
    image: IMG_TREATMENT,
    imageAlt: 'عبوة سيروم معتمة باللون الأخضر الزمردي لحماية فيتامين سي من الأكسدة',
    skinTypes: ['normal', 'combination', 'oily', 'dry'],
    primaryNeeds: ['radiance', 'daily_care'],
    activeIngredients: [
      {
        name: 'مشتق فيتامين C المستقر (3-O-Ethyl Ascorbic Acid)',
        concentration: '12.0%',
        role: 'يوحّد اللون ويدعم إشراقة البشرة بلطف أعلى من الحمض الحر.',
      },
      {
        name: 'حمض الفيروليك',
        concentration: '0.5%',
        role: 'يعزز ثبات فيتامين C ويرفع الحماية ضد الأكسدة الضوئية.',
      },
      {
        name: 'جذور عرق السوس المنقاة',
        concentration: '1.0%',
        role: 'تخفف البقع السطحية وتدعم صفاء اللون.',
      },
    ],
    routineStep: 2,
    stepTitle: 'العناية المركّزة والإشراقة',
    timing: 'am',
    timingLabel: 'صباحاً قبل المرطب والواقي',
    dosage: 'ضغطة واحدة (3 قطرات تقريباً) على بشرة جافة ونظيفة',
    frequency: 'مرة واحدة صباحاً؛ للبشرة المبتدئة يُبدأ به يوماً بعد يوم خلال الأسبوع الأول',
    usageSteps: [
      'جفف البشرة تماماً بعد الغسول قبل تطبيق السيروم.',
      'وزّع ضغطة واحدة على كامل الوجه والرقبة مع تجنب الجفون.',
      'انتظر دقيقة واحدة للامتصاص الكامل، ثم ضع المرطب وواقي الشمس SPF 50+.',
    ],
    warnings: [
      'يُشترط الالتزام بواقي شمس SPF 50+ يومياً عند استخدام مستحضرات الإشراقة لحماية النتائج ومنع التصبغ العكسي.',
      'لا يُدمج في نفس اللحظة مع مقشرات أحماض الفواكه القوية (AHA/BHA) أو الرتينويدات لتفادي التهيّج.',
      'إذا تغيّر لون السيروم إلى البني الداكن جداً أو ظهرت رائحة نفاذة، فهذا يدل على تأكسده ويجب التوقف عن استخدامه.',
      'قد يسبب وخزاً خفيفاً عابراً في الاستخدامات الأولى؛ إن تحول إلى حرقة مستمرة يُغسل فوراً.',
    ],
    contraindications: [
      'غير موصى به أثناء نوبات التحسس الشديد أو الإكزيما النشطة.',
    ],
    pregnancySafe: true,
    pregnancyNote: 'آمن بشكل عام أثناء الحمل والرضاعة مع الالتزام بواقي الشمس.',
    sunSensitivity: true,
    storage: 'يُحفظ محكم الإغلاق في مكان بارد ومظلم ويُستهلك خلال 3 أشهر من الفتح.',
  },
  {
    id: 'nd-402',
    code: 'ND-402',
    name: 'سيروم التهدئة السريعة بالسنتيلا 5% والأزولين',
    lineName: 'خط العناية اليومية المركّزة',
    category: 'treatment',
    categoryLabel: 'العناية المركّزة',
    volume: '30 مل',
    phLevel: '5.5',
    paoMonths: 6,
    texture: 'سيروم مائي مبرّد خالٍ من الكحول والعطور',
    summary:
      'يخفف الاحمرار المرئي والشعور بالسخونة بعد التعرض للشمس أو العوامل البيئية القاسية ويدعم التوازن الجلدي.',
    image: IMG_SERUM,
    imageAlt: 'عبوة سيروم زجاجية للتهدئة السريعة بمستخلص السنتيلا',
    skinTypes: ['sensitive', 'dry', 'combination', 'normal'],
    primaryNeeds: ['soothing', 'hydration'],
    activeIngredients: [
      {
        name: 'مستخلص سنتيلا أسياتيكا النقي',
        concentration: '5.0%',
        role: 'يدعم التهدئة العميقة ويقوّي مقاومة البشرة المتفاعلة.',
      },
      {
        name: 'أزولين مستخلص من البابونج',
        concentration: '0.2%',
        role: 'يخفف الاحمرار والشعور بالانزعاج الفوري.',
      },
      {
        name: 'ألانطوين',
        concentration: '0.5%',
        role: 'ينعم البشرة ويساعد على ترميم السطح المجهد.',
      },
    ],
    routineStep: 2,
    stepTitle: 'التهدئة المركّزة',
    timing: 'both',
    timingLabel: 'صباحاً ومساءً',
    dosage: '3 قطرات للوجه، مع إمكانية التربيت الموضعي على مناطق الاحمرار',
    frequency: 'مرتان يومياً أو عند الحاجة بعد التعرض للشمس والرياح',
    usageSteps: [
      'نظّف البشرة بماء فاتر وغسول لطيف غير رغوي.',
      'ضع 3 قطرات على أطراف الأصابع وربّت بلطف دون سحب الجلد.',
      'اتبع السيروم بكريم السيراميد لتقوية الحاجز الوقائي.',
    ],
    warnings: [
      'يُنصح بإجراء اختبار حساسية خلف الأذن لمدة 24 ساعة قبل الاستخدام الأول لمن لديهم تحسس معروف من نباتات الفصيلة النجمية (كالبابونج).',
      'لا يغني عن الاستشارة الطبية الجلدية في حالات الوردية المتقدمة أو الالتهابات المزمنة.',
      'للاستخدام الخارجي فقط مع تجنب ملامسة داخل العين.',
    ],
    contraindications: [
      'يُتجنب في حال وجود حساسية مؤكدة تجاه البابونج.',
    ],
    pregnancySafe: true,
    pregnancyNote: 'آمن تماماً للاستخدام أثناء الحمل والرضاعة.',
    sunSensitivity: false,
    storage: 'يُحفظ في مكان بارد ومظلم؛ يمكن تبريده قليلاً لتعزيز الإحساس المهدئ.',
  },
  {
    id: 'nd-403',
    code: 'ND-403',
    name: 'عناية ليلية لتجديد الملمس بحمض الأزيليك 10% والنياسيناميد',
    lineName: 'خط العناية اليومية المركّزة',
    category: 'treatment',
    categoryLabel: 'العناية المركّزة',
    volume: '30 مل',
    phLevel: '4.9',
    paoMonths: 6,
    texture: 'مستحلب حريري خفيف سريع الجفاف',
    summary:
      'ينعم ملمس البشرة، يقلل آثار الشوائب والمسام الواضحة، ويمنح توازناً ملحوظاً دون قسوة المقشرات القوية.',
    image: IMG_TREATMENT,
    imageAlt: 'عبوة عناية ليلية بحمض الأزيليك والنياسيناميد بتصميم زجاجي داكن',
    skinTypes: ['oily', 'combination', 'normal'],
    primaryNeeds: ['oil_control', 'radiance'],
    activeIngredients: [
      {
        name: 'حمض الأزيليك النقي',
        concentration: '10.0%',
        role: 'ينقّي المسام ويخفف مظهر البقع المتبقية بعد الحبوب.',
      },
      {
        name: 'نياسيناميد',
        concentration: '3.0%',
        role: 'يوازن الدهون ويحافظ على راحة الحاجز الليلي.',
      },
      {
        name: 'بانثينول',
        concentration: '1.5%',
        role: 'يقلل فرص الجفاف أو التنميل الخفيف.',
      },
    ],
    routineStep: 2,
    stepTitle: 'العناية الليلية المجدّدة',
    timing: 'pm',
    timingLabel: 'مساءً فقط',
    dosage: 'ضغطة واحدة (حجم حبة بازلاء) توزع بطبقة رقيقة',
    frequency: '3 مرات أسبوعياً في الأسبوعين الأولين، ثم مساءً يومياً حسب تحمّل البشرة',
    usageSteps: [
      'يُوضع مساءً فقط على بشرة نظيفة وجافة تماماً بعد الغسول بـ 5 دقائق.',
      'وزّع طبقة رقيقة جداً مع تجنب محيط العين وزوايا الأنف والشفاه.',
      'بعد 10 دقائق، طبّق مرطباً مناسباً لتقليل الجفاف الليلي.',
      'في الصباح التالي، اغسل الوجه والتزم بواقي شمس SPF 50+.',
    ],
    warnings: [
      'يُمنع دمجه في نفس الليلة مع أحماض التقشير القوية (AHA/BHA) أو الرتينول لتجنب تهيّج الحاجز الجلدي.',
      'قد يظهر إحساس خفيف بالحكة أو الدفء خلال الدقائق الأولى في أول أسبوع؛ هذا متوقع ويخف تدريجياً.',
      'يُشترط استخدام واقي شمس نهاري طوال فترة استعمال هذا المستحضر.',
    ],
    contraindications: [
      'يُوقف فوراً في حال حدوث تقشّر حاد أو التهاب مؤلم، ويُرجع لروتين تهدئة بسيط.',
    ],
    pregnancySafe: true,
    pregnancyNote:
      'يُعد حمض الأزيليك من البدائل المفضّلة طبياً أثناء الحمل مقارنة بالرتينويدات، ومع ذلك يُنصح بمراجعة طبيبتك.',
    sunSensitivity: true,
    storage: 'يُحفظ في درجة حرارة أقل من 25°م وبعيداً عن الرطوبة المباشرة.',
  },
];

export function getSkinTypeLabel(id: SkinTypeId): string {
  return SKIN_TYPES.find((s) => s.id === id)?.label ?? id;
}

export function getNeedLabel(id: SkinNeedId): string {
  return SKIN_NEEDS.find((n) => n.id === id)?.label ?? id;
}

export function buildRecommendedRoutine(
  skinType: SkinTypeId,
  selectedNeeds: SkinNeedId[],
  context: SafetyContext
): {
  steps: RecommendedStep[];
  advisories: SafetyAdvisory[];
} {
  const needs = selectedNeeds.length > 0 ? selectedNeeds : (['daily_care'] as SkinNeedId[]);
  const steps: RecommendedStep[] = [];
  const advisories: SafetyAdvisory[] = [];

  const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

  // Step 1: Cleanser selection
  const wantsOilControl =
    (skinType === 'oily' || skinType === 'combination') &&
    (needs.includes('oil_control') || skinType === 'oily') &&
    !context.pregnantOrNursing &&
    !context.usingExfoliants &&
    !needs.includes('soothing');

  if (wantsOilControl) {
    steps.push({
      product: byId('nd-102'),
      reason: `مناسب لطبيعة ال${getSkinTypeLabel(skinType)} لتنظيم الدهون وتنقية المسام بلطف دون تجفيف قاسٍ.`,
    });
  } else {
    const gentleReason = context.pregnantOrNursing
      ? 'تم اختيار الغسول المهدئ الخالي من أحماض الساليسيليك ليكون آمناً تماماً خلال فترة الحمل أو الرضاعة.'
      : context.usingExfoliants
      ? 'تم اختيار الغسول المهدئ بالبانثينول لحماية الحاجز الجلدي بالتزامن مع استخدامك لمقشرات حالياً.'
      : `تنظيف متوازن بدرجة حموضة 5.5 يحترم طبيعة ال${getSkinTypeLabel(skinType)} ويحافظ على رطوبتها.`;

    steps.push({
      product: byId('nd-101'),
      reason: gentleReason,
    });
  }

  // Step 2: Targeted Serum / Treatment
  const addedStep2 = new Set<string>();

  if (needs.includes('soothing') || skinType === 'sensitive') {
    const p = byId('nd-402');
    addedStep2.add(p.id);
    steps.push({
      product: p,
      reason: 'يهدئ التهيّج والاحمرار السريع ويدعم توازن البشرة المتفاعلة بتركيبة خالية من العطور.',
    });
  }

  if (needs.includes('radiance') && !addedStep2.has('nd-401')) {
    const p = byId('nd-401');
    addedStep2.add(p.id);
    steps.push({
      product: p,
      reason: 'يعزز توحيد اللون والإشراقة الصباحية بمشتق فيتامين C المستقر ومضادات الأكسدة.',
      adaptedNote:
        skinType === 'sensitive' || context.usingExfoliants
          ? 'ابدأ باستخدامه 3 صباحات أسبوعياً فقط لمراقبة تحمّل البشرة.'
          : undefined,
    });
  }

  if (
    needs.includes('oil_control') &&
    (skinType === 'oily' || skinType === 'combination') &&
    !context.usingExfoliants &&
    !addedStep2.has('nd-403')
  ) {
    const p = byId('nd-403');
    addedStep2.add(p.id);
    steps.push({
      product: p,
      reason: 'يعمل مساءً بحمض الأزيليك 10% لتصفية المسام وتحسين تجانس الملمس بفعالية متدرجة.',
      adaptedNote: context.pregnantOrNursing
        ? 'خيار لطيف مقارنة بالرتينويدات؛ يُنصح بمراجعة الطبيبة قبل البدء.'
        : undefined,
    });
  }

  if (
    (needs.includes('hydration') || addedStep2.size === 0) &&
    !addedStep2.has('nd-201')
  ) {
    const p = byId('nd-201');
    addedStep2.add(p.id);
    steps.push({
      product: p,
      reason: 'يرفع مخزون الماء في طبقات البشرة بثلاثة أوزان من الهيالورونيك ويلائم جميع أنواع البشرة.',
    });
  }

  // Step 3: Moisturizer (Barrier lock)
  const useRichCream =
    skinType === 'dry' ||
    skinType === 'sensitive' ||
    (skinType === 'normal' && (needs.includes('hydration') || needs.includes('soothing')));

  if (useRichCream) {
    steps.push({
      product: byId('nd-202'),
      reason: `يقفل الترطيب ويعوض دهون السيراميد الأساسية لدعم حاجز ال${getSkinTypeLabel(skinType)}.`,
    });
  } else {
    steps.push({
      product: byId('nd-203'),
      reason: `يرطب ال${getSkinTypeLabel(skinType)} بقوام جل-كريم خفيف يوازن اللمعان دون إثقال المسام.`,
    });
  }

  // Step 4: Sun Protection (Always included for complete clinical guidance, highlighted strongly when sun_protection or highSunExposure)
  const useMineralSunscreen =
    skinType === 'sensitive' ||
    skinType === 'dry' ||
    context.pregnantOrNursing ||
    needs.includes('soothing');

  if (useMineralSunscreen) {
    steps.push({
      product: byId('nd-302'),
      reason: context.pregnantOrNursing
        ? 'حماية فيزيائية معدنية 100% بأكسيد الزنك غير النانوي، مثالية خلال الحمل والرضاعة وللبشرة الحساسة.'
        : 'حماية معدنية فورية خالية من الفلاتر المهيجة لتفادي الاحمرار والحفاظ على هدوء البشرة.',
      adaptedNote: context.highSunExposure
        ? 'مع التعرض المباشر للشمس يومياً، احرص على تجديده كل ساعتين بدقة.'
        : undefined,
    });
  } else {
    steps.push({
      product: byId('nd-301'),
      reason: 'حماية عالية SPF 50+ PA++++ بقوام سائل خفيف غير مرئي لا يترك لمعاناً أو طبقة بيضاء.',
      adaptedNote: context.highSunExposure
        ? 'جدّد التطبيق كل ساعتين أثناء التواجد في الخارج أو بعد التعرق.'
        : undefined,
    });
  }

  // Dynamic Safety Advisories
  if (context.pregnantOrNursing) {
    advisories.push({
      id: 'pregnancy',
      severity: 'important',
      title: 'تعديل السلامة للحمل والرضاعة',
      detail:
        'استبعد المرشد تلقائياً المستحضرات المحتوية على حمض الساليسيليك (ND-102) ورشّح الواقي المعدني (ND-302) كخيار أول. يُرجى دائماً عرض قائمة المكونات على طبيبتك المتابعة.',
    });
  }

  if (context.usingExfoliants) {
    advisories.push({
      id: 'exfoliants',
      severity: 'caution',
      title: 'تحذير التداخل مع المقشرات الحالية',
      detail:
        'لتفادي إضعاف الحاجز الجلدي أو التهيّج، تم استبعاد الغسول والمركزات المقشرة من الترشيح. افصل بين أي مقشر تستخدمه حالياً وسيروم فيتامين C (اجعل المقشر في ليالٍ منفصلة فقط).',
    });
  }

  if (
    context.highSunExposure ||
    steps.some((s) => s.product.sunSensitivity) ||
    needs.includes('sun_protection')
  ) {
    advisories.push({
      id: 'sun-protocol',
      severity: 'important',
      title: 'بروتوكول الوقاية الشمسية الإلزامي',
      detail:
        'استخدم كمية إصبعين كاملين من واقي الشمس صباحاً قبل الخروج بـ 15 دقيقة، وجدّد الطبقة كل ساعتين خاصة عند استخدام مستحضرات الإشراقة أو عند التعرض المباشر للشمس.',
    });
  }

  advisories.push({
    id: 'patch-test',
    severity: 'info',
    title: 'قاعدة الإدخال التدريجي واختبار الحساسية',
    detail:
      'عند بدء روتين جديد من المصنع، أدخل مستحضراً واحداً كل 3–4 أيام واختبر كمية صغيرة خلف الأذن أو على المعصم لمدة 24 ساعة للتأكد من الملاءمة التامة لبشرتك.',
  });

  return { steps, advisories };
}
