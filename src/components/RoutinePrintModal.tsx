import { useEffect, useState } from 'react';
import {
  X,
  Printer,
  Copy,
  Check,
  Sun,
  Moon,
  AlertTriangle,
} from 'lucide-react';
import {
  Product,
  SafetyAdvisory,
  SkinNeedId,
  SkinTypeId,
  getNeedLabel,
  getSkinTypeLabel,
} from '../data/products';

interface RoutinePrintModalProps {
  open: boolean;
  onClose: () => void;
  skinType: SkinTypeId;
  selectedNeeds: SkinNeedId[];
  products: Product[];
  advisories: SafetyAdvisory[];
}

export function RoutinePrintModal({
  open,
  onClose,
  skinType,
  selectedNeeds,
  products,
  advisories,
}: RoutinePrintModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const sortedProducts = [...products].sort(
    (a, b) => a.routineStep - b.routineStep
  );
  const amProducts = sortedProducts.filter(
    (p) => p.timing === 'am' || p.timing === 'both'
  );
  const pmProducts = sortedProducts.filter(
    (p) => p.timing === 'pm' || p.timing === 'both'
  );

  const handleCopy = async () => {
    const lines: string[] = [
      'دليل الروتين الشخصي — مختبرات نَدى',
      `نوع البشرة: ${getSkinTypeLabel(skinType)}`,
      `الاحتياجات: ${selectedNeeds.map(getNeedLabel).join('، ')}`,
      '',
      '— الروتين الصباحي (AM) —',
      ...amProducts.map(
        (p, idx) =>
          `${idx + 1}. ${p.name} (${p.code}) — الجرعة: ${p.dosage}`
      ),
      '',
      '— الروتين المسائي (PM) —',
      ...pmProducts.map(
        (p, idx) =>
          `${idx + 1}. ${p.name} (${p.code}) — الجرعة: ${p.dosage}`
      ),
      '',
      '— تحذيرات هامة —',
      ...advisories.map((a) => `• ${a.title}: ${a.detail}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171C1A]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="routine-sheet-title"
      onClick={onClose}
    >
      <div
        id="printable-routine"
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] rounded-xl border border-[#DDE2DF] text-[#171C1A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#DDE2DF] no-print">
          <div className="text-xs text-[#525E59]">
            بطاقة الروتين الصباحي والمسائي القابلة للطباعة
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-[#DDE2DF] text-[#171C1A] hover:bg-[#F7F8F7] transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1B4D3E]" />
                  <span>تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>نسخ الملخص</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1B4D3E] text-white hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة الدليل</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق نافذة الروتين"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#525E59] hover:text-[#171C1A] hover:bg-[#EEF1EF] transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Content */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="border-b border-[#DDE2DF] pb-5 space-y-2">
            <p className="text-xs text-[#525E59]">
              مختبرات نَدى · خط إنتاج مستحضرات العناية الطبية بالبشرة
            </p>
            <h2
              id="routine-sheet-title"
              className="font-editorial text-2xl sm:text-3xl font-bold text-[#171C1A]"
            >
              جدول الروتين الشخصي وتعليمات الاستخدام
            </h2>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#525E59] pt-1">
              <span>
                <strong className="text-[#171C1A]">نوع البشرة:</strong>{' '}
                {getSkinTypeLabel(skinType)}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="text-[#171C1A]">الاحتياجات المحددة:</strong>{' '}
                {selectedNeeds.map(getNeedLabel).join(' / ')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                عدد المستحضرات: {sortedProducts.length}
              </span>
            </div>
          </div>

          {sortedProducts.length === 0 ? (
            <p className="text-sm text-[#525E59] py-8 text-center">
              لا توجد مستحضرات مضافة في الجدول حالياً. اختر نوع البشرة والاحتياج
              أو أضف مستحضرات من خط الإنتاج.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Morning Schedule */}
              <div className="rounded-xl border border-[#DDE2DF] bg-[#F7F8F7] p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#DDE2DF] pb-3">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-[#1B4D3E]" />
                    <h3 className="font-editorial text-xl font-bold text-[#171C1A]">
                      الروتين الصباحي
                    </h3>
                  </div>
                  <span className="text-xs text-[#525E59] tabular-nums">
                    {amProducts.length} خطوات
                  </span>
                </div>

                <ol className="space-y-4">
                  {amProducts.map((item, idx) => (
                    <li key={item.id} className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[#171C1A]">
                          <span className="text-[#1B4D3E] tabular-nums ml-1.5">
                            0{idx + 1}.
                          </span>
                          {item.name}
                        </p>
                        <span className="text-xs text-[#525E59] tabular-nums shrink-0">
                          {item.code}
                        </span>
                      </div>
                      <p className="text-xs text-[#3F4A45] leading-relaxed">
                        <span className="font-medium text-[#171C1A]">
                          الجرعة:{' '}
                        </span>
                        {item.dosage}
                      </p>
                      <p className="text-xs text-[#525E59] leading-relaxed">
                        {item.usageSteps[0]}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Evening Schedule */}
              <div className="rounded-xl border border-[#DDE2DF] bg-[#F7F8F7] p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#DDE2DF] pb-3">
                  <div className="flex items-center gap-2">
                    <Moon className="w-4 h-4 text-[#1B4D3E]" />
                    <h3 className="font-editorial text-xl font-bold text-[#171C1A]">
                      الروتين المسائي
                    </h3>
                  </div>
                  <span className="text-xs text-[#525E59] tabular-nums">
                    {pmProducts.length} خطوات
                  </span>
                </div>

                <ol className="space-y-4">
                  {pmProducts.map((item, idx) => (
                    <li key={item.id} className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[#171C1A]">
                          <span className="text-[#1B4D3E] tabular-nums ml-1.5">
                            0{idx + 1}.
                          </span>
                          {item.name}
                        </p>
                        <span className="text-xs text-[#525E59] tabular-nums shrink-0">
                          {item.code}
                        </span>
                      </div>
                      <p className="text-xs text-[#3F4A45] leading-relaxed">
                        <span className="font-medium text-[#171C1A]">
                          الجرعة:{' '}
                        </span>
                        {item.dosage}
                      </p>
                      <p className="text-xs text-[#525E59] leading-relaxed">
                        {item.usageSteps[0]}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {/* Consolidated Safety Warnings */}
          <div className="rounded-xl bg-[#FEF7EC] border border-[#EBD5B3] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#8A4F0E]">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>ملخص التحذيرات والاحتياطات لهذا الروتين</span>
            </div>
            <ul className="space-y-2 text-xs text-[#4A2F0A] leading-relaxed">
              {advisories.map((adv) => (
                <li key={adv.id}>
                  <span className="font-semibold">{adv.title}: </span>
                  {adv.detail}
                </li>
              ))}
              {sortedProducts.map((p) => (
                <li key={`w-${p.id}`}>
                  <span className="font-semibold">
                    {p.code} ({p.stepTitle}):{' '}
                  </span>
                  {p.warnings[0]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
