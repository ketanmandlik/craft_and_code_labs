import { ArrowUpRight, Check } from 'lucide-react';
import Dialog from '../ui/Dialog';
import type { ResolvedPlan } from '../../data/pricing';

type Props = {
  plan: ResolvedPlan;
  close: () => void;
  onGetQuote: (plan: ResolvedPlan) => void;
};

export default function PricingPlanDetails({ plan, close, onGetQuote }: Props) {
  return (
    <Dialog title={`${plan.categoryTabLabel} · ${plan.name}`} kind="pr-detail-dialog" close={close}>
      <div className="pr-detail-header">
        <div>
          <h2>
            {plan.name}
            <span>.</span>
          </h2>
          <p className="pr-detail-tagline">{plan.tagline}</p>
        </div>
        <div className="pr-detail-price-box">
          <strong>{plan.formattedPrice}</strong>
          <span>{plan.billingType}</span>
          <small>{plan.timeline === 'Monthly' ? 'Monthly retainer' : `Estimated delivery: ${plan.timeline}`}</small>
        </div>
      </div>

      <dl className="pr-detail-summary">
        <div>
          <dt>Revisions</dt>
          <dd>{plan.revisionAllowance}</dd>
        </div>
        <div>
          <dt>Support</dt>
          <dd>{plan.supportDuration}</dd>
        </div>
        {plan.maintenanceHours && (
          <div>
            <dt>Monthly hours</dt>
            <dd>{plan.maintenanceHours} (no rollover)</dd>
          </div>
        )}
        <div>
          <dt>Payment schedule</dt>
          <dd>{plan.paymentMilestones}</dd>
        </div>
        <div>
          <dt>Total included items</dt>
          <dd>{plan.features.length} resolved services</dd>
        </div>
      </dl>

      <div className="pr-detail-groups">
        {plan.groupedFeatures.map(({ group, items }) => (
          <section key={group} className="pr-detail-group" aria-label={group}>
            <h3>{group}</h3>
            <ul>
              {items.map((item) => (
                <li key={item.id} className="pr-detail-item">
                  <div className="pr-detail-item-head">
                    <span className="pr-detail-item-title">
                      <Check size={14} aria-hidden="true" />
                      <strong>{item.name}</strong>
                    </span>
                    <span className="pr-detail-item-tag">
                      {item.replacesName
                        ? `Upgrades ${item.replacesName}`
                        : item.inherited
                          ? `From ${item.sourcePlan}`
                          : plan.name}
                    </span>
                  </div>
                  <p className="pr-detail-item-desc">{item.description}</p>
                  <div className="pr-detail-item-meta">
                    <span>
                      <b>Limit:</b> {item.limit}
                    </span>
                    {item.exclusion && (
                      <span>
                        <b>Exclusions:</b> {item.exclusion}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="pr-detail-notices">
        <p>
          <strong>Third-party charges &amp; exclusions:</strong> Applicable taxes, domains, hosting, cloud storage,
          email/messaging APIs, AI model usage, app store accounts and payment gateway fees are separate.
        </p>
        <p>
          <strong>Scope &amp; approval:</strong> Indicative starting package terms; final scope, milestones and timeline
          are confirmed in a signed proposal.
        </p>
      </div>

      <div className="pr-detail-actions">
        <button type="button" className="button quiet" onClick={close}>
          Back to packages
        </button>
        <button
          type="button"
          className="button solid"
          onClick={() => {
            close();
            onGetQuote(plan);
          }}
        >
          Get a Free Quote <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </Dialog>
  );
}
