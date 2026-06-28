const VoiceAssistantHistory = require('../models/voiceAssistantHistory.model');

const saveVoiceHistory = async (req, res) => {
    try {
        const { messages, startedAt, endedAt, durationSeconds } = req.body;
        const userId = req.user.id; // JWT payload uses 'id', not '_id'

        const newHistory = new VoiceAssistantHistory({
            userId,
            messages,
            startedAt,
            endedAt,
            durationSeconds
        });

        await newHistory.save();

        res.status(201).json({
            message: 'Voice interaction history saved successfully',
            history: newHistory
        });
    } catch (error) {
        console.error('Save Voice History Error:', error);
        res.status(500).json({ error: 'Failed to save voice history' });
    }
};

const getVoiceHistory = async (req, res) => {
    try {
        const userId = req.user.id; // JWT payload uses 'id', not '_id'
        const history = await VoiceAssistantHistory.find({ userId }).sort({ createdAt: -1 });
        res.status(200).json(history);
    } catch (error) {
        console.error('Get Voice History Error:', error);
        res.status(500).json({ error: 'Failed to fetch voice history' });
    }
};


module.exports = { saveVoiceHistory, getVoiceHistory };
