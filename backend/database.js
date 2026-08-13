const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'smarthire.db');
const db = new Database(DB_PATH);

// Enable WAL mode for performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('jobseeker','recruiter','admin')),
      full_name TEXT,
      avatar TEXT,
      is_active INTEGER DEFAULT 1,
      is_approved INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS jobseeker_profiles (
      id TEXT PRIMARY KEY,
      user_id TEXT UNIQUE NOT NULL REFERENCES users(id),
      headline TEXT,
      bio TEXT,
      phone TEXT,
      location TEXT,
      skills TEXT DEFAULT '[]',
      education TEXT DEFAULT '[]',
      experience TEXT DEFAULT '[]',
      certifications TEXT DEFAULT '[]',
      languages TEXT DEFAULT '[]',
      portfolio_url TEXT,
      linkedin_url TEXT,
      github_url TEXT,
      expected_salary_min INTEGER,
      expected_salary_max INTEGER,
      preferred_job_type TEXT,
      preferred_location TEXT,
      work_mode_preference TEXT,
      years_of_experience INTEGER DEFAULT 0,
      resume_url TEXT,
      profile_completion INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS companies (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      website TEXT,
      industry TEXT,
      size TEXT,
      logo TEXT,
      location TEXT,
      founded INTEGER,
      benefits TEXT DEFAULT '[]',
      social_links TEXT DEFAULT '{}',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS recruiter_profiles (
      id TEXT PRIMARY KEY,
      user_id TEXT UNIQUE NOT NULL REFERENCES users(id),
      company_id TEXT REFERENCES companies(id),
      designation TEXT,
      phone TEXT,
      bio TEXT,
      is_approved INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT UNIQUE NOT NULL,
      icon TEXT,
      job_count INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS skills_master (
      id TEXT PRIMARY KEY,
      name TEXT UNIQUE NOT NULL,
      category TEXT
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      recruiter_id TEXT NOT NULL REFERENCES users(id),
      company_id TEXT REFERENCES companies(id),
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      responsibilities TEXT DEFAULT '[]',
      qualifications TEXT DEFAULT '[]',
      required_skills TEXT DEFAULT '[]',
      salary_min INTEGER,
      salary_max INTEGER,
      experience_level TEXT,
      job_type TEXT,
      work_mode TEXT,
      location TEXT,
      category TEXT,
      benefits TEXT DEFAULT '[]',
      screening_questions TEXT DEFAULT '[]',
      deadline TEXT,
      status TEXT DEFAULT 'active' CHECK(status IN ('draft','active','closed','paused')),
      views INTEGER DEFAULT 0,
      applicant_count INTEGER DEFAULT 0,
      is_featured INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL REFERENCES jobs(id),
      seeker_id TEXT NOT NULL REFERENCES users(id),
      cover_letter TEXT,
      resume_url TEXT,
      answers TEXT DEFAULT '[]',
      status TEXT DEFAULT 'applied' CHECK(status IN ('applied','reviewing','shortlisted','interview','selected','rejected','withdrawn')),
      match_score INTEGER DEFAULT 0,
      recruiter_notes TEXT,
      applied_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      UNIQUE(job_id, seeker_id)
    );

    CREATE TABLE IF NOT EXISTS saved_jobs (
      id TEXT PRIMARY KEY,
      seeker_id TEXT NOT NULL REFERENCES users(id),
      job_id TEXT NOT NULL REFERENCES jobs(id),
      saved_at TEXT DEFAULT (datetime('now')),
      UNIQUE(seeker_id, job_id)
    );

    CREATE TABLE IF NOT EXISTS interviews (
      id TEXT PRIMARY KEY,
      application_id TEXT NOT NULL REFERENCES applications(id),
      job_id TEXT NOT NULL REFERENCES jobs(id),
      seeker_id TEXT NOT NULL REFERENCES users(id),
      recruiter_id TEXT NOT NULL REFERENCES users(id),
      scheduled_at TEXT NOT NULL,
      duration_minutes INTEGER DEFAULT 60,
      interview_type TEXT DEFAULT 'video' CHECK(interview_type IN ('video','phone','in-person','technical')),
      meeting_link TEXT,
      location TEXT,
      notes TEXT,
      status TEXT DEFAULT 'scheduled' CHECK(status IN ('scheduled','completed','cancelled','rescheduled')),
      seeker_accepted INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      sender_id TEXT NOT NULL REFERENCES users(id),
      receiver_id TEXT NOT NULL REFERENCES users(id),
      content TEXT NOT NULL,
      is_read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id),
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT,
      link TEXT,
      is_read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS resumes (
      id TEXT PRIMARY KEY,
      seeker_id TEXT UNIQUE NOT NULL REFERENCES users(id),
      template TEXT DEFAULT 'modern',
      personal_info TEXT DEFAULT '{}',
      summary TEXT,
      education TEXT DEFAULT '[]',
      experience TEXT DEFAULT '[]',
      skills TEXT DEFAULT '[]',
      projects TEXT DEFAULT '[]',
      certifications TEXT DEFAULT '[]',
      completion INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      reporter_id TEXT REFERENCES users(id),
      target_type TEXT,
      target_id TEXT,
      reason TEXT,
      status TEXT DEFAULT 'pending',
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  seedData();
}

function seedData() {
  const userCount = db.prepare('SELECT COUNT(*) as cnt FROM users').get();
  if (userCount.cnt > 0) return; // Already seeded

  console.log('Seeding database with sample data...');

  const adminId = uuidv4();
  const seekerId1 = uuidv4();
  const seekerId2 = uuidv4();
  const seekerId3 = uuidv4();
  const recruiterId1 = uuidv4();
  const recruiterId2 = uuidv4();
  const recruiterId3 = uuidv4();

  const hashedPwd = bcrypt.hashSync('password123', 10);

  // Users
  const insertUser = db.prepare(`INSERT INTO users (id,email,password,role,full_name,is_active,is_approved) VALUES (?,?,?,?,?,1,1)`);
  insertUser.run(adminId, 'admin@smarthire.io', hashedPwd, 'admin', 'Admin User');
  insertUser.run(seekerId1, 'alex@example.com', hashedPwd, 'jobseeker', 'Alex Johnson');
  insertUser.run(seekerId2, 'priya@example.com', hashedPwd, 'jobseeker', 'Priya Sharma');
  insertUser.run(seekerId3, 'carlos@example.com', hashedPwd, 'jobseeker', 'Carlos Rivera');
  insertUser.run(recruiterId1, 'hr@techcorp.com', hashedPwd, 'recruiter', 'Sarah Mitchell');
  insertUser.run(recruiterId2, 'talent@innovatech.com', hashedPwd, 'recruiter', 'James Wilson');
  insertUser.run(recruiterId3, 'careers@nexus.com', hashedPwd, 'recruiter', 'Emily Chen');

  // Companies
  const companyId1 = uuidv4();
  const companyId2 = uuidv4();
  const companyId3 = uuidv4();
  const insertCompany = db.prepare(`INSERT INTO companies (id,name,description,website,industry,size,location,founded,benefits) VALUES (?,?,?,?,?,?,?,?,?)`);
  insertCompany.run(companyId1, 'TechCorp Solutions', 'Leading technology solutions provider specializing in cloud computing and AI.', 'https://techcorp.example.com', 'Technology', '500-1000', 'San Francisco, CA', 2012, JSON.stringify(['Health Insurance','401k','Remote Work','Stock Options','Learning Budget']));
  insertCompany.run(companyId2, 'InnovaTech Labs', 'Cutting-edge research and development company building next-gen software.', 'https://innovatech.example.com', 'Software', '100-500', 'Austin, TX', 2016, JSON.stringify(['Flexible Hours','Health Insurance','Remote First','Unlimited PTO','Gym Membership']));
  insertCompany.run(companyId3, 'Nexus Digital', 'Digital transformation agency helping enterprises modernize.', 'https://nexus.example.com', 'Consulting', '50-100', 'New York, NY', 2018, JSON.stringify(['Dental & Vision','Paid Parental Leave','Annual Bonus','Remote Work','Conference Budget']));

  // Recruiter profiles
  const insertRecruiter = db.prepare(`INSERT INTO recruiter_profiles (id,user_id,company_id,designation,phone) VALUES (?,?,?,?,?)`);
  insertRecruiter.run(uuidv4(), recruiterId1, companyId1, 'Senior HR Manager', '+1-555-0101');
  insertRecruiter.run(uuidv4(), recruiterId2, companyId2, 'Talent Acquisition Lead', '+1-555-0202');
  insertRecruiter.run(uuidv4(), recruiterId3, companyId3, 'HR Director', '+1-555-0303');

  // Jobseeker profiles
  const insertSeeker = db.prepare(`INSERT INTO jobseeker_profiles (id,user_id,headline,bio,phone,location,skills,education,experience,certifications,years_of_experience,linkedin_url,github_url,expected_salary_min,expected_salary_max,preferred_job_type,work_mode_preference,profile_completion) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
  
  const skills1 = JSON.stringify(['JavaScript','React','Node.js','TypeScript','Python','AWS','Docker','SQL','Git','REST APIs']);
  const education1 = JSON.stringify([{id:uuidv4(),degree:'B.S. Computer Science',institution:'UC Berkeley',year:'2019',gpa:'3.8'}]);
  const exp1 = JSON.stringify([{id:uuidv4(),title:'Software Engineer',company:'StartupXYZ',duration:'2019-2022',description:'Built scalable React applications and Node.js APIs.'},{id:uuidv4(),title:'Senior Frontend Developer',company:'WebAgency',duration:'2022-Present',description:'Lead frontend development for enterprise clients.'}]);
  const cert1 = JSON.stringify([{id:uuidv4(),name:'AWS Solutions Architect','issuer':'Amazon','year':'2023'}]);
  insertSeeker.run(uuidv4(), seekerId1, 'Full-Stack Software Engineer', 'Passionate software engineer with 5 years of experience building scalable web applications.', '+1-555-1001', 'San Francisco, CA', skills1, education1, exp1, cert1, 5, 'https://linkedin.com/in/alexjohnson', 'https://github.com/alexjohnson', 90000, 130000, 'full-time', 'remote', 85);

  const skills2 = JSON.stringify(['Python','Machine Learning','TensorFlow','PyTorch','Data Analysis','SQL','R','Tableau','Pandas','NumPy']);
  const education2 = JSON.stringify([{id:uuidv4(),degree:'M.S. Data Science',institution:'Stanford University',year:'2021',gpa:'3.9'}]);
  const exp2 = JSON.stringify([{id:uuidv4(),title:'Data Scientist',company:'DataTech Inc',duration:'2021-Present',description:'Build ML models and data pipelines for predictive analytics.'}]);
  insertSeeker.run(uuidv4(), seekerId2, 'Data Scientist & ML Engineer', 'Data scientist specializing in machine learning and AI applications for business intelligence.', '+1-555-1002', 'Austin, TX', skills2, education2, exp2, JSON.stringify([]), 3, 'https://linkedin.com/in/priyasharma', 'https://github.com/priyasharma', 100000, 140000, 'full-time', 'hybrid', 78);

  const skills3 = JSON.stringify(['UI/UX Design','Figma','Adobe XD','HTML','CSS','User Research','Prototyping','Wireframing','Sketch','Zeplin']);
  const education3 = JSON.stringify([{id:uuidv4(),degree:'B.F.A. Graphic Design',institution:'Pratt Institute',year:'2020'}]);
  const exp3 = JSON.stringify([{id:uuidv4(),title:'UX Designer',company:'DesignStudio',duration:'2020-Present',description:'Design intuitive user interfaces for mobile and web applications.'}]);
  insertSeeker.run(uuidv4(), seekerId3, 'Senior UX/UI Designer', 'Creative designer crafting beautiful and functional digital experiences.', '+1-555-1003', 'New York, NY', skills3, education3, exp3, JSON.stringify([]), 4, 'https://linkedin.com/in/carlosrivera', '', 80000, 110000, 'full-time', 'on-site', 72);

  // Categories
  const categories = [
    {id:uuidv4(),name:'Technology',icon:'💻'},
    {id:uuidv4(),name:'Design',icon:'🎨'},
    {id:uuidv4(),name:'Marketing',icon:'📢'},
    {id:uuidv4(),name:'Finance',icon:'💰'},
    {id:uuidv4(),name:'Healthcare',icon:'🏥'},
    {id:uuidv4(),name:'Education',icon:'📚'},
    {id:uuidv4(),name:'Engineering',icon:'⚙️'},
    {id:uuidv4(),name:'Sales',icon:'📊'},
    {id:uuidv4(),name:'HR',icon:'👥'},
    {id:uuidv4(),name:'Operations',icon:'🔧'},
  ];
  const insertCat = db.prepare('INSERT INTO categories (id,name,icon) VALUES (?,?,?)');
  categories.forEach(c => insertCat.run(c.id, c.name, c.icon));

  // Jobs
  const jobs = [
    {
      id: uuidv4(), recruiterId: recruiterId1, companyId: companyId1,
      title: 'Senior Full-Stack Developer', category: 'Technology',
      description: 'We are looking for a skilled Full-Stack Developer to join our engineering team. You will build and maintain scalable web applications using modern technologies.',
      responsibilities: JSON.stringify(['Design and develop scalable web applications','Write clean, maintainable code','Collaborate with product team','Conduct code reviews','Mentor junior developers']),
      qualifications: JSON.stringify(['5+ years experience','Strong knowledge of React and Node.js','Experience with cloud platforms','Excellent communication skills']),
      requiredSkills: JSON.stringify(['React','Node.js','TypeScript','PostgreSQL','AWS','Docker','Git']),
      salaryMin: 100000, salaryMax: 140000, experienceLevel: 'senior',
      jobType: 'full-time', workMode: 'remote', location: 'San Francisco, CA',
      benefits: JSON.stringify(['Health Insurance','Stock Options','Remote Work','Learning Budget']),
      deadline: '2026-09-30', status: 'active', isFeatured: 1
    },
    {
      id: uuidv4(), recruiterId: recruiterId1, companyId: companyId1,
      title: 'DevOps Engineer', category: 'Technology',
      description: 'Join our infrastructure team to build and maintain cloud-native CI/CD pipelines and Kubernetes clusters.',
      responsibilities: JSON.stringify(['Manage cloud infrastructure on AWS','Build and maintain CI/CD pipelines','Monitor system performance','Implement security best practices']),
      qualifications: JSON.stringify(['3+ years DevOps experience','Strong AWS knowledge','Kubernetes expertise','Scripting skills']),
      requiredSkills: JSON.stringify(['AWS','Kubernetes','Docker','Terraform','Jenkins','Linux','Python']),
      salaryMin: 90000, salaryMax: 125000, experienceLevel: 'mid',
      jobType: 'full-time', workMode: 'hybrid', location: 'San Francisco, CA',
      benefits: JSON.stringify(['Health Insurance','401k','Stock Options']),
      deadline: '2026-09-15', status: 'active', isFeatured: 0
    },
    {
      id: uuidv4(), recruiterId: recruiterId2, companyId: companyId2,
      title: 'Machine Learning Engineer', category: 'Technology',
      description: 'Build production ML systems that power our AI features. Work with large datasets and deploy models at scale.',
      responsibilities: JSON.stringify(['Develop and train ML models','Deploy models to production','Optimize model performance','Collaborate with data scientists']),
      qualifications: JSON.stringify(['Masters or PhD in ML/CS','3+ years ML experience','Production ML deployment experience','Strong Python skills']),
      requiredSkills: JSON.stringify(['Python','TensorFlow','PyTorch','MLflow','Docker','SQL','AWS SageMaker']),
      salaryMin: 120000, salaryMax: 160000, experienceLevel: 'senior',
      jobType: 'full-time', workMode: 'remote', location: 'Austin, TX',
      benefits: JSON.stringify(['Unlimited PTO','Health Insurance','Remote First','Conference Budget']),
      deadline: '2026-10-01', status: 'active', isFeatured: 1
    },
    {
      id: uuidv4(), recruiterId: recruiterId2, companyId: companyId2,
      title: 'Data Analyst', category: 'Technology',
      description: 'Analyze business data and create insights to drive product decisions. Work closely with product and engineering teams.',
      responsibilities: JSON.stringify(['Analyze large datasets','Create dashboards and reports','Identify business trends','Present findings to stakeholders']),
      qualifications: JSON.stringify(['2+ years data analysis experience','Strong SQL skills','Experience with Tableau or similar']),
      requiredSkills: JSON.stringify(['SQL','Python','Tableau','Excel','Statistics','R']),
      salaryMin: 70000, salaryMax: 95000, experienceLevel: 'mid',
      jobType: 'full-time', workMode: 'hybrid', location: 'Austin, TX',
      benefits: JSON.stringify(['Health Insurance','Flexible Hours','Gym Membership']),
      deadline: '2026-09-20', status: 'active', isFeatured: 0
    },
    {
      id: uuidv4(), recruiterId: recruiterId3, companyId: companyId3,
      title: 'Senior UX/UI Designer', category: 'Design',
      description: 'Lead the design of user-centered digital experiences for enterprise clients. Own end-to-end design process.',
      responsibilities: JSON.stringify(['Lead UX research and design','Create wireframes and prototypes','Collaborate with developers','Present designs to clients','Mentor junior designers']),
      qualifications: JSON.stringify(['5+ years UX/UI design experience','Strong portfolio','Experience with enterprise products','Excellent presentation skills']),
      requiredSkills: JSON.stringify(['Figma','Adobe XD','User Research','Prototyping','Design Systems','Sketch','Zeplin']),
      salaryMin: 85000, salaryMax: 115000, experienceLevel: 'senior',
      jobType: 'full-time', workMode: 'on-site', location: 'New York, NY',
      benefits: JSON.stringify(['Dental & Vision','Paid Parental Leave','Annual Bonus','Conference Budget']),
      deadline: '2026-09-25', status: 'active', isFeatured: 1
    },
    {
      id: uuidv4(), recruiterId: recruiterId3, companyId: companyId3,
      title: 'Frontend Developer (React)', category: 'Technology',
      description: 'Build beautiful, performant web applications using React and modern frontend technologies.',
      responsibilities: JSON.stringify(['Build React components','Implement responsive designs','Optimize performance','Write unit tests','Participate in code reviews']),
      qualifications: JSON.stringify(['3+ years React experience','Strong CSS/HTML skills','Experience with REST APIs','Good eye for design']),
      requiredSkills: JSON.stringify(['React','JavaScript','TypeScript','CSS','HTML','Git','Jest','REST APIs']),
      salaryMin: 80000, salaryMax: 110000, experienceLevel: 'mid',
      jobType: 'full-time', workMode: 'hybrid', location: 'New York, NY',
      benefits: JSON.stringify(['Remote Work','Health Insurance','Annual Bonus']),
      deadline: '2026-09-18', status: 'active', isFeatured: 0
    },
    {
      id: uuidv4(), recruiterId: recruiterId1, companyId: companyId1,
      title: 'Product Manager', category: 'Technology',
      description: 'Define and execute the product roadmap for our core platform. Work at the intersection of business, technology, and user experience.',
      responsibilities: JSON.stringify(['Define product strategy and roadmap','Gather and prioritize requirements','Work with engineering and design','Analyze market trends','Launch new features']),
      qualifications: JSON.stringify(['4+ years PM experience','Technical background preferred','Strong analytical skills','Excellent communication']),
      requiredSkills: JSON.stringify(['Product Strategy','Agile','JIRA','Data Analysis','Stakeholder Management','User Research']),
      salaryMin: 110000, salaryMax: 145000, experienceLevel: 'senior',
      jobType: 'full-time', workMode: 'hybrid', location: 'San Francisco, CA',
      benefits: JSON.stringify(['Stock Options','Health Insurance','Remote Work','Learning Budget']),
      deadline: '2026-10-10', status: 'active', isFeatured: 0
    },
    {
      id: uuidv4(), recruiterId: recruiterId2, companyId: companyId2,
      title: 'Backend Engineer (Python)', category: 'Technology',
      description: 'Design and build robust backend services and APIs for our data platform.',
      responsibilities: JSON.stringify(['Build Python-based APIs and services','Design database schemas','Implement caching and optimization','Write comprehensive tests']),
      qualifications: JSON.stringify(['3+ years Python experience','Strong database skills','Experience with async programming','Good understanding of system design']),
      requiredSkills: JSON.stringify(['Python','FastAPI','PostgreSQL','Redis','Docker','AWS','Celery']),
      salaryMin: 95000, salaryMax: 130000, experienceLevel: 'mid',
      jobType: 'full-time', workMode: 'remote', location: 'Austin, TX',
      benefits: JSON.stringify(['Unlimited PTO','Remote First','Health Insurance']),
      deadline: '2026-09-28', status: 'active', isFeatured: 0
    },
  ];

  const insertJob = db.prepare(`INSERT INTO jobs (id,recruiter_id,company_id,title,description,responsibilities,qualifications,required_skills,salary_min,salary_max,experience_level,job_type,work_mode,location,category,benefits,deadline,status,is_featured) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
  
  jobs.forEach(j => {
    insertJob.run(j.id, j.recruiterId, j.companyId, j.title, j.description, j.responsibilities, j.qualifications, j.requiredSkills, j.salaryMin, j.salaryMax, j.experienceLevel, j.jobType, j.workMode, j.location, j.category, j.benefits, j.deadline, j.status, j.isFeatured);
  });

  // Update category job counts
  db.prepare("UPDATE categories SET job_count = (SELECT COUNT(*) FROM jobs WHERE category = categories.name AND status='active')").run();

  // Sample applications
  const appInsert = db.prepare(`INSERT INTO applications (id,job_id,seeker_id,cover_letter,status,match_score,applied_at) VALUES (?,?,?,?,?,?,?)`);
  appInsert.run(uuidv4(), jobs[0].id, seekerId1, 'I am very excited to apply for this Full-Stack Developer role at TechCorp. My 5 years of experience with React and Node.js make me an excellent fit.', 'shortlisted', 92, '2026-08-01');
  appInsert.run(uuidv4(), jobs[2].id, seekerId2, 'As a data scientist with extensive ML experience, I am eager to contribute to InnovaTech\'s AI initiatives.', 'reviewing', 88, '2026-08-05');
  appInsert.run(uuidv4(), jobs[4].id, seekerId3, 'My portfolio demonstrates strong UX design capabilities that align perfectly with Nexus Digital\'s needs.', 'interview', 85, '2026-08-03');

  // Update applicant counts
  db.prepare("UPDATE jobs SET applicant_count = (SELECT COUNT(*) FROM applications WHERE job_id = jobs.id)").run();

  // Sample interviews
  const intInsert = db.prepare(`INSERT INTO interviews (id,application_id,job_id,seeker_id,recruiter_id,scheduled_at,duration_minutes,interview_type,meeting_link,notes,status,seeker_accepted) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`);
  const apps = db.prepare('SELECT id FROM applications WHERE seeker_id=? AND status=?').all(seekerId3, 'interview');
  if (apps.length > 0) {
    intInsert.run(uuidv4(), apps[0].id, jobs[4].id, seekerId3, recruiterId3, '2026-08-20 14:00:00', 60, 'video', 'https://meet.google.com/abc-defg-hij', 'Portfolio review and design challenge discussion', 'scheduled', 1);
  }

  // Sample messages
  const msgInsert = db.prepare('INSERT INTO messages (id,sender_id,receiver_id,content,is_read,created_at) VALUES (?,?,?,?,?,?)');
  msgInsert.run(uuidv4(), recruiterId1, seekerId1, 'Hi Alex! We reviewed your application and are impressed by your profile. We would like to schedule a technical interview.', 1, '2026-08-08 10:00:00');
  msgInsert.run(uuidv4(), seekerId1, recruiterId1, 'Thank you Sarah! I am very excited about this opportunity. I am available for an interview next week.', 1, '2026-08-08 10:30:00');
  msgInsert.run(uuidv4(), recruiterId1, seekerId1, 'Great! I will send over the interview details shortly. Looking forward to speaking with you!', 0, '2026-08-08 11:00:00');

  // Sample notifications
  const notifInsert = db.prepare('INSERT INTO notifications (id,user_id,type,title,body,link,is_read,created_at) VALUES (?,?,?,?,?,?,?,?)');
  notifInsert.run(uuidv4(), seekerId1, 'application_status', 'Application Shortlisted! 🎉', 'Your application for Senior Full-Stack Developer at TechCorp has been shortlisted.', '/applications', 0, '2026-08-08 09:00:00');
  notifInsert.run(uuidv4(), seekerId1, 'new_message', 'New message from Sarah Mitchell', 'Hi Alex! We reviewed your application...', '/messages', 0, '2026-08-08 10:00:00');
  notifInsert.run(uuidv4(), seekerId2, 'application_status', 'Application Under Review', 'Your application for Machine Learning Engineer at InnovaTech is being reviewed.', '/applications', 0, '2026-08-06 09:00:00');
  notifInsert.run(uuidv4(), seekerId3, 'interview_scheduled', 'Interview Scheduled! 📅', 'Your interview for Senior UX/UI Designer is scheduled for Aug 20 at 2:00 PM.', '/interviews', 0, '2026-08-10 09:00:00');

  // Resume for seeker1
  const resumeInsert = db.prepare('INSERT INTO resumes (id,seeker_id,template,personal_info,summary,education,experience,skills,projects,certifications,completion) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
  resumeInsert.run(
    uuidv4(), seekerId1, 'modern',
    JSON.stringify({name:'Alex Johnson',email:'alex@example.com',phone:'+1-555-1001',location:'San Francisco, CA',linkedin:'https://linkedin.com/in/alexjohnson',website:'https://alexjohnson.dev'}),
    'Experienced full-stack developer with 5+ years building scalable web applications. Passionate about clean code and great user experiences.',
    education1, exp1,
    JSON.stringify(['JavaScript','React','Node.js','TypeScript','Python','AWS','Docker','SQL']),
    JSON.stringify([{id:uuidv4(),name:'E-commerce Platform',description:'Built a full-stack e-commerce platform with React and Node.js',technologies:['React','Node.js','PostgreSQL','AWS'],url:'https://github.com/alexjohnson/ecommerce'}]),
    cert1, 90
  );

  // Saved jobs
  const savedInsert = db.prepare('INSERT INTO saved_jobs (id,seeker_id,job_id) VALUES (?,?,?)');
  savedInsert.run(uuidv4(), seekerId1, jobs[2].id);
  savedInsert.run(uuidv4(), seekerId1, jobs[6].id);
  savedInsert.run(uuidv4(), seekerId2, jobs[0].id);

  console.log('✅ Database seeded successfully!');
}

module.exports = { db, initDB };
