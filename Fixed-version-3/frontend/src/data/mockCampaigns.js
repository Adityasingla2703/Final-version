export const defaultManiFitnessCampaign = {
  id: "camp-mani-fitness-01",
  businessName: "Mani Fitness",
  businessType: "Gym",
  productService: "Premium Gym Memberships & Personal Training",
  businessDescription: "High-end fitness center located in South Delhi offering state-of-the-art strength equipment, certified coaches, functional training, and nutrition plans.",
  websiteUrl: "https://manifitness.example.com",
  location: "Delhi, India (10km radius)",
  dailyBudget: 500,
  monthlyBudget: 15000,
  testPeriodDays: 7,
  goal: "Get Leads",
  currency: "INR",
  currencySymbol: "₹",
  status: "AI Generated",
  createdAt: new Date().toISOString(),
  lastUpdated: new Date().toISOString(),
  
  score: {
    overall: 91,
    grade: "A",
    verdict: "Strong campaign foundation with high conversion potential for local fitness enquiries.",
    breakdown: [
      { name: "Objective Fit", score: 95, color: "emerald", tip: "Leads objective is 100% matched to gym consultation goals." },
      { name: "Ad Copy & Hook", score: 94, color: "emerald", tip: "Action-oriented headline with clear value prop and risk-free trial." },
      { name: "Audience Targeting", score: 90, color: "emerald", tip: "Tight 10km radius prevents wasting budget on people living too far to commute." },
      { name: "Creative Strategy", score: 89, color: "cyan", tip: "Reels and Carousels provide strong social proof opportunities." },
      { name: "Budget Efficiency", score: 88, color: "cyan", tip: "₹500/day provides sufficient data for Meta's learning phase in a local metro." }
    ],
    improvements: [
      "Add a limited-time bonus (e.g. 'First 20 signups get a free body composition scan').",
      "Include authentic gym video footage rather than stock fitness models for 25% higher trust.",
      "Set up automatic WhatsApp instant notification when a lead submits the form."
    ],
    mistakesToAvoid: [
      "Avoid targeting the entire state of Delhi without a radius limit; gym-goers rarely travel over 8-10 km.",
      "Do not send mobile users to a slow external website; use Meta's Instant Form for instant conversions.",
      "Don't change ad targeting within the first 48-72 hours while Meta is in the learning phase."
    ]
  },

  objective: {
    name: "LEADS",
    badge: "Recommended",
    summary: "Collect names, phone numbers, and fitness goals directly via Meta Instant Forms.",
    whyExplanation: "Your main business goal is to get customer enquiries and gym visits. A Leads campaign is specifically engineered to let potential members submit their contact information in two taps without leaving Instagram or Facebook.",
    alternateConsidered: "Traffic (Website visits)",
    whyNotAlternate: "Traffic campaigns only send people to your link, but most local visitors bounce without submitting a form if your website takes more than 3 seconds to load."
  },

  audience: {
    title: "Delhi Active Fitness Seekers",
    strategy: "Local Radius + High-Intent Interests",
    location: "Delhi (South & Central, +10 km radius)",
    ageRange: "18 – 35",
    gender: "All (55% Male / 45% Female)",
    estimatedSize: "420,000 – 580,000 people",
    interests: [
      "Fitness & Wellness",
      "Gym Workout",
      "Weight Loss",
      "Healthy Lifestyle",
      "Personal Training",
      "CrossFit"
    ],
    ageBreakdown: [
      { group: "18-24", percentage: 38, count: "190k", intent: "High Energy & Aesthetic Goals" },
      { group: "25-34", percentage: 46, count: "240k", intent: "Highest Spending Power & Consistency" },
      { group: "35-44", percentage: 16, count: "90k", intent: "Functional Health & Posture" }
    ],
    whyExplanation: "People looking for gyms typically fall within the 18–35 age bracket with high disposable income and personal fitness motivations. Setting a 10km radius ensures you only pay for people who live close enough to actually visit your facility daily."
  },

  budget: {
    dailySpend: 500,
    monthlySpend: 15000,
    testPeriod: 7,
    testTotal: 3500,
    allocation: [
      { name: "Day 1-2 (Learning Phase)", amount: 1000, focus: "Meta Algorithm Calibration", note: "Meta identifies lowest-cost converters" },
      { name: "Day 3-5 (Creative Testing)", amount: 1500, focus: "Comparing Reel vs Image Ad", note: "Auto-distributing spend to winning creative" },
      { name: "Day 6-7 (Optimization & Scale)", amount: 1000, focus: "Scale Top Performing Ad", note: "Locking in consistent cost-per-lead" }
    ],
    illustrativeProjections: {
      estimatedImpressions: "3,200 – 4,800 / day",
      estimatedClicks: "45 – 75 / day",
      estimatedLeads: "4 – 8 high-intent leads / day",
      estimatedCPL: "₹60 – ₹110 per lead",
      disclaimer: "Illustrative AI projection based on Delhi fitness averages — not a guarantee. Actual results depend on ad creative appeal and seasonal competition."
    },
    whyExplanation: "₹500/day ($6/day) is the ideal sweet spot for a local business test campaign. It allows Meta to capture 40–60 impressions per hour, generating enough statistical confidence within 7 days without burning excessive capital."
  },

  adCreatives: {
    activeVariant: "primary",
    headline: "Transform Your Body Today",
    primaryText: "Join Delhi's premier fitness community at Mani Fitness! Train with certified expert coaches, access luxury strength equipment, and get a customized nutrition plan. Book your FREE 3-Day VIP Trial Pass today — limited to first 25 enquiries this week.",
    cta: "Sign Up",
    displayUrl: "manifitness.in/free-pass",
    leadFormFields: ["Full Name", "WhatsApp Number", "Preferred Workout Time", "Primary Fitness Goal"],
    imageTheme: "High-contrast dynamic gym workout with modern lighting and energetic gym atmosphere.",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
  },

  creativeIdeas: [
    {
      id: "idea-image",
      type: "Single Image Ad",
      badge: "Fastest to Launch",
      title: "The VIP Transformation Pass",
      hook: "'Tired of crowded gyms with no guidance? Experience the difference.'",
      visualDirection: "Bright, clean photo of modern strength training equipment with a professional trainer assisting a client. Clean typography overlay: 'FREE 3-DAY PASS'.",
      scriptOutline: "Show facility quality -> highlight certified coaching -> offer free trial -> call to action.",
      recommendedCta: "Claim Free Pass"
    },
    {
      id: "idea-reel",
      type: "15s Instagram Reel / Video",
      badge: "Highest Engagement",
      title: "15-Second Day-in-the-Life Hook",
      hook: "'POV: You finally found a gym in Delhi where the trainers actually care.'",
      visualDirection: "Quick upbeat jump cuts: 0-3s entrance & clean locker rooms, 3-7s heavy deadlift / cable work, 7-11s trainer giving personalized form cue, 11-15s smiling member high-fiving + 'Tap below for free pass'.",
      scriptOutline: "Fast pacing, trending upbeat audio, clear text caption overlay for muted watchers.",
      recommendedCta: "Book Free Session"
    },
    {
      id: "idea-carousel",
      type: "5-Slide Carousel",
      badge: "Best for Social Proof",
      title: "The 5 Pillars of Mani Fitness",
      hook: "'Swipe to see what ₹1,500/month gets you at Delhi's top fitness studio.'",
      visualDirection: "Card 1: Equipment & Floor Space | Card 2: Personal Trainer Roster | Card 3: Real Member Before/After Testimonial | Card 4: Steam & Recovery Zone | Card 5: 'Claim Your 3-Day Pass'.",
      scriptOutline: "Progressive storytelling leading naturally to the sign-up incentive on the final card.",
      recommendedCta: "Sign Up"
    }
  ]
};

export const sampleCampaignsList = [
  defaultManiFitnessCampaign,
  {
    id: "camp-urban-bites-02",
    businessName: "Urban Bites Cloud Kitchen",
    businessType: "Restaurant",
    productService: "Gourmet Healthy Bowls & Artisan Wraps",
    businessDescription: "Fast-casual cloud kitchen delivering fresh chef-curated salad bowls and protein wraps across Bandra, Mumbai.",
    websiteUrl: "https://urbanbites.example.com",
    location: "Mumbai (Bandra & Khar, 5km radius)",
    dailyBudget: 350,
    monthlyBudget: 10500,
    testPeriodDays: 7,
    goal: "Get More Messages",
    currency: "INR",
    currencySymbol: "₹",
    status: "AI Generated",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    lastUpdated: new Date(Date.now() - 86400000).toISOString(),
    score: {
      overall: 88,
      grade: "A-",
      verdict: "High impulse-order appeal with WhatsApp instant ordering strategy.",
      breakdown: [
        { name: "Objective Fit", score: 92, color: "emerald", tip: "WhatsApp messages eliminate app commission fees." },
        { name: "Ad Copy & Hook", score: 90, color: "emerald", tip: "Mouthwatering food copy with direct discount code." },
        { name: "Audience Targeting", score: 86, color: "cyan", tip: "5km radius matches quick delivery thresholds." },
        { name: "Creative Strategy", score: 88, color: "cyan", tip: "Short food reel provides irresistible sensory appeal." },
        { name: "Budget Efficiency", score: 84, color: "amber", tip: "₹350/day is optimal for local lunchtime ordering." }
      ],
      improvements: [
        "Run ads specifically between 11:30 AM – 2:30 PM and 6:30 PM – 9:30 PM for maximum hunger timing.",
        "Add a 1-click WhatsApp order template with 'Hey! I want the 20% off bowl deal'."
      ],
      mistakesToAvoid: [
        "Do not run ads outside your 35-minute delivery radius.",
        "Ensure someone replies to WhatsApp chats within 90 seconds."
      ]
    },
    objective: {
      name: "MESSAGES",
      badge: "Recommended",
      summary: "Start direct WhatsApp conversations to take orders without paying 30% platform commissions.",
      whyExplanation: "For local food delivery, WhatsApp chat ads allow customers to order directly with one tap while letting you capture their phone number for repeat loyalty offers.",
      alternateConsidered: "Traffic",
      whyNotAlternate: "Sending customers to an external menu website introduces friction and cart abandonment."
    },
    audience: {
      title: "Bandra Foodies & Office Workers",
      strategy: "Hyperlocal 5km Radius + Food Delivery Interests",
      location: "Bandra West, Mumbai (+5 km radius)",
      ageRange: "20 – 40",
      gender: "All",
      estimatedSize: "180,000 – 260,000 people",
      interests: ["Healthy Diet", "Food Delivery", "Organic Food", "Zomato", "Swiggy", "Salad"],
      ageBreakdown: [
        { group: "20-27", percentage: 44, count: "95k", intent: "Quick Lunches & Trendy Bowls" },
        { group: "28-35", percentage: 42, count: "90k", intent: "Clean Eating & High Protein Diet" },
        { group: "36-45", percentage: 14, count: "30k", intent: "Family Dinner Specials" }
      ],
      whyExplanation: "Cloud kitchens rely entirely on delivery radius speed. Targeting health-conscious working professionals within 5km creates repeat weekly customers."
    },
    budget: {
      dailySpend: 350,
      monthlySpend: 10500,
      testPeriod: 7,
      testTotal: 2450,
      allocation: [
        { name: "Day 1-2 (Launch)", amount: 700, focus: "Delivery Zone Calibration", note: "Focusing on office cluster timings" },
        { name: "Day 3-5 (Creative Test)", amount: 1050, focus: "Wrap vs Salad bowl visual", note: "Evaluating which dish drives more chat clicks" },
        { name: "Day 6-7 (Peak Hours)", amount: 700, focus: "Lunch & Dinner Surge", note: "Maximizing orders during meal hours" }
      ],
      illustrativeProjections: {
        estimatedImpressions: "2,400 – 3,600 / day",
        estimatedClicks: "60 – 95 / day",
        estimatedLeads: "12 – 22 WhatsApp chats / day",
        estimatedCPL: "₹18 – ₹32 per chat",
        disclaimer: "Illustrative projection based on Mumbai F&B averages."
      },
      whyExplanation: "₹350/day provides sufficient exposure during peak lunch and dinner hours to generate 15+ high-margin repeat orders daily."
    },
    adCreatives: {
      activeVariant: "primary",
      headline: "Craving Fresh, Clean Food in Bandra?",
      primaryText: "Tired of oily takeout? Urban Bites serves chef-crafted Mediterranean Grain Bowls and Avocado Protein Wraps made fresh daily. Order directly on WhatsApp and get 20% OFF your first order with code BITES20! Tap below to view today's fresh menu.",
      cta: "Send WhatsApp Message",
      displayUrl: "wa.me/urbanbites",
      leadFormFields: ["Direct WhatsApp Chat Link"],
      imageTheme: "Vibrant macro shot of colorful artisan salad bowl with fresh greens and grilled chicken.",
      imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1000&auto=format&fit=crop"
    },
    creativeIdeas: [
      {
        id: "idea-img-food",
        type: "Mouthwatering Food Photo",
        badge: "Fastest Setup",
        title: "The Clean Lunch Bowl",
        hook: "'Lunch that energizes you, not slows you down.'",
        visualDirection: "Bright tabletop flat lay with fresh ingredients and sauce drizzle in action.",
        scriptOutline: "Show ingredients -> show packaging -> offer code -> WhatsApp button.",
        recommendedCta: "Order on WhatsApp"
      },
      {
        id: "idea-reel-prep",
        type: "Food Prep Reel (8s)",
        badge: "Highest Virality",
        title: "Chef Assemble in 8 Seconds",
        hook: "'Building Mumbai's crunchiest grilled chicken wrap...'",
        visualDirection: "Fast ASMR sizzle and crunch sounds, sizzling chicken, fresh veggies wrapped tightly and sliced diagonally.",
        scriptOutline: "Sensory ASMR sounds -> final delicious slice -> 20% off discount badge.",
        recommendedCta: "Chat with Us"
      }
    ]
  },
  {
    id: "camp-stylehub-03",
    businessName: "StyleHub Boutique",
    businessType: "Clothing",
    productService: "Handcrafted Festive Ethnic Wear & Sarees",
    businessDescription: "D2C ethnic fashion brand in Bengaluru crafting premium linen sarees, contemporary kurtas, and festive fusion wear.",
    websiteUrl: "https://stylehubboutique.example.com",
    location: "Pan-India (Tier 1 & 2 Metro Cities)",
    dailyBudget: 1000,
    monthlyBudget: 30000,
    testPeriodDays: 7,
    goal: "Get More Sales",
    currency: "INR",
    currencySymbol: "₹",
    status: "AI Generated",
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    lastUpdated: new Date(Date.now() - 259200000).toISOString(),
    score: {
      overall: 94,
      grade: "A+",
      verdict: "Exceptional e-commerce setup with catalog carousels and festival angle.",
      breakdown: [
        { name: "Objective Fit", score: 96, color: "emerald", tip: "Sales (Conversions) objective leverages Meta Pixel purchase data." },
        { name: "Ad Copy & Hook", score: 95, color: "emerald", tip: "Strong storytelling highlighting handcrafted fabrics and heritage." },
        { name: "Audience Targeting", score: 93, color: "emerald", tip: "Targeting fashion & festive shoppers with high purchasing power." },
        { name: "Creative Strategy", score: 94, color: "emerald", tip: "Multi-product carousel highlights color variations." },
        { name: "Budget Efficiency", score: 92, color: "emerald", tip: "₹1,000/day provides sufficient volume for 50 weekly purchases." }
      ],
      improvements: [
        "Include customer unboxing reviews in ad carousels for social proof.",
        "Set up an abandoned cart retargeting ad set with a 10% coupon."
      ],
      mistakesToAvoid: [
        "Never run a Sales campaign without verifying your Meta Pixel Purchase event.",
        "Do not show out-of-stock items in the catalog."
      ]
    },
    objective: {
      name: "SALES",
      badge: "Recommended",
      summary: "Drive direct online checkout purchases on your Shopify/e-commerce website.",
      whyExplanation: "Since you have an active online store with digital checkout, a Sales objective trains Meta's algorithm to seek shoppers who frequently purchase clothing online.",
      alternateConsidered: "Awareness",
      whyNotAlternate: "Awareness campaigns generate cheap views but rarely result in direct store revenue."
    },
    audience: {
      title: "Modern Ethnic Fashion Enthusiasts",
      strategy: "Broad Metro + Ethnic Wear Interests",
      location: "India: Bengaluru, Delhi, Mumbai, Hyderabad, Pune",
      ageRange: "22 – 48",
      gender: "Women",
      estimatedSize: "1,800,000 – 2,400,000 women",
      interests: ["Saree", "Ethnic Wear", "Fabindia", "Online Shopping", "Handloom", "Festive Fashion"],
      ageBreakdown: [
        { group: "22-29", percentage: 35, count: "700k", intent: "Contemporary Fusion & Work Kurtas" },
        { group: "30-42", percentage: 50, count: "1.05M", intent: "Festive Linen Sarees & Premium Sets" },
        { group: "43+", percentage: 15, count: "300k", intent: "Traditional Handloom Classics" }
      ],
      whyExplanation: "Women in urban metros between 25–45 are the highest repeat buyers of handcrafted ethnic fashion online with high average order values (₹2,500+)."
    },
    budget: {
      dailySpend: 1000,
      monthlySpend: 30000,
      testPeriod: 7,
      testTotal: 7000,
      allocation: [
        { name: "Day 1-3 (Prospecting)", amount: 3000, focus: "Cold Metro Audience", note: "Finding top converting city clusters" },
        { name: "Day 4-5 (Creative Carousel)", amount: 2000, focus: "Top 4 best-selling sarees", note: "Testing product collection clicks" },
        { name: "Day 6-7 (Retargeting Kickoff)", amount: 2000, focus: "Website visitors last 7 days", note: "Closing pending checkouts" }
      ],
      illustrativeProjections: {
        estimatedImpressions: "8,500 – 12,000 / day",
        estimatedClicks: "140 – 220 / day",
        estimatedLeads: "6 – 14 direct purchases / day",
        estimatedCPL: "₹240 – ₹380 per purchase (ROAS 3.8x)",
        disclaimer: "Illustrative projection based on D2C fashion metrics."
      },
      whyExplanation: "₹1,000/day allows Meta to generate at least 40-50 conversions within the 7-day learning phase, locking in stable cost-per-acquisition."
    },
    adCreatives: {
      activeVariant: "primary",
      headline: "Handcrafted Elegance for Festive Celebrations",
      primaryText: "Elevate your festive wardrobe with StyleHub's breathable pure linen & handloom sarees. Draped in timeless grace, lightweight enough for all-day comfort. Free shipping across India + Extra 15% OFF on prepaid orders! Shop the new festive collection now.",
      cta: "Shop Now",
      displayUrl: "stylehubboutique.in/festive",
      leadFormFields: ["Direct Website Checkout"],
      imageTheme: "Sunlit outdoor portrait of an elegant woman wearing a pastel handloom saree.",
      imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop"
    },
    creativeIdeas: [
      {
        id: "idea-carousel-saree",
        type: "Product Catalog Carousel",
        badge: "Top Conversion Rate",
        title: "Festive Linen Saree Showcase",
        hook: "'5 Sarees Every Woman Needs This Season'",
        visualDirection: "5 high-res carousel slides showing different pastel shades with price tags and 'Pure Linen' tag.",
        scriptOutline: "Slide 1: Peach Sunrise | Slide 2: Mint Blossom | Slide 3: Indigo Royal | Slide 4: Royal Mustard | Slide 5: All Colors.",
        recommendedCta: "Shop Collection"
      },
      {
        id: "idea-draping-reel",
        type: "10s Styling Reel",
        badge: "High Viral Potential",
        title: "3 Ways to Style a Linen Saree",
        hook: "'Hate heavy sarees that itch? Watch this.'",
        visualDirection: "Quick aesthetic transition: office style -> festive evening -> casual brunch.",
        scriptOutline: "Styling versatility demo -> lightweight fabric close-up -> limited stock CTA.",
        recommendedCta: "Buy Now"
      }
    ]
  }
];
