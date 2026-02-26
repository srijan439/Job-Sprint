const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    candidateName: { type: String, required: true },
    email: { type: String, required: true },
    experience: { type: String, required: true },
    cvName: { type: String },
    cvData: { type: String }, // Storing as base64 or URL for now
    status: { type: String, enum: ['Pending', 'Shortlisted', 'Rejected'], default: 'Pending' },
    appliedDate: { type: String, default: () => new Date().toISOString().split('T')[0] }
});

module.exports = mongoose.model('Application', applicationSchema);
