import { Phone, Contrast } from 'lucide-react';
import { useApp } from '../../context/useApp';

export default function AccessibilityBar() {
  const { fontScale, setFontScale, highContrast, setHighContrast } = useApp();

  const textSizes = [
    { key: 'normal', label: 'A', title: 'Standard text size' },
    { key: 'large', label: 'A+', title: 'Large text size for readability' },
    { key: 'xlarge', label: 'A++', title: 'Extra-large text size for seniors' },
  ];

  return (
    <div className="bg-[#102624] text-[#D7E1DF] text-xs py-2 px-4 border-b border-[#1E3B38]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href="tel:+918004562273"
            className="flex items-center gap-1.5 font-medium text-[#A7DBD6] hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>24/7 Elder Helpline:</span>
            <strong className="text-white tabular-nums">+91 800-456-2273</strong>
          </a>
          <span className="hidden md:inline text-[#8AA29E]">
            Kadri Hills, Mangaluru &amp; Bengaluru Care Network
          </span>
        </div>

        <div className="flex items-center gap-2.5" role="group" aria-label="Reading accessibility controls">
          <div className="flex items-center gap-0.5 bg-[#173532] rounded-lg p-0.5 border border-[#284E4A]">
            {textSizes.map((size) => {
              const active = fontScale === size.key;
              return (
                <button
                  key={size.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFontScale(size.key)}
                  title={size.title}
                  className={`min-w-[30px] px-2 py-1 rounded-md text-xs font-semibold ui-press ${
                    active
                      ? 'bg-[#0F5E59] text-white shadow-xs'
                      : 'text-[#C6D8D5] hover:text-white hover:bg-[#1E4440]'
                  }`}
                >
                  {size.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={highContrast}
            onClick={() => setHighContrast(!highContrast)}
            title="Toggle high contrast visibility mode"
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ui-press ${
              highContrast
                ? 'bg-[#FACC15] text-[#132221] border-[#FDE047]'
                : 'bg-[#173532] text-[#D7E1DF] border-[#284E4A] hover:text-white hover:bg-[#1E4440]'
            }`}
          >
            <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
            <span>High Contrast</span>
          </button>
        </div>
      </div>
    </div>
  );
}
