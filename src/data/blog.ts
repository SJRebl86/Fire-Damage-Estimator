export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
}

export const blogCategories = [
  { slug: 'water-damage', name: 'Water Damage' },
  { slug: 'fire-damage', name: 'Fire Damage' },
  { slug: 'mold', name: 'Mold' },
  { slug: 'storm-damage', name: 'Storm Damage' },
  { slug: 'tips', name: 'Tips & Prevention' },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'signs-of-water-damage-in-your-home',
    title: '7 Warning Signs of Water Damage in Your Home',
    excerpt:
      'Learn how to spot the early warning signs of water damage before it becomes a costly problem. From discoloration to musty odors, know what to look for.',
    content: `Water damage doesn't always announce itself with a dramatic flood. Often, the signs are subtle and can go unnoticed until significant damage has occurred. Here are seven warning signs every homeowner should watch for:

## 1. Water Stains on Ceilings and Walls

Brown or yellowish stains on your ceiling or walls are one of the most common indicators of water damage. These stains typically indicate a leak from above, whether from a roof leak, plumbing issue, or condensation problem.

## 2. Musty or Moldy Odors

A persistent musty smell, especially in basements, bathrooms, or near walls, often indicates hidden moisture and potential mold growth. Don't ignore these odors—they could signal a serious problem behind your walls.

## 3. Peeling or Bubbling Paint

When moisture gets behind your walls, it can cause paint to peel, bubble, or blister. This is particularly common around windows, in bathrooms, and along exterior walls.

## 4. Warped or Buckled Flooring

Wood and laminate flooring are particularly susceptible to water damage. Warping, buckling, or soft spots in your flooring could indicate water damage from below or a nearby leak.

## 5. Increased Water Bills

A sudden spike in your water bill without a corresponding increase in usage could indicate a hidden leak in your plumbing system.

## 6. Visible Mold Growth

Any visible mold growth, no matter how small, indicates a moisture problem. Mold can appear as black, green, or white fuzzy patches and should be addressed immediately.

## 7. Foundation Cracks

New or expanding cracks in your foundation can allow water to enter your home and may indicate drainage problems around your property.

## What to Do If You Notice These Signs

If you spot any of these warning signs, don't wait. Early detection and professional intervention can save thousands of dollars in repairs. Contact Edmondson Restoration for a professional assessment of your property.`,
    category: 'water-damage',
    date: '2025-12-15',
    author: 'Edmondson Restoration',
    readTime: '5 min read',
  },
  {
    slug: 'what-to-do-after-house-fire',
    title: 'What to Do After a House Fire: A Step-by-Step Guide',
    excerpt:
      'A house fire is devastating, but knowing the right steps to take afterward can help you recover faster. Follow this comprehensive guide.',
    content: `Experiencing a house fire is one of the most traumatic events a homeowner can face. In the aftermath, it's natural to feel overwhelmed. This guide will help you navigate the recovery process step by step.

## Immediate Steps (First 24 Hours)

### Ensure Safety First
Do not re-enter your home until the fire department has declared it safe. The structure may be compromised, and toxic fumes may still be present.

### Contact Your Insurance Company
Report the fire to your insurance company as soon as possible. Most policies have time limits for filing claims, so don't delay.

### Document Everything
Take photos and videos of all damage before any cleanup begins. This documentation is crucial for your insurance claim.

### Secure the Property
Board up windows and doors and place tarps over any openings in the roof to prevent further damage from weather or unauthorized entry.

## Short-Term Recovery (First Week)

### Find Temporary Housing
Your insurance policy likely includes coverage for temporary living expenses. Keep all receipts for hotel stays, meals, and other expenses.

### Contact a Restoration Company
A professional restoration company like Edmondson Restoration can assess the damage and begin the cleanup process. The sooner this begins, the more that can be salvaged.

### Make a List of Damaged Items
Create a detailed inventory of damaged or destroyed personal property for your insurance claim.

## Long-Term Recovery

### Work with Your Restoration Team
Your restoration company will create a detailed plan for cleanup and reconstruction. This may include smoke and soot removal, odor elimination, structural repairs, and content restoration.

### Stay Organized
Keep all documents, receipts, and correspondence related to the fire in one place. This includes insurance claims, contractor estimates, and temporary housing expenses.

### Take Care of Yourself
Recovery from a house fire takes time. Don't hesitate to seek support from family, friends, or professional counselors.

The road to recovery after a house fire is long, but with the right team and approach, your home can be restored. Contact Edmondson Restoration for compassionate, professional fire damage restoration services.`,
    category: 'fire-damage',
    date: '2025-11-20',
    author: 'Edmondson Restoration',
    readTime: '7 min read',
  },
  {
    slug: 'preventing-mold-after-flooding',
    title: 'How to Prevent Mold Growth After Flooding',
    excerpt:
      'Mold can start growing within 24-48 hours after flooding. Learn the critical steps to prevent mold from taking hold in your home.',
    content: `After any flooding event, mold becomes one of the biggest threats to your home and health. Mold spores are everywhere, and all they need is moisture and organic material to begin growing. Here's how to prevent mold after flooding.

## Act Fast: The 24-48 Hour Window

Mold can begin growing within 24 to 48 hours after water exposure. The faster you act to remove water and dry out your home, the better your chances of preventing mold growth.

## Steps to Prevent Mold After Flooding

### 1. Remove Standing Water Immediately
Use pumps, wet vacuums, or buckets to remove as much standing water as possible. The longer water sits, the greater the risk of mold growth.

### 2. Remove Wet Materials
Carpets, padding, drywall (up to at least 12 inches above the water line), and insulation that have been soaked should be removed. These materials are difficult to dry completely and are prime breeding grounds for mold.

### 3. Increase Air Circulation
Open windows and doors (weather permitting) and use fans to increase air circulation. Position fans to push moist air out of the building.

### 4. Use Dehumidifiers
Professional-grade dehumidifiers are essential for removing moisture from the air. Maintain indoor humidity below 60% to discourage mold growth.

### 5. Clean and Disinfect
Clean all hard surfaces with water and detergent, then disinfect with a solution of 1 cup bleach per gallon of water. Allow surfaces to air dry.

### 6. Monitor for Mold
Check for signs of mold regularly during the weeks following a flood. Look for discoloration, musty odors, and visible mold growth.

## When to Call a Professional

If flooding has affected a large area of your home, or if you discover mold growth, it's time to call in professionals. Edmondson Restoration has the equipment and expertise to properly dry your home, remove affected materials, and remediate any mold growth.

Don't take chances with mold. The health risks are serious, and DIY approaches often leave hidden moisture that leads to recurring mold problems.`,
    category: 'mold',
    date: '2025-10-10',
    author: 'Edmondson Restoration',
    readTime: '6 min read',
  },
  {
    slug: 'preparing-home-for-hurricane-season',
    title: 'Preparing Your Home for Hurricane Season in the Carolinas',
    excerpt:
      'Hurricane season runs from June through November. Make sure your home is ready with these essential preparation tips for Carolina homeowners.',
    content: `Living in the Carolinas means being prepared for hurricane season. While Columbia is inland, tropical storms and hurricanes can still cause significant damage through high winds, heavy rain, and flooding. Here's how to prepare your home.

## Before Hurricane Season Begins

### Inspect Your Roof
Have your roof professionally inspected before hurricane season. Replace missing or damaged shingles, and ensure flashing is properly sealed.

### Clean Gutters and Downspouts
Clogged gutters can cause water to back up and damage your roof and foundation. Clean them thoroughly and ensure downspouts direct water away from your foundation.

### Trim Trees and Shrubs
Remove dead branches and trim trees that overhang your roof. High winds can turn loose branches into projectiles.

### Review Your Insurance
Review your homeowner's insurance policy to understand your coverage. Standard policies may not cover flood damage, so consider purchasing separate flood insurance.

## When a Storm Is Approaching

### Secure Outdoor Items
Bring in patio furniture, grills, potted plants, and anything else that could become a projectile in high winds.

### Protect Windows
Install storm shutters or board up windows with plywood if a major storm is approaching.

### Prepare an Emergency Kit
Include water, non-perishable food, medications, flashlights, batteries, and important documents in a waterproof container.

### Know Your Evacuation Route
Plan your evacuation route in advance and keep your vehicle's gas tank full during hurricane season.

## After the Storm

### Document Damage
Take photos and videos of any damage before making temporary repairs.

### Be Cautious
Watch for downed power lines, standing water, and structural damage when returning to your property.

### Call for Professional Help
For significant damage, contact a professional restoration company. Edmondson Restoration provides 24/7 emergency storm damage services throughout the Carolinas.

Being prepared is the best defense against hurricane damage. Take the time now to protect your home and family.`,
    category: 'storm-damage',
    date: '2025-09-05',
    author: 'Edmondson Restoration',
    readTime: '6 min read',
  },
  {
    slug: 'choosing-a-restoration-company',
    title: '5 Things to Look for When Choosing a Restoration Company',
    excerpt:
      'Not all restoration companies are equal. Learn the key factors to consider when selecting a restoration company for your property damage needs.',
    content: `When your property suffers damage, choosing the right restoration company is one of the most important decisions you'll make. The wrong choice can lead to incomplete repairs, ongoing problems, and additional expenses. Here's what to look for.

## 1. IICRC Certification

The Institute of Inspection, Cleaning and Restoration Certification (IICRC) is the industry standard for restoration professionals. Certified technicians have undergone rigorous training in water damage restoration, fire damage restoration, mold remediation, and other specialties. Always verify that the company's technicians hold current IICRC certifications.

## 2. 24/7 Emergency Response

Property damage doesn't follow a 9-to-5 schedule. A reliable restoration company should offer round-the-clock emergency response. Quick response times are critical—especially for water damage, where every hour of delay increases the extent of damage and cost of repairs.

## 3. Insurance Experience

A good restoration company should have extensive experience working with insurance companies. They should be able to help you navigate the claims process, provide detailed documentation, and communicate directly with your adjuster to ensure your claim is handled fairly.

## 4. Comprehensive Services

Look for a company that offers end-to-end restoration services, from initial emergency response through final reconstruction. This means you have a single point of contact throughout the entire restoration process, which simplifies communication and ensures consistency.

## 5. Local Reputation

Check online reviews, ask for references, and look for a company with a strong reputation in your community. A local company with deep roots in the area is more likely to provide personalized service and stand behind their work.

## Why Choose Edmondson Restoration

At Edmondson Restoration, we check all these boxes and more. Our IICRC-certified technicians provide 24/7 emergency response throughout Columbia, Rock Hill, and Charlotte. We work directly with your insurance company and offer comprehensive restoration services from mitigation through reconstruction. Contact us to experience the Edmondson difference.`,
    category: 'tips',
    date: '2025-08-18',
    author: 'Edmondson Restoration',
    readTime: '5 min read',
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}
