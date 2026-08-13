const express = require('express');
const { db } = require('../database');
const { authMiddleware, requireRole } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// Calculate match score between seeker and job
function calculateMatchScore(seekerSkills, jobSkills, seekerExp, jobExpLevel) {
  if (!jobSkills.length) return 50;
  
  const skillMatch = jobSkills.filter(skill => 
    seekerSkills.some(s => s.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(s.toLowerCase()))
  ).length / jobSkills.length;

  const expMap = { entry: 1, mid: 3, senior: 5, lead: 7 };
  const requiredExp = expMap[jobExpLevel] || 3;
  const expMatch = seekerExp >= requiredExp ? 1 : seekerExp / requiredExp;

  return Math.round((skillMatch * 0.7 + expMatch * 0.3) * 100);
}

// Apply for a job
router.post('/', authMiddleware, requireRole('jobseeker'), (req, res) => {
  try {
    const { job_id, cover_letter, resume_url, answers } = req.body;
    if (!job_id) return res.status(400).json({ error: 'Job ID is required' });

    // Check duplicate
    const existing = db.prepare('SELECT id FROM applications WHERE job_id=? AND seeker_id=?').get(job_id, req.user.id);
    if (existing) return res.status(409).json({ error: 'You have already applied for this job' });

    // Get seeker profile for match score
    const profile = db.prepare('SELECT skills, years_of_experience FROM jobseeker_profiles WHERE user_id=?').get(req.user.id);
    const job = db.prepare('SELECT required_skills, experience_level FROM jobs WHERE id=?').get(job_id);
    
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const seekerSkills = profile ? JSON.parse(profile.skills || '[]') : [];
    const jobSkills = JSON.parse(job.required_skills || '[]');
    const matchScore = calculateMatchScore(seekerSkills, jobSkills, profile?.years_of_experience || 0, job.experience_level);

    const appId = uuidv4();
    db.prepare(`
      INSERT INTO applications (id,job_id,seeker_id,cover_letter,resume_url,answers,match_score)
      VALUES (?,?,?,?,?,?,?)
    `).run(appId, job_id, req.user.id, cover_letter, resume_url, JSON.stringify(answers || []), matchScore);

    // Update job applicant count
    db.prepare("UPDATE jobs SET applicant_count = (SELECT COUNT(*) FROM applications WHERE job_id=?) WHERE id=?").run(job_id, job_id);

    // Create notification for recruiter
    const jobFull = db.prepare('SELECT title, recruiter_id FROM jobs WHERE id=?').get(job_id);
    const seeker = db.prepare('SELECT full_name FROM users WHERE id=?').get(req.user.id);
    db.prepare('INSERT INTO notifications (id,user_id,type,title,body,link) VALUES (?,?,?,?,?,?)').run(
      uuidv4(), jobFull.recruiter_id, 'new_application',
      `New application for ${jobFull.title}`,
      `${seeker.full_name} applied for your job posting.`,
      `/recruiter/applicants`
    );

    res.status(201).json({ message: 'Application submitted successfully', application_id: appId, match_score: matchScore });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to submit application' });
  }
});

// GET seeker's applications
router.get('/my', authMiddleware, requireRole('jobseeker'), (req, res) => {
  try {
    const apps = db.prepare(`
      SELECT a.*, j.title as job_title, j.job_type, j.work_mode, j.location, j.salary_min, j.salary_max,
        j.experience_level, j.deadline,
        c.name as company_name, c.logo as company_logo, c.industry as company_industry
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      LEFT JOIN companies c ON j.company_id = c.id
      WHERE a.seeker_id = ?
      ORDER BY a.applied_at DESC
    `).all(req.user.id);

    res.json(apps.map(a => ({ ...a, answers: JSON.parse(a.answers || '[]') })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// GET applications for a job (recruiter)
router.get('/job/:jobId', authMiddleware, requireRole('recruiter', 'admin'), (req, res) => {
  try {
    const job = db.prepare('SELECT * FROM jobs WHERE id=?').get(req.params.jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.recruiter_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const apps = db.prepare(`
      SELECT a.*, u.full_name, u.email, u.avatar,
        p.headline, p.location, p.skills, p.years_of_experience, p.education, p.experience,
        p.linkedin_url, p.github_url, p.phone
      FROM applications a
      JOIN users u ON a.seeker_id = u.id
      LEFT JOIN jobseeker_profiles p ON p.user_id = u.id
      WHERE a.job_id = ?
      ORDER BY a.match_score DESC, a.applied_at DESC
    `).all(req.params.jobId);

    res.json(apps.map(a => ({
      ...a,
      skills: JSON.parse(a.skills || '[]'),
      education: JSON.parse(a.education || '[]'),
      experience: JSON.parse(a.experience || '[]'),
      answers: JSON.parse(a.answers || '[]'),
    })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// GET all applicants for recruiter
router.get('/recruiter/all', authMiddleware, requireRole('recruiter'), (req, res) => {
  try {
    const apps = db.prepare(`
      SELECT a.*, j.title as job_title, u.full_name, u.email, u.avatar,
        p.headline, p.location, p.skills, p.years_of_experience, p.phone
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      JOIN users u ON a.seeker_id = u.id
      LEFT JOIN jobseeker_profiles p ON p.user_id = u.id
      WHERE j.recruiter_id = ?
      ORDER BY a.applied_at DESC
    `).all(req.user.id);

    res.json(apps.map(a => ({ ...a, skills: JSON.parse(a.skills || '[]'), answers: JSON.parse(a.answers || '[]') })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch applicants' });
  }
});

// UPDATE application status
router.put('/:id/status', authMiddleware, requireRole('recruiter', 'admin'), (req, res) => {
  try {
    const { status, recruiter_notes } = req.body;
    const app = db.prepare(`
      SELECT a.*, j.recruiter_id, j.title as job_title, u.full_name as seeker_name
      FROM applications a JOIN jobs j ON a.job_id=j.id JOIN users u ON a.seeker_id=u.id
      WHERE a.id=?
    `).get(req.params.id);

    if (!app) return res.status(404).json({ error: 'Application not found' });
    if (app.recruiter_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    db.prepare("UPDATE applications SET status=?, recruiter_notes=?, updated_at=datetime('now') WHERE id=?")
      .run(status, recruiter_notes, req.params.id);

    // Notify seeker
    const statusMessages = {
      reviewing: 'Your application is being reviewed',
      shortlisted: 'Congratulations! You have been shortlisted',
      interview: 'Interview invitation sent',
      selected: 'Congratulations! You have been selected',
      rejected: 'Application status updated'
    };

    db.prepare('INSERT INTO notifications (id,user_id,type,title,body,link) VALUES (?,?,?,?,?,?)').run(
      uuidv4(), app.seeker_id, 'application_status',
      `Application ${status === 'shortlisted' ? 'Shortlisted! 🎉' : status === 'selected' ? 'Selected! 🎊' : 'Status Update'}`,
      `Your application for ${app.job_title}: ${statusMessages[status] || 'Status updated to ' + status}`,
      '/applications'
    );

    res.json({ message: 'Status updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// Withdraw application
router.put('/:id/withdraw', authMiddleware, requireRole('jobseeker'), (req, res) => {
  try {
    const app = db.prepare('SELECT * FROM applications WHERE id=? AND seeker_id=?').get(req.params.id, req.user.id);
    if (!app) return res.status(404).json({ error: 'Application not found' });
    db.prepare("UPDATE applications SET status='withdrawn' WHERE id=?").run(req.params.id);
    res.json({ message: 'Application withdrawn' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to withdraw' });
  }
});

// Check if already applied
router.get('/check/:jobId', authMiddleware, requireRole('jobseeker'), (req, res) => {
  const app = db.prepare('SELECT id, status FROM applications WHERE job_id=? AND seeker_id=?').get(req.params.jobId, req.user.id);
  res.json({ applied: !!app, application: app });
});

// Save/unsave job
router.post('/save/:jobId', authMiddleware, requireRole('jobseeker'), (req, res) => {
  const existing = db.prepare('SELECT id FROM saved_jobs WHERE seeker_id=? AND job_id=?').get(req.user.id, req.params.jobId);
  if (existing) {
    db.prepare('DELETE FROM saved_jobs WHERE seeker_id=? AND job_id=?').run(req.user.id, req.params.jobId);
    return res.json({ saved: false });
  }
  db.prepare('INSERT INTO saved_jobs (id,seeker_id,job_id) VALUES (?,?,?)').run(uuidv4(), req.user.id, req.params.jobId);
  res.json({ saved: true });
});

// GET saved jobs
router.get('/saved/list', authMiddleware, requireRole('jobseeker'), (req, res) => {
  try {
    const saved = db.prepare(`
      SELECT s.*, j.title, j.job_type, j.work_mode, j.location, j.salary_min, j.salary_max,
        j.experience_level, j.status as job_status, j.deadline,
        c.name as company_name, c.logo as company_logo, j.required_skills
      FROM saved_jobs s JOIN jobs j ON s.job_id=j.id
      LEFT JOIN companies c ON j.company_id=c.id
      WHERE s.seeker_id=? ORDER BY s.saved_at DESC
    `).all(req.user.id);
    res.json(saved.map(s => ({ ...s, required_skills: JSON.parse(s.required_skills || '[]') })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch saved jobs' });
  }
});

// AI Job Matching for seeker
router.get('/matching/recommended', authMiddleware, requireRole('jobseeker'), (req, res) => {
  try {
    const profile = db.prepare('SELECT * FROM jobseeker_profiles WHERE user_id=?').get(req.user.id);
    if (!profile) return res.json([]);

    const seekerSkills = JSON.parse(profile.skills || '[]');
    const jobs = db.prepare(`
      SELECT j.*, c.name as company_name, c.logo as company_logo
      FROM jobs j LEFT JOIN companies c ON j.company_id=c.id
      WHERE j.status='active'
    `).all();

    const scored = jobs.map(job => {
      const jobSkills = JSON.parse(job.required_skills || '[]');
      const matchScore = calculateMatchScore(seekerSkills, jobSkills, profile.years_of_experience || 0, job.experience_level);
      const matchingSkills = jobSkills.filter(skill => seekerSkills.some(s => s.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(s.toLowerCase())));
      const missingSkills = jobSkills.filter(skill => !seekerSkills.some(s => s.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(s.toLowerCase())));

      return {
        ...job,
        required_skills: jobSkills,
        benefits: JSON.parse(job.benefits || '[]'),
        match_score: matchScore,
        matching_skills: matchingSkills,
        missing_skills: missingSkills,
      };
    });

    scored.sort((a, b) => b.match_score - a.match_score);
    res.json(scored.slice(0, 10));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get recommendations' });
  }
});

module.exports = router;
