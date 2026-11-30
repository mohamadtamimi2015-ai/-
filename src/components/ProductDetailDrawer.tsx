import { useEffect } from 'react';
import {
  X,
  AlertTriangle,
  Clock,
  Droplets,
  ShieldAlert,
  Thermometer,
  Check,
  Plus,
} from 'lucide-react';
import { Product, getSkinTypeLabel } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductDetailDrawerProps {
  product: Product | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (productId: string) => void;
}

export function ProductDetailDrawer({
  product,
  onClose,
  isSaved,
  onToggleSave,
}: ProductDetailDrawerProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#171C1A]/45 backdrop-blur-[2px] transition-opacity duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl h-full bg-[#FFFFFF] text-[#171C1A] border-r border-[#DDE2DF] overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#DDE2DF]">
          <div className="flex items-center gap-2 text-xs text-[#525E59] tabular-nums min-w-0">
            <span className="font-semibold text-[#1B4D3E] whitespace-nowrap">
              {product.code}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.lineName}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">بطاقة الاستخدام والسلامة</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البطاقة"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#525E59] hover:text-[#171C1A] hover:bg-[#EEF1EF] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 sm:p-8 space-y-8 flex-1">
          {/* Product Header & Image */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-5 rounded-xl overflow-hidden border border-[#DDE2DF]">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                fallbackSubtitle={product.code}
                aspectClassName="aspect-[4/3]"
              />
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#525E59] tabular-nums">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.volume}</span>
                <span aria-hidden="true">·</span>
                <span>درجة الحموضة pH {product.phLevel}</span>
                <span aria-hidden="true">·</span>
                <span>صالح {product.paoMonths} شهراً بعد الفتح</span>
              </div>

              <h2
                id="drawer-product-title"
                className="font-editorial text-2xl sm:text-3xl font-bold text-[#171C1A] leading-snug"
              >
                {product.name}
              </h2>

              <p className="text-sm text-[#3F4A45] leading-relaxed">
                {product.summary}
              </p>

              <div className="pt-2 text-xs text-[#525E59] space-y-1">
                <p>
                  <span className="font-semibold text-[#171C1A]">القوام: </span>
                  {product.texture}
                </p>
                <p>
                  <span className="font-semibold text-[#171C1A]">
                    مناسب لـ:{' '}
                  </span>
                  {product.skinTypes.map(getSkinTypeLabel).join(' · ')}
                </p>
              </div>
            </div>
          </div>

          <hr className="border-[#DDE2DF]" />

          {/* Usage Protocol Section */}
          <section className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-editorial text-2xl font-bold text-[#171C1A]">
                01. طريقة الاستخدام والجرعة الموصى بها
              </h3>
              <span className="text-xs font-medium text-[#1B4D3E] tabular-nums whitespace-nowrap">
                الخطوة {product.routineStep} من الروتين
              </span>
            </div>

            {/* Key Usage Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F7F8F7] border border-[#DDE2DF] rounded-xl p-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-[#525E59]">
                  <Clock className="w-3.5 h-3.5 text-[#1B4D3E]" />
                  <span>التوقيت</span>
                </div>
                <p className="text-sm font-semibold text-[#171C1A]">
                  {product.timingLabel}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-[#525E59]">
                  <Droplets className="w-3.5 h-3.5 text-[#1B4D3E]" />
                  <span>الكمية الدقيقة</span>
                </div>
                <p className="text-sm font-semibold text-[#171C1A]">
                  {product.dosage}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-[#525E59]">
                  <Clock className="w-3.5 h-3.5 text-[#1B4D3E]" />
                  <span>التكرار</span>
                </div>
                <p className="text-sm font-semibold text-[#171C1A]">
                  {product.frequency}
                </p>
              </div>
            </div>

            {/* Numbered Application Steps */}
            <ol className="space-y-3">
              {product.usageSteps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm text-[#2B3330] leading-relaxed"
                >
                  <span className="font-semibold text-[#1B4D3E] tabular-nums shrink-0 mt-0.5">
                    0{index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <hr className="border-[#DDE2DF]" />

          {/* Active Ingredients Breakdown */}
          <section className="space-y-4">
            <h3 className="font-editorial text-2xl font-bold text-[#171C1A]">
              02. المواد الفعالة والتركيز المخبري
            </h3>
            <div className="divide-y divide-[#DDE2DF] border border-[#DDE2DF] rounded-xl overflow-hidden bg-[#FFFFFF]">
              {product.activeIngredients.map((item) => (
                <div
                  key={item.name}
                  className="p-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#171C1A]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#525E59] mt-0.5">{item.role}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#1B4D3E] tabular-nums whitespace-nowrap shrink-0">
                    {item.concentration}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-[#DDE2DF]" />

          {/* Warnings & Safety Precautions */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#9A5B13] shrink-0" />
              <h3 className="font-editorial text-2xl font-bold text-[#171C1A]">
                03. التحذيرات والاحتياطات الطبية
              </h3>
            </div>

            <div className="rounded-xl bg-[#FEF7EC] border border-[#EBD5B3] p-5 space-y-3">
              <p className="text-xs font-semibold text-[#8A4F0E]">
                تنبيهات السلامة الإلزامية من قسم الجودة بالمصنع
              </p>
              <ul className="space-y-2.5 text-sm text-[#4A2F0A] leading-relaxed">
                {product.warnings.map((warning, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-bold tabular-nums shrink-0">—</span>
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contraindications & Special Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#DDE2DF] bg-[#F7F8F7] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#171C1A]">
                  <ShieldAlert className="w-4 h-4 text-[#9A5B13]" />
                  <span>موانع الاستعمال والتداخلات</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#3F4A45] leading-relaxed">
                  {product.contraindications.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                  <li>
                    • <span className="font-semibold">الحمل والرضاعة: </span>
                    {product.pregnancyNote}
                  </li>
                  <li>
                    • <span className="font-semibold">الحساسية للشمس: </span>
                    {product.sunSensitivity
                      ? 'يرفع حساسية البشرة للضوء؛ يتطلب واقي شمس SPF 50+ نهاراً.'
                      : 'لا يسبب حساسية ضوئية، ويُنصح دوماً بواقي شمس نهاراً.'}
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#DDE2DF] bg-[#F7F8F7] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#171C1A]">
                  <Thermometer className="w-4 h-4 text-[#1B4D3E]" />
                  <span>التخزين وفترة الصلاحية</span>
                </div>
                <p className="text-xs text-[#3F4A45] leading-relaxed">
                  {product.storage}
                </p>
                <p className="text-xs text-[#525E59] pt-1 tabular-nums">
                  فترة الصلاحية بعد الفتح (PAO): {product.paoMonths} شهراً.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sticky Drawer Footer Action */}
        <div className="sticky bottom-0 z-10 px-6 py-4 bg-[#FFFFFF] border-t border-[#DDE2DF] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onToggleSave(product.id)}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              isSaved
                ? 'bg-[#EEF1EF] text-[#1B4D3E] border border-[#1B4D3E]/30 hover:bg-[#E2E8E4]'
                : 'bg-[#1B4D3E] text-white hover:bg-[#143B2F]'
            }`}
          >
            {isSaved ? (
              <>
                <Check className="w-4 h-4" />
                <span>محفوظ في جدول روتيني</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>إضافة إلى جدول روتيني</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-[#525E59] hover:text-[#171C1A] transition-colors whitespace-nowrap shrink-0"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
