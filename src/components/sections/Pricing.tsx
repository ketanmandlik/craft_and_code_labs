import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  buildAddonEnquiryMessage,
  buildPlanEnquiryMessage,
  getPlansByCategory,
  type CategoryId,
  type PricingAddon,
  type ResolvedPlan,
} from '../../data/pricing';
import PricingCategoryTabs from '../pricing/PricingCategoryTabs';
import PricingCard from '../pricing/PricingCard';
import PricingComparison from '../pricing/PricingComparison';
import PricingPlanDetails from '../pricing/PricingPlanDetails';
import MaintenanceGuide from '../pricing/MaintenanceGuide';
import AdditionalServices from '../pricing/AdditionalServices';
import PricingFAQ from '../pricing/PricingFAQ';
import PricingTerms from '../pricing/PricingTerms';
import '../../styles/pricing.css';

type Props = {
  onEnquire: (message: string) => void;
};

export default function Pricing({ onEnquire }: Props) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('websites');
  const [showComparison, setShowComparison] = useState(false);
  const [openFeatureId, setOpenFeatureId] = useState<string | null>(null);
  const [detailPlan, setDetailPlan] = useState<ResolvedPlan | null>(null);

  const plans = getPlansByCategory(activeCategory);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeCategory, showComparison]);

  const handleSelectCategory = (category: CategoryId) => {
    setActiveCategory(category);
    setOpenFeatureId(null);
  };

  const handleGetQuote = (plan: ResolvedPlan) => {
    onEnquire(buildPlanEnquiryMessage(plan));
  };

  const handleEnquireAddon = (addon: PricingAddon) => {
    onEnquire(buildAddonEnquiryMessage(addon));
  };

  return (
    <section
      id="pricing"
      className="pr-section"
      aria-labelledby="pricing-title"
    >
      <div className="pr-header">
        <div className="ex-kicker pr-kicker">
          <span /> TRANSPARENT PRICING
        </div>
        <h2 id="pricing-title" className="pr-title">
          Exceptional Engineering.
          <br />
          Transparent Pricing.
        </h2>
        <p className="pr-lead">
          From your first website to your next big innovation, discover flexible development packages designed to grow
          with your business.
        </p>
      </div>

      <PricingCategoryTabs
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        showComparison={showComparison}
        onToggleComparison={() => setShowComparison((prev) => !prev)}
      />

      <div
        key={activeCategory}
        id={`panel-${activeCategory}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeCategory}`}
        className="pr-tabpanel"
      >
        <div className="pr-grid">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              openFeatureId={openFeatureId}
              onToggleFeature={(id) => setOpenFeatureId((prev) => (prev === id ? null : id))}
              onCloseFeature={() => setOpenFeatureId(null)}
              onOpenDetails={setDetailPlan}
              onGetQuote={handleGetQuote}
            />
          ))}
        </div>

        {activeCategory === 'maintenance' && <MaintenanceGuide />}

        {showComparison && <PricingComparison categoryId={activeCategory} />}
      </div>

      <AdditionalServices onEnquireAddon={handleEnquireAddon} />

      <div className="pr-bottom-grid">
        <PricingFAQ />
        <PricingTerms />
      </div>

      {detailPlan && (
        <PricingPlanDetails
          plan={detailPlan}
          close={() => setDetailPlan(null)}
          onGetQuote={handleGetQuote}
        />
      )}
    </section>
  );
}
