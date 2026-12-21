import { ArrowUpRight, Check, Clock } from 'lucide-react';
import type { ResolvedPlan } from '../../data/pricing';
import PricingFeatureInfo from './PricingFeatureInfo';

type Props = {
  plan: ResolvedPlan;
  openFeatureId: string | null;
  onToggleFeature: (featureId: string) => void;
  onCloseFeature: () => void;
  onOpenDetails: (plan: ResolvedPlan) => void;
  onGetQuote: (plan: ResolvedPlan) => void;
};

export default function PricingCard({
  plan,
  openFeatureId,
  onToggleFeature,
  onCloseFeature,
  onOpenDetails,
  onGetQuote,
}: Props) {
  return (
    <article className={`pr-card${plan.recommended ? ' is-recommended' : ''}`}>
      <div className="pr-card-head">
        <div className="pr-card-title-row">
          <h3>{plan.name}</h3>
          {plan.recommended && <span className="pr-badge">Recommended</span>}
        </div>
        <p className="pr-card-tagline">{plan.tagline}</p>
      </div>

      <div className="pr-price-block">
        <div className="pr-price-row">
          <span className="pr-price">{plan.formattedPrice}</span>
        </div>
        <div className="pr-billing-meta">
          <span>{plan.billingType}</span>
          <span className="pr-timeline">
            <Clock size={12} aria-hidden="true" />
            {plan.timeline === 'Monthly' ? 'Monthly billing' : `Est. ${plan.timeline}`}
          </span>
        </div>
      </div>

      {plan.maintenanceHours && (
        <div className="pr-hours-pill">
          <strong>{plan.maintenanceHours}</strong>
          <span>Included monthly engineering allowance</span>
        </div>
      )}

      <p className="pr-inherits-note">
        {plan.inherits ? (
          <>
            Includes <strong>{plan.inherits}</strong> scope with higher-tier upgrades
          </>
        ) : (
          'Standalone package scope — all included services listed'
        )}
      </p>

      <ul className="pr-feature-list" aria-label={`${plan.name} key features`}>
        {plan.highlights.map((feature) => (
          <li key={feature.id} className="pr-feature-item">
            <span className="pr-feature-lead">
              <Check size={14} className="pr-feature-check" aria-hidden="true" />
              <span className="pr-feature-name">{feature.name}</span>
            </span>
            <PricingFeatureInfo
              feature={feature}
              isOpen={openFeatureId === feature.id}
              onToggle={() => onToggleFeature(feature.id)}
              onClose={onCloseFeature}
            />
          </li>
        ))}
      </ul>

      <div className="pr-card-foot">
        {plan.remainingCount > 0 && (
          <button
            type="button"
            className="pr-more-count"
            onClick={() => onOpenDetails(plan)}
          >
            + {plan.remainingCount} more included {plan.remainingCount === 1 ? 'service' : 'services'}
          </button>
        )}
        <div className="pr-card-actions">
          <button
            type="button"
            className="pr-details-btn"
            onClick={() => onOpenDetails(plan)}
          >
            View Complete Plan Details
          </button>
          <button
            type="button"
            className="button solid pr-quote-btn"
            onClick={() => onGetQuote(plan)}
          >
            Get a Free Quote <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
