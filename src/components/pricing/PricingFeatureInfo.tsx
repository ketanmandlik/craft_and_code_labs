import { useEffect, useId, useRef } from 'react';
import { Info, X } from 'lucide-react';
import type { ResolvedFeature } from '../../data/pricing';

type Props = {
  feature: ResolvedFeature;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function PricingFeatureInfo({ feature, isOpen, onToggle, onClose }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div className="pr-info-wrap" ref={wrapRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`pr-info-btn${isOpen ? ' is-open' : ''}`}
        aria-label={`Explain ${feature.name}`}
        aria-expanded={isOpen}
        aria-controls={popoverId}
        onClick={onToggle}
      >
        <Info size={14} aria-hidden="true" />
      </button>
      {isOpen && (
        <div
          id={popoverId}
          role="dialog"
          aria-label={`${feature.name} details`}
          className="pr-popover"
        >
          <div className="pr-popover-head">
            <div>
              <span className="pr-popover-source">
                {feature.inherited ? `Included from ${feature.sourcePlan}` : `Included in ${feature.sourcePlan}`}
              </span>
              <h4>{feature.name}</h4>
            </div>
            <button
              type="button"
              className="pr-popover-close"
              aria-label={`Close ${feature.name} explanation`}
              onClick={() => {
                onClose();
                triggerRef.current?.focus();
              }}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
          <p className="pr-popover-desc">{feature.description}</p>
          <dl className="pr-popover-meta">
            <div>
              <dt>Scope &amp; limit</dt>
              <dd>{feature.limit}</dd>
            </div>
            {feature.replacesName && (
              <div>
                <dt>Tier upgrade</dt>
                <dd>
                  Replaces {feature.replacesName} ({feature.replacesPlan})
                </dd>
              </div>
            )}
            {feature.exclusion && (
              <div>
                <dt>Exclusions</dt>
                <dd>{feature.exclusion}</dd>
              </div>
            )}
          </dl>
        </div>
      )}
    </div>
  );
}
