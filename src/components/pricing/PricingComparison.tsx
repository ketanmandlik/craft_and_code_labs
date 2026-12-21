import { getComparisonMatrix, type CategoryId } from '../../data/pricing';

type Props = {
  categoryId: CategoryId;
};

export default function PricingComparison({ categoryId }: Props) {
  const { plans, rows } = getComparisonMatrix(categoryId);

  return (
    <div id={`compare-${categoryId}`} className="pr-compare-panel" role="region" aria-label="Plan comparison">
      <div className="pr-compare-head">
        <h3>Compare {plans[0]?.categoryTabLabel} Plans</h3>
        <p>Side-by-side limits and inclusions resolved across each tier.</p>
      </div>
      <div className="pr-compare-scroll" tabIndex={0} aria-label="Scrollable comparison table">
        <table className="pr-compare-table">
          <thead>
            <tr>
              <th scope="col">Capability</th>
              {plans.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={plan.recommended ? 'is-recommended' : undefined}
                >
                  <span>{plan.name}</span>
                  <small>{plan.formattedPrice}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((value, idx) => (
                  <td
                    key={`${row.label}-${plans[idx].id}`}
                    className={plans[idx].recommended ? 'is-recommended' : undefined}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
