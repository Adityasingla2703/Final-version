export const coachInitialPrompts = [
  { label: 'Why did AI choose Leads?', query: 'Why did you recommend a Leads campaign for my business?' },
  { label: 'Is ₹500/day enough budget?', query: 'Is a ₹500 per day budget enough to get real results?' },
  { label: 'What is CTR vs CPC?', query: 'What is the difference between CTR and CPC in plain English?' },
  { label: 'Leads vs Sales difference?', query: 'What is the difference between a Leads campaign and a Sales campaign?' },
  { label: 'How to launch in Meta Ads Manager?', query: 'How do I take this recommendation and launch it inside Meta Ads Manager?' },
  { label: 'Why not target all ages?', query: 'Why did you choose an age range of 18-35 instead of everyone?' }
];

export async function askAICoach(userQuestion, activeCampaign = null) {
  if (!userQuestion?.trim()) throw new Error('Please enter a question.');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 35000);

  let response;
  try {
    response = await fetch('/api/coach/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: userQuestion.trim(),
        activeCampaign
      }),
      signal: controller.signal
    });
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error('Coach request timed out. Please try again.');
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.success === false) {
    throw new Error(data.message || 'AI Coach request failed');
  }

  const result = data.data || data;
  return {
    text: result.text || 'I could not generate a response right now. Please try again.',
    followUps: Array.isArray(result.followUps) ? result.followUps : []
  };
}
