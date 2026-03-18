"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = __importDefault(require("../utils/db"));
const router = (0, express_1.Router)();
// Anti-fragile loop: track user edits
router.post('/', async (req, res) => {
    const { userId, originalContent, editedContent, category } = req.body;
    if (!userId || !originalContent || !editedContent || !category) {
        return res.status(400).json({ error: 'Missing required fields for feedback loop' });
    }
    try {
        const feedback = await db_1.default.feedback.create({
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
    }
    catch (err) {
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
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
exports.default = router;
