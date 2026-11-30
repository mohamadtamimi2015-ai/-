import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  FileText,
  Info,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  CATEGORY_FILTERS,
  HERO_IMAGE,
  PRODUCTS,
  Product,
  ProductCategory,
  SKIN_NEEDS,
  SKIN_TYPES,
  SafetyContext,
  SkinNeedId,
  SkinTypeId,
  buildRecommendedRoutine,
  getNeedLabel,
  getSkinTypeLabel,
} from './data/products';
import { ResilientImage } from './components/ResilientImage';
import { ProductDetailDrawer } from './components/ProductDetailDrawer';
import { RoutinePrintModal } from './components/RoutinePrintModal';

type RoutineTimeFilter = 'all' | 'am' | 'pm';

export default function App() {
  // Advisor state
  const [skinType, setSkinType] = useState<SkinTypeId>('combination');
  const [selectedNeeds, setSelectedNeeds] = useState<SkinNeedId[]>([
    'hydration',
    'sun_protection',
  ]);
  const [safetyContext, setSafetyContext] = useState<SafetyContext>({
    pregnantOrNursing: false,
    highSunExposure: false,
    usingExfoliants: false,
  });
  const [timeFilter, setTimeFilter] = useState<RoutineTimeFilter>('all');
  const [expandedStepId, setExpandedStepId] = useState<string | null>(null);

  // Catalog filter state
  const [catalogCategory, setCatalogCategory] = useState<
    'all' | ProductCategory
  >('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Saved personal routine & overlays
  const [savedProductIds, setSavedProductIds] = useState<string[]>([]);
  const [activeDrawerProduct, setActiveDrawerProduct] =
    useState<Product | null>(null);
  const [isRoutineModalOpen, setIsRoutineModalOpen] = useState(false);

  const { steps: recommendedSteps, advisories } = useMemo(
    () => buildRecommendedRoutine(skinType, selectedNeeds, safetyContext),
    [skinType, selectedNeeds, safetyContext]
  );

  const visibleSteps = useMemo(() => {
    if (timeFilter === 'all') return recommendedSteps;
    return recommendedSteps.filter(
      (s) => s.product.timing === 'both' || s.product.timing === timeFilter
    );
  }, [recommendedSteps, timeFilter]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat =
        catalogCategory === 'all' || product.category === catalogCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const inName = product.name.toLowerCase().includes(q);
      const inCode = product.code.toLowerCase().includes(q);
      const inLine = product.lineName.toLowerCase().includes(q);
      const inSummary = product.summary.toLowerCase().includes(q);
      const inActives = product.activeIngredients.some((a) =>
        a.name.toLowerCase().includes(q)
      );
      return inName || inCode || inLine || inSummary || inActives;
    });
  }, [catalogCategory, searchQuery]);

  const toggleNeed = (needId: SkinNeedId) => {
    setSelectedNeeds((prev) => {
      if (prev.includes(needId)) {
        // Keep at least 1 selected need so the routine always stays meaningful
        if (prev.length === 1) return prev;
        return prev.filter((id) => id !== needId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), needId];
      }
      return [...prev, needId];
    });
  };

  const toggleSafetyFlag = (key: keyof SafetyContext) => {
    setSafetyContext((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleResetAdvisor = () => {
    setSkinType('combination');
    setSelectedNeeds(['hydration', 'sun_protection']);
    setSafetyContext({
      pregnantOrNursing: false,
      highSunExposure: false,
      usingExfoliants: false,
    });
    setTimeFilter('all');
    setExpandedStepId(null);
  };

  const toggleSaveProduct = (productId: string) => {
    setSavedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const routineModalProducts = useMemo(() => {
    if (savedProductIds.length > 0) {
      return PRODUCTS.filter((p) => savedProductIds.includes(p.id));
    }
    return recommendedSteps.map((s) => s.product);
  }, [savedProductIds, recommendedSteps]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8F7] text-[#171C1A] flex flex-col">
      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-[#F7F8F7]/95 backdrop-blur-sm border-b border-[#DDE2DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="font-editorial text-2xl font-bold text-[#171C1A] tracking-tight whitespace-nowrap shrink-0"
          >
            مختبرات نَدى
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525E59]"
          >
            <a
              href="#advisor"
              className="hover:text-[#171C1A] hover:underline underline-offset-8 decoration-[#1B4D3E]/50 transition-colors whitespace-nowrap shrink-0"
            >
              مرشد البشرة
            </a>
            <a
              href="#catalog"
              className="hover:text-[#171C1A] hover:underline underline-offset-8 decoration-[#1B4D3E]/50 transition-colors whitespace-nowrap shrink-0"
            >
              خط الإنتاج
            </a>
            <a
              href="#safety"
              className="hover:text-[#171C1A] hover:underline underline-offset-8 decoration-[#1B4D3E]/50 transition-colors whitespace-nowrap shrink-0"
            >
              دليل السلامة
            </a>
            <a
              href="#standards"
              className="hover:text-[#171C1A] hover:underline underline-offset-8 decoration-[#1B4D3E]/50 transition-colors whitespace-nowrap shrink-0"
            >
              معايير المصنع
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('advisor')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#1B4D3E] rounded-lg hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0"
            >
              ابدأ التشخيص
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section — Balanced 2-Column Split + Full-Width Credential Strip */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-6">
              <div className="space-y-5">
                <p className="text-xs font-medium text-[#525E59]">
                  دليل التركيبات المخبري · خط إنتاج العناية الطبية المباشرة
                </p>

                <h1 className="font-editorial text-[clamp(2.25rem,4vw,3.5rem)] font-bold text-[#171C1A] leading-[1.2] [text-wrap:balance]">
                  مرشدك الدقيق لروتين البشرة من خط إنتاج المصنع
                </h1>

                <p className="text-base text-[#3F4A45] leading-relaxed max-w-xl">
                  اختر نوع بشرتك واحتياجك اليومي — من الترطيب العميق والحماية من
                  الشمس إلى التهدئة وتنظيم الدهون — ليقترح عليك المرشد التركيبات
                  الأنسب من خط إنتاجنا، مرتّبة حسب خطوات التطبيق مع الجرعة الدقيقة
                  والتحذيرات الطبية اللازمة.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('advisor')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1B4D3E] rounded-lg hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>اكتشف روتينك المناسب</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <a
                  href="#catalog"
                  className="text-sm font-medium text-[#171C1A] underline underline-offset-8 decoration-[#1B4D3E]/40 hover:decoration-[#1B4D3E] transition-colors whitespace-nowrap shrink-0"
                >
                  تصفح خط الإنتاج الكامل
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-xl overflow-hidden border border-[#DDE2DF] bg-[#EEF1EF]">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="مجموعة مستحضرات العناية بالبشرة من خط إنتاج مختبرات ندى على قاعدة حجرية فاتحة"
                  fallbackTitle="خط إنتاج مختبرات نَدى"
                  fallbackSubtitle="تركيبات طبية متوازنة للعناية اليومية بالبشرة"
                  aspectClassName="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[280px]"
                  className="lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Factory Specification Strip */}
          <div className="mt-10 pt-8 border-t border-[#DDE2DF] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <p className="text-xl font-semibold text-[#171C1A] tabular-nums">
                09 مستحضرات
              </p>
              <p className="text-xs text-[#525E59]">
                تغطي التنظيف، الترطيب، الحماية الشمسية والعناية المركّزة
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xl font-semibold text-[#171C1A] tabular-nums">
                ISO 22716
              </p>
              <p className="text-xs text-[#525E59]">
                تصنيع وفق معايير الجودة والسلامة الدوائية لمستحضرات التجميل
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xl font-semibold text-[#171C1A] tabular-nums">
                pH 4.2 – 6.5
              </p>
              <p className="text-xs text-[#525E59]">
                درجة حموضة مدروسة تحترم توازن الحاجز الطبيعي للبشرة
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xl font-semibold text-[#171C1A] tabular-nums">
                0% عطور مهيجة
              </p>
              <p className="text-xs text-[#525E59]">
                تركيبات شفافة النسب مع تحذيرات واضحة لكل مادة فعالة
              </p>
            </div>
          </div>
        </section>

        {/* Section 01: Interactive Skincare Product Advisor */}
        <section
          id="advisor"
          className="scroll-mt-20 border-t border-[#DDE2DF] bg-[#FFFFFF]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs text-[#525E59]">
                  توصية فورية مبنية على تركيبات المصنع
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#171C1A] [text-wrap:balance]">
                  01. مرشد اختيار المستحضرات المناسب لبشرتك
                </h2>
                <p className="text-sm text-[#525E59] leading-relaxed">
                  حدّد نوع البشرة ثم اختر احتياجاً واحداً حتى 3 احتياجات؛ يتحدّث
                  الروتين المرشّح وتنبيهات السلامة تلقائياً مع كل اختيار.
                </p>
              </div>

              <button
                type="button"
                onClick={handleResetAdvisor}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#525E59] hover:text-[#171C1A] border border-[#DDE2DF] rounded-lg hover:bg-[#F7F8F7] transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة ضبط الاختيارات</span>
              </button>
            </div>

            {/* Selector Controls Grid */}
            <div className="space-y-10">
              {/* Step 1: Skin Type */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#171C1A]">
                    أولاً: اختر نوع بشرتك
                  </h3>
                  <span className="text-xs text-[#525E59]">
                    اختيار واحد · المحدد: {getSkinTypeLabel(skinType)}
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-label="نوع البشرة"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
                >
                  {SKIN_TYPES.map((option) => {
                    const isSelected = skinType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSkinType(option.id)}
                        className={`text-right p-4 rounded-xl border transition-all duration-150 flex flex-col justify-between gap-2 min-h-[104px] ${
                          isSelected
                            ? 'border-[#1B4D3E] bg-[#1B4D3E]/[0.05] text-[#171C1A]'
                            : 'border-[#DDE2DF] bg-[#F7F8F7]/60 text-[#171C1A] hover:border-[#1B4D3E]/40 hover:bg-[#F7F8F7]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="text-sm font-semibold">
                            {option.label}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'border-[#1B4D3E] bg-[#1B4D3E] text-white'
                                : 'border-[#B9C2BD]'
                            }`}
                          >
                            {isSelected && <Check className="w-2.5 h-2.5" />}
                          </span>
                        </div>
                        <p className="text-xs text-[#525E59] leading-relaxed">
                          {option.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Primary Care Needs */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#171C1A]">
                    ثانياً: اختر الاحتياج الأساسي للبشرة
                  </h3>
                  <span className="text-xs text-[#525E59] tabular-nums">
                    يمكنك اختيار حتى 3 احتياجات ({selectedNeeds.length}/3)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {SKIN_NEEDS.map((need) => {
                    const isActive = selectedNeeds.includes(need.id);
                    return (
                      <button
                        key={need.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => toggleNeed(need.id)}
                        className={`text-right p-4 rounded-xl border transition-all duration-150 flex items-start justify-between gap-3 ${
                          isActive
                            ? 'border-[#1B4D3E] bg-[#1B4D3E]/[0.05]'
                            : 'border-[#DDE2DF] bg-[#FFFFFF] hover:border-[#1B4D3E]/40 hover:bg-[#F7F8F7]'
                        }`}
                      >
                        <div className="space-y-1">
                          <span className="block text-sm font-semibold text-[#171C1A]">
                            {need.label}
                          </span>
                          <span className="block text-xs text-[#525E59] leading-relaxed">
                            {need.description}
                          </span>
                        </div>
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'border-[#1B4D3E] bg-[#1B4D3E] text-white'
                              : 'border-[#B9C2BD] bg-white'
                          }`}
                        >
                          {isActive && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Special Clinical Safety Context */}
              <div className="pt-2 border-t border-[#DDE2DF] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-semibold text-[#171C1A]">
                    ثالثاً: اعتبارات السلامة الإضافية (اختياري)
                  </h3>
                  <p className="text-xs text-[#525E59]">
                    تُكيّف هذه الخيارات المستحضرات المرشّحة وتُظهر تحذيرات
                    التداخل المناسبة لحالتك.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {(
                    [
                      {
                        key: 'pregnantOrNursing',
                        label: 'فترة الحمل أو الرضاعة',
                      },
                      {
                        key: 'highSunExposure',
                        label: 'تعرض مباشر للشمس يومياً',
                      },
                      {
                        key: 'usingExfoliants',
                        label: 'أستخدم أحماض تقشير حالياً',
                      },
                    ] as const
                  ).map((item) => {
                    const checked = safetyContext[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleSafetyFlag(item.key)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                          checked
                            ? 'border-[#9A5B13] bg-[#FEF7EC] text-[#7A440B]'
                            : 'border-[#DDE2DF] bg-[#F7F8F7] text-[#3F4A45] hover:border-[#1B4D3E]/40'
                        }`}
                      >
                        <span
                          className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                            checked
                              ? 'border-[#9A5B13] bg-[#9A5B13] text-white'
                              : 'border-[#9AA6A0] bg-white'
                          }`}
                        >
                          {checked && <Check className="w-2.5 h-2.5" />}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Recommended Routine Result Area */}
            <div className="pt-8 border-t border-[#DDE2DF] space-y-8">
              {/* Result Toolbar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#171C1A]">
                    الروتين المرشّح من خط إنتاج المصنع
                  </h3>
                  <p className="text-xs text-[#525E59] tabular-nums">
                    {getSkinTypeLabel(skinType)} ·{' '}
                    {selectedNeeds.map(getNeedLabel).join(' / ')} ·{' '}
                    {recommendedSteps.length} خطوات متكاملة
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* AM/PM Filter Segmented Control */}
                  <div
                    role="tablist"
                    aria-label="تصفية وقت الاستخدام"
                    className="inline-flex items-center p-1 bg-[#EEF1EF] rounded-lg"
                  >
                    {(
                      [
                        { id: 'all', label: 'الروتين الكامل' },
                        { id: 'am', label: 'صباحاً' },
                        { id: 'pm', label: 'مساءً' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={timeFilter === tab.id}
                        onClick={() => setTimeFilter(tab.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          timeFilter === tab.id
                            ? 'bg-white text-[#171C1A] shadow-xs'
                            : 'text-[#525E59] hover:text-[#171C1A]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Print / View Routine Schedule Button */}
                  <button
                    type="button"
                    onClick={() => setIsRoutineModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#1B4D3E] text-white rounded-lg hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>
                      {savedProductIds.length > 0
                        ? `جدول روتيني المحفوظ (${savedProductIds.length})`
                        : 'عرض وطباعة جدول الروتين'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Recommended Product Steps List */}
              <div className="space-y-5">
                {visibleSteps.map((step, index) => {
                  const { product } = step;
                  const isExpanded = expandedStepId === product.id;
                  const isSaved = savedProductIds.includes(product.id);

                  return (
                    <article
                      key={product.id}
                      className="rounded-xl border border-[#DDE2DF] bg-[#F7F8F7]/65 overflow-hidden transition-colors hover:border-[#BFC9C4]"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Image Column */}
                        <div className="lg:col-span-4 xl:col-span-3 bg-[#EEF1EF]">
                          <ResilientImage
                            src={product.image}
                            alt={product.imageAlt}
                            fallbackTitle={product.name}
                            fallbackSubtitle={product.code}
                            aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
                            className="lg:h-full"
                          />
                        </div>

                        {/* Content Column */}
                        <div className="lg:col-span-8 xl:col-span-9 p-5 sm:p-6 flex flex-col justify-between gap-5">
                          <div className="space-y-3">
                            {/* Quiet unboxed metadata line */}
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525E59] tabular-nums">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="font-semibold text-[#1B4D3E]">
                                  الخطوة 0{index + 1} · {product.stepTitle}
                                </span>
                                <span aria-hidden="true">/</span>
                                <span>{product.timingLabel}</span>
                                <span aria-hidden="true">·</span>
                                <span>{product.code}</span>
                                <span aria-hidden="true">·</span>
                                <span>{product.volume}</span>
                              </div>
                              <span>pH {product.phLevel}</span>
                            </div>

                            {/* Title & Key Actives */}
                            <div>
                              <h4 className="font-editorial text-2xl font-bold text-[#171C1A] leading-snug">
                                {product.name}
                              </h4>
                              <p className="text-xs text-[#525E59] mt-1">
                                {product.activeIngredients
                                  .map((a) => `${a.name} (${a.concentration})`)
                                  .join(' · ')}
                              </p>
                            </div>

                            {/* Personalized Match Reason */}
                            <p className="text-sm text-[#2B3330] leading-relaxed">
                              <span className="font-semibold text-[#171C1A]">
                                سبب الترشيح:{' '}
                              </span>
                              {step.reason}
                              {step.adaptedNote && (
                                <span className="block mt-1 text-xs font-medium text-[#8A4F0E]">
                                  ملاحظة مخصّصة لحالتك: {step.adaptedNote}
                                </span>
                              )}
                            </p>

                            {/* Quick Usage & Warning Inline Summary */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#DDE2DF]">
                              <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#171C1A]">
                                  <Droplets className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0" />
                                  <span>طريقة الاستخدام المختصرة</span>
                                </div>
                                <p className="text-xs text-[#3F4A45] leading-relaxed">
                                  <strong>الجرعة:</strong> {product.dosage}.{' '}
                                  {product.usageSteps[0]}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8A4F0E]">
                                  <AlertTriangle className="w-3.5 h-3.5 text-[#9A5B13] shrink-0" />
                                  <span>أبرز تحذير للاستخدام</span>
                                </div>
                                <p className="text-xs text-[#5A3A10] leading-relaxed">
                                  {product.warnings[0]}
                                </p>
                              </div>
                            </div>

                            {/* Expandable Full Protocol Inline */}
                            {isExpanded && (
                              <div className="mt-3 pt-4 border-t border-[#DDE2DF] grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#FFFFFF] rounded-lg p-4 border">
                                <div className="space-y-2.5">
                                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E]">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>
                                      خطوات التطبيق الكاملة ({product.frequency})
                                    </span>
                                  </div>
                                  <ol className="space-y-1.5 text-xs text-[#2B3330] leading-relaxed">
                                    {product.usageSteps.map((u, i) => (
                                      <li key={i} className="flex gap-2">
                                        <span className="font-semibold text-[#1B4D3E] tabular-nums">
                                          0{i + 1}.
                                        </span>
                                        <span>{u}</span>
                                      </li>
                                    ))}
                                  </ol>
                                </div>

                                <div className="space-y-2.5">
                                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8A4F0E]">
                                    <ShieldAlert className="w-3.5 h-3.5" />
                                    <span>التحذيرات والتخزين</span>
                                  </div>
                                  <ul className="space-y-1.5 text-xs text-[#4A2F0A] leading-relaxed">
                                    {product.warnings.map((w, i) => (
                                      <li key={i}>• {w}</li>
                                    ))}
                                    <li className="text-[#525E59] pt-1">
                                      <strong>التخزين:</strong> {product.storage}
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Card Action Bar */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                            <div className="flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setActiveDrawerProduct(product)}
                                className="px-4 py-2 text-xs font-medium text-white bg-[#1B4D3E] rounded-lg hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0"
                              >
                                بطاقة الاستخدام والتحذيرات الكاملة
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedStepId(
                                    isExpanded ? null : product.id
                                  )
                                }
                                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#3F4A45] hover:text-[#171C1A] border border-[#DDE2DF] bg-[#FFFFFF] rounded-lg hover:bg-[#EEF1EF] transition-colors whitespace-nowrap shrink-0"
                              >
                                <span>
                                  {isExpanded
                                    ? 'إخفاء الخطوات'
                                    : 'قراءة الخطوات هنا'}
                                </span>
                                {isExpanded ? (
                                  <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleSaveProduct(product.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                                isSaved
                                  ? 'text-[#1B4D3E] bg-[#1B4D3E]/10'
                                  : 'text-[#525E59] hover:text-[#171C1A] hover:bg-[#EEF1EF]'
                              }`}
                            >
                              {isSaved ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>محفوظ في جدولي</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>حفظ في جدولي</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Dynamic Safety & Compatibility Advisories */}
              <div className="rounded-xl border border-[#EBD5B3] bg-[#FEF7EC] p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#9A5B13] shrink-0" />
                  <h4 className="font-editorial text-xl font-bold text-[#171C1A]">
                    تنبيهات السلامة والتوافق الخاصة بهذا الروتين
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {advisories.map((adv) => (
                    <div
                      key={adv.id}
                      className="rounded-lg bg-[#FFFFFF]/85 border border-[#EBD5B3]/80 p-4 space-y-1.5"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7A440B]">
                        {adv.severity === 'info' ? (
                          <Info className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0" />
                        ) : (
                          <ShieldAlert className="w-3.5 h-3.5 text-[#9A5B13] shrink-0" />
                        )}
                        <span>{adv.title}</span>
                      </div>
                      <p className="text-xs text-[#3F4A45] leading-relaxed">
                        {adv.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Full Factory Production Line Catalog */}
        <section
          id="catalog"
          className="scroll-mt-20 border-t border-[#DDE2DF] bg-[#F7F8F7]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs text-[#525E59]">
                  كتالوج المصنع الكامل ببيانات التركيز وطريقة الاستخدام
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#171C1A]">
                  02. خط إنتاج مختبرات نَدى
                </h2>
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-[#525E59] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث باسم المستحضر أو المادة الفعالة..."
                  aria-label="ابحث في خط الإنتاج"
                  className="w-full pr-10 pl-9 py-2.5 text-sm bg-[#FFFFFF] border border-[#DDE2DF] rounded-lg text-[#171C1A] placeholder:text-[#78857F] focus:border-[#1B4D3E]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="مسح البحث"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 text-[#525E59] hover:text-[#171C1A]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="تصنيفات خط الإنتاج"
              className="flex items-center gap-2 overflow-x-auto pb-1"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const active = catalogCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCatalogCategory(cat.id)}
                    className={`px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                        : 'bg-[#FFFFFF] text-[#525E59] border-[#DDE2DF] hover:text-[#171C1A] hover:border-[#1B4D3E]/40'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* 3-Column Uniform Product Grid */}
            {filteredCatalog.length === 0 ? (
              <div className="rounded-xl border border-[#DDE2DF] bg-[#FFFFFF] p-12 text-center space-y-4">
                <p className="text-base font-medium text-[#171C1A]">
                  لم يتم العثور على مستحضرات مطابقة للبحث «{searchQuery}»
                </p>
                <p className="text-xs text-[#525E59]">
                  جرّب البحث باسم مادة فعالة مثل: هيالورونيك، سيراميد، زنك،
                  نياسيناميد، أو فيتامين C.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCatalogCategory('all');
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#1B4D3E] text-white rounded-lg hover:bg-[#143B2F] transition-colors"
                >
                  إظهار جميع مستحضرات المصنع
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredCatalog.map((product) => {
                  const isSaved = savedProductIds.includes(product.id);
                  return (
                    <article
                      key={product.id}
                      className="group rounded-xl border border-[#DDE2DF] bg-[#FFFFFF] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveDrawerProduct(product)}
                        className="block w-full text-right focus-visible:outline-none"
                      >
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackTitle={product.name}
                          fallbackSubtitle={product.code}
                          aspectClassName="aspect-[4/3]"
                        />
                      </button>

                      <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                        <div className="space-y-2.5">
                          {/* Clean Unboxed Metadata */}
                          <div className="flex items-center justify-between gap-2 text-xs text-[#525E59] tabular-nums">
                            <span className="truncate">
                              {product.code} · {product.categoryLabel}
                            </span>
                            <span className="whitespace-nowrap shrink-0">
                              {product.volume} · pH {product.phLevel}
                            </span>
                          </div>

                          <h3 className="text-base font-semibold text-[#171C1A] leading-snug">
                            <button
                              type="button"
                              onClick={() => setActiveDrawerProduct(product)}
                              className="text-right hover:text-[#1B4D3E] transition-colors"
                            >
                              {product.name}
                            </button>
                          </h3>

                          <p className="text-xs text-[#525E59] leading-relaxed line-clamp-2">
                            {product.summary}
                          </p>

                          <p className="text-xs text-[#3F4A45] pt-1">
                            <span className="text-[#525E59]">ملائم لـ: </span>
                            {product.skinTypes
                              .slice(0, 3)
                              .map(getSkinTypeLabel)
                              .join(' · ')}
                            {product.skinTypes.length > 3 ? ' وغيرها' : ''}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#EEF1EF] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveDrawerProduct(product)}
                            className="text-xs font-semibold text-[#1B4D3E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                          >
                            طريقة الاستخدام والتحذيرات
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleSaveProduct(product.id)}
                            className={`text-xs font-medium px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                              isSaved
                                ? 'bg-[#1B4D3E]/10 text-[#1B4D3E]'
                                : 'text-[#525E59] hover:text-[#171C1A] hover:bg-[#F7F8F7]'
                            }`}
                          >
                            {isSaved ? 'محفوظ ✓' : '+ أضف لجدولي'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Section 03: Dermatological Usage & Factory Safety Reference */}
        <section
          id="safety"
          className="scroll-mt-20 border-t border-[#DDE2DF] bg-[#FFFFFF]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs text-[#525E59]">
                إرشادات قسم الجودة واليقظة الدوائية بالمصنع
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#171C1A]">
                03. القواعد الأساسية للاستخدام الآمن والتحذيرات العامة
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pt-2">
              <div className="border-t border-[#DDE2DF] pt-5 space-y-2">
                <h3 className="text-base font-semibold text-[#171C1A]">
                  01. اختبار الحساسية المبدئي (Patch Test)
                </h3>
                <p className="text-sm text-[#3F4A45] leading-relaxed">
                  قبل اعتماد أي مستحضر جديد على كامل الوجه، طبّق كمية صغيرة خلف
                  الأذن أو على الجزء الداخلي من الساعد وانتظر 24 ساعة. في حال
                  ظهور احمرار حاد أو حكة متصاعدة، امتنع عن الاستخدام واستشر
                  مختصاً.
                </p>
              </div>

              <div className="border-t border-[#DDE2DF] pt-5 space-y-2">
                <h3 className="text-base font-semibold text-[#171C1A]">
                  02. ترتيب التطبيق الصحيح حسب القوام
                </h3>
                <p className="text-sm text-[#3F4A45] leading-relaxed">
                  لأعلى امتصاص وفاعلية، ابدأ دائماً بالغسول، ثم السيرومات المائية
                  الخفيفة (كالهيالورونيك أو فيتامين C)، يليها الكريم أو المستحلب
                  المرطب لقفل الرطوبة، وتُختتم الفترة الصباحية دائماً بواقي الشمس
                  بمقدار إصبعين كاملين.
                </p>
              </div>

              <div className="border-t border-[#DDE2DF] pt-5 space-y-2">
                <h3 className="text-base font-semibold text-[#171C1A]">
                  03. تجنّب تعارض المواد الفعالة
                </h3>
                <p className="text-sm text-[#3F4A45] leading-relaxed">
                  لا تجمع بين أحماض التقشير القوية والرتينويدات أو تركيزات
                  فيتامين C المرتفعة في الجلسة نفسها. عند الرغبة في استخدام
                  مستحضرين فعّالين، خصص مضادات الأكسدة للصباح والمجددات الليلية
                  للمساء بالتناوب.
                </p>
              </div>

              <div className="border-t border-[#DDE2DF] pt-5 space-y-2">
                <h3 className="text-base font-semibold text-[#171C1A]">
                  04. ظروف التخزين وفترة الصلاحية بعد الفتح (PAO)
                </h3>
                <p className="text-sm text-[#3F4A45] leading-relaxed">
                  تؤثر الحرارة العالية وأشعة الشمس المباشرة على استقرار فلاتر
                  الوقاية الشمسية وفيتامين C. احفظ العبوات في درجة حرارة أقل من
                  25°م وأغلقها بإحكام، والتزم بمدة الصلاحية بعد الفتح المدوّنة
                  على كل عبوة (من 3 إلى 12 شهراً).
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer
        id="standards"
        className="border-t border-[#DDE2DF] bg-[#F7F8F7] text-[#525E59]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
            <div className="space-y-2 max-w-md">
              <p className="font-editorial text-2xl font-bold text-[#171C1A]">
                مختبرات نَدى
              </p>
              <p className="text-xs leading-relaxed">
                مصنع متخصص في تطوير وإنتاج مستحضرات العناية الطبية اليومية
                بالبشرة وفق مواصفات التصنيع الجيد ISO 22716 وشفافية التركيزات
                المخبرية.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
              <a href="#advisor" className="hover:text-[#171C1A] transition-colors">
                مرشد البشرة
              </a>
              <a href="#catalog" className="hover:text-[#171C1A] transition-colors">
                خط الإنتاج
              </a>
              <a href="#safety" className="hover:text-[#171C1A] transition-colors">
                دليل السلامة
              </a>
              <button
                type="button"
                onClick={() => setIsRoutineModalOpen(true)}
                className="hover:text-[#171C1A] transition-colors"
              >
                طباعة جدول الروتين
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-[#DDE2DF] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <p>
              تنويه طبي: هذا الدليل مخصص لتوجيه اختيار واستخدام مستحضرات خط
              الإنتاج ولا يغني عن استشارة طبيب الجلدية في الحالات المرضية.
            </p>
            <p className="tabular-nums whitespace-nowrap shrink-0">
              © 2026 مختبرات نَدى للعناية الجلدية
            </p>
          </div>
        </div>
      </footer>

      {/* Clinical Product Usage & Warnings Drawer */}
      <ProductDetailDrawer
        product={activeDrawerProduct}
        onClose={() => setActiveDrawerProduct(null)}
        isSaved={
          activeDrawerProduct
            ? savedProductIds.includes(activeDrawerProduct.id)
            : false
        }
        onToggleSave={toggleSaveProduct}
      />

      {/* Printable AM/PM Routine Modal */}
      <RoutinePrintModal
        open={isRoutineModalOpen}
        onClose={() => setIsRoutineModalOpen(false)}
        skinType={skinType}
        selectedNeeds={selectedNeeds}
        products={routineModalProducts}
        advisories={advisories}
      />
    </div>
  );
}
