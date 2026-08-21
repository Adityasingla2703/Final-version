export const glossaryData = [
  {
    id: "ctr",
    term: "CTR",
    name: "Click-Through Rate",
    category: "Metrics",
    definition: "The percentage of people who clicked on your ad after seeing it.",
    plainExplanation: "If 100 people see your ad and 3 people click it, your CTR is 3%. A higher CTR means your ad image and headline are interesting enough to make people stop scrolling.",
    example: "A gym ad seen by 1,000 people that gets 35 clicks has a CTR of 3.5%.",
    whyItMatters: "Tells you if your ad creative (photo, video, hook) is actually capturing your audience's attention.",
    goodBenchmark: "Above 1.5% - 2.5% is generally solid for Meta feed ads."
  },
  {
    id: "cpc",
    term: "CPC",
    name: "Cost Per Click",
    category: "Metrics",
    definition: "The average amount of money you pay every time someone clicks on your ad.",
    plainExplanation: "You only pay when someone takes action and clicks your link or button, not just for having the ad on screen.",
    example: "If you spend ₹500 and get 50 clicks, your CPC is ₹10 per click.",
    whyItMatters: "Helps you know if you are getting cost-effective traffic to your page or form.",
    goodBenchmark: "Varies by industry; ₹5–₹20 in India, $0.80–$2.50 in US/Global."
  },
  {
    id: "cpm",
    term: "CPM",
    name: "Cost Per Mille (Cost Per 1,000 Impressions)",
    category: "Metrics",
    definition: "How much Meta charges you to show your ad 1,000 times.",
    plainExplanation: "'Mille' is Latin for thousand. CPM is the base price of renting attention on Facebook and Instagram.",
    example: "A CPM of ₹150 means you pay ₹150 for your ad to appear on screen 1,000 times.",
    whyItMatters: "Broad audiences usually have lower CPMs, while ultra-narrow or competitive audiences have higher CPMs.",
    goodBenchmark: "₹80–₹300 in India depending on category."
  },
  {
    id: "leads",
    term: "Leads",
    name: "Lead Generation",
    category: "Objectives",
    definition: "Collecting contact information (names, phone numbers, emails) from potential customers.",
    plainExplanation: "Instead of sending people to an external website, Meta opens a quick instant form inside the app where people can submit their details in 2 taps.",
    example: "A local gym asking for 'Name + WhatsApp Number' for a free 3-day workout pass.",
    whyItMatters: "Best choice when high-value consultation, phone calls, or appointments are needed before closing a sale.",
    goodBenchmark: "Lead forms typically convert 2x–3x higher than slow-loading external landing pages."
  },
  {
    id: "cta",
    term: "CTA",
    name: "Call To Action",
    category: "Creatives",
    definition: "The button or instruction that tells the viewer what to do next.",
    plainExplanation: "The button at the bottom of your ad (e.g. 'Sign Up', 'Get Offer', 'Book Now', 'Send Message', 'Shop Now').",
    example: "'Claim Free Trial' or 'Book Appointment'.",
    whyItMatters: "A clear, low-friction CTA dramatically reduces hesitation and tells the user exactly what to expect next.",
    goodBenchmark: "Match CTA intent: use 'Learn More' or 'Sign Up' for low friction, 'Buy Now' only for direct e-commerce."
  },
  {
    id: "adset",
    term: "Ad Set",
    name: "Ad Set",
    category: "Structure",
    definition: "The container in Meta Ads Manager where you configure who sees your ad, your budget, and placement.",
    plainExplanation: "Think of a Campaign as the Folder, the Ad Set as the Targeting Settings (who, where, when), and the Ads as the visual images/videos inside.",
    example: "An ad set targeting 'Fitness Enthusiasts in South Delhi, ages 20–35'.",
    whyItMatters: "Allows you to test two different audiences against each other under the same campaign.",
    goodBenchmark: "Start with 1–2 well-defined ad sets per campaign to prevent budget fragmentation."
  },
  {
    id: "pixel",
    term: "Meta Pixel",
    name: "Meta Pixel / Dataset",
    category: "Tracking",
    definition: "A small piece of tracking code on your website that reports user actions back to Meta.",
    plainExplanation: "Like a digital store clerk who remembers who visited your site, what they viewed, and whether they bought anything.",
    example: "Tracking how many people who clicked your ad actually submitted the form on your website.",
    whyItMatters: "Enables Meta's AI algorithm to learn which people are most likely to buy and optimize delivery to similar users.",
    goodBenchmark: "Essential if you are driving traffic to an external website or Shopify store."
  },
  {
    id: "roas",
    term: "ROAS",
    name: "Return on Ad Spend",
    category: "Metrics",
    definition: "The revenue generated for every dollar or rupee spent on advertising.",
    plainExplanation: "If you spend ₹1,000 on ads and generate ₹4,000 in sales, your ROAS is 4x (or 400%).",
    example: "₹10,000 ad spend resulting in ₹35,000 gym memberships sold = 3.5x ROAS.",
    whyItMatters: "The ultimate metric for profitability in direct-response advertising.",
    goodBenchmark: "A ROAS above 3.0x is generally profitable for most product margins."
  },
  {
    id: "lookalike",
    term: "Lookalike Audience",
    name: "Lookalike Audience (LAL)",
    category: "Targeting",
    definition: "An audience created by Meta that shares characteristics with your existing best customers.",
    plainExplanation: "You upload a list of 500 past buyers, and Meta finds the top 1% of people in your country who behave most like them.",
    example: "Finding 100,000 people in India who match the shopping habits of your top 1,000 paying clients.",
    whyItMatters: "One of the most powerful automated scaling tools in digital marketing.",
    goodBenchmark: "Best used once you have at least 100–500 confirmed customer conversions."
  },
  {
    id: "cbo",
    term: "Advantage+ / CBO",
    name: "Campaign Budget Optimization",
    category: "Budgeting",
    definition: "Letting Meta's AI automatically allocate your budget to the top performing ad sets in real time.",
    plainExplanation: "Instead of manually giving ₹200 to Audience A and ₹200 to Audience B, Meta dynamically shifts more money to whichever audience is generating cheaper results today.",
    example: "If Audience A starts getting cheaper leads at 2 PM, Meta automatically sends 70% of today's budget there.",
    whyItMatters: "Saves you from having to check and rebalance your budgets multiple times a day.",
    goodBenchmark: "Recommended for beginners with more than 1 ad set."
  },
  {
    id: "frequency",
    term: "Frequency",
    name: "Ad Frequency",
    category: "Metrics",
    definition: "The average number of times each unique person has seen your ad.",
    plainExplanation: "If your frequency is 3.2, it means on average, each target user has seen your ad roughly 3 times.",
    example: "A local coffee shop running an ad to a small neighborhood of 5,000 people.",
    whyItMatters: "If frequency climbs above 4.0–5.0 in cold campaigns, people develop 'ad fatigue' and start ignoring the ad.",
    goodBenchmark: "Keep between 1.2 and 2.5 for cold audiences; higher (3–6) is normal for warm retargeting."
  },
  {
    id: "retargeting",
    term: "Retargeting",
    name: "Retargeting / Remarketing",
    category: "Targeting",
    definition: "Showing ads specifically to people who have previously engaged with your business or website.",
    plainExplanation: "Showing a special discount ad to someone who put gym shoes in their cart 2 days ago but didn't finish checkout.",
    example: "Offering 10% off to people who watched 50% of your Instagram video last week.",
    whyItMatters: "Warm leads convert at a significantly higher rate and lower cost than strangers who have never heard of you.",
    goodBenchmark: "Allocate 15%–25% of your total ad budget toward retargeting warm audiences."
  }
];

export const getTermTooltip = (termKey) => {
  const match = glossaryData.find(
    item => item.id.toLowerCase() === termKey.toLowerCase() || 
            item.term.toLowerCase() === termKey.toLowerCase()
  );
  return match || null;
};
