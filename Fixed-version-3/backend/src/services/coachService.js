const { GoogleGenAI } = require('@google/genai');

function normalizeCampaign(activeCampaign = {}) {
  const metadata = activeCampaign.metadata || {};
  return {
    businessName: activeCampaign.businessName || metadata.businessName || 'your business',
    businessType: activeCampaign.businessType || metadata.businessCategory || 'your business',
    dailyBudget: Number(activeCampaign.dailyBudget ?? activeCampaign.budget?.dailySpend ?? metadata.dailyBudget ?? 500),
    currencySymbol: activeCampaign.currencySymbol || '₹',
    location: activeCampaign.location || activeCampaign.audience?.location || metadata.location || 'your target area',
    objective: activeCampaign.objective?.name || 'LEADS',
    cta: activeCampaign.adCreatives?.cta || 'Sign Up'
  };
}

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

function cleanJsonText(text) {
  const value = String(text || '').trim();
  if (!value) return '';

  const fenced = value.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  return (fenced ? fenced[1] : value).trim();
}

function parseCoachResponse(text) {
  const cleaned = cleanJsonText(text);

  try {
    return JSON.parse(cleaned);
  } catch (_) {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]);
    } catch (_) {
      return null;
    }
  }
}

function localCoachAnswer(question, campaign) {
  const q = question.toLowerCase();
  const { businessName, businessType, dailyBudget, currencySymbol, location, objective, cta } = campaign;
  const monthly = dailyBudget * 30;

  if (q.includes('why lead') || (q.includes('objective') && q.includes('why'))) {
    return {
      text: `For **${businessName}**, the **${objective}** objective is aligned with your stated campaign goal. For a beginner, the important part is choosing the objective that matches the action you actually want customers to take.`,
      followUps: ['What questions should I put in the lead form?', `Is ${currencySymbol}${dailyBudget}/day enough budget?`, 'How do I launch this in Meta Ads Manager?']
    };
  }

  if (q.includes('budget') || q.includes('500') || q.includes('enough') || q.includes('money') || q.includes('spend')) {
    return {
      text: `**${currencySymbol}${dailyBudget}/day** means about **${currencySymbol}${monthly.toLocaleString()}/month** before any changes in spend. Treat it as a test budget, watch your actual cost per result, and only scale when the campaign produces results you are happy with.\n\n*Disclaimer: this is guidance, not a guaranteed performance forecast.*`,
      followUps: ['When should I increase my budget?', 'Why did AI choose this audience?', 'What should my ad image look like?']
    };
  }

  if (q.includes('ctr') || q.includes('cpc') || q.includes('metric') || q.includes('cpm')) {
    return {
      text: `🎯 **CTR (Click-Through Rate):** the percentage of people who clicked after seeing your ad.\n\n💰 **CPC (Cost Per Click):** the average amount spent for each click.\n\nA simple way to read them: stronger CTR can indicate that the creative is attracting attention, while CPC tells you how expensive those clicks are.`,
      followUps: ['What is CPM and ROAS?', "Why isn't my ad getting clicks?", 'How do I improve my ad copy?']
    };
  }

  if (q.includes('leads vs sales') || q.includes('sales vs leads') || q.includes('difference between lead')) {
    return {
      text: `**Leads** focuses on collecting potential-customer enquiries. **Sales** focuses on driving a purchase or conversion. The better choice depends on where your customer completes the desired action. For **${businessName}**, the current recommendation is **${objective}**.`,
      followUps: ['Why did AI choose this audience?', 'What should my ad image look like?', 'How do I launch this in Meta Ads Manager?']
    };
  }

  if (q.includes('audience') || q.includes('target') || q.includes('age') || q.includes('who')) {
    return {
      text: `For **${businessName}**, audience targeting should start with the people most likely to need your **${businessType}** offering in **${location}**. Use the campaign's recommended age, location and interests as a starting hypothesis, then refine them using actual campaign results rather than assuming one audience will always win.`,
      followUps: ['Should I target men, women, or both?', 'What is a Lookalike Audience?', 'How do I write a great headline?']
    };
  }

  if (q.includes('launch') || q.includes('meta ads manager') || q.includes('how to run') || q.includes('facebook')) {
    return {
      text: `To launch the recommendation, recreate the campaign objective **${objective}** in Meta Ads Manager, enter the planned budget, apply the recommended audience, add your approved creative and select the CTA **${cta}**. Review every setting before publishing and monitor the real results after launch.`,
      followUps: ['What should I do if results are slow on day 1?', 'Why is there a learning phase?', 'How do I export this campaign plan?']
    };
  }

  if (q.includes('image') || q.includes('creative') || q.includes('video') || q.includes('reel') || q.includes('look like')) {
    return {
      text: `For **${businessName}**, keep the creative focused on one clear benefit. Show the product or service quickly, make the first seconds easy to understand, use real business visuals where possible, and finish with one clear action.`,
      followUps: ['What headline should I use?', 'Why did AI choose Leads?', `Is ${currencySymbol}${dailyBudget}/day enough budget?`]
    };
  }

  return {
    text: `Great question about **${businessName}**. Keep the campaign simple: match the objective to the business goal, start with a focused audience in **${location}**, test the creative and budget, and use actual performance data before making major changes.`,
    followUps: ['Why did AI choose Leads?', `Is ${currencySymbol}${dailyBudget}/day enough budget?`, 'What is CTR vs CPC?', 'How do I launch this in Meta Ads Manager?']
  };
}

const GEMINI_TIMEOUT_MS = Number(process.env.GEMINI_TIMEOUT_MS || 30000);

function withTimeout(promise, ms, label) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function generateGeminiAnswer(question, campaign) {
  const client = getGeminiClient();
  if (!client) {
    console.warn('AI Coach: GEMINI_API_KEY is not configured; using fallback response.');
    return null;
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.7-flash';
  const prompt = `You are AdPilot Coach, a beginner-friendly Meta Ads advisor.

Answer the user's question using the campaign context below. Give a direct, practical answer tailored to this campaign. Do not invent live Meta Ads metrics, audience sizes, or guaranteed outcomes. If a recommendation depends on real campaign data, say so clearly.

Return ONLY valid JSON with this exact shape:
{"text":"markdown answer","followUps":["question 1","question 2","question 3"]}

Keep the answer concise (roughly 80-180 words) and keep followUps to 3-5 useful questions.

Campaign context:
${JSON.stringify(campaign, null, 2)}

User question:
${question}`;

  try {
    const response = await withTimeout(
      client.models.generateContent({
        model,
        contents: prompt,
        config: {
          maxOutputTokens: 500,
          responseMimeType: 'application/json'
        }
      }),
      GEMINI_TIMEOUT_MS,
      'AI Coach Gemini request'
    );

    const parsed = parseCoachResponse(response.text);
    if (!parsed || typeof parsed.text !== 'string' || !parsed.text.trim()) {
      throw new Error('Gemini returned an invalid Coach JSON response');
    }

    return {
      text: parsed.text.trim(),
      followUps: Array.isArray(parsed.followUps)
        ? parsed.followUps.filter(Boolean).slice(0, 5).map(String)
        : []
    };
  } catch (error) {
    console.error(`AI Coach Gemini error (${model}):`, error.message);
    return null;
  }
}

async function askAICoach(question, activeCampaign) {
  const campaign = normalizeCampaign(activeCampaign);
  const aiAnswer = await generateGeminiAnswer(question, campaign);
  return aiAnswer || localCoachAnswer(question, campaign);
}

module.exports = { askAICoach };
