export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  metaDescription: string;
  heroHeading: string;
  heroSubheading: string;
  icon: string;
  features: string[];
  process: { step: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: 'water-damage',
    title: 'Water Damage Restoration',
    shortTitle: 'Water Damage',
    description:
      'Professional water damage restoration services in Columbia, SC. Fast water extraction, structural drying, and complete water damage repair.',
    metaDescription:
      'Emergency water damage restoration in Columbia, SC. 24/7 water extraction, drying & repair. Call Edmondson Restoration at (803) 635-4034.',
    heroHeading: 'Water Damage Restoration',
    heroSubheading:
      'Fast response water extraction, drying, and restoration services available 24/7.',
    icon: '💧',
    features: [
      'Emergency water extraction',
      'Structural drying & dehumidification',
      'Water damage assessment',
      'Sewage cleanup & sanitization',
      'Flooring & carpet restoration',
      'Insurance claim assistance',
      'Moisture mapping & monitoring',
      'Content restoration',
    ],
    process: [
      {
        step: 'Emergency Contact',
        description:
          'Call us 24/7. We respond within 60 minutes to begin assessing your water damage.',
      },
      {
        step: 'Inspection & Assessment',
        description:
          'Our certified technicians assess the extent of water damage and create a restoration plan.',
      },
      {
        step: 'Water Extraction',
        description:
          'Industrial-grade pumps and vacuums remove standing water quickly to minimize further damage.',
      },
      {
        step: 'Drying & Dehumidification',
        description:
          'Professional air movers and dehumidifiers ensure complete structural drying.',
      },
      {
        step: 'Restoration & Repair',
        description:
          'We restore your property to its pre-damage condition, including any needed reconstruction.',
      },
    ],
    faqs: [
      {
        question: 'How fast can you respond to water damage?',
        answer:
          'We offer 24/7 emergency response and typically arrive on-site within 60 minutes in the Columbia, SC area.',
      },
      {
        question: 'Does insurance cover water damage restoration?',
        answer:
          'Most homeowner insurance policies cover sudden and accidental water damage. We work directly with your insurance company to streamline the claims process.',
      },
      {
        question: 'How long does water damage restoration take?',
        answer:
          'The drying process typically takes 3-5 days, while full restoration can take 1-2 weeks depending on the extent of damage.',
      },
    ],
  },
  {
    slug: 'fire-damage',
    title: 'Fire Damage Restoration',
    shortTitle: 'Fire Damage',
    description:
      'Comprehensive fire and smoke damage restoration in Columbia, SC. Soot removal, odor elimination, and structural repair.',
    metaDescription:
      'Fire & smoke damage restoration in Columbia, SC. Expert soot removal, odor elimination & structural repair. Call (803) 635-4034 for emergency service.',
    heroHeading: 'Fire Damage Restoration',
    heroSubheading:
      'Complete fire, smoke, and soot damage cleanup and restoration services.',
    icon: '🔥',
    features: [
      'Emergency board-up & tarping',
      'Smoke & soot removal',
      'Odor elimination',
      'Structural cleaning & repair',
      'Content cleaning & restoration',
      'Air quality testing',
      'Insurance claim assistance',
      'Complete reconstruction',
    ],
    process: [
      {
        step: 'Emergency Response',
        description:
          'We secure your property with board-up and tarping services to prevent further damage.',
      },
      {
        step: 'Damage Assessment',
        description:
          'Thorough inspection of fire, smoke, and soot damage to develop a comprehensive restoration plan.',
      },
      {
        step: 'Soot & Smoke Removal',
        description:
          'Specialized techniques remove soot and smoke residue from all surfaces.',
      },
      {
        step: 'Odor Elimination',
        description:
          'Professional-grade equipment and techniques neutralize smoke odors throughout the property.',
      },
      {
        step: 'Restoration & Reconstruction',
        description:
          'Full reconstruction services restore your home or business to its pre-fire condition.',
      },
    ],
    faqs: [
      {
        question: 'What should I do immediately after a fire?',
        answer:
          'Ensure everyone is safe, contact your insurance company, and call a restoration professional. Do not enter the structure until cleared by the fire department.',
      },
      {
        question: 'Can smoke damage be fully removed?',
        answer:
          'Yes, with professional equipment and techniques, we can remove smoke odors and soot residue from most surfaces and materials.',
      },
      {
        question: 'How long does fire damage restoration take?',
        answer:
          'Depending on severity, fire damage restoration can take anywhere from a few weeks to several months for major structural repairs.',
      },
    ],
  },
  {
    slug: 'mold-remediation',
    title: 'Mold Remediation',
    shortTitle: 'Mold Removal',
    description:
      'Professional mold remediation and removal services in Columbia, SC. Testing, containment, and safe mold removal.',
    metaDescription:
      'Professional mold remediation in Columbia, SC. Certified mold testing, removal & prevention. Protect your health. Call (803) 635-4034.',
    heroHeading: 'Mold Remediation',
    heroSubheading:
      'Certified mold testing, removal, and prevention services to protect your health and property.',
    icon: '🦠',
    features: [
      'Mold inspection & testing',
      'Containment & air filtration',
      'Safe mold removal',
      'Antimicrobial treatment',
      'Structural drying',
      'Air quality testing',
      'Prevention recommendations',
      'Post-remediation verification',
    ],
    process: [
      {
        step: 'Inspection & Testing',
        description:
          'Comprehensive mold inspection with air and surface sampling to identify mold type and extent.',
      },
      {
        step: 'Containment',
        description:
          'Physical barriers and negative air pressure prevent mold spores from spreading during removal.',
      },
      {
        step: 'Mold Removal',
        description:
          'Certified technicians safely remove mold using industry-approved methods and equipment.',
      },
      {
        step: 'Cleaning & Sanitizing',
        description:
          'All affected areas are thoroughly cleaned and treated with antimicrobial agents.',
      },
      {
        step: 'Verification & Prevention',
        description:
          'Post-remediation testing verifies successful removal, and we recommend steps to prevent recurrence.',
      },
    ],
    faqs: [
      {
        question: 'How do I know if I have a mold problem?',
        answer:
          'Signs include visible mold growth, musty odors, water stains, and health symptoms like allergies or respiratory issues. We offer professional mold testing to confirm.',
      },
      {
        question: 'Is mold dangerous to my health?',
        answer:
          'Some mold species can cause health problems including allergic reactions, respiratory issues, and other symptoms. Professional remediation ensures safe removal.',
      },
      {
        question: 'How can I prevent mold from returning?',
        answer:
          'Control moisture levels, fix leaks promptly, ensure proper ventilation, and maintain indoor humidity below 60%. We provide detailed prevention recommendations.',
      },
    ],
  },
  {
    slug: 'reconstruction',
    title: 'Reconstruction Services',
    shortTitle: 'Reconstruction',
    description:
      'Full-service property reconstruction in Columbia, SC. From minor repairs to complete rebuilds after damage.',
    metaDescription:
      'Property reconstruction services in Columbia, SC. Complete rebuilds, structural repair & remodeling after damage. Call (803) 635-4034.',
    heroHeading: 'Reconstruction Services',
    heroSubheading:
      'Complete reconstruction and remodeling to restore your property after damage.',
    icon: '🏗️',
    features: [
      'Structural repairs',
      'Drywall & painting',
      'Flooring installation',
      'Roofing repairs',
      'Electrical & plumbing',
      'Cabinet & countertop installation',
      'Window & door replacement',
      'Complete remodeling',
    ],
    process: [
      {
        step: 'Assessment',
        description:
          'Detailed evaluation of structural damage and development of a comprehensive reconstruction plan.',
      },
      {
        step: 'Planning & Permits',
        description:
          'We handle all necessary permits and create detailed project plans with timelines.',
      },
      {
        step: 'Structural Work',
        description:
          'Framing, roofing, and structural repairs are completed by licensed contractors.',
      },
      {
        step: 'Finishing',
        description:
          'Drywall, painting, flooring, fixtures, and all finishing touches are completed.',
      },
      {
        step: 'Final Inspection',
        description:
          'Thorough walkthrough and inspection to ensure everything meets our quality standards.',
      },
    ],
    faqs: [
      {
        question: 'Can you handle the entire reconstruction process?',
        answer:
          'Yes, we manage every aspect of reconstruction from demolition through final finishing, serving as your single point of contact throughout the entire project.',
      },
      {
        question: 'Do you work with insurance companies?',
        answer:
          'Absolutely. We work directly with your insurance adjuster to ensure all covered repairs are documented and completed to satisfaction.',
      },
      {
        question: 'Can I make upgrades during reconstruction?',
        answer:
          'Yes, many of our clients take the opportunity to make improvements and upgrades during the reconstruction process.',
      },
    ],
  },
  {
    slug: 'storm-damage',
    title: 'Storm Damage Restoration',
    shortTitle: 'Storm Damage',
    description:
      'Emergency storm damage restoration in Columbia, SC. Roof repair, water extraction, tree removal, and more.',
    metaDescription:
      'Emergency storm damage restoration in Columbia, SC. Roof tarping, water extraction & repairs. Available 24/7. Call (803) 635-4034.',
    heroHeading: 'Storm Damage Restoration',
    heroSubheading:
      '24/7 emergency storm damage response, cleanup, and restoration services.',
    icon: '⛈️',
    features: [
      'Emergency roof tarping',
      'Tree & debris removal',
      'Water extraction',
      'Board-up services',
      'Structural assessment',
      'Roof repair & replacement',
      'Siding repair',
      'Insurance claim assistance',
    ],
    process: [
      {
        step: 'Emergency Response',
        description:
          'Immediate response to secure your property with tarping, board-up, and debris removal.',
      },
      {
        step: 'Damage Assessment',
        description:
          'Complete assessment of storm damage including roof, siding, windows, and structural integrity.',
      },
      {
        step: 'Water Mitigation',
        description:
          'Remove any water intrusion and begin the drying process to prevent secondary damage.',
      },
      {
        step: 'Repairs & Restoration',
        description:
          'Complete restoration of all storm-damaged areas, including roofing, siding, and interiors.',
      },
      {
        step: 'Final Walkthrough',
        description:
          'Detailed inspection ensures all storm damage has been properly addressed and repaired.',
      },
    ],
    faqs: [
      {
        question: 'What should I do after storm damage?',
        answer:
          'Document the damage with photos, contact your insurance company, and call us for emergency services. Avoid entering severely damaged areas.',
      },
      {
        question: 'Do you offer emergency tarping?',
        answer:
          'Yes, we provide 24/7 emergency roof tarping and board-up services to protect your property from further damage.',
      },
      {
        question: 'Will my insurance cover storm damage?',
        answer:
          'Most homeowner policies cover storm damage. We work directly with your insurance company to help maximize your claim.',
      },
    ],
  },
  {
    slug: 'air-duct-cleaning',
    title: 'Air Duct Cleaning',
    shortTitle: 'Air Ducts',
    description:
      'Professional air duct cleaning services in Columbia, SC. Improve indoor air quality and HVAC efficiency.',
    metaDescription:
      'Professional air duct cleaning in Columbia, SC. Improve air quality & HVAC efficiency. Call Edmondson Restoration at (803) 635-4034.',
    heroHeading: 'Air Duct Cleaning',
    heroSubheading:
      'Professional air duct cleaning to improve your indoor air quality and HVAC efficiency.',
    icon: '🌬️',
    features: [
      'Complete duct system cleaning',
      'HVAC coil cleaning',
      'Dryer vent cleaning',
      'Sanitization & deodorizing',
      'Mold inspection in ducts',
      'Filter replacement',
      'Video inspection',
      'Improved energy efficiency',
    ],
    process: [
      {
        step: 'Inspection',
        description:
          'Video inspection of your duct system to assess contamination levels and plan the cleaning.',
      },
      {
        step: 'Preparation',
        description:
          'Protect your home with drop cloths and seal registers for controlled cleaning.',
      },
      {
        step: 'Cleaning',
        description:
          'Powerful vacuum and agitation tools remove dust, debris, and contaminants from the entire duct system.',
      },
      {
        step: 'Sanitization',
        description:
          'EPA-approved antimicrobial treatment eliminates bacteria, mold, and allergens.',
      },
      {
        step: 'Verification',
        description:
          'Post-cleaning inspection verifies all ducts are clean and system is operating properly.',
      },
    ],
    faqs: [
      {
        question: 'How often should air ducts be cleaned?',
        answer:
          'The EPA recommends cleaning air ducts every 3-5 years, or more frequently if you have pets, allergies, or have recently completed renovations.',
      },
      {
        question: 'Will duct cleaning reduce my energy bills?',
        answer:
          'Yes, clean ducts allow your HVAC system to operate more efficiently, which can reduce energy consumption by up to 20%.',
      },
      {
        question: 'How long does air duct cleaning take?',
        answer:
          'A typical residential air duct cleaning takes 3-5 hours, depending on the size of your home and duct system.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
