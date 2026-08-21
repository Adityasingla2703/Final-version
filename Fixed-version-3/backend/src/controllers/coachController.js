const { askAICoach } = require('../services/coachService');

async function askCoachController(req, res, next) {
  try {
    const { question, activeCampaign } = req.body || {};

    if (typeof question !== 'string' || question.trim().length < 1) {
      return res.status(400).json({
        success: false,
        message: 'A coach question is required'
      });
    }

    if (question.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: 'Coach question is too long'
      });
    }

    const result = await askAICoach(question.trim(), activeCampaign || {});

    return res.status(200).json({
      success: true,
      message: 'AI Coach response generated successfully',
      data: result
    });
  } catch (error) {
    console.error('AI Coach controller error:', error);
    next(error);
  }
}

module.exports = { askCoachController };
