import { useRef, type KeyboardEvent } from 'react';
import { Columns3 } from 'lucide-react';
import { PRICING_CATEGORIES, type CategoryId } from '../../data/pricing';

type Props = {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  showComparison: boolean;
  onToggleComparison: () => void;
};

export default function PricingCategoryTabs({
  activeCategory,
  onSelectCategory,
  showComparison,
  onToggleComparison,
}: Props) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = PRICING_CATEGORIES.length;
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = total - 1;
    if (nextIndex >= 0) {
      event.preventDefault();
      onSelectCategory(PRICING_CATEGORIES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="pr-controls">
      <div className="pr-tabs" role="tablist" aria-label="Pricing categories">
        {PRICING_CATEGORIES.map((category, index) => {
          const selected = category.id === activeCategory;
          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${category.id}`}
              aria-selected={selected}
              aria-controls={`panel-${category.id}`}
              tabIndex={selected ? 0 : -1}
              className={`pr-tab${selected ? ' is-active' : ''}`}
              onClick={() => onSelectCategory(category.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {category.tabLabel}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className={`pr-compare-toggle${showComparison ? ' is-active' : ''}`}
        aria-expanded={showComparison}
        aria-controls={`compare-${activeCategory}`}
        onClick={onToggleComparison}
      >
        <Columns3 size={15} aria-hidden="true" />
        {showComparison ? 'Hide comparison' : 'Compare plans'}
      </button>
    </div>
  );
}
