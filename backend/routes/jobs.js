const express = require('express');
const { db } = require('../database');
const { authMiddleware, requireRole } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// GET all jobs (public with filters)
router.get('/', (req, res) => {
  try {
    const { q, location, job_type, work_mode, experience_level, category, salary_min, salary_max, date_posted, sort, page = 1, limit = 10 } = req.query;
    
    let conditions = ["j.status = 'active'"];
    let params = [];

    if (q) {
      conditions.push("(j.title LIKE ? OR j.description LIKE ? OR j.required_skills LIKE ?)");
      const likeQ = `%${q}%`;
      params.push(likeQ, likeQ, likeQ);
    }
    if (location) {
      conditions.push("j.location LIKE ?");
      params.push(`%${location}%`);
    }
    if (job_type) {
      conditions.push("j.job_type = ?");
      params.push(job_type);
    }
    if (work_mode) {
      conditions.push("j.work_mode = ?");
      params.push(work_mode);
    }
    if (experience_level) {
      conditions.push("j.experience_level = ?");
      params.push(experience_level);
    }
    if (category) {
      conditions.push("j.category = ?");
      params.push(category);
    }
    if (salary_min) {
      conditions.push("j.salary_max >= ?");
      params.push(parseInt(salary_min));
    }
    if (salary_max) {
      conditions.push("j.salary_min <= ?");
      params.push(parseInt(salary_max));
    }
    if (date_posted) {
      const days = parseInt(date_posted);
      conditions.push("j.created_at >= datetime('now', ?)");
      params.push(`-${days} days`);
    }

    let orderBy = 'j.created_at DESC';
    if (sort === 'salary') orderBy = 'j.salary_max DESC';
    else if (sort === 'relevance') orderBy = 'j.is_featured DESC, j.created_at DESC';

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const total = db.prepare(`SELECT COUNT(*) as cnt FROM jobs j ${whereClause}`).get(...params);
    const jobs = db.prepare(`
      SELECT j.*, c.name as company_name, c.logo as company_logo, c.industry as company_industry,
        u.full_name as recruiter_name
      FROM jobs j
      LEFT JOIN companies c ON j.company_id = c.id
      LEFT JOIN users u ON j.recruiter_id = u.id
      ${whereClause}
      ORDER BY ${orderBy}
      LIMIT ? OFFSET ?
    `).all(...params, parseInt(limit), offset);

    const parsedJobs = jobs.map(j => ({
      ...j,
      required_skills: JSON.parse(j.required_skills || '[]'),
      benefits: JSON.parse(j.benefits || '[]'),
      responsibilities: JSON.parse(j.responsibilities || '[]'),
      qualifications: JSON.parse(j.qualifications || '[]'),
      screening_questions: JSON.parse(j.screening_questions || '[]'),
    }));

    res.json({
      jobs: parsedJobs,
      total: total.cnt,
      page: parseInt(page),
      pages: Math.ceil(total.cnt / parseInt(limit))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// GET featured jobs
router.get('/featured', (req, res) => {
  try {
    const jobs = db.prepare(`
      SELECT j.*, c.name as company_name, c.logo as company_logo, c.industry
      FROM jobs j
      LEFT JOIN companies c ON j.company_id = c.id
      WHERE j.status = 'active' AND j.is_featured = 1
      ORDER BY j.created_at DESC LIMIT 6
    `).all();
    res.json(jobs.map(j => ({ ...j, required_skills: JSON.parse(j.required_skills || '[]'), benefits: JSON.parse(j.benefits || '[]') })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch featured jobs' });
  }
});

// GET categories
router.get('/categories', (req, res) => {
  try {
    const cats = db.prepare('SELECT * FROM categories ORDER BY job_count DESC').all();
    res.json(cats);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// GET single job
router.get('/:id', (req, res) => {
  try {
    const job = db.prepare(`
      SELECT j.*, c.name as company_name, c.logo as company_logo, c.description as company_description,
        c.website as company_website, c.industry as company_industry, c.size as company_size,
        c.location as company_location, c.benefits as company_benefits,
        u.full_name as recruiter_name
      FROM jobs j
      LEFT JOIN companies c ON j.company_id = c.id
      LEFT JOIN users u ON j.recruiter_id = u.id
      WHERE j.id = ?
    `).get(req.params.id);

    if (!job) return res.status(404).json({ error: 'Job not found' });

    // Increment view count
    db.prepare('UPDATE jobs SET views = views + 1 WHERE id=?').run(req.params.id);

    const parsed = {
      ...job,
      required_skills: JSON.parse(job.required_skills || '[]'),
      benefits: JSON.parse(job.benefits || '[]'),
      responsibilities: JSON.parse(job.responsibilities || '[]'),
      qualifications: JSON.parse(job.qualifications || '[]'),
      screening_questions: JSON.parse(job.screening_questions || '[]'),
      company_benefits: JSON.parse(job.company_benefits || '[]'),
    };

    // Similar jobs
    const similar = db.prepare(`
      SELECT j.*, c.name as company_name, c.logo as company_logo
      FROM jobs j LEFT JOIN companies c ON j.company_id = c.id
      WHERE j.category = ? AND j.id != ? AND j.status='active' LIMIT 4
    `).all(job.category, job.id);

    res.json({ job: parsed, similar: similar.map(s => ({ ...s, required_skills: JSON.parse(s.required_skills || '[]') })) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch job' });
  }
});

// POST create job (recruiter only)
router.post('/', authMiddleware, requireRole('recruiter', 'admin'), (req, res) => {
  try {
    const { title, description, responsibilities, qualifications, required_skills, salary_min, salary_max,
      experience_level, job_type, work_mode, location, category, benefits, screening_questions, deadline, status } = req.body;

    if (!title || !description) return res.status(400).json({ error: 'Title and description are required' });

    // Get recruiter's company
    const recruiterProfile = db.prepare('SELECT company_id FROM recruiter_profiles WHERE user_id=?').get(req.user.id);
    const company_id = recruiterProfile?.company_id;

    const jobId = uuidv4();
    db.prepare(`
      INSERT INTO jobs (id,recruiter_id,company_id,title,description,responsibilities,qualifications,required_skills,salary_min,salary_max,experience_level,job_type,work_mode,location,category,benefits,screening_questions,deadline,status)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    `).run(
      jobId, req.user.id, company_id, title, description,
      JSON.stringify(responsibilities || []), JSON.stringify(qualifications || []),
      JSON.stringify(required_skills || []), salary_min, salary_max,
      experience_level, job_type, work_mode, location, category,
      JSON.stringify(benefits || []), JSON.stringify(screening_questions || []),
      deadline, status || 'active'
    );

    // Update category count
    db.prepare("UPDATE categories SET job_count = (SELECT COUNT(*) FROM jobs WHERE category = categories.name AND status='active') WHERE name=?").run(category);

    const job = db.prepare('SELECT * FROM jobs WHERE id=?').get(jobId);
    res.status(201).json({ job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create job' });
  }
});

// PUT update job
router.put('/:id', authMiddleware, requireRole('recruiter', 'admin'), (req, res) => {
  try {
    const job = db.prepare('SELECT * FROM jobs WHERE id=?').get(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.recruiter_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const { title, description, responsibilities, qualifications, required_skills, salary_min, salary_max,
      experience_level, job_type, work_mode, location, category, benefits, screening_questions, deadline, status } = req.body;

    db.prepare(`
      UPDATE jobs SET title=?,description=?,responsibilities=?,qualifications=?,required_skills=?,
        salary_min=?,salary_max=?,experience_level=?,job_type=?,work_mode=?,location=?,category=?,
        benefits=?,screening_questions=?,deadline=?,status=?,updated_at=datetime('now')
      WHERE id=?
    `).run(
      title, description, JSON.stringify(responsibilities || []), JSON.stringify(qualifications || []),
      JSON.stringify(required_skills || []), salary_min, salary_max, experience_level,
      job_type, work_mode, location, category, JSON.stringify(benefits || []),
      JSON.stringify(screening_questions || []), deadline, status, req.params.id
    );

    const updated = db.prepare('SELECT * FROM jobs WHERE id=?').get(req.params.id);
    res.json({ job: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update job' });
  }
});

// DELETE job
router.delete('/:id', authMiddleware, requireRole('recruiter', 'admin'), (req, res) => {
  try {
    const job = db.prepare('SELECT * FROM jobs WHERE id=?').get(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.recruiter_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    db.prepare('DELETE FROM jobs WHERE id=?').run(req.params.id);
    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

// GET recruiter's own jobs
router.get('/recruiter/my-jobs', authMiddleware, requireRole('recruiter'), (req, res) => {
  try {
    const jobs = db.prepare(`
      SELECT j.*, c.name as company_name,
        (SELECT COUNT(*) FROM applications WHERE job_id=j.id) as applicant_count
      FROM jobs j LEFT JOIN companies c ON j.company_id=c.id
      WHERE j.recruiter_id=? ORDER BY j.created_at DESC
    `).all(req.user.id);
    res.json(jobs.map(j => ({ ...j, required_skills: JSON.parse(j.required_skills || '[]'), benefits: JSON.parse(j.benefits || '[]') })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

module.exports = router;
