import { Router } from 'express';
import prisma from '../utils/db';

const router = Router();

// Anti-fragile loop: track user edits
router.post('/', async (req, res) => {
  const { userId, originalContent, editedContent, category } = req.body;

  if (!userId || !originalContent || !editedContent || !category) {
    return res.status(400).json({ error: 'Missing required fields for feedback loop' });
  }

  try {
    const feedback = await prisma.feedback.create({
      data: {
        userId,
        originalContent,
        editedContent,
        category
      }
    });

    // In a real system, background job analyzes feedback to adjust AI prompt templates
    console.log(`[Anti-Fragility] Captured edit for category: ${category}`);

    res.json({ success: true, data: feedback });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Engagement tracking
router.post('/engagement', async (req, res) => {
  const { portfolioId, type } = req.body; // type: 'view', 'click_github', 'click_linkedin'

  try {
    // Basic structured logging for the engine to adapt later
    console.log(`[Metric] Portfolio ${portfolioId} received action: ${type}`);
    // Increment stats in Redis or DB (omitted for brevity)

    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
