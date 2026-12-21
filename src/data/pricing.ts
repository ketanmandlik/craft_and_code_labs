import rawCatalogue from '../../docs/pricing/craft-and-code-pricing.json?raw';

export type CategoryId = 'websites' | 'mobile-apps' | 'saas-products' | 'maintenance';
export type CategoryLabel = 'Websites' | 'Mobile Apps' | 'SaaS Products' | 'Maintenance';

export type FeatureGroup =
  | 'Design and user experience'
  | 'Development and functionality'
  | 'Backend and infrastructure'
  | 'Integrations'
  | 'Testing and deployment'
  | 'Support and maintenance';

export type RawFeature = {
  name: string;
  description: string;
};

export type RawPlan = {
  category: CategoryLabel;
  name: string;
  price: number;
  timeline: string;
  inherits: string | null;
  features: RawFeature[];
};

export type RawAddon = {
  name: string;
  price: number;
  description: string;
};

type RawCatalogue = {
  brand: string;
  status: string;
  plans: RawPlan[];
  addons: RawAddon[];
  terms: string[];
};

export type ResolvedFeature = {
  id: string;
  slot?: string;
  name: string;
  description: string;
  group: FeatureGroup;
  sourcePlan: string;
  inherited: boolean;
  replacesPlan?: string;
  replacesName?: string;
  limit: string;
  exclusion: string | null;
};

export type ResolvedPlan = {
  id: string;
  categoryId: CategoryId;
  category: CategoryLabel;
  categoryTabLabel: string;
  name: string;
  tagline: string;
  price: number;
  formattedPrice: string;
  billingType: 'One-time starting price' | 'Monthly recurring';
  billingSuffix: '+' | '/month';
  timeline: string;
  inherits: string | null;
  recommended: boolean;
  features: ResolvedFeature[];
  highlights: ResolvedFeature[];
  remainingCount: number;
  revisionAllowance: string;
  supportDuration: string;
  maintenanceHours: string | null;
  paymentMilestones: string;
  groupedFeatures: Array<{ group: FeatureGroup; items: ResolvedFeature[] }>;
};

export type AddonCategory =
  | 'Website enhancements'
  | 'Mobile application enhancements'
  | 'Branding and UI/UX'
  | 'Integrations'
  | 'AI and automation'
  | 'SaaS enhancements'
  | 'Performance and SEO';

export type PricingAddon = {
  id: string;
  name: string;
  price: number;
  formattedPrice: string;
  description: string;
  limitation: string | null;
  category: AddonCategory;
};

export type ComparisonRow = {
  label: string;
  values: string[];
};

const parsedCatalogue = JSON.parse(rawCatalogue) as RawCatalogue;

const CATEGORY_META: Array<{ id: CategoryId; jsonCategory: CategoryLabel; tabLabel: string }> = [
  { id: 'websites', jsonCategory: 'Websites', tabLabel: 'Website Development' },
  { id: 'mobile-apps', jsonCategory: 'Mobile Apps', tabLabel: 'Mobile Applications' },
  { id: 'saas-products', jsonCategory: 'SaaS Products', tabLabel: 'SaaS Products' },
  { id: 'maintenance', jsonCategory: 'Maintenance', tabLabel: 'Maintenance Plans' },
];

export const PRICING_CATEGORIES = CATEGORY_META;

export const FEATURE_GROUPS: FeatureGroup[] = [
  'Design and user experience',
  'Development and functionality',
  'Backend and infrastructure',
  'Integrations',
  'Testing and deployment',
  'Support and maintenance',
];

export const ADDON_CATEGORIES: AddonCategory[] = [
  'Website enhancements',
  'Mobile application enhancements',
  'Branding and UI/UX',
  'Integrations',
  'AI and automation',
  'SaaS enhancements',
  'Performance and SEO',
];

const inrFormatter = new Intl.NumberFormat('en-IN');

export function formatINR(amount: number, suffix: '+' | '/month' = '+'): string {
  return `₹${inrFormatter.format(amount)}${suffix}`;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

type FeatureRule = {
  slot?: string;
  group: FeatureGroup;
};

const FEATURE_RULES: Record<string, FeatureRule> = {
  // Websites
  'Single-page website': { slot: 'web-sections', group: 'Development and functionality' },
  'Up to 8 sections': { slot: 'web-sections', group: 'Development and functionality' },
  'Up to 12 sections': { slot: 'web-sections', group: 'Development and functionality' },
  'Up to 15 custom sections': { slot: 'web-sections', group: 'Development and functionality' },

  'Template-based design': { slot: 'web-design', group: 'Design and user experience' },
  'Customized UI design': { slot: 'web-design', group: 'Design and user experience' },
  'Fully custom UI/UX design': { slot: 'web-design', group: 'Design and user experience' },
  'Bespoke Figma UI/UX design': { slot: 'web-design', group: 'Design and user experience' },

  'Mobile responsive layout': { group: 'Design and user experience' },
  'Brand-specific color palette': { group: 'Design and user experience' },
  'Premium visual effects': { group: 'Design and user experience' },
  'Light and dark themes': { group: 'Design and user experience' },
  'Conversion-focused design': { group: 'Design and user experience' },
  'Interactive 3D elements': { group: 'Design and user experience' },

  'Smooth scroll animations': { slot: 'web-animations', group: 'Design and user experience' },
  'Advanced scroll animations': { slot: 'web-animations', group: 'Design and user experience' },
  'Cinematic animations': { slot: 'web-animations', group: 'Design and user experience' },

  'Business information': { group: 'Development and functionality' },
  'Product or service showcase': { slot: 'web-showcase', group: 'Development and functionality' },
  'Interactive product showcase': { slot: 'web-showcase', group: 'Development and functionality' },
  'Image gallery': { group: 'Development and functionality' },
  'Customer testimonials': { group: 'Development and functionality' },
  'Contact enquiry form': { group: 'Development and functionality' },
  'Booking enquiry form': { group: 'Development and functionality' },
  'Custom form validation': { group: 'Development and functionality' },
  'Up to 2 languages': { slot: 'shared-languages', group: 'Development and functionality' },
  'Up to 3 languages': { slot: 'shared-languages', group: 'Development and functionality' },
  'Basic CMS': { group: 'Backend and infrastructure' },
  'Enquiry management dashboard': { group: 'Backend and infrastructure' },

  'WhatsApp enquiry button': { group: 'Integrations' },
  'Click-to-call button': { group: 'Integrations' },
  'Google Maps integration': { group: 'Integrations' },
  'Social media links': { group: 'Integrations' },
  'Email enquiry integration': { group: 'Integrations' },
  'Google Analytics setup': { slot: 'web-analytics', group: 'Integrations' },
  'Advanced analytics setup': { slot: 'web-analytics', group: 'Integrations' },
  'Search Console setup': { group: 'Integrations' },

  'Basic SEO setup': { slot: 'web-seo', group: 'Testing and deployment' },
  'Advanced on-page SEO': { slot: 'web-seo', group: 'Testing and deployment' },
  'Structured data setup': { group: 'Testing and deployment' },
  'Performance optimization': { group: 'Testing and deployment' },
  'SSL and deployment setup': { group: 'Testing and deployment' },

  '1 revision round': { slot: 'web-revisions', group: 'Support and maintenance' },
  '2 revision rounds': { slot: 'web-revisions', group: 'Support and maintenance' },
  '3 revision rounds': { slot: 'web-revisions', group: 'Support and maintenance' },
  '4 revision rounds': { slot: 'web-revisions', group: 'Support and maintenance' },

  '15-day bug-fix support': { slot: 'bug-support', group: 'Support and maintenance' },
  '30-day bug-fix support': { slot: 'bug-support', group: 'Support and maintenance' },
  '60-day bug-fix support': { slot: 'bug-support', group: 'Support and maintenance' },
  '90-day bug-fix support': { slot: 'bug-support', group: 'Support and maintenance' },
  '180-day bug-fix support': { slot: 'bug-support', group: 'Support and maintenance' },

  // Mobile Apps
  'Android application': { slot: 'app-platform', group: 'Development and functionality' },
  'Android and iOS applications': { slot: 'app-platform', group: 'Development and functionality' },
  'Up to 5 screens': { slot: 'app-screens', group: 'Development and functionality' },
  'Up to 10 screens': { slot: 'app-screens', group: 'Development and functionality' },
  'Up to 20 screens': { slot: 'app-screens', group: 'Development and functionality' },
  'Custom screen requirements': { slot: 'app-screens', group: 'Development and functionality' },

  'Standard UI/UX design': { slot: 'app-design', group: 'Design and user experience' },
  'Customized UI/UX design': { slot: 'app-design', group: 'Design and user experience' },
  'Premium Figma UI/UX design': { slot: 'app-design', group: 'Design and user experience' },
  'Advanced UI/UX and animations': { slot: 'app-design', group: 'Design and user experience' },
  'App icon and splash screen': { group: 'Design and user experience' },

  'Business information screens': { group: 'Development and functionality' },
  'Basic navigation': { group: 'Development and functionality' },
  'Contact and enquiry features': { group: 'Development and functionality' },
  'User authentication': { group: 'Development and functionality' },
  'User profile management': { group: 'Development and functionality' },
  'Search and filtering': { group: 'Development and functionality' },
  'Image upload': { group: 'Development and functionality' },
  'Booking or order management': { group: 'Development and functionality' },
  'Real-time communication': { group: 'Development and functionality' },

  'Existing API integration': { slot: 'app-backend', group: 'Backend and infrastructure' },
  'Basic backend development': { slot: 'app-backend', group: 'Backend and infrastructure' },
  'Custom backend APIs': { slot: 'app-backend', group: 'Backend and infrastructure' },
  'Database integration': { group: 'Backend and infrastructure' },
  'Web-based admin dashboard': { slot: 'app-admin', group: 'Backend and infrastructure' },
  'Advanced admin dashboard': { slot: 'app-admin', group: 'Backend and infrastructure' },
  'Role-based access': { slot: 'app-roles', group: 'Backend and infrastructure' },
  'Multiple user roles': { slot: 'app-roles', group: 'Backend and infrastructure' },
  'Scalable backend architecture': { group: 'Backend and infrastructure' },
  'Security hardening': { group: 'Backend and infrastructure' },
  'Cloud deployment setup': { group: 'Testing and deployment' },

  'WhatsApp integration': { group: 'Integrations' },
  'Push notifications': { group: 'Integrations' },
  'Email notifications': { slot: 'shared-notifications', group: 'Integrations' },
  'Push and email notifications': { slot: 'shared-notifications', group: 'Integrations' },
  'Basic analytics': { slot: 'app-analytics', group: 'Integrations' },
  'Basic reporting dashboard': { slot: 'app-reporting', group: 'Backend and infrastructure' },
  'Business analytics': { slot: 'app-reporting', group: 'Backend and infrastructure' },
  'Payment gateway integration': { slot: 'shared-payments', group: 'Integrations' },
  'Advanced payment workflows': { slot: 'shared-payments', group: 'Integrations' },
  'Location and maps integration': { slot: 'app-maps', group: 'Integrations' },
  'Live location tracking': { slot: 'app-maps', group: 'Integrations' },
  'Third-party integrations': { slot: 'shared-integrations', group: 'Integrations' },

  'Play Store submission assistance': { slot: 'app-store', group: 'Testing and deployment' },
  'Store submission assistance': { slot: 'app-store', group: 'Testing and deployment' },
  'CI/CD pipeline setup': { group: 'Testing and deployment' },
  'Source code handover': { group: 'Testing and deployment' },
  'Technical documentation': { group: 'Testing and deployment' },

  // SaaS Products
  'Requirement analysis': { group: 'Design and user experience' },
  'Basic UI/UX design': { slot: 'saas-design', group: 'Design and user experience' },
  'Custom UI/UX design': { slot: 'saas-design', group: 'Design and user experience' },
  'Responsive web application': { slot: 'saas-ecosystem', group: 'Development and functionality' },
  'Complete web and mobile ecosystem': { slot: 'saas-ecosystem', group: 'Development and functionality' },
  'Android and iOS companion app': { slot: 'saas-companion', group: 'Development and functionality' },
  'White-label capabilities': { group: 'Design and user experience' },

  'User registration and login': { group: 'Development and functionality' },
  'Up to 2 user roles': { slot: 'saas-roles', group: 'Backend and infrastructure' },
  'Role-based permissions': { slot: 'saas-roles', group: 'Backend and infrastructure' },
  'Advanced access control': { slot: 'saas-roles', group: 'Backend and infrastructure' },

  'Single-tenant architecture': { slot: 'saas-tenancy', group: 'Backend and infrastructure' },
  'Multi-tenant architecture': { slot: 'saas-tenancy', group: 'Backend and infrastructure' },
  'Advanced multi-tenant architecture': { slot: 'saas-tenancy', group: 'Backend and infrastructure' },

  'One core business module': { slot: 'saas-modules', group: 'Development and functionality' },
  'Up to 3 business modules': { slot: 'saas-modules', group: 'Development and functionality' },
  'Up to 5 business modules': { slot: 'saas-modules', group: 'Development and functionality' },
  'Custom business modules': { slot: 'saas-modules', group: 'Development and functionality' },

  'Basic admin dashboard': { group: 'Backend and infrastructure' },
  'Super admin dashboard': { slot: 'saas-super-admin', group: 'Backend and infrastructure' },
  'Advanced super admin panel': { slot: 'saas-super-admin', group: 'Backend and infrastructure' },
  'Organization management': { group: 'Backend and infrastructure' },
  'Subscription plan management': { slot: 'saas-subscriptions', group: 'Development and functionality' },
  'Advanced subscription management': { slot: 'saas-subscriptions', group: 'Development and functionality' },
  'Automated billing workflows': { slot: 'saas-billing', group: 'Development and functionality' },
  'Advanced billing and invoicing': { slot: 'saas-billing', group: 'Development and functionality' },
  'CRUD operations': { group: 'Development and functionality' },
  'REST API development': { group: 'Backend and infrastructure' },
  'Database design': { group: 'Backend and infrastructure' },
  'Basic reporting': { slot: 'saas-reporting', group: 'Backend and infrastructure' },
  'Business reporting': { slot: 'saas-reporting', group: 'Backend and infrastructure' },
  'Advanced analytics dashboard': { slot: 'saas-reporting', group: 'Backend and infrastructure' },
  'Custom reports': { group: 'Backend and infrastructure' },
  'Excel and CSV exports': { group: 'Development and functionality' },
  'Basic audit logs': { group: 'Backend and infrastructure' },
  'AI-powered features': { group: 'Development and functionality' },
  'Real-time data processing': { group: 'Backend and infrastructure' },
  'Workflow automation': { group: 'Development and functionality' },
  'Background job processing': { group: 'Backend and infrastructure' },
  'Caching and performance optimization': { group: 'Backend and infrastructure' },
  'Third-party API integrations': { slot: 'shared-integrations', group: 'Integrations' },
  'Enterprise integrations': { slot: 'shared-integrations', group: 'Integrations' },
  'Infrastructure monitoring': { group: 'Support and maintenance' },
  'Backup and recovery setup': { group: 'Backend and infrastructure' },
  'API documentation': { group: 'Testing and deployment' },
  'Complete technical documentation': { group: 'Testing and deployment' },
  'CI/CD pipeline': { group: 'Testing and deployment' },

  // Maintenance
  'Website health checks': { group: 'Support and maintenance' },
  'Minor content updates': { group: 'Development and functionality' },
  'Up to 1 hour of changes': { slot: 'maint-hours', group: 'Development and functionality' },
  'Up to 3 hours of changes': { slot: 'maint-hours', group: 'Development and functionality' },
  'Up to 4 development hours': { slot: 'maint-hours', group: 'Development and functionality' },
  'Up to 8 development hours': { slot: 'maint-hours', group: 'Development and functionality' },
  'Broken link checks': { group: 'Testing and deployment' },
  'Basic technical support': { slot: 'maint-support', group: 'Support and maintenance' },
  'Priority support': { slot: 'maint-support', group: 'Support and maintenance' },
  'Priority technical support': { slot: 'maint-support', group: 'Support and maintenance' },
  'Product and gallery updates': { group: 'Development and functionality' },
  'Performance monitoring': { group: 'Support and maintenance' },
  'Monthly analytics report': { group: 'Integrations' },
  'App health monitoring': { group: 'Support and maintenance' },
  'Minor UI changes': { group: 'Design and user experience' },
  'Dependency maintenance': { group: 'Backend and infrastructure' },
  'Crash investigation': { group: 'Support and maintenance' },
  'Release assistance': { group: 'Testing and deployment' },
  'Application health monitoring': { group: 'Support and maintenance' },
  'API and database monitoring': { group: 'Backend and infrastructure' },
  'Security updates': { group: 'Backend and infrastructure' },
  'Backup verification': { group: 'Backend and infrastructure' },
  'Minor enhancements': { group: 'Development and functionality' },
};

const PLAN_TAGLINES: Record<string, string> = {
  Starter: 'Clean single-page launchpad for establishing your digital presence fast.',
  Professional: 'Customized multi-section website with enquiries, showcase and analytics.',
  Premium: 'Bespoke interactive website engineered for conversion and regional reach.',
  Elite: 'Flagship web experience with 3D motion, CMS control and enquiry workflows.',
  'App Starter': 'Focused Android mobile app connecting customers directly to your business.',
  'App Professional': 'Cross-platform Android and iOS app backed by a dedicated API and database.',
  'App Premium': 'Full-featured mobile product with Figma design, admin console and payments.',
  'App Enterprise': 'Scalable custom mobile ecosystem with real-time flows and CI/CD delivery.',
  'SaaS Launch': 'Single-tenant MVP engineered to validate and onboard your first customers.',
  'SaaS Growth': 'Multi-tenant SaaS platform with subscriptions, billing and organization controls.',
  'SaaS Scale': 'High-growth SaaS suite with mobile companion app, automated billing and KPIs.',
  'SaaS Enterprise': 'Custom multi-tenant SaaS ecosystem with AI workflows, white-labeling and scale.',
  'Website Care': 'Essential monthly site checks, link scans and 1 hour of content edits.',
  'Website Growth': 'Proactive monthly website care with 3 edit hours, analytics and priority replies.',
  'Mobile App Care': 'Weekly mobile health reviews, crash triage and 4 monthly engineering hours.',
  'SaaS Product Care': 'Weekly app, API, DB and backup reviews with 8 monthly engineering hours.',
};

const CARD_HIGHLIGHTS: Record<string, string[]> = {
  Starter: [
    'Single-page website',
    'Template-based design',
    'Mobile responsive layout',
    'WhatsApp enquiry button',
    'Basic SEO setup',
    '1 revision round',
    '15-day bug-fix support',
  ],
  Professional: [
    'Up to 8 sections',
    'Customized UI design',
    'Product or service showcase',
    'Contact enquiry form',
    'Google Analytics setup',
    '2 revision rounds',
    '30-day bug-fix support',
  ],
  Premium: [
    'Up to 12 sections',
    'Fully custom UI/UX design',
    'Interactive product showcase',
    'Booking enquiry form',
    'Advanced on-page SEO',
    'Up to 2 languages',
    '60-day bug-fix support',
  ],
  Elite: [
    'Up to 15 custom sections',
    'Bespoke Figma UI/UX design',
    'Interactive 3D elements',
    'Basic CMS',
    'Enquiry management dashboard',
    'Up to 3 languages',
    '90-day bug-fix support',
  ],
  'App Starter': [
    'Android application',
    'Up to 5 screens',
    'Standard UI/UX design',
    'WhatsApp integration',
    'Existing API integration',
    'Play Store submission assistance',
    '30-day bug-fix support',
  ],
  'App Professional': [
    'Android and iOS applications',
    'Up to 10 screens',
    'User authentication',
    'Basic backend development',
    'Push notifications',
    'Store submission assistance',
    '60-day bug-fix support',
  ],
  'App Premium': [
    'Up to 20 screens',
    'Premium Figma UI/UX design',
    'Custom backend APIs',
    'Web-based admin dashboard',
    'Payment gateway integration',
    'Booking or order management',
    '90-day bug-fix support',
  ],
  'App Enterprise': [
    'Custom screen requirements',
    'Advanced UI/UX and animations',
    'Real-time communication',
    'Live location tracking',
    'Advanced payment workflows',
    'CI/CD pipeline setup',
    '180-day bug-fix support',
  ],
  'SaaS Launch': [
    'Requirement analysis',
    'Single-tenant architecture',
    'One core business module',
    'Basic admin dashboard',
    'REST API development',
    'Cloud deployment setup',
    '30-day bug-fix support',
  ],
  'SaaS Growth': [
    'Multi-tenant architecture',
    'Up to 3 business modules',
    'Super admin dashboard',
    'Subscription plan management',
    'Payment gateway integration',
    'Business reporting',
    '60-day bug-fix support',
  ],
  'SaaS Scale': [
    'Up to 5 business modules',
    'Android and iOS companion app',
    'Advanced subscription management',
    'Automated billing workflows',
    'Advanced analytics dashboard',
    'Background job processing',
    '90-day bug-fix support',
  ],
  'SaaS Enterprise': [
    'Custom business modules',
    'Complete web and mobile ecosystem',
    'Advanced multi-tenant architecture',
    'AI-powered features',
    'Workflow automation',
    'White-label capabilities',
    '180-day bug-fix support',
  ],
  'Website Care': [
    'Up to 1 hour of changes',
    'Website health checks',
    'Minor content updates',
    'Broken link checks',
    'Basic technical support',
  ],
  'Website Growth': [
    'Up to 3 hours of changes',
    'Product and gallery updates',
    'Performance monitoring',
    'Monthly analytics report',
    'Priority support',
    'Website health checks',
  ],
  'Mobile App Care': [
    'Up to 4 development hours',
    'App health monitoring',
    'Minor UI changes',
    'Dependency maintenance',
    'Crash investigation',
    'Release assistance',
  ],
  'SaaS Product Care': [
    'Up to 8 development hours',
    'Application health monitoring',
    'API and database monitoring',
    'Security updates',
    'Backup verification',
    'Minor enhancements',
    'Priority technical support',
  ],
};

const RECOMMENDED_PLANS = new Set(['Professional', 'App Professional', 'SaaS Growth']);

function extractLimitAndExclusion(name: string, description: string): { limit: string; exclusion: string | null } {
  const parts = description.split(';').map((s) => s.trim().replace(/\.$/, ''));
  const secondaryParts = parts.length > 1 ? parts.slice(1) : [];
  const exclusionParts = secondaryParts.filter((part) =>
    /\b(no |not |excluded|excluding|separately|subject to|provider-dependent|unused hours expire)\b/i.test(part)
  );
  const exclusion = exclusionParts.length
    ? `${exclusionParts
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join('; ')}.`
    : null;

  const limitMatch =
    description.match(
      /\b(up to [a-z0-9-]+(?:\s+[a-z0-9-]+){0,4}|one\s+[a-z0-9-]+(?:\s+[a-z0-9-]+){0,3}|two\s+total\s+[a-z0-9-]+|three\s+total\s+[a-z0-9-]+|four\s+total\s+[a-z0-9-]+|five\s+total\s+[a-z0-9-]+|ten\s+total\s+[a-z0-9-]+|twelve\s+total\s+[a-z0-9-]+|fifteen\s+total\s+[a-z0-9-]+|twenty\s+total\s+[a-z0-9-]+|\d+\s+calendar\s+days|180\s+calendar\s+days|thirty\s+calendar\s+days|sixty\s+calendar\s+days|ninety\s+calendar\s+days|weekly\b[^.;]*|monthly\b[^.;]*)/i
    ) || name.match(/\b(up to \d+[^,]*|\d+-day[^,]*|\d+\s+revision[^,]*)/i);

  const rawLimit = limitMatch ? limitMatch[0].trim() : '';
  const limit = rawLimit ? rawLimit.charAt(0).toUpperCase() + rawLimit.slice(1) : 'Defined in agreed scope';
  return { limit, exclusion };
}

function resolvePlanFeatures(plan: RawPlan, byName: Map<string, RawPlan>): ResolvedFeature[] {
  const chain: RawPlan[] = [];
  const seen = new Set<string>();
  let cursor: RawPlan | undefined = plan;
  while (cursor) {
    if (seen.has(cursor.name)) {
      throw new Error(`Circular inheritance detected for plan "${cursor.name}"`);
    }
    seen.add(cursor.name);
    chain.unshift(cursor);
    if (!cursor.inherits) break;
    const parent = byName.get(cursor.inherits);
    if (!parent) {
      throw new Error(`Missing parent plan "${cursor.inherits}" referenced by "${cursor.name}"`);
    }
    cursor = parent;
  }

  const resolved: ResolvedFeature[] = [];
  const slotIndex = new Map<string, number>();

  for (const tier of chain) {
    const isCurrent = tier.name === plan.name;
    for (const feat of tier.features) {
      const rule = FEATURE_RULES[feat.name];
      if (!rule) {
        throw new Error(`Missing semantic feature rule for "${feat.name}"`);
      }

      // App Enterprise consolidates Basic reporting dashboard + Basic analytics into Business analytics.
      if (plan.name === 'App Enterprise' && tier.name === 'App Professional' && feat.name === 'Basic analytics') {
        continue;
      }
      // SaaS Enterprise consolidates Responsive web application + companion app into Complete web and mobile ecosystem.
      if (plan.name === 'SaaS Enterprise' && tier.name === 'SaaS Scale' && feat.name === 'Android and iOS companion app') {
        continue;
      }

      const { limit, exclusion } = extractLimitAndExclusion(feat.name, feat.description);
      const entry: ResolvedFeature = {
        id: `${slugify(plan.name)}-${slugify(feat.name)}`,
        slot: rule.slot,
        name: feat.name,
        description: feat.description,
        group: rule.group,
        sourcePlan: tier.name,
        inherited: !isCurrent,
        limit,
        exclusion,
      };

      if (rule.slot && slotIndex.has(rule.slot)) {
        const idx = slotIndex.get(rule.slot)!;
        const previous = resolved[idx];
        entry.replacesPlan = previous.sourcePlan;
        entry.replacesName = previous.name;
        resolved[idx] = entry;
      } else {
        if (rule.slot) slotIndex.set(rule.slot, resolved.length);
        resolved.push(entry);
      }
    }
  }

  return resolved;
}

const rawPlanByName = new Map(parsedCatalogue.plans.map((plan) => [plan.name, plan]));

export const RESOLVED_PLANS: ResolvedPlan[] = parsedCatalogue.plans.map((raw) => {
  const categoryMeta = CATEGORY_META.find((c) => c.jsonCategory === raw.category);
  if (!categoryMeta) {
    throw new Error(`Unknown plan category "${raw.category}"`);
  }

  const isMonthly = raw.timeline === 'Monthly';
  const billingSuffix: '+' | '/month' = isMonthly ? '/month' : '+';
  const features = resolvePlanFeatures(raw, rawPlanByName);
  const byFeatureName = new Map(features.map((f) => [f.name, f]));
  const highlightNames = CARD_HIGHLIGHTS[raw.name] ?? features.slice(0, 6).map((f) => f.name);
  const highlights = highlightNames
    .map((name) => byFeatureName.get(name))
    .filter((item): item is ResolvedFeature => Boolean(item));

  const revisionFeature = features.find((f) => f.slot === 'web-revisions');
  const supportFeature = features.find((f) => f.slot === 'bug-support' || f.slot === 'maint-support');
  const hoursFeature = features.find((f) => f.slot === 'maint-hours');

  const paymentMilestones =
    raw.category === 'Websites'
      ? '50% advance, 50% before launch'
      : raw.category === 'Maintenance'
        ? 'Monthly recurring billing'
        : '30% kickoff, 30% design approval, 30% development/UAT, 10% before launch';

  const groupedFeatures = FEATURE_GROUPS.map((group) => ({
    group,
    items: features.filter((f) => f.group === group),
  })).filter((section) => section.items.length > 0);

  return {
    id: slugify(raw.name),
    categoryId: categoryMeta.id,
    category: raw.category,
    categoryTabLabel: categoryMeta.tabLabel,
    name: raw.name,
    tagline: PLAN_TAGLINES[raw.name] ?? '',
    price: raw.price,
    formattedPrice: formatINR(raw.price, billingSuffix),
    billingType: isMonthly ? 'Monthly recurring' : 'One-time starting price',
    billingSuffix,
    timeline: raw.timeline,
    inherits: raw.inherits,
    recommended: RECOMMENDED_PLANS.has(raw.name),
    features,
    highlights,
    remainingCount: Math.max(0, features.length - highlights.length),
    revisionAllowance: revisionFeature ? revisionFeature.name : raw.category === 'Maintenance' ? 'Per monthly hour allowance' : 'Agreed per proposal milestone',
    supportDuration: supportFeature ? supportFeature.name : 'Agreed business hours',
    maintenanceHours: hoursFeature ? hoursFeature.name : null,
    paymentMilestones,
    groupedFeatures,
  };
});

export function getPlansByCategory(categoryId: CategoryId): ResolvedPlan[] {
  return RESOLVED_PLANS.filter((plan) => plan.categoryId === categoryId);
}

const ADDON_CATEGORY_MAP: Record<string, AddonCategory> = {
  'Additional website section': 'Website enhancements',
  'Additional website page': 'Website enhancements',
  'Website multilingual support': 'Website enhancements',
  'Advanced website animations': 'Website enhancements',
  'Interactive 3D website elements': 'Website enhancements',
  'Booking enquiry integration': 'Website enhancements',
  'Basic CMS integration': 'Website enhancements',

  'Additional mobile app screen': 'Mobile application enhancements',
  'Mobile multilingual support': 'Mobile application enhancements',
  'Push notification integration': 'Mobile application enhancements',

  'Business logo design': 'Branding and UI/UX',
  'Custom Figma website design': 'Branding and UI/UX',
  'Custom mobile UI/UX design': 'Branding and UI/UX',
  'QR code business branding': 'Branding and UI/UX',

  'Payment gateway integration': 'Integrations',
  'WhatsApp Business API integration': 'Integrations',

  'AI chatbot integration': 'AI and automation',
  'Custom AI automation': 'AI and automation',

  'Custom admin dashboard': 'SaaS enhancements',
  'Additional SaaS business module': 'SaaS enhancements',

  'Website speed optimization': 'Performance and SEO',
  'Advanced SEO setup': 'Performance and SEO',
};

export const PRICING_ADDONS: PricingAddon[] = parsedCatalogue.addons.map((addon) => {
  const { exclusion } = extractLimitAndExclusion(addon.name, addon.description);
  return {
    id: slugify(addon.name),
    name: addon.name,
    price: addon.price,
    formattedPrice: formatINR(addon.price, '+'),
    description: addon.description,
    limitation: exclusion,
    category: ADDON_CATEGORY_MAP[addon.name] ?? 'Website enhancements',
  };
});

export const COMMERCIAL_TERMS: string[] = parsedCatalogue.terms;
export const CATALOGUE_STATUS = parsedCatalogue.status;

function hasFeature(plan: ResolvedPlan, name: string): boolean {
  return plan.features.some((f) => f.name === name);
}

function getFeatureNameBySlot(plan: ResolvedPlan, slot: string, fallback = 'Not included'): string {
  return plan.features.find((f) => f.slot === slot)?.name ?? fallback;
}

export function getComparisonMatrix(categoryId: CategoryId): { plans: ResolvedPlan[]; rows: ComparisonRow[] } {
  const plans = getPlansByCategory(categoryId);

  if (categoryId === 'websites') {
    return {
      plans,
      rows: [
        { label: 'Starting price', values: plans.map((p) => p.formattedPrice) },
        {
          label: 'Website sections',
          values: plans.map((p) => {
            const f = getFeatureNameBySlot(p, 'web-sections');
            return f === 'Single-page website' ? 'Up to 5 sections (1 URL)' : f;
          }),
        },
        { label: 'Design customization', values: plans.map((p) => getFeatureNameBySlot(p, 'web-design')) },
        { label: 'SEO', values: plans.map((p) => getFeatureNameBySlot(p, 'web-seo')) },
        {
          label: 'Animations',
          values: plans.map((p) => getFeatureNameBySlot(p, 'web-animations', 'Static layout')),
        },
        {
          label: 'Booking enquiries',
          values: plans.map((p) =>
            hasFeature(p, 'Booking enquiry form')
              ? 'Booking enquiry form (no engine)'
              : hasFeature(p, 'Contact enquiry form')
                ? 'Contact enquiry form'
                : 'WhatsApp & call buttons'
          ),
        },
        {
          label: 'Multilingual support',
          values: plans.map((p) => getFeatureNameBySlot(p, 'shared-languages', '1 language')),
        },
        {
          label: 'CMS',
          values: plans.map((p) => (hasFeature(p, 'Basic CMS') ? 'Up to 3 content types' : 'Not included')),
        },
        {
          label: 'Admin dashboard',
          values: plans.map((p) =>
            hasFeature(p, 'Enquiry management dashboard') ? 'Enquiry management (1 admin role)' : 'Not included'
          ),
        },
        { label: 'Revision allowance', values: plans.map((p) => getFeatureNameBySlot(p, 'web-revisions')) },
        { label: 'Post-launch support', values: plans.map((p) => getFeatureNameBySlot(p, 'bug-support')) },
      ],
    };
  }

  if (categoryId === 'mobile-apps') {
    return {
      plans,
      rows: [
        { label: 'Starting price', values: plans.map((p) => p.formattedPrice) },
        { label: 'Supported platforms', values: plans.map((p) => getFeatureNameBySlot(p, 'app-platform')) },
        { label: 'Screens', values: plans.map((p) => getFeatureNameBySlot(p, 'app-screens')) },
        {
          label: 'Authentication',
          values: plans.map((p) => (hasFeature(p, 'User authentication') ? '1 login method & session' : 'Not included')),
        },
        {
          label: 'Backend development',
          values: plans.map((p) => {
            const f = getFeatureNameBySlot(p, 'app-backend');
            if (f === 'Existing API integration') return 'Up to 3 existing APIs';
            if (f === 'Basic backend development') return 'Up to 10 API endpoints';
            if (f === 'Custom backend APIs') return 'Up to 25 API endpoints';
            return f;
          }),
        },
        {
          label: 'Database integration',
          values: plans.map((p) => (hasFeature(p, 'Database integration') ? 'Schema & migrations' : 'Not included')),
        },
        {
          label: 'Notifications',
          values: plans.map((p) => {
            const push = hasFeature(p, 'Push notifications');
            const email = hasFeature(p, 'Email notifications');
            if (push && email) return 'Push (2 events) & Email (3 templates)';
            if (push) return 'Push (2 event types)';
            return 'Not included';
          }),
        },
        {
          label: 'Admin dashboard',
          values: plans.map((p) => getFeatureNameBySlot(p, 'app-admin', 'Not included')),
        },
        {
          label: 'Payments',
          values: plans.map((p) => getFeatureNameBySlot(p, 'shared-payments', 'Not included')),
        },
        {
          label: 'Maps',
          values: plans.map((p) => getFeatureNameBySlot(p, 'app-maps', 'Not included')),
        },
        { label: 'Support', values: plans.map((p) => getFeatureNameBySlot(p, 'bug-support')) },
      ],
    };
  }

  if (categoryId === 'saas-products') {
    return {
      plans,
      rows: [
        { label: 'Starting price', values: plans.map((p) => p.formattedPrice) },
        { label: 'Business modules', values: plans.map((p) => getFeatureNameBySlot(p, 'saas-modules')) },
        { label: 'Tenant architecture', values: plans.map((p) => getFeatureNameBySlot(p, 'saas-tenancy')) },
        { label: 'User roles', values: plans.map((p) => getFeatureNameBySlot(p, 'saas-roles')) },
        {
          label: 'Admin dashboard',
          values: plans.map((p) =>
            hasFeature(p, 'Advanced super admin panel')
              ? 'Advanced super admin + module views'
              : hasFeature(p, 'Super admin dashboard')
                ? 'Super admin + module views'
                : 'Basic admin (up to 3 views)'
          ),
        },
        {
          label: 'Subscription management',
          values: plans.map((p) => getFeatureNameBySlot(p, 'saas-subscriptions', 'Not included')),
        },
        {
          label: 'Payments',
          values: plans.map((p) =>
            hasFeature(p, 'Advanced billing and invoicing')
              ? 'Gateway + automated billing & invoicing'
              : hasFeature(p, 'Automated billing workflows')
                ? 'Gateway + automated renewals'
                : hasFeature(p, 'Payment gateway integration')
                  ? '1 gateway + webhooks'
                  : 'Not included'
          ),
        },
        {
          label: 'Mobile applications',
          values: plans.map((p) =>
            hasFeature(p, 'Complete web and mobile ecosystem')
              ? 'Full web & mobile workflows'
              : hasFeature(p, 'Android and iOS companion app')
                ? 'Companion app (up to 10 screens)'
                : 'Responsive web only'
          ),
        },
        {
          label: 'Analytics',
          values: plans.map((p) => getFeatureNameBySlot(p, 'saas-reporting')),
        },
        {
          label: 'Automation',
          values: plans.map((p) =>
            hasFeature(p, 'Workflow automation')
              ? 'Workflow automation & background jobs'
              : hasFeature(p, 'Background job processing')
                ? 'Background job processing'
                : 'Standard CRUD & webhooks'
          ),
        },
        { label: 'Support', values: plans.map((p) => getFeatureNameBySlot(p, 'bug-support')) },
      ],
    };
  }

  return {
    plans,
    rows: [
      { label: 'Monthly price', values: plans.map((p) => p.formattedPrice) },
      { label: 'Development hours', values: plans.map((p) => getFeatureNameBySlot(p, 'maint-hours')) },
      {
        label: 'Monitoring frequency',
        values: plans.map((p) => {
          if (p.name === 'Website Care') return 'Monthly health & link checks';
          if (p.name === 'Website Growth') return 'Monthly health, link & speed checks';
          if (p.name === 'Mobile App Care') return 'Weekly crash & flow reviews';
          return 'Weekly app, API, DB & backup reviews';
        }),
      },
      { label: 'Technical support', values: plans.map((p) => getFeatureNameBySlot(p, 'maint-support')) },
      {
        label: 'Response targets',
        values: plans.map((p) => {
          if (p.name === 'Website Care') return '2 business days (Mon–Fri, 10–6 IST)';
          if (p.name === 'Website Growth' || p.name === 'Mobile App Care') return '1 business day (Mon–Fri, 10–6 IST)';
          return '4 business hours (Mon–Fri, 10–6 IST)';
        }),
      },
      {
        label: 'Security maintenance',
        values: plans.map((p) =>
          hasFeature(p, 'Security updates')
            ? 'Monthly vulnerability review & patches'
            : hasFeature(p, 'Dependency maintenance')
              ? 'Compatible dependency patches'
              : 'Via monthly hour allowance'
        ),
      },
      {
        label: 'Backup verification',
        values: plans.map((p) =>
          hasFeature(p, 'Backup verification') ? 'Weekly status + monthly sample restore' : 'Not included'
        ),
      },
    ],
  };
}

export const MAINTENANCE_CONCEPT_GUIDE: Array<{ title: string; summary: string }> = [
  {
    title: 'Application monitoring',
    summary: 'Scheduled availability, key page, crash log and basic resource checks using available tools — never staffed 24/7 operations or uptime guarantees.',
  },
  {
    title: 'API and database monitoring',
    summary: 'Weekly review of API errors, latency, database connectivity, slow queries and storage usage on SaaS Product Care; major scaling is separately scoped.',
  },
  {
    title: 'Development hours',
    summary: 'Shared monthly allowance (1 / 3 / 4 / 8 hours) covering investigation, coding, testing, deployment and remediation; unused hours expire each month.',
  },
  {
    title: 'Bug investigation',
    summary: 'Triage and reproduction of reported defects or crashes using available logs; remediation draws from your monthly development hour allowance.',
  },
  {
    title: 'Security updates',
    summary: 'Monthly vulnerability reviews and compatible dependency patches within your allowance; excludes penetration testing, certifications and major upgrades.',
  },
  {
    title: 'Backup verification',
    summary: 'Weekly verification of existing configured backup status and monthly sample restore checks on SaaS Product Care; storage and disaster recovery excluded.',
  },
  {
    title: 'Minor enhancements',
    summary: 'Small text, UI, form, validation or gallery adjustments within existing structure and your monthly hour allowance; excludes new modules.',
  },
  {
    title: 'Technical support',
    summary: 'Email or WhatsApp acknowledgement targets during business hours (Mon–Fri, 10 AM–6 PM IST, excluding holidays) — not resolution SLAs.',
  },
  {
    title: 'New feature development',
    summary: 'New pages, modules, major integrations or work beyond your monthly hours require a separate written quote approval before execution.',
  },
];

export type PricingFAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const PRICING_FAQ_ITEMS: PricingFAQItem[] = [
  {
    id: 'starting-vs-final',
    question: 'Why are package prices shown as starting prices?',
    answer:
      'All development prices are indicative starting prices in INR. Final scope, price and delivery timeline depend on agreed features, integrations and complexity, and are confirmed in a signed proposal before work starts.',
  },
  {
    id: 'hosting-domains',
    question: 'Are hosting, domains and cloud infrastructure included?',
    answer:
      'No. Customer-owned domain registration, hosting, cloud infrastructure, database storage and SSL provider fees are separate from development and maintenance fees, though we set up deployment on your supported account.',
  },
  {
    id: 'third-party-fees',
    question: 'What third-party charges are excluded?',
    answer:
      'Applicable taxes and third-party provider charges — including email providers, SMS/WhatsApp Business APIs, push/maps APIs, AI model usage, app store developer accounts and payment gateway fees — are billed separately by those providers.',
  },
  {
    id: 'payment-milestones',
    question: 'How do payment milestones work?',
    answer:
      'Website projects follow a 50% advance and 50% before launch schedule. Mobile app and SaaS projects follow 30% at kickoff, 30% at design approval, 30% at development/UAT and 10% before launch.',
  },
  {
    id: 'source-ownership',
    question: 'When do we receive source code ownership?',
    answer:
      'Custom project source code is handed over after full payment is completed, subject to applicable third-party and open-source licenses.',
  },
  {
    id: 'revisions',
    question: 'How are revision rounds counted?',
    answer:
      'Each included revision round covers one consolidated feedback batch within the approved scope (1 to 4 rounds depending on your website plan). Requests outside approved scope are quoted separately.',
  },
  {
    id: 'bug-fix-support',
    question: 'What does post-launch bug-fix support cover?',
    answer:
      'Post-launch bug-fix support (15 to 180 calendar days depending on package) covers reproducible defects in delivered scope only. It does not cover new features, third-party outages or customer-side changes.',
  },
  {
    id: 'maintenance-hours',
    question: 'How do monthly maintenance hours and expiry work?',
    answer:
      'Website Care (1 hr), Website Growth (3 hrs), Mobile App Care (4 hrs) and SaaS Product Care (8 hrs) include shared monthly hours for investigation, implementation, testing, deployment and remediation. Unused hours expire at month-end with no rollover.',
  },
  {
    id: 'additional-work',
    question: 'What happens if we need work beyond our package or monthly hours?',
    answer:
      'Additional features, integrations or development beyond your included allowance are never billed automatically — extra work proceeds only after your written approval of a separate quote.',
  },
  {
    id: 'monitoring-limits',
    question: 'Does maintenance include 24/7 monitoring or guaranteed uptime?',
    answer:
      'No. Monitoring covers scheduled weekly or monthly reviews of available metrics during proposed support hours (Mon–Fri, 10 AM–6 PM IST, excluding holidays). Initial response targets are acknowledgements, not resolution SLAs, with no uptime or store-approval guarantees.',
  },
  {
    id: 'custom-requirements',
    question: 'Can we request custom requirements or combine add-ons?',
    answer:
      'Yes. You can start from any base package, add scoped enhancements from Additional Services, or request an Enterprise proposal with custom module counts, screen limits and integrations.',
  },
];

export function buildPlanEnquiryMessage(plan: ResolvedPlan): string {
  return [
    'Hello Craft & Code Labs,',
    '',
    `I am interested in the ${plan.name} (${plan.categoryTabLabel}) package at ${plan.formattedPrice} (${plan.billingType}).`,
    'I would like to discuss the included services and my project requirements.',
    '',
    'Please share further details.',
  ].join('\n');
}

export function buildAddonEnquiryMessage(addon: PricingAddon): string {
  return [
    'Hello Craft & Code Labs,',
    '',
    `I am interested in the ${addon.name} (${addon.category}) add-on starting at ${addon.formattedPrice}.`,
    'I would like to discuss how this can be scoped for my project.',
    '',
    'Please share further details.',
  ].join('\n');
}
