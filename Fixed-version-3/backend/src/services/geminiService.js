const { GoogleGenAI } = require('@google/genai');

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

const GEMINI_TIMEOUT_MS = Number(process.env.GEMINI_TIMEOUT_MS || 30000);

function withTimeout(promise, ms, label) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Generate complete Meta Ads campaign using Gemini AI.
 * @param {Object} businessData - Business information from user
 * @returns {Promise<Object>} - Complete campaign data with explanations
 */
async function generateCampaign(businessData) {
  try {
    const {
      businessName,
      businessCategory,
      businessLocation,
      dailyBudget,
      goal
    } = businessData;

    const prompt = constructCampaignPrompt({
      businessName,
      businessCategory,
      businessLocation,
      dailyBudget,
      goal
    });

    const client = getClient();
    if (!client) {
      console.warn('Campaign generation: GEMINI_API_KEY is not configured; using fallback campaign.');
      return getDefaultCampaignFallback(businessData);
    }

    const model = process.env.GEMINI_MODEL || 'gemini-3.7-flash';
    const response = await withTimeout(
      client.models.generateContent({
        model,
        contents: prompt,
        config: {
          maxOutputTokens: 1800,
          responseMimeType: 'application/json'
        }
      }),
      GEMINI_TIMEOUT_MS,
      'Campaign Gemini request'
    );

    return parseCampaignResponse(response.text, {
      businessName,
      businessCategory,
      businessLocation,
      dailyBudget,
      goal
    });
  } catch (error) {
    console.error('Error generating campaign with Gemini:', error.message);
    return getDefaultCampaignFallback(businessData);
  }
}

function constructCampaignPrompt(businessData) {
  const { businessName, businessCategory, businessLocation, dailyBudget, goal } = businessData;

  return `You are an expert Meta Ads (Facebook & Instagram) campaign strategist with 10+ years of experience helping small businesses.

A small business owner has provided the following information:
- Business Name: ${businessName}
- Business Category: ${businessCategory}
- Location: ${businessLocation}
- Daily Budget: ₹${dailyBudget}
- Campaign Goal: ${goal}

Generate a practical Meta Ads campaign strategy for a beginner. Return ONLY valid JSON matching the schema below. Do not use markdown or extra text. Do not claim guaranteed performance. Any CTR, CPC, conversion, audience-size or other performance figures must be clearly treated as estimates or illustrative guidance.

{
  "campaignStrategy": {
    "campaignObjective": {
      "objective": "[one of: Leads, Sales, Website Visits, Brand Awareness]",
      "explanation": "[2-3 sentences explaining why this objective fits the business goal]"
    },
    "targetAudience": {
      "ageRange": {
        "min": [number],
        "max": [number],
        "explanation": "[Why this age group is a reasonable starting hypothesis]"
      },
      "gender": "[All/Male/Female]",
      "location": "${businessLocation}",
      "radius": "[10 km / 25 km / 50 km based on business type]",
      "interests": ["[Interest 1]", "[Interest 2]", "[Interest 3]", "[Interest 4]"],
      "interestExplanation": "[Why these interests are a reasonable starting hypothesis]"
    },
    "budgetPlanning": {
      "dailyBudget": ${dailyBudget},
      "testingPeriod": "[5-7 days]",
      "expectedSpend": [number],
      "budgetBreakdown": "[Percentage allocation explanation]",
      "budgetExplanation": "[Why this is a reasonable test plan]"
    },
    "adCopy": {
      "headline": "[Compelling, action-oriented headline for ${businessCategory}]",
      "primaryText": "[2-3 lines of body copy that addresses pain points and highlights benefits]",
      "callToAction": "[One of: Sign Up, Learn More, Shop Now, Book Now, Contact Us, Get Offer]",
      "copyExplanation": "[Why this messaging fits the goal: ${goal}]"
    },
    "creativeStrategy": {
      "imageRecommendations": ["[Type of image 1 - be specific]", "[Type of image 2]"],
      "videoIdea": "[5-10 second video concept that tells a story]",
      "videoExplanation": "[Why this video concept fits the business]",
      "colorTheme": "[Primary and secondary colors that fit the brand]"
    },
    "performanceMetrics": {
      "estimatedCTR": "[Illustrative estimate or say 'Track actual CTR after launch']",
      "estimatedCPC": "[Illustrative estimate or say 'Track actual CPC after launch']",
      "estimatedConversions": "[Illustrative estimate or say 'Cannot be predicted reliably before launch']",
      "metricsExplanation": "[How to measure success for goal: ${goal}]"
    },
    "campaignScore": {
      "score": [0-100],
      "scoreBreakdown": {
        "targetingQuality": [0-25],
        "budgetOptimization": [0-25],
        "messageRelevance": [0-25],
        "creativeApproach": [0-25]
      },
      "suggestions": ["[Actionable improvement 1]", "[Actionable improvement 2]", "[Actionable improvement 3]"]
    },
    "nextSteps": [
      "[Step 1: specific action with explanation]",
      "[Step 2: specific action with explanation]",
      "[Step 3: specific action with explanation]"
    ]
  }
}`;
}

function parseCampaignResponse(responseText, businessData) {
  try {
    const cleaned = String(responseText || '').trim();
    let jsonData;

    try {
      jsonData = JSON.parse(cleaned);
    } catch (e) {
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        jsonData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No valid JSON found in Gemini response');
      }
    }

    if (!jsonData.campaignStrategy) {
      throw new Error('Missing campaignStrategy in Gemini response');
    }

    jsonData.metadata = {
      generatedAt: new Date().toISOString(),
      businessName: businessData.businessName,
      businessCategory: businessData.businessCategory,
      location: businessData.businessLocation,
      dailyBudget: businessData.dailyBudget,
      goal: businessData.goal
    };

    return jsonData;
  } catch (error) {
    console.error('Error parsing Gemini campaign response:', error.message);
    return getDefaultCampaignFallback(businessData);
  }
}

function getDefaultCampaignFallback(businessData) {
  const { businessName, businessCategory, businessLocation, dailyBudget, goal } = businessData;

  return {
    campaignStrategy: {
      campaignObjective: {
        objective: goal === 'Get Leads' ? 'Leads' : goal === 'Increase Sales' ? 'Sales' : 'Website Visits',
        explanation: `Based on your goal of "${goal}", this campaign objective is optimized to reach and convert your target audience in ${businessLocation}.`
      },
      targetAudience: {
        ageRange: { min: 18, max: 55, explanation: 'Broad age range ensures maximum reach for your business' },
        gender: 'All',
        location: businessLocation,
        radius: '10 km',
        interests: getCategoryInterests(businessCategory),
        interestExplanation: `People interested in ${businessCategory} are your primary audience for this campaign.`
      },
      budgetPlanning: {
        dailyBudget,
        testingPeriod: '7 days',
        expectedSpend: dailyBudget * 7,
        budgetBreakdown: `Starting with ₹${dailyBudget}/day for 7 days to test and optimize performance.`,
        budgetExplanation: 'This budget allows sufficient data collection to optimize your campaign for better results.'
      },
      adCopy: {
        headline: `Discover the Best ${businessCategory} in ${businessLocation}`,
        primaryText: `Experience excellence with ${businessName}. Limited offer - Act now!`,
        callToAction: goal === 'Get Leads' ? 'Sign Up' : 'Shop Now',
        copyExplanation: 'Clear value proposition matched to your campaign goal.'
      },
      creativeStrategy: {
        imageRecommendations: ['High-quality product/service image', 'Happy customer or team photo'],
        videoIdea: 'Short 5-second video showcasing your best offering',
        videoExplanation: 'A short, focused video can communicate the offer quickly.',
        colorTheme: 'Bright, professional colors that match your brand'
      },
      performanceMetrics: {
        estimatedCTR: 'Track actual CTR after launch; no reliable guarantee before launch.',
        estimatedCPC: 'Track actual CPC after launch; category and auction conditions vary.',
        estimatedConversions: 'Cannot be predicted reliably before launch.',
        metricsExplanation: 'Use actual cost per result and conversion data to judge campaign performance.'
      },
      campaignScore: {
        score: 72,
        scoreBreakdown: {
          targetingQuality: 18,
          budgetOptimization: 18,
          messageRelevance: 18,
          creativeApproach: 18
        },
        suggestions: [
          'Add customer testimonials to increase trust',
          'Test at least two creative variations',
          'Review performance before making major budget changes'
        ]
      },
      nextSteps: [
        'Create the campaign in Meta Ads Manager using the recommended objective.',
        'Run the initial test and monitor actual performance data.',
        'Keep the stronger creative and audience combination, then scale gradually.'
      ]
    },
    metadata: {
      generatedAt: new Date().toISOString(),
      businessName,
      businessCategory,
      location: businessLocation,
      dailyBudget,
      goal,
      source: 'fallback'
    }
  };
}

function getCategoryInterests(category) {
  const map = {
    Restaurant: ['Foodies', 'Restaurants', 'Dining out', 'Food delivery'],
    Cafe: ['Coffee', 'Cafes', 'Foodies', 'Dining out'],
    Gym: ['Fitness', 'Gym', 'Healthy lifestyle', 'Exercise'],
    Salon: ['Beauty', 'Hair care', 'Skincare', 'Personal care'],
    Clothing: ['Fashion', 'Shopping', 'Clothing', 'Online shopping'],
    Education: ['Education', 'Online learning', 'Students', 'Professional development']
  };
  return map[category] || ['Small business', 'Local services', 'Shopping', 'Lifestyle'];
}

module.exports = {
  generateCampaign,
  constructCampaignPrompt,
  parseCampaignResponse,
  getDefaultCampaignFallback
};
