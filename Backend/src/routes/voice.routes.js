const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const voiceController = require('../controllers/voice.controller');

const voiceRouter = express.Router();

/**
 * @route POST /api/voice/history
 * @description Save voice assistant interaction history
 * @access private
 */
voiceRouter.post('/history', authMiddleware.authUser, voiceController.saveVoiceHistory);

/**
 * @route GET /api/voice/history
 * @description Get voice assistant interaction history for the user
 * @access private
 */
voiceRouter.get('/history', authMiddleware.authUser, voiceController.getVoiceHistory);

module.exports = voiceRouter;
