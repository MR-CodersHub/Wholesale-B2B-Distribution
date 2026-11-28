/**
 * TradeAxis Centralized Wholesale Services Data Store
 * Single source of truth for both services.html and service-details.html.
 * Editable array of 8 B2B service definitions (no fabricated pricing, SLAs, or stock guarantees).
 */
(function () {
  const SERVICE_CATEGORIES = [
    { id: 'all', label: 'All Services', countLabel: '8 Services' },
    { id: 'Wholesale Supply', label: 'Wholesale Supply', countLabel: '2 Services' },
    { id: 'Bulk Orders', label: 'Bulk Orders', countLabel: '1 Service' },
    { id: 'Distribution', label: 'Distribution', countLabel: '1 Service' },
    { id: 'Business Partnerships', label: 'Business Partnerships', countLabel: '2 Services' },
    { id: 'Logistics & Support', label: 'Logistics & Support', countLabel: '2 Services' },
  ];

  const ICONS = {
    sourcing:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    bulk:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M9 4v6"/><path d="M15 4v6"/></svg>',
    distribution:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/></svg>',
    partnerships:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    warehouse:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 12 4l9 5v11H3z"/><path d="M8 20v-7h8v7"/></svg>',
    logistics:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    procurement:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
    consultation:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    checkGrid:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  };

  function makeStandardPlans(midFocusText, customFocusText) {
    return [
      {
        tier: 'Plan 01',
        name: 'STANDARD ENQUIRY',
        priceLabel: 'Enquire for Details',
        recommended: false,
        description: 'Suitable for businesses beginning their wholesale product or service exploration.',
        items: [
          'Initial service discussion',
          'Requirement understanding',
          'Basic coordination overview',
        ],
        ctaText: 'Discuss Standard Enquiry',
      },
      {
        tier: 'Plan 02',
        name: 'BUSINESS SUPPORT',
        priceLabel: 'Discuss Requirements',
        recommended: true,
        description: 'Designed for active commercial teams planning recurring sourcing or structured supply.',
        items: [
          'More detailed requirement discussion',
          midFocusText || 'Product or supply coordination',
          'Business enquiry assistance',
        ],
        ctaText: 'Request Business Support',
      },
      {
        tier: 'Plan 03',
        name: 'CUSTOM BUSINESS SOLUTION',
        priceLabel: 'Custom Quote',
        recommended: false,
        description: 'Tailored around multi-location operations, bulk programmes, or ongoing partner channels.',
        items: [
          'Tailored requirement discussion',
          customFocusText || 'Bulk and distribution enquiries',
          'Customized coordination discussion',
        ],
        ctaText: 'Request Custom Solution',
      },
    ];
  }

  const SERVICES = [
    {
      id: 'wholesale-sourcing',
      number: '01',
      title: 'Wholesale Product Sourcing',
      category: 'Wholesale Supply',
      shortDescription:
        'Explore suitable wholesale product categories and sourcing opportunities for your business requirements.',
      fullDescription: [
        'Finding consistent wholesale product lines often slows down retail buyers and growing commercial teams when product specifications, packaging readiness, and supplier communication sit across scattered channels.',
        'TradeAxis Wholesale Product Sourcing gives your team a single structured path to review commercial staples, packaging cartons, industrial storage groups, hardware goods, and multi-category wholesale assortments.',
        'Whether your business needs to supplement existing storefront inventory or prepare for an upcoming commercial rollout, our team aligns directly with your brief so suitable product options are identified cleanly.',
      ],
      thumbnail:
        'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=85',
      heroImage:
        'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=85',
      icon: ICONS.sourcing,
      features: [
        {
          title: 'Multi-Category Product Access',
          description:
            'Explore industrial storage, commercial packaging, trade hardware, and operational staples from one B2B directory.',
          icon: ICONS.checkGrid,
        },
        {
          title: 'Requirement-Led Matching',
          description:
            'Share target product types and volume goals so sourcing discussions stay relevant to your actual business model.',
          icon: ICONS.compass,
        },
        {
          title: 'Category Consistency Check',
          description:
            'Structured presentation helps teams evaluate recurring assortment fit prior to placing formal purchasing enquiries.',
          icon: ICONS.shield,
        },
        {
          title: 'Clear B2B Enquiry Dialogue',
          description:
            'Direct representative communication simplifies category clarifications without complicated storefront checkout flows.',
          icon: ICONS.consultation,
        },
      ],
      workflow: [
        {
          step: '01',
          title: 'Share Category Needs',
          description: 'Outline the product types, intended commercial use, and rough volume scope.',
          icon: ICONS.procurement,
        },
        {
          step: '02',
          title: 'Requirement Review',
          description: 'Our team evaluates your inquiry and aligns relevant wholesale category groups.',
          icon: ICONS.compass,
        },
        {
          step: '03',
          title: 'Explore Matched Options',
          description: 'Review suitable product assortments and discuss pack or supply possibilities.',
          icon: ICONS.sourcing,
        },
        {
          step: '04',
          title: 'Coordinate Next Steps',
          description: 'Confirm enquiry direction and establish clear B2B follow-up with TradeAxis.',
          icon: ICONS.layers,
        },
      ],
      pricingPlans: makeStandardPlans(
        'Multi-category product matching',
        'Custom wholesale sourcing frameworks'
      ),
      faqs: [
        {
          question: 'Which product categories can we enquire about through Wholesale Product Sourcing?',
          answer:
            'You can enquire across industrial storage, corrugated and protective packaging supplies, commercial hardware tools, warehouse handling essentials, and general commercial staples.',
        },
        {
          question: 'Does submitting a sourcing enquiry confirm stock or lock pricing automatically?',
          answer:
            'No. Every enquiry starts a structured B2B discussion where our team clarifies current category options, volume terms, and potential supply schedules directly with you.',
        },
        {
          question: 'Can small or growing retailers submit multi-category sourcing requests?',
          answer:
            'Yes. We work with established commercial operations, regional resellers, and developing retail stores exploring dependable wholesale product groupings.',
        },
        {
          question: 'How detailed does our product brief need to be initially?',
          answer:
            'Even an overview of the categories you are exploring and expected purchasing cadence is enough to open a productive initial conversation.',
        },
        {
          question: 'Can we bundle packaging supplies alongside core commercial goods in one enquiry?',
          answer:
            'Yes, you can specify multiple category needs inside a single consultation or Contact page submission.',
        },
      ],
      useCases: [
        {
          title: 'Retail Stores',
          description: 'Merchandise and operational supplies organized for repeat shelf replenishment.',
          image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Dealers & Resellers',
          description: 'Multi-category wholesale assortments suited for regional reseller networks.',
          image: 'https://images.unsplash.com/photo-1721937127582-ed331de95a04?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Commercial Businesses',
          description: 'Direct procurement alignment for operational supplies and back-office staples.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85',
        },
      ],
      ctaTitle: 'Ready to Discuss Wholesale Product Sourcing?',
      ctaDescription:
        'Share your product category interests with our desk to explore tailored wholesale sourcing options.',
      ctaButtonText: 'Enquire About Product Sourcing',
    },
    {
      id: 'bulk-order-management',
      number: '02',
      title: 'Bulk Order Management',
      category: 'Bulk Orders',
      shortDescription: 'Discuss bulk purchasing requirements and coordinate business order enquiries.',
      fullDescription: [
        'Handling larger wholesale volumes demands clearer communication than standard retail checkout forms can support. Quantities shift across branches, seasonal peaks, and regional launches.',
        'Through TradeAxis Bulk Order Management, your procurement desk discusses full carton needs, multi-SKU consolidation, and structured batch timing directly with a dedicated contact.',
        'Rather than guessing availability or managing multiple disjointed threads, every bulk enquiry follows a repeatable review path built around transparency and commercial clarity.',
      ],
      thumbnail:
        'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?auto=format&fit=crop&w=1000&q=85',
      heroImage:
        'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?auto=format&fit=crop&w=1600&q=85',
      icon: ICONS.bulk,
      features: [
        {
          title: 'Structured Volume Enquiries',
          description:
            'Present full-carton, pallet-level, or recurring multi-batch quantity requirements cleanly.',
          icon: ICONS.bulk,
        },
        {
          title: 'Consolidated Multi-Item Planning',
          description:
            'Combine complementary packaging, storage, or utility products within a unified bulk discussion.',
          icon: ICONS.layers,
        },
        {
          title: 'Clear Dispatch Coordination Window',
          description:
            'Discuss realistic readiness schedules and receiving constraints before finalizing purchasing steps.',
          icon: ICONS.logistics,
        },
        {
          title: 'Dedicated Enquiry Follow-Up',
          description:
            'Work directly with commercial coordinators rather than navigating automated consumer checkout queues.',
          icon: ICONS.consultation,
        },
      ],
      workflow: [
        {
          step: '01',
          title: 'Submit Bulk Brief',
          description: 'Send target product groups, estimated carton volume, and destination overview.',
          icon: ICONS.procurement,
        },
        {
          step: '02',
          title: 'Volume Evaluation',
          description: 'Our team reviews pack configuration options and category feasibility.',
          icon: ICONS.bulk,
        },
        {
          step: '03',
          title: 'Align Supply Options',
          description: 'Discuss proposed timelines, batch splits, and relevant wholesale terms.',
          icon: ICONS.compass,
        },
        {
          step: '04',
          title: 'Confirm Coordination',
          description: 'Decide on the next commercial steps with complete documentation clarity.',
          icon: ICONS.shield,
        },
      ],
      pricingPlans: makeStandardPlans(
        'Structured bulk volume coordination',
        'Multi-batch and scheduled order planning'
      ),
      faqs: [
        {
          question: 'Is there a fixed minimum order quantity displayed on the website?',
          answer:
            'Minimum order expectations vary by product line and destination context, so exact volume details are discussed transparently during enquiry review.',
        },
        {
          question: 'Can we request mixed categories within one bulk order discussion?',
          answer:
            'Yes. Commercial teams frequently combine storage, packaging cartons, and operational supplies inside a consolidated enquiry.',
        },
        {
          question: 'How does Bulk Order Management differ from an online shopping cart?',
          answer:
            'B2B purchasing often depends on delivery docking, batch scheduling, and custom volume conversations, so we replace rigid carts with structured direct consultation.',
        },
        {
          question: 'Can seasonal or campaign-based bulk schedules be discussed in advance?',
          answer:
            'Yes, early requirement sharing gives our team lead time to discuss suitable supply alignment ahead of peak demand.',
        },
        {
          question: 'What happens after I submit a Bulk Order enquiry on the Contact page?',
          answer:
            'Our commercial desk reviews your stated categories and responds to clarify product scope and next discussion steps.',
        },
      ],
      useCases: [
        {
          title: 'Bulk Buyers',
          description: 'Volume-driven commercial purchasers needing structured multi-carton enquiries.',
          image: 'https://images.unsplash.com/photo-1513672494107-cd9d848a383e?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Retail Store Chains',
          description: 'Multi-branch restocking planned across coordinated seasonal waves.',
          image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Commercial Enterprises',
          description: 'Centralized procurement offices managing operational bulk supplies.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85',
        },
      ],
      ctaTitle: 'Ready to Discuss Bulk Order Management?',
      ctaDescription:
        'Send your quantity requirements and target categories to start a tailored bulk order consultation.',
      ctaButtonText: 'Enquire About Bulk Orders',
    },
    {
      id: 'distribution-support',
      number: '03',
      title: 'Distribution Support',
      category: 'Distribution',
      shortDescription:
        'Explore distribution-related supply opportunities and business coordination support.',
      fullDescription: [
        'Serving regional storefronts and sub-dealers requires dependable downstream supply visibility. Without coordinated batch staging and clear scheduling dialogue, distribution hubs absorb unnecessary delays.',
        'TradeAxis Distribution Support focuses on aligning product groupings, carton readiness, and coordination workflows tailored for commercial distributors and regional stockists.',
        'Our approach centers on open B2B communication so distribution teams understand realistic category flow as their territory presence grows.',
      ],
      thumbnail:
        'https://images.unsplash.com/photo-1721937127582-ed331de95a04?auto=format&fit=crop&w=1000&q=85',
      heroImage:
        'https://images.unsplash.com/photo-1721937127582-ed331de95a04?auto=format&fit=crop&w=1600&q=85',
      icon: ICONS.distribution,
      features: [
        {
          title: 'Territory Supply Alignment',
          description:
            'Explore how wholesale categories fit downstream dealer and regional stockist demand.',
          icon: ICONS.distribution,
        },
        {
          title: 'Repeatable Dispatch Readiness',
          description:
            'Emphasize organized palletization and carton labeling aligned with distributor receiving.',
          icon: ICONS.bulk,
        },
        {
          title: 'Category Expansion Planning',
          description:
            'Evaluate adjacent product groups as existing distribution channels broaden their catalogue.',
          icon: ICONS.layers,
        },
        {
          title: 'Responsive Coordination Desk',
          description:
            'Keep clear, consistent dialogue between distribution leads and our supply coordinators.',
          icon: ICONS.consultation,
        },
      ],
      workflow: [
        {
          step: '01',
          title: 'Describe Distribution Scope',
          description: 'Share regional coverage, customer segment focus, and priority product groups.',
          icon: ICONS.compass,
        },
        {
          step: '02',
          title: 'Evaluate Supply Fit',
          description: 'Our team reviews category compatibility with your downstream buyer network.',
          icon: ICONS.sourcing,
        },
        {
          step: '03',
          title: 'Discuss Staging Flow',
          description: 'Explore batch cadence, packaging formats, and handling preferences.',
          icon: ICONS.logistics,
        },
        {
          step: '04',
          title: 'Plan Distribution Steps',
          description: 'Agree on next business review points to support ongoing coordination.',
          icon: ICONS.distribution,
        },
      ],
      pricingPlans: makeStandardPlans(
        'Regional distribution supply alignment',
        'Multi-territory distributor coordination'
      ),
      faqs: [
        {
          question: 'Who is TradeAxis Distribution Support intended for?',
          answer:
            'It is structured for regional distributors, wholesale sub-stockists, and commercial supply firms supplying downstream retail or trade customers.',
        },
        {
          question: 'Do we need an existing nationwide network before enquiring?',
          answer:
            'No. We welcome discussions with focused local or regional distributors as well as expanding multi-hub operators.',
        },
        {
          question: 'Can packaging and carton staging be aligned to distributor dock preferences?',
          answer:
            'Staging preferences and carton preparation requirements can be discussed directly during service coordination.',
        },
        {
          question: 'Does TradeAxis guarantee exclusive geographic territories upon inquiry?',
          answer:
            'Territory expectations and partnership parameters are evaluated case-by-case through formal business conversation rather than automated claims.',
        },
        {
          question: 'Can distributors review multiple TradeAxis categories before narrowing focus?',
          answer:
            'Yes, you can explore the full product catalogue first and specify your priority groups during consultation.',
        },
      ],
      useCases: [
        {
          title: 'Regional Distributors',
          description: 'Stockists bridging primary wholesale goods to local retail networks.',
          image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Dealers & Resellers',
          description: 'Trade intermediaries organizing recurring category deliveries.',
          image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Warehouse Operators',
          description: 'Distribution hubs integrating commercial supplies into scheduled outbound runs.',
          image: 'https://images.unsplash.com/photo-1586528116493-a0253255523a?auto=format&fit=crop&w=900&q=85',
        },
      ],
      ctaTitle: 'Ready to Discuss Distribution Support?',
      ctaDescription:
        'Connect with our team to explore wholesale distribution coordination aligned to your territory.',
      ctaButtonText: 'Enquire About Distribution Support',
    },
    {
      id: 'dealer-partnerships',
      number: '04',
      title: 'Dealer & Distributor Partnerships',
      category: 'Business Partnerships',
      shortDescription:
        'Discover opportunities to develop dealer and distributor business relationships.',
      fullDescription: [
        'Long-term B2B trade thrives when wholesalers and independent dealers understand each other’s growth roadmap, stocking constraints, and customer commitments.',
        'TradeAxis Dealer & Distributor Partnerships provides a dedicated pathway for prospective resellers, trade stockists, and distribution firms looking to collaborate closely with our commercial team.',
        'We focus on mutual transparency, flexible opening discussions, and responsive partner communication built to support sustainable business development.',
      ],
      thumbnail:
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=85',
      heroImage:
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=85',
      icon: ICONS.partnerships,
      features: [
        {
          title: 'Direct Partnership Onboarding Dialogue',
          description:
            'Explore dealer alignment cleanly with representatives focused on long-term B2B synergy.',
          icon: ICONS.partnerships,
        },
        {
          title: 'Portfolio Breadth for Resellers',
          description:
            'Identify which storage, hardware, or packaging groups fit your local commercial audience.',
          icon: ICONS.checkGrid,
        },
        {
          title: 'Growth-Stage Flexibility',
          description:
            'Discuss realistic opening volumes and expand scope over time as client demand builds.',
          icon: ICONS.layers,
        },
        {
          title: 'Consistent Partner Support',
          description:
            'Maintain a responsive communication channel for catalogue updates and ongoing coordination.',
          icon: ICONS.shield,
        },
      ],
      workflow: [
        {
          step: '01',
          title: 'Introduce Your Business',
          description: 'Share your company profile, trade sector focus, and partner objectives.',
          icon: ICONS.partnerships,
        },
        {
          step: '02',
          title: 'Alignment Call',
          description: 'Discuss target product lines and regional dealer dynamics with our team.',
          icon: ICONS.consultation,
        },
        {
          step: '03',
          title: 'Define Collaboration Scope',
          description: 'Review practical ways to structure product enquiries and recurring reviews.',
          icon: ICONS.procurement,
        },
        {
          step: '04',
          title: 'Build Ongoing Trade',
          description: 'Proceed with coordinated wholesale communication as your accounts expand.',
          icon: ICONS.distribution,
        },
      ],
      pricingPlans: makeStandardPlans(
        'Dealer alignment & product portfolio planning',
        'Strategic distributor collaboration discussions'
      ),
      faqs: [
        {
          question: 'What types of businesses qualify to apply as a TradeAxis dealer partner?',
          answer:
            'Registered trade dealers, regional distributors, commercial hardware suppliers, and established retail supply outfits are welcome to initiate partnership discussions.',
        },
        {
          question: 'Are partnership approvals automatic upon filling out the contact form?',
          answer:
            'No. Submitting an enquiry begins an exploratory B2B discussion where both teams align on categories, expectations, and mutual suitability.',
        },
        {
          question: 'Can small or growing dealers start with a single product category?',
          answer:
            'Yes, many partners focus initially on packaging or storage essentials before introducing broader lines.',
        },
        {
          question: 'Does TradeAxis offer co-branded or partner-level support materials?',
          answer:
            'Specific partner enablement requests can be raised during partnership consultation so suitable options are explored.',
        },
        {
          question: 'How should an interested distributor prepare for the first conversation?',
          answer:
            'Having a brief summary of the industries you serve, target product families, and delivery region makes initial discussion especially productive.',
        },
      ],
      useCases: [
        {
          title: 'Dealers & Resellers',
          description: 'Trade dealers expanding commercial supply shelves with dependable wholesale groups.',
          image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Regional Wholesalers',
          description: 'Multi-account wholesalers aligning supplementary B2B product ranges.',
          image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Small & Growing Businesses',
          description: 'Emerging commercial supply ventures building structured supplier relationships.',
          image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=85',
        },
      ],
      ctaTitle: 'Ready to Discuss Dealer & Distributor Partnerships?',
      ctaDescription:
        'Start a partnership dialogue with TradeAxis to explore collaborative dealer and distribution opportunities.',
      ctaButtonText: 'Enquire About Partnerships',
    },
    {
      id: 'warehouse-inventory',
      number: '05',
      title: 'Warehouse & Inventory Solutions',
      category: 'Logistics & Support',
      shortDescription:
        'Explore warehouse-related products and inventory requirements for commercial operations.',
      fullDescription: [
        'Productive warehouses balance clean storage layout with reliable container, racking, and material-handling readiness. Piecemeal purchasing across uncoordinated vendors often creates mismatched bay sizing and workflow friction.',
        'TradeAxis Warehouse & Inventory Solutions helps operations leads explore wholesale containers, storage racks, pallet packaging, and day-to-day warehouse staples under one commercial umbrella.',
        'Our coordination desk listens to your facility layout and restocking goals before suggesting aligned wholesale category options.',
      ],
      thumbnail:
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
      heroImage:
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85',
      icon: ICONS.warehouse,
      features: [
        {
          title: 'Storage Container & Racking Focus',
          description:
            'Explore organized bins, bulk totes, and industrial shelving aligned to commercial bays.',
          icon: ICONS.warehouse,
        },
        {
          title: 'Handling & Consumable Continuity',
          description:
            'Keep stretch wrap, corrugated cartons, and floor handling essentials aligned with daily dispatch.',
          icon: ICONS.bulk,
        },
        {
          title: 'Facility Fit Discussions',
          description:
            'Communicate aisle constraints, pallet workflows, and staging zone needs directly.',
          icon: ICONS.compass,
        },
        {
          title: 'Scalable Commercial Enquiries',
          description:
            'Coordinate single-facility upgrades or multi-depot warehouse restocking discussions.',
          icon: ICONS.layers,
        },
      ],
      workflow: [
        {
          step: '01',
          title: 'Outline Facility Scope',
          description: 'Share storage categories, racking needs, and inventory replenishment frequency.',
          icon: ICONS.warehouse,
        },
        {
          step: '02',
          title: 'Category Assessment',
          description: 'Review storage container, rack, and handling product groupings.',
          icon: ICONS.checkGrid,
        },
        {
          step: '03',
          title: 'Supply Consultation',
          description: 'Discuss pack volumes and delivery scheduling suitable for your dock.',
          icon: ICONS.consultation,
        },
        {
          step: '04',
          title: 'Prepare Execution Plan',
          description: 'Align on next purchasing steps to keep warehouse operations smooth.',
          icon: ICONS.shield,
        },
      ],
      pricingPlans: makeStandardPlans(
        'Facility storage & consumable alignment',
        'Multi-warehouse inventory supply planning'
      ),
      faqs: [
        {
          question: 'Does TradeAxis provide warehouse real estate or physical warehousing leases?',
          answer:
            'No. This service focuses on supplying wholesale warehouse-related products, storage containers, racking categories, and operational handling essentials.',
        },
        {
          question: 'Can both storage equipment and disposable packing materials be sourced together?',
          answer:
            'Yes, warehouse teams regularly combine durable storage solutions with corrugated boxes and protective consumables in one enquiry.',
        },
        {
          question: 'Do you support retrofits for existing commercial stockrooms?',
          answer:
            'Yes. You can communicate your current storage setup and explore supplementary container or rack options.',
        },
        {
          question: 'Are installation or structural engineering services included automatically?',
          answer:
            'Physical site installation is not automatically included; product options and operational scope are clarified cleanly during consultation.',
        },
        {
          question: 'Can retail backrooms utilize Warehouse & Inventory Solutions?',
          answer:
            'Certainly. Multi-store retailers often use these categories to organize back-of-house stockrooms cleanly.',
        },
      ],
      useCases: [
        {
          title: 'Warehouse Operators',
          description: 'Distribution warehouses maintaining structured aisles and staging zones.',
          image: 'https://images.unsplash.com/photo-1721937127582-ed331de95a04?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Fulfillment Centers',
          description: 'High-throughput sorting floors needing reliable bins and packaging flow.',
          image: 'https://images.unsplash.com/photo-1586528116493-a0253255523a?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Retail Backrooms',
          description: 'Commercial stockrooms maximizing shelf density and fast restocking.',
          image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=85',
        },
      ],
      ctaTitle: 'Ready to Discuss Warehouse & Inventory Solutions?',
      ctaDescription:
        'Tell our team about your warehouse product and storage priorities for tailored category guidance.',
      ctaButtonText: 'Enquire About Warehouse Solutions',
    },
    {
      id: 'logistics-coordination',
      number: '06',
      title: 'Logistics Coordination',
      category: 'Logistics & Support',
      shortDescription:
        'Discuss transportation, handling and supply coordination requirements for your business.',
      fullDescription: [
        'Moving bulk wholesale orders between depots, docks, and commercial receivers involves careful attention to pallet stability, carton preparation, and dispatch scheduling.',
        'TradeAxis Logistics Coordination gives business buyers a structured discussion channel to clarify receiving hours, handling constraints, and supply timing expectations.',
        'Rather than treating fulfillment as an afterthought, our team coordinates with your receiving leads early so transport considerations are understood well before dispatch.',
      ],
      thumbnail:
        'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85',
      heroImage:
        'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=85',
      icon: ICONS.logistics,
      features: [
        {
          title: 'Receiving Window Alignment',
          description:
            'Coordinate delivery expectations around commercial dock schedules and receiving hours.',
          icon: ICONS.logistics,
        },
        {
          title: 'Palletized Load Planning',
          description:
            'Discuss pallet wrapping, carton stacking, and transit protection standards.',
          icon: ICONS.bulk,
        },
        {
          title: 'Multi-Drop Supply Discussion',
          description:
            'Explore coordination possibilities for businesses with several delivery points.',
          icon: ICONS.distribution,
        },
        {
          title: 'Transparent Status Communication',
          description:
            'Clear human updates help receiving warehouses plan floor space accurately.',
          icon: ICONS.consultation,
        },
      ],
      workflow: [
        {
          step: '01',
          title: 'Share Route & Dock Details',
          description: 'Provide delivery locations, dock access constraints, and schedule targets.',
          icon: ICONS.logistics,
        },
        {
          step: '02',
          title: 'Assess Handling Needs',
          description: 'Review carton weights, pallet prep, and protection requirements.',
          icon: ICONS.bulk,
        },
        {
          step: '03',
          title: 'Coordinate Dispatch Plan',
          description: 'Agree on feasible timing windows and freight handoff expectations.',
          icon: ICONS.compass,
        },
        {
          step: '04',
          title: 'Support Receiving Follow-Up',
          description: 'Maintain clear touchpoints until goods reach your receiving team.',
          icon: ICONS.shield,
        },
      ],
      pricingPlans: makeStandardPlans(
        'Dock & pallet coordination planning',
        'Multi-location logistics alignment'
      ),
      faqs: [
        {
          question: 'Does TradeAxis operate standalone third-party courier shipping unrelated to wholesale orders?',
          answer:
            'Logistics Coordination supports wholesale product supply discussions and dispatch coordination rather than independent consumer parcel courier services.',
        },
        {
          question: 'Can we discuss multi-branch delivery coordination in advance?',
          answer:
            'Yes, sharing all destination addresses and receiving hours early helps structure feasible coordination options.',
        },
        {
          question: 'Are exact transit dates guaranteed at the time of initial website enquiry?',
          answer:
            'No. Delivery timelines depend on final category volume and destination constraints, and are discussed transparently before confirmation.',
        },
        {
          question: 'What packaging precautions are considered for bulk transport?',
          answer:
            'Pallet stabilization, stretch wrap, and protective carton options are coordinated based on the product groups involved.',
        },
        {
          question: 'How do I notify TradeAxis about specialized forklift or dock requirements?',
          answer:
            'Include your dock height or unloading requirements inside the Contact enquiry notes for direct coordination.',
        },
      ],
      useCases: [
        {
          title: 'Multi-Site Retailers',
          description: 'Coordinated stock drops distributed across regional retail branches.',
          image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Regional Distributors',
          description: 'Scheduled pallet handoffs arriving cleanly at distributor docks.',
          image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Commercial Projects',
          description: 'Time-aware bulk supply drops timed with facility readiness.',
          image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=85',
        },
      ],
      ctaTitle: 'Ready to Discuss Logistics Coordination?',
      ctaDescription:
        'Share your destination requirements and receiving schedule to plan smooth wholesale handoffs.',
      ctaButtonText: 'Enquire About Logistics Coordination',
    },
    {
      id: 'procurement-assistance',
      number: '07',
      title: 'Business Procurement Assistance',
      category: 'Wholesale Supply',
      shortDescription:
        'Communicate product requirements and explore suitable wholesale supply options.',
      fullDescription: [
        'Purchasing teams and business owners often spend hours reconciling mixed supplier lists across packaging, maintenance hardware, and operational staples.',
        'TradeAxis Business Procurement Assistance supports your buying process by reviewing specification lists, clarifying comparable product groups, and organizing multi-item enquiries into actionable proposals.',
        'With one cohesive B2B contact desk, buyers reduce administrative back-and-forth while keeping documentation clear for internal approvals.',
      ],
      thumbnail:
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=85',
      heroImage:
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=85',
      icon: ICONS.procurement,
      features: [
        {
          title: 'Requirement List Organization',
          description:
            'Turn scattered multi-department supply requests into structured wholesale enquiries.',
          icon: ICONS.procurement,
        },
        {
          title: 'Cross-Category Clarity',
          description:
            'Review alternative or complementary TradeAxis categories side by side.',
          icon: ICONS.checkGrid,
        },
        {
          title: 'Approval-Friendly Documentation',
          description:
            'Clear product summaries and enquiry notes built for finance and operations review.',
          icon: ICONS.shield,
        },
        {
          title: 'Responsive Buyer Support',
          description:
            'Fast clarification on catalogue details without navigating automated bots.',
          icon: ICONS.consultation,
        },
      ],
      workflow: [
        {
          step: '01',
          title: 'Share Purchasing List',
          description: 'Send target items, departmental needs, and recurring procurement intervals.',
          icon: ICONS.procurement,
        },
        {
          step: '02',
          title: 'Review & Group Items',
          description: 'We map each requirement against suitable wholesale product categories.',
          icon: ICONS.layers,
        },
        {
          step: '03',
          title: 'Clarify Options',
          description: 'Discuss pack sizes, bulk groupings, and relevant trade considerations.',
          icon: ICONS.consultation,
        },
        {
          step: '04',
          title: 'Support Ordering Flow',
          description: 'Provide clear structured details ready for your internal purchasing sign-off.',
          icon: ICONS.shield,
        },
      ],
      pricingPlans: makeStandardPlans(
        'Consolidated procurement list mapping',
        'Ongoing multi-department procurement support'
      ),
      faqs: [
        {
          question: 'How does Procurement Assistance help corporate or commercial buyers?',
          answer:
            'We help organize diverse category enquiries into one clean commercial conversation, reducing vendor fragmentation.',
        },
        {
          question: 'Can we share our internal requirement list even if categories vary?',
          answer:
            'Yes. Send your list via our Contact form and our team will map out where TradeAxis product groups align.',
        },
        {
          question: 'Is there an automated instant-quote checkout generator?',
          answer:
            'No. Because B2B volumes and product pairings vary significantly, enquiries are reviewed thoughtfully by our commercial coordinators.',
        },
        {
          question: 'Do small businesses without formal procurement teams qualify for assistance?',
          answer:
            'Absolutely. Owner-operators and growing businesses frequently rely on our straightforward guidance.',
        },
        {
          question: 'Can recurring quarterly supply reviews be arranged?',
          answer:
            'Yes, teams seeking predictable periodic restocking can discuss repeatable review schedules during consultation.',
        },
      ],
      useCases: [
        {
          title: 'Commercial Businesses',
          description: 'Corporate operations teams sourcing workplace, packing, and maintenance lines.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Small & Growing Businesses',
          description: 'Growing companies simplifying supplier communication from day one.',
          image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Retail Purchasing Desks',
          description: 'Store buyers consolidating cartons, display gear, and operational essentials.',
          image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=85',
        },
      ],
      ctaTitle: 'Ready to Discuss Business Procurement Assistance?',
      ctaDescription:
        'Send us your commercial requirement list to streamline product selection and bulk enquiry steps.',
      ctaButtonText: 'Enquire About Procurement Assistance',
    },
    {
      id: 'supply-consultation',
      number: '08',
      title: 'Product & Supply Consultation',
      category: 'Business Partnerships',
      shortDescription:
        'Discuss product categories, bulk requirements and potential business supply arrangements.',
      fullDescription: [
        'When businesses launch new locations, enter new wholesale categories, or restructure how inventory is sourced, deciding where to begin often saves substantial time later.',
        'TradeAxis Product & Supply Consultation connects you directly with experienced coordinators to evaluate category choices, volume approaches, and practical B2B supply pathways before committing.',
        'Every session focuses on honest commercial clarity—helping you align product lines, packaging, and distribution ideas around your business stage.',
      ],
      thumbnail:
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=85',
      heroImage:
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=85',
      icon: ICONS.consultation,
      features: [
        {
          title: 'Focused Discovery Conversation',
          description:
            'Walk through product range ideas and business priorities without obligation.',
          icon: ICONS.consultation,
        },
        {
          title: 'Category Suitability Review',
          description:
            'Compare packaging, storage, hardware, and commercial groups against real operations.',
          icon: ICONS.compass,
        },
        {
          title: 'Scaling & Rollout Perspective',
          description:
            'Structure phased sourcing discussions suited for expansion or new store openings.',
          icon: ICONS.layers,
        },
        {
          title: 'Direct Follow-Up Summary',
          description:
            'Leave the conversation with actionable category links and next enquiry steps.',
          icon: ICONS.shield,
        },
      ],
      workflow: [
        {
          step: '01',
          title: 'Book Consultation Request',
          description: 'Share your business context, industry type, and primary questions.',
          icon: ICONS.consultation,
        },
        {
          step: '02',
          title: 'Explore Requirements Together',
          description: 'Discuss sourcing goals, packaging needs, and operational bottlenecks.',
          icon: ICONS.partnerships,
        },
        {
          step: '03',
          title: 'Map Relevant Categories',
          description: 'Review aligned wholesale products and service options across TradeAxis.',
          icon: ICONS.checkGrid,
        },
        {
          step: '04',
          title: 'Choose Suitable Path',
          description: 'Decide on bulk quotations, dealer dialogue, or follow-up sourcing.',
          icon: ICONS.compass,
        },
      ],
      pricingPlans: makeStandardPlans(
        'Focused category & supply roadmap discussion',
        'Custom expansion & multi-line consultation'
      ),
      faqs: [
        {
          question: 'When is the best time to request a Product & Supply Consultation?',
          answer:
            'Request one whenever you are launching a new storefront, diversifying dealer inventory, or comparing bulk supply options across multiple categories.',
        },
        {
          question: 'Is there a fee charged for an initial consultation request?',
          answer:
            'Initial exploratory enquiries submitted via our website open a standard B2B conversation with zero automated fees.',
        },
        {
          question: 'What topics can be covered during a consultation?',
          answer:
            'We can review catalogue categories, bulk packaging alignment, distribution partnership paths, and practical logistics considerations.',
        },
        {
          question: 'Do we have to commit to a purchase after consulting with TradeAxis?',
          answer:
            'No. Consultations exist purely to clarify suitability and explore potential B2B collaboration cleanly.',
        },
        {
          question: 'Can both procurement managers and business owners join the consultation?',
          answer:
            'Yes, bringing decision makers and operational leads together often accelerates next-step clarity.',
        },
      ],
      useCases: [
        {
          title: 'New Retail Ventures',
          description: 'Founders structuring opening wholesale supply and carton assortments.',
          image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Expanding Dealers',
          description: 'Existing trade businesses adding adjacent storage or commercial categories.',
          image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=85',
        },
        {
          title: 'Operations Leads',
          description: 'Facility and procurement managers optimizing annual consumable sourcing.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85',
        },
      ],
      ctaTitle: 'Ready to Discuss Product & Supply Consultation?',
      ctaDescription:
        'Connect with a TradeAxis advisor to review wholesale categories and distribution options for your business.',
      ctaButtonText: 'Request Supply Consultation',
    },
  ];

  window.TRADEAXIS_SERVICE_CATEGORIES = SERVICE_CATEGORIES;
  window.TRADEAXIS_SERVICES = SERVICES;
})();
