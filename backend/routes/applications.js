const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

// Apply for a job (Candidate only)
router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'candidate') {
        return res.status(403).json({ message: 'Only candidates can apply for jobs' });
    }

    try {
        const { jobId } = req.body;

        // Check if already applied
        const existingApp = await Application.findOne({ jobId, candidateId: req.user.id });
        if (existingApp) return res.status(400).json({ message: 'Already applied for this job' });

        const application = new Application({
            ...req.body,
            candidateId: req.user.id
        });
        await application.save();

        // Increment applicant count in Job model
        await Job.findByIdAndUpdate(jobId, { $inc: { applicants: 1 } });

        res.status(201).json(application);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get applications for a candidate
router.get('/candidate', auth, async (req, res) => {
    try {
        const apps = await Application.find({ candidateId: req.user.id }).populate('jobId');
        res.json(apps);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get applications for an employer's jobs
router.get('/employer', auth, async (req, res) => {
    if (req.user.role !== 'employer') {
        return res.status(403).json({ message: 'Access denied' });
    }

    try {
        // Find jobs posted by this employer
        const myJobs = await Job.find({ postedBy: req.user.id });
        const jobIds = myJobs.map(j => j._id);

        // Find applications for those jobs
        const apps = await Application.find({ jobId: { $in: jobIds } }).populate('jobId');
        res.json(apps);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update application status (Employer only)
router.patch('/:id/status', auth, async (req, res) => {
    if (req.user.role !== 'employer') {
        return res.status(403).json({ message: 'Access denied' });
    }

    try {
        const { status } = req.body;
        const application = await Application.findById(req.params.id).populate('jobId');

        if (!application) return res.status(404).json({ message: 'Application not found' });

        // Ensure the job belongs to the current employer
        if (application.jobId.postedBy.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to update this application' });
        }

        application.status = status;
        await application.save();
        res.json(application);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
