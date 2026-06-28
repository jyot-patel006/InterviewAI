const mongoose = require('mongoose');

const voiceAssistantHistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    messages: [{
        role: {
            type: String,
            enum: ['user', 'ai', 'assistant'],
            required: true
        },
        text: {
            type: String,
            required: true
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
    }],
    startedAt: {
        type: Date,
        default: Date.now
    },
    endedAt: {
        type: Date
    },
    durationSeconds: {
        type: Number
    }
}, { timestamps: true });

module.exports = mongoose.model('voiceAssistantHistory', voiceAssistantHistorySchema);
