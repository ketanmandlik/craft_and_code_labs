import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { PRICING_FAQ_ITEMS } from '../../data/pricing';

export default function PricingFAQ() {
  const [openId, setOpenId] = useState<string | null>(PRICING_FAQ_ITEMS[0].id);

  return (
    <div className="pr-faq" aria-labelledby="pr-faq-title">
      <div className="pr-faq-head">
        <span className="pr-subkicker">Clarity before kickoff</span>
        <h3 id="pr-faq-title">Pricing FAQ</h3>
      </div>
      <div className="pr-faq-list">
        {PRICING_FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className={`pr-faq-item${isOpen ? ' is-open' : ''}`}>
              <h4>
                <button
                  type="button"
                  className="pr-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  {isOpen ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                </button>
              </h4>
              <div id={`faq-panel-${item.id}`} className="pr-faq-panel" hidden={!isOpen}>
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
