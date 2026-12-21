import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import {
  ADDON_CATEGORIES,
  PRICING_ADDONS,
  type AddonCategory,
  type PricingAddon,
} from '../../data/pricing';

type Props = {
  onEnquireAddon: (addon: PricingAddon) => void;
};

export default function AdditionalServices({ onEnquireAddon }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | AddonCategory>('All');
  const [query, setQuery] = useState('');

  const filteredAddons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRICING_ADDONS.filter((addon) => {
      const matchesCategory = selectedCategory === 'All' || addon.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        addon.name.toLowerCase().includes(q) ||
        addon.description.toLowerCase().includes(q) ||
        addon.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="pr-addons" aria-labelledby="pr-addons-title">
      <div className="pr-addons-head">
        <div>
          <span className="pr-subkicker">Modular extensions</span>
          <h3 id="pr-addons-title">Additional Services</h3>
          <p>Extend any base package with scoped features, integrations or AI automation.</p>
        </div>
        <label className="pr-addon-search">
          <Search size={15} aria-hidden="true" />
          <span className="pr-sr-only">Filter additional services</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 22 add-on services..."
          />
        </label>
      </div>

      <div className="pr-addon-filters" role="group" aria-label="Filter additional services by category">
        <button
          type="button"
          className={`pr-filter-chip${selectedCategory === 'All' ? ' is-active' : ''}`}
          aria-pressed={selectedCategory === 'All'}
          onClick={() => setSelectedCategory('All')}
        >
          All ({PRICING_ADDONS.length})
        </button>
        {ADDON_CATEGORIES.map((category) => {
          const count = PRICING_ADDONS.filter((a) => a.category === category).length;
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`pr-filter-chip${active ? ' is-active' : ''}`}
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {filteredAddons.length === 0 ? (
        <p className="pr-addon-empty">No additional services match “{query}”.</p>
      ) : (
        <div className="pr-addon-grid">
          {filteredAddons.map((addon) => (
            <article key={addon.id} className="pr-addon-card">
              <div className="pr-addon-top">
                <span className="pr-addon-cat">{addon.category}</span>
                <strong className="pr-addon-price">{addon.formattedPrice}</strong>
              </div>
              <h4>{addon.name}</h4>
              <p className="pr-addon-desc">{addon.description}</p>
              <button
                type="button"
                className="pr-addon-cta"
                onClick={() => onEnquireAddon(addon)}
              >
                Enquire Now <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
