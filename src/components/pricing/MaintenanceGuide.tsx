import { MAINTENANCE_CONCEPT_GUIDE } from '../../data/pricing';

export default function MaintenanceGuide() {
  return (
    <div className="pr-maint-guide" aria-labelledby="maint-guide-title">
      <div className="pr-maint-head">
        <div>
          <span className="pr-subkicker">Maintenance scope &amp; hour rules</span>
          <h3 id="maint-guide-title">What each maintenance allowance covers</h3>
        </div>
        <p className="pr-maint-boundary">
          Support hours are Monday–Friday, 10 AM–6 PM IST (excluding holidays). Unused monthly hours expire with no
          rollover, and monitoring is scheduled rather than staffed 24/7.
        </p>
      </div>
      <div className="pr-maint-grid">
        {MAINTENANCE_CONCEPT_GUIDE.map((item) => (
          <div key={item.title} className="pr-maint-card">
            <h4>{item.title}</h4>
            <p>{item.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
