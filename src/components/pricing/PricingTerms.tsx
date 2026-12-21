import { COMMERCIAL_TERMS } from '../../data/pricing';

export default function PricingTerms() {
  return (
    <div className="pr-terms" aria-labelledby="pr-terms-title">
      <div className="pr-terms-head">
        <span className="pr-subkicker">Commercial terms</span>
        <h3 id="pr-terms-title">Indicative Scope &amp; Terms</h3>
        <p className="pr-terms-note">
          All listed package prices, timelines and service terms are indicative starting proposals; final scope,
          schedule and commercial terms are confirmed in a signed project proposal.
        </p>
      </div>
      <ol className="pr-terms-list">
        {COMMERCIAL_TERMS.map((term, index) => (
          <li key={term}>
            <span className="pr-term-num">{String(index + 1).padStart(2, '0')}</span>
            <span>{term}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
