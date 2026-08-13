/* ================================================================
   SMARTHIRE – AI-Powered Job Recruitment Platform
   Complete JavaScript | script.js
   ================================================================ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   DATA: Sample Jobs
   ───────────────────────────────────────────────────────────── */
const ALL_JOBS = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'TechNova Solutions',
    companyInitials: 'TN',
    companyColor: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    location: 'San Francisco, CA',
    workMode: 'Remote',
    salary: '$85,000 – $115,000',
    salaryMin: 85000,
    jobType: 'Full-Time',
    experience: 'Mid Level',
    category: 'Software Development',
    skills: ['React', 'JavaScript', 'CSS3', 'TypeScript', 'Git'],
    posted: '2 days ago',
    matchScore: 92,
    featured: true,
    description: 'We are looking for a skilled Frontend Developer to join TechNova Solutions and help build the next generation of our SaaS platform. You will work closely with our design and backend teams to deliver exceptional user experiences.',
    responsibilities: [
      'Build and maintain responsive React components and pages',
      'Collaborate with designers to implement pixel-perfect UI designs',
      'Optimize application performance and load times',
      'Write clean, maintainable code with proper documentation',
      'Participate in code reviews and contribute to team standards',
      'Integrate RESTful APIs and third-party services'
    ],
    qualifications: [
      '3+ years of experience with React.js',
      'Proficiency in TypeScript and modern JavaScript (ES6+)',
      'Experience with CSS-in-JS or CSS Modules',
      'Understanding of RESTful APIs and async programming',
      'Experience with Git and collaborative workflows',
      'Strong problem-solving skills and attention to detail'
    ],
    benefits: ['Health Insurance', 'Remote Work', 'Stock Options', '401(k) Match', 'Learning Budget', 'Flexible Hours'],
    deadline: 'September 30, 2026',
    applicants: 87
  },
  {
    id: 2,
    title: 'Python Developer',
    company: 'DataSphere',
    companyInitials: 'DS',
    companyColor: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    location: 'Austin, TX',
    workMode: 'Hybrid',
    salary: '$90,000 – $125,000',
    salaryMin: 90000,
    jobType: 'Full-Time',
    experience: 'Senior Level',
    category: 'Software Development',
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS'],
    posted: '1 day ago',
    matchScore: 88,
    featured: true,
    description: 'DataSphere is seeking an experienced Python Developer to build and scale our data processing pipelines and API services. You will play a key role in architecting robust backend systems that process millions of records daily.',
    responsibilities: [
      'Design and develop scalable Python backend services and APIs',
      'Build and maintain data pipelines for large-scale data processing',
      'Write comprehensive unit and integration tests',
      'Collaborate with data scientists to deploy ML models',
      'Optimize database queries and application performance',
      'Participate in architecture discussions and technical planning'
    ],
    qualifications: [
      '5+ years of Python development experience',
      'Strong knowledge of FastAPI or Django/Flask',
      'Experience with PostgreSQL and database optimization',
      'Familiarity with Docker and Kubernetes',
      'AWS experience (S3, Lambda, RDS)',
      "Experience with CI/CD pipelines"
    ],
    benefits: ['Comprehensive Health Plan', 'Hybrid Schedule', 'Annual Bonus', 'Conference Budget', 'Gym Membership', 'Home Office Stipend'],
    deadline: 'October 15, 2026',
    applicants: 124
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'CreativeLabs',
    companyInitials: 'CL',
    companyColor: 'linear-gradient(135deg, #ec4899, #f59e0b)',
    location: 'New York, NY',
    workMode: 'On-site',
    salary: '$75,000 – $105,000',
    salaryMin: 75000,
    jobType: 'Full-Time',
    experience: 'Mid Level',
    category: 'UI/UX Design',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Design Systems'],
    posted: '3 days ago',
    matchScore: 79,
    featured: true,
    description: 'CreativeLabs is looking for a creative and detail-oriented UI/UX Designer to join our product team. You will be responsible for designing intuitive digital experiences for our B2B and consumer-facing products.',
    responsibilities: [
      'Conduct user research, interviews, and usability testing',
      'Create wireframes, prototypes, and high-fidelity mockups',
      'Develop and maintain a comprehensive design system',
      'Collaborate with product managers and engineers',
      'Present and articulate design decisions to stakeholders',
      'Stay up-to-date with design trends and best practices'
    ],
    qualifications: [
      '3+ years of UI/UX design experience',
      'Proficiency in Figma and prototyping tools',
      'Strong portfolio demonstrating end-to-end design process',
      'Experience with user research methodologies',
      'Understanding of accessibility standards (WCAG)',
      'Excellent communication and presentation skills'
    ],
    benefits: ['Creative Office Environment', 'Health & Dental', 'Paid Parental Leave', 'Design Conference Budget', 'Adobe CC License', '20 Days PTO'],
    deadline: 'September 25, 2026',
    applicants: 63
  },
  {
    id: 4,
    title: 'Data Analyst',
    company: 'InsightWorks',
    companyInitials: 'IW',
    companyColor: 'linear-gradient(135deg, #10b981, #06b6d4)',
    location: 'Chicago, IL',
    workMode: 'Remote',
    salary: '$65,000 – $90,000',
    salaryMin: 65000,
    jobType: 'Full-Time',
    experience: 'Entry Level',
    category: 'Data Science',
    skills: ['SQL', 'Python', 'Tableau', 'Excel', 'Statistics'],
    posted: '5 days ago',
    matchScore: 84,
    featured: false,
    description: 'InsightWorks is seeking a Data Analyst to turn raw data into actionable business insights. You will work with cross-functional teams to drive data-informed decision-making across the organization.',
    responsibilities: [
      'Analyze large datasets to identify trends and patterns',
      'Create interactive dashboards and reports in Tableau',
      'Write complex SQL queries to extract and transform data',
      'Present findings and recommendations to leadership',
      'Collaborate with stakeholders to define key metrics',
      'Ensure data quality and accuracy across reporting systems'
    ],
    qualifications: [
      '1-2 years of data analysis experience',
      'Strong proficiency in SQL and Python (pandas, numpy)',
      'Experience with Tableau or Power BI',
      'Solid understanding of statistics and data modeling',
      'Excellent analytical and problem-solving skills',
      "Bachelor's degree in a quantitative field preferred"
    ],
    benefits: ['Remote First', 'Health Insurance', 'Flexible Hours', 'Learning Stipend', 'Wellness Program', '401(k)'],
    deadline: 'October 1, 2026',
    applicants: 45
  },
  {
    id: 5,
    title: 'Full Stack Developer',
    company: 'CodeCraft',
    companyInitials: 'CC',
    companyColor: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    location: 'Seattle, WA',
    workMode: 'Hybrid',
    salary: '$100,000 – $140,000',
    salaryMin: 100000,
    jobType: 'Full-Time',
    experience: 'Senior Level',
    category: 'Software Development',
    skills: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'TypeScript', 'Docker'],
    posted: '1 week ago',
    matchScore: 91,
    featured: true,
    description: 'CodeCraft is building a next-generation development platform and we need a talented Full Stack Developer to help us ship world-class features. You will own full features end-to-end, from architecture to production deployment.',
    responsibilities: [
      'Design and implement full-stack features across React and Node.js',
      'Architect scalable database schemas and API designs',
      'Lead technical discussions and mentor junior developers',
      'Drive improvements to developer tooling and CI/CD pipeline',
      'Collaborate with product to define technical requirements',
      'Ensure high availability, performance, and security'
    ],
    qualifications: [
      '5+ years of full-stack development experience',
      'Expert-level proficiency in React and Node.js',
      'Experience with PostgreSQL and database design',
      'Strong understanding of system design and architecture',
      'AWS experience (EC2, S3, RDS, Lambda)',
      'Experience with Docker and container orchestration'
    ],
    benefits: ['Equity Package', 'Premium Health Benefits', 'Remote Fridays', 'Annual Tech Stipend', 'Career Development Fund', 'Catered Lunches'],
    deadline: 'October 20, 2026',
    applicants: 203
  },
  {
    id: 6,
    title: 'Digital Marketing Specialist',
    company: 'MarketPro',
    companyInitials: 'MP',
    companyColor: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    location: 'Los Angeles, CA',
    workMode: 'On-site',
    salary: '$55,000 – $80,000',
    salaryMin: 55000,
    jobType: 'Full-Time',
    experience: 'Mid Level',
    category: 'Marketing',
    skills: ['SEO', 'Google Ads', 'Analytics', 'Content Marketing', 'HubSpot'],
    posted: '4 days ago',
    matchScore: 76,
    featured: false,
    description: 'MarketPro is seeking a dynamic Digital Marketing Specialist to drive online growth across our clients\' brands. You will manage multi-channel campaigns, analyze performance data, and continuously optimize for results.',
    responsibilities: [
      'Plan and execute digital marketing campaigns across SEO, PPC, and social media',
      'Manage and optimize Google Ads and Meta Ads accounts',
      'Analyze campaign performance and generate insights',
      'Create and optimize content for search engines',
      'Set up and manage email marketing workflows in HubSpot',
      'Report on KPIs and ROI to clients and leadership'
    ],
    qualifications: [
      '2-4 years of digital marketing experience',
      'Google Ads and Analytics certifications preferred',
      'Experience with SEO tools (SEMrush, Ahrefs)',
      'Proficiency in HubSpot or similar CRM/marketing platforms',
      'Strong analytical and data-driven mindset',
      'Excellent written and communication skills'
    ],
    benefits: ['Health & Vision', 'Unlimited PTO', 'Marketing Tools Budget', 'Team Events', 'Hybrid Option', 'Professional Development'],
    deadline: 'September 20, 2026',
    applicants: 91
  },
  {
    id: 7,
    title: 'DevOps Engineer',
    company: 'CloudPeak',
    companyInitials: 'CP',
    companyColor: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    location: 'Denver, CO',
    workMode: 'Remote',
    salary: '$95,000 – $130,000',
    salaryMin: 95000,
    jobType: 'Full-Time',
    experience: 'Senior Level',
    category: 'Software Development',
    skills: ['Kubernetes', 'Terraform', 'AWS', 'Docker', 'CI/CD', 'Linux'],
    posted: '3 days ago',
    matchScore: 83,
    featured: false,
    description: 'CloudPeak is looking for an experienced DevOps Engineer to build and maintain our cloud infrastructure. You will be responsible for enabling our engineering teams to deploy fast and reliably at scale.',
    responsibilities: [
      'Design and manage cloud infrastructure on AWS using Terraform',
      'Build and maintain Kubernetes clusters and workloads',
      'Develop and improve CI/CD pipelines for all engineering teams',
      'Implement monitoring, alerting, and incident response systems',
      'Enforce security best practices across the infrastructure',
      'Provide technical support and guidance to development teams'
    ],
    qualifications: [
      '4+ years of DevOps or SRE experience',
      'Deep expertise with AWS and cloud architecture',
      'Strong Kubernetes and container orchestration experience',
      'Proficiency in Terraform and infrastructure-as-code',
      'Linux system administration skills',
      'Experience with monitoring tools (Prometheus, Grafana, Datadog)'
    ],
    benefits: ['Full Remote', 'Top-tier Health Plan', 'Home Office Budget', 'Training Certifications Paid', 'Stock Options', 'Flexible Hours'],
    deadline: 'October 5, 2026',
    applicants: 58
  },
  {
    id: 8,
    title: 'Product Manager',
    company: 'LaunchPad',
    companyInitials: 'LP',
    companyColor: 'linear-gradient(135deg, #10b981, #6366f1)',
    location: 'Boston, MA',
    workMode: 'Hybrid',
    salary: '$105,000 – $145,000',
    salaryMin: 105000,
    jobType: 'Full-Time',
    experience: 'Senior Level',
    category: 'Software Development',
    skills: ['Product Strategy', 'Agile', 'JIRA', 'User Research', 'Roadmapping', 'Analytics'],
    posted: '2 days ago',
    matchScore: 75,
    featured: false,
    description: 'LaunchPad is growing fast and looking for an exceptional Product Manager to lead one of our core product lines. You will define the vision, strategy, and roadmap, and work closely with engineering, design, and business stakeholders.',
    responsibilities: [
      'Define and communicate product vision, strategy, and roadmap',
      'Gather, analyze, and prioritize user and business requirements',
      'Work closely with engineering and design teams in agile sprints',
      'Analyze product metrics to drive data-informed decisions',
      'Present product updates to leadership and investors',
      'Identify market opportunities and competitive landscape'
    ],
    qualifications: [
      '4+ years of product management experience',
      'Experience with B2B SaaS products preferred',
      'Strong analytical skills with data-driven approach',
      'Excellent communication and stakeholder management',
      'Experience with agile methodologies and JIRA',
      'Technical background or experience working with engineering teams'
    ],
    benefits: ['Equity Compensation', 'Comprehensive Benefits', 'Hybrid Work', 'Leadership Development', '$2K Learning Budget', 'Paid Parental Leave'],
    deadline: 'October 12, 2026',
    applicants: 142
  },
  {
    id: 9,
    title: 'HR Business Partner',
    company: 'PeopleFirst',
    companyInitials: 'PF',
    companyColor: 'linear-gradient(135deg, #f59e0b, #10b981)',
    location: 'Atlanta, GA',
    workMode: 'Hybrid',
    salary: '$70,000 – $95,000',
    salaryMin: 70000,
    jobType: 'Full-Time',
    experience: 'Mid Level',
    category: 'Human Resources',
    skills: ['HRIS', 'Talent Management', 'Employee Relations', 'Performance Management', 'Recruiting'],
    posted: '1 week ago',
    matchScore: 70,
    featured: false,
    description: 'PeopleFirst is looking for an experienced HR Business Partner to support our growing teams. You will act as a strategic advisor, partner with business leaders, and drive people initiatives that attract, develop, and retain top talent.',
    responsibilities: [
      'Act as a strategic HR advisor to business unit leaders',
      'Drive recruiting, onboarding, and offboarding processes',
      'Manage employee relations and resolve workplace issues',
      'Develop and facilitate performance management cycles',
      'Analyze HR metrics and present insights to leadership',
      'Develop and implement HR policies and best practices'
    ],
    qualifications: [
      '3-5 years of HR generalist or HRBP experience',
      'Knowledge of employment law and HR best practices',
      'Experience with HRIS systems (Workday, BambooHR)',
      'Strong interpersonal and communication skills',
      "Bachelor's degree in HR, Business, or related field",
      'PHR or SHRM-CP certification a plus'
    ],
    benefits: ['Health & Dental', 'Paid Parental Leave', 'Hybrid Schedule', 'Tuition Reimbursement', 'Wellness Stipend', '401(k)'],
    deadline: 'September 28, 2026',
    applicants: 37
  }
];

/* ─────────────────────────────────────────────────────────────
   STATE
   ───────────────────────────────────────────────────────────── */
let displayedJobs = [...ALL_JOBS];
let savedJobIds = new Set(JSON.parse(localStorage.getItem('savedJobs') || '[]'));
let selectedRole = 'jobseeker';
let statsAnimated = false;
let countersAnimated = false;

/* ─────────────────────────────────────────────────────────────
   INITIALIZATION
   ───────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderJobs(displayedJobs);
  initScrollReveal();
  initNavbar();
  initCounters();
  initBackToTop();
  initKeyboardNav();
  updateFilterCount();
  setActiveNavLink();
});

/* ─────────────────────────────────────────────────────────────
   RENDER JOBS
   ───────────────────────────────────────────────────────────── */
function renderJobs(jobs) {
  const grid = document.getElementById('jobsGrid');
  const noResults = document.getElementById('noResults');

  if (!grid) return;

  if (jobs.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';

  grid.innerHTML = jobs.map(job => `
    <article class="job-card reveal" data-job-id="${job.id}" data-category="${job.category}"
      data-type="${job.jobType}" data-experience="${job.experience}" data-location="${job.workMode}"
      role="article" aria-label="${job.title} at ${job.company}">

      <div class="job-card-top">
        <div class="job-company-info">
          <div class="company-logo" style="background:${job.companyColor};" aria-label="${job.company} logo">
            ${job.companyInitials}
          </div>
          <div class="job-basic">
            <h3 class="job-title" title="${job.title}">${job.title}</h3>
            <div class="job-company">${job.company}</div>
          </div>
        </div>
        <button
          class="bookmark-btn ${savedJobIds.has(job.id) ? 'saved' : ''}"
          onclick="toggleSaveJob(event, ${job.id})"
          aria-label="${savedJobIds.has(job.id) ? 'Remove from saved jobs' : 'Save job'}"
          title="${savedJobIds.has(job.id) ? 'Saved' : 'Save Job'}"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${savedJobIds.has(job.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
        </button>
      </div>

      <div class="job-meta">
        <div class="job-meta-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          ${job.location}
        </div>
        <div class="job-meta-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          ${job.experience}
        </div>
        <div class="job-meta-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
          ${job.workMode}
        </div>
      </div>

      <div class="job-tags">
        ${job.skills.slice(0, 4).map(s => `<span class="skill-tag">${s}</span>`).join('')}
        ${job.skills.length > 4 ? `<span class="skill-tag">+${job.skills.length - 4}</span>` : ''}
        <span class="job-type-badge badge-${job.jobType.toLowerCase().replace(/\s/g, '-')}">${job.jobType}</span>
      </div>

      <div class="job-footer">
        <div>
          <div class="job-salary">${job.salary}</div>
          <div class="job-posted">${job.posted} · ${job.applicants} applicants</div>
        </div>
        <div class="job-footer-actions">
          <button class="btn-view-job" onclick="openJobModal(${job.id})" aria-label="View details for ${job.title}">View Job</button>
          <button class="btn-apply-job" onclick="applyForJob(event, ${job.id})" aria-label="Apply for ${job.title}">Apply Now</button>
        </div>
      </div>
    </article>
  `).join('');

  // Trigger reveal for newly rendered cards
  setTimeout(() => {
    document.querySelectorAll('.job-card.reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 80);
    });
  }, 50);
}

/* ─────────────────────────────────────────────────────────────
   SEARCH
   ───────────────────────────────────────────────────────────── */
function performSearch() {
  const keyword = (document.getElementById('searchKeyword')?.value || '').toLowerCase().trim();
  const location = (document.getElementById('searchLocation')?.value || '').toLowerCase().trim();
  const category = document.getElementById('searchCategory')?.value || '';

  const filtered = ALL_JOBS.filter(job => {
    const matchKeyword = !keyword || [job.title, job.company, ...job.skills, job.description]
      .some(field => field.toLowerCase().includes(keyword));

    const matchLocation = !location || job.location.toLowerCase().includes(location) ||
      job.workMode.toLowerCase().includes(location);

    const matchCategory = !category || job.category === category;

    return matchKeyword && matchLocation && matchCategory;
  });

  displayedJobs = filtered;
  renderJobs(filtered);
  updateFilterCount(filtered.length);
  scrollToSection('jobs');
  clearFilterDropdowns();
}

function quickSearch(term) {
  const input = document.getElementById('searchKeyword');
  if (input) input.value = term;
  performSearch();
}

function filterByCategory(cat) {
  const catFilter = document.getElementById('filterCategory');
  if (catFilter) catFilter.value = cat;

  const filtered = ALL_JOBS.filter(j => j.category === cat);
  displayedJobs = filtered;
  renderJobs(filtered);
  updateFilterCount(filtered.length);
  scrollToSection('jobs');
}

/* ─────────────────────────────────────────────────────────────
   FILTERS
   ───────────────────────────────────────────────────────────── */
function applyFilters() {
  const typeFilter = document.getElementById('filterType')?.value || '';
  const expFilter = document.getElementById('filterExperience')?.value || '';
  const locFilter = document.getElementById('filterLocation')?.value || '';
  const catFilter = document.getElementById('filterCategory')?.value || '';
  const keyword = (document.getElementById('searchKeyword')?.value || '').toLowerCase().trim();

  const filtered = ALL_JOBS.filter(job => {
    const matchType = !typeFilter || job.jobType === typeFilter || job.workMode === typeFilter;
    const matchExp = !expFilter || job.experience === expFilter;
    const matchLoc = !locFilter || job.workMode === locFilter || job.location.includes(locFilter);
    const matchCat = !catFilter || job.category === catFilter;
    const matchKeyword = !keyword || [job.title, job.company, ...job.skills]
      .some(f => f.toLowerCase().includes(keyword));

    return matchType && matchExp && matchLoc && matchCat && matchKeyword;
  });

  displayedJobs = filtered;
  renderJobs(filtered);
  updateFilterCount(filtered.length);
}

function clearFilters() {
  ['filterType', 'filterExperience', 'filterLocation', 'filterCategory'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const kw = document.getElementById('searchKeyword');
  if (kw) kw.value = '';
  const loc = document.getElementById('searchLocation');
  if (loc) loc.value = '';
  const cat = document.getElementById('searchCategory');
  if (cat) cat.value = '';

  displayedJobs = [...ALL_JOBS];
  renderJobs(displayedJobs);
  updateFilterCount(ALL_JOBS.length);
}

function clearFilterDropdowns() {
  ['filterType', 'filterExperience', 'filterLocation', 'filterCategory'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

function updateFilterCount(count = ALL_JOBS.length) {
  const el = document.getElementById('filterResultCount');
  if (el) {
    el.textContent = count === ALL_JOBS.length
      ? `Showing all ${count} jobs`
      : `Showing ${count} of ${ALL_JOBS.length} jobs`;
  }
}

function showAllJobs() {
  clearFilters();
  scrollToSection('jobs');
}

/* ─────────────────────────────────────────────────────────────
   SEARCH: Enter key
   ───────────────────────────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const active = document.activeElement;
    if (active && (active.id === 'searchKeyword' || active.id === 'searchLocation')) {
      performSearch();
    }
  }
  if (e.key === 'Escape') {
    closeAllModals();
  }
});

/* ─────────────────────────────────────────────────────────────
   BOOKMARK / SAVE JOB
   ───────────────────────────────────────────────────────────── */
function toggleSaveJob(event, jobId) {
  event.stopPropagation();
  const btn = event.currentTarget;

  if (savedJobIds.has(jobId)) {
    savedJobIds.delete(jobId);
    btn.classList.remove('saved');
    btn.querySelector('svg').setAttribute('fill', 'none');
    btn.setAttribute('aria-label', 'Save job');
    showToastMessage('Job removed from saved list', '📌');
  } else {
    savedJobIds.add(jobId);
    btn.classList.add('saved');
    btn.querySelector('svg').setAttribute('fill', 'currentColor');
    btn.setAttribute('aria-label', 'Remove from saved jobs');
    showToastMessage('Job saved to your list!', '🔖');
  }

  localStorage.setItem('savedJobs', JSON.stringify([...savedJobIds]));
}

/* ─────────────────────────────────────────────────────────────
   APPLY FOR JOB
   ───────────────────────────────────────────────────────────── */
function applyForJob(event, jobId) {
  event.stopPropagation();
  const job = ALL_JOBS.find(j => j.id === jobId);
  if (!job) return;

  const btn = event.currentTarget;
  const originalText = btn.innerHTML;

  btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Sending...';
  btn.disabled = true;
  btn.style.opacity = '0.75';

  setTimeout(() => {
    btn.innerHTML = '✓ Applied!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
    showApplyToast();
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.style.background = '';
    }, 3500);
  }, 1200);
}

/* ─────────────────────────────────────────────────────────────
   JOB DETAILS MODAL
   ───────────────────────────────────────────────────────────── */
function openJobModal(jobId) {
  const job = ALL_JOBS.find(j => j.id === jobId);
  if (!job) return;

  const body = document.getElementById('modalBody');
  if (!body) return;

  body.innerHTML = `
    <div class="modal-job-header">
      <div class="modal-company-logo" style="background:${job.companyColor};" aria-label="${job.company} logo">
        ${job.companyInitials}
      </div>
      <div style="flex:1;min-width:0;">
        <h2 class="modal-job-title" id="modalJobTitle">${job.title}</h2>
        <div class="modal-company-name">${job.company}</div>
        <div class="modal-job-meta">
          <span class="modal-meta-tag">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${job.location}
          </span>
          <span class="modal-meta-tag">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            ${job.jobType}
          </span>
          <span class="modal-meta-tag">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${job.experience}
          </span>
          <span class="modal-meta-tag">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 3a3 3 0 0 0-3 3l-1 1-3-3-6 6 3 3-6.5 6.5a1 1 0 0 0 0 1.5l1.5 1.5a1 1 0 0 0 1.5 0L11 16l3 3 6-6-3-3 1-1a3 3 0 1 0 0-6z"/></svg>
            ${job.workMode}
          </span>
          <span class="modal-meta-tag" style="color:#6366f1;border-color:rgba(99,102,241,0.3);background:rgba(99,102,241,0.05);">
            🎯 ${job.matchScore}% Match
          </span>
        </div>
      </div>
    </div>

    <div class="modal-body-content">

      <div>
        <div class="modal-section-title">About the Role</div>
        <p class="modal-description">${job.description}</p>
      </div>

      <div>
        <div class="modal-section-title">Key Responsibilities</div>
        <ul class="modal-list">
          ${job.responsibilities.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>

      <div>
        <div class="modal-section-title">Qualifications</div>
        <ul class="modal-list">
          ${job.qualifications.map(q => `<li>${q}</li>`).join('')}
        </ul>
      </div>

      <div>
        <div class="modal-section-title">Required Skills</div>
        <div class="modal-skills">
          ${job.skills.map(s => `<span class="modal-skill-tag">${s}</span>`).join('')}
        </div>
      </div>

      <div>
        <div class="modal-section-title">Benefits & Perks</div>
        <div class="modal-benefits">
          ${job.benefits.map(b => `<div class="benefit-item">${b}</div>`).join('')}
        </div>
      </div>

      <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:center;padding:16px;background:var(--bg);border-radius:12px;border:1px solid var(--border);">
        <div>
          <div style="font-size:12px;color:var(--text-light);font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Posted</div>
          <div style="font-size:14px;font-weight:600;color:var(--text-primary);">${job.posted}</div>
        </div>
        <div>
          <div style="font-size:12px;color:var(--text-light);font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Deadline</div>
          <div style="font-size:14px;font-weight:600;color:var(--text-primary);">${job.deadline}</div>
        </div>
        <div>
          <div style="font-size:12px;color:var(--text-light);font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Applicants</div>
          <div style="font-size:14px;font-weight:600;color:var(--text-primary);">${job.applicants}</div>
        </div>
        <div style="margin-left:auto;">
          <div style="font-size:12px;color:var(--text-light);font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Category</div>
          <div style="font-size:14px;font-weight:600;color:var(--primary);">${job.category}</div>
        </div>
      </div>
    </div>

    <div class="modal-footer">
      <button class="btn-outline-primary" onclick="closeModal('jobModal')">Close</button>
      <button
        class="bookmark-btn ${savedJobIds.has(job.id) ? 'saved' : ''}"
        onclick="toggleModalSave(event, ${job.id})"
        aria-label="Save job"
        style="flex-shrink:0;"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${savedJobIds.has(job.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
      </button>
      <div class="modal-salary-display">${job.salary}</div>
      <button class="btn-primary" onclick="applyFromModal(${job.id})" id="modalApplyBtn_${job.id}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        Apply Now
      </button>
    </div>
  `;

  openModal('jobModal');
}

function toggleModalSave(event, jobId) {
  event.stopPropagation();
  const btn = event.currentTarget;
  if (savedJobIds.has(jobId)) {
    savedJobIds.delete(jobId);
    btn.classList.remove('saved');
    btn.querySelector('svg').setAttribute('fill', 'none');
  } else {
    savedJobIds.add(jobId);
    btn.classList.add('saved');
    btn.querySelector('svg').setAttribute('fill', 'currentColor');
    showToastMessage('Job saved!', '🔖');
  }
  localStorage.setItem('savedJobs', JSON.stringify([...savedJobIds]));
  // Also update grid card if visible
  renderJobs(displayedJobs);
}

function applyFromModal(jobId) {
  const btn = document.getElementById(`modalApplyBtn_${jobId}`);
  if (!btn) return;
  const originalHTML = btn.innerHTML;
  btn.innerHTML = '✓ Application Sent!';
  btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
  btn.disabled = true;
  showApplyToast();
  setTimeout(() => {
    btn.innerHTML = originalHTML;
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
}

/* ─────────────────────────────────────────────────────────────
   MODAL UTILITIES
   ───────────────────────────────────────────────────────────── */
function openModal(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Focus first focusable element
  setTimeout(() => {
    const focusable = overlay.querySelector('button, input, select, textarea, a');
    if (focusable) focusable.focus();
  }, 200);
}

function closeModal(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function closeAllModals() {
  ['jobModal', 'loginModal', 'signupModal', 'postJobModal', 'tipModal'].forEach(closeModal);
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});

/* ─────────────────────────────────────────────────────────────
   AUTH MODALS
   ───────────────────────────────────────────────────────────── */
function openLoginModal() {
  closeAllModals();
  openModal('loginModal');
}

function openSignupModal() {
  closeAllModals();
  openModal('signupModal');
}

function openPostJobModal() {
  closeAllModals();
  openModal('postJobModal');
}

function selectRole(role) {
  selectedRole = role;
  document.getElementById('roleJobseeker')?.classList.toggle('active', role === 'jobseeker');
  document.getElementById('roleRecruiter')?.classList.toggle('active', role === 'recruiter');
}

function handleAuthSubmit(event, type) {
  event.preventDefault();
  const form = event.currentTarget;
  const inputs = form.querySelectorAll('input[required]');
  let valid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#ef4444';
      valid = false;
    } else {
      input.style.borderColor = '';
    }
  });

  if (!valid) {
    showToastMessage('Please fill in all required fields.', '⚠️');
    return;
  }

  // Simulate auth
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Processing...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.textContent = '✓ ' + (type === 'login' ? 'Signed In!' : 'Account Created!');
    setTimeout(() => {
      closeAllModals();
      showToastMessage(
        type === 'login' ? 'Welcome back to SmartHire!' : 'Welcome to SmartHire! Your account is ready.',
        type === 'login' ? '👋' : '🎉'
      );
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1000);
  }, 1500);
}

function showForgotPassword() {
  closeModal('loginModal');
  setTimeout(() => {
    showToastMessage('Password reset link would be sent to your email. (Demo mode)', '📧');
  }, 300);
}

function handlePostJobClick() {
  closeModal('postJobModal');
  setTimeout(() => openModal('signupModal'), 300);
  setTimeout(() => selectRole('recruiter'), 400);
}

function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

/* ─────────────────────────────────────────────────────────────
   CAREER TIPS MODAL
   ───────────────────────────────────────────────────────────── */
const TIP_CONTENT = {
  resume: {
    tag: 'Resume Tips',
    title: 'How to Build a Winning Resume',
    content: `
      <div class="tip-modal-body">
        <p>A strong resume is your first impression — make it count. Here's how to build one that gets noticed by recruiters and passes ATS screening systems.</p>
        <h4>1. Choose the Right Format</h4>
        <p>Use a clean, single-column reverse-chronological format for most roles. Keep it to 1-2 pages maximum.</p>
        <h4>2. Craft a Powerful Summary</h4>
        <p>Open with a 2-3 sentence professional summary that immediately communicates your value proposition and years of experience.</p>
        <h4>3. Quantify Your Achievements</h4>
        <ul>
          <li>Use numbers wherever possible: "Increased sales by 35%"</li>
          <li>Show impact, not just duties: "Led team of 8 to deliver..."</li>
          <li>Use action verbs: Built, Designed, Increased, Reduced</li>
          <li>Include metrics that matter to the role</li>
        </ul>
        <h4>4. Optimize for ATS</h4>
        <p>Mirror keywords from the job description. Avoid tables, graphics, or fancy formatting that ATS systems can't parse. Use standard section headings.</p>
        <h4>5. Tailor for Each Role</h4>
        <p>Customize your resume for each application. Highlight the skills and experiences most relevant to that specific job posting.</p>
        <h4>Key Sections to Include</h4>
        <ul>
          <li>Professional Summary / Headline</li>
          <li>Work Experience (with bullet points)</li>
          <li>Education & Certifications</li>
          <li>Skills (technical and soft)</li>
          <li>Projects or Portfolio (for technical roles)</li>
        </ul>
      </div>
    `
  },
  skills: {
    tag: 'Skills Guide',
    title: 'Top Skills Employers Look For in 2026',
    content: `
      <div class="tip-modal-body">
        <p>The job market is evolving rapidly. Here are the most in-demand technical and soft skills that employers are prioritizing in 2026.</p>
        <h4>Technical Skills by Domain</h4>
        <ul>
          <li><strong>Software:</strong> React, TypeScript, Python, AWS, Kubernetes, AI/ML</li>
          <li><strong>Data:</strong> SQL, Python, Tableau, dbt, Spark, LLM integration</li>
          <li><strong>Design:</strong> Figma, Design Systems, Accessibility, Prototyping</li>
          <li><strong>Marketing:</strong> SEO, Google Analytics 4, HubSpot, AI content tools</li>
        </ul>
        <h4>Most Valued Soft Skills</h4>
        <ul>
          <li>Communication — written and verbal clarity</li>
          <li>Problem-solving — structured analytical thinking</li>
          <li>Adaptability — thriving in a fast-changing environment</li>
          <li>Collaboration — working across teams and disciplines</li>
          <li>Leadership — even without a formal title</li>
        </ul>
        <h4>Emerging Skills for 2026</h4>
        <ul>
          <li>Prompt Engineering and AI collaboration</li>
          <li>Data literacy (understanding data, not just using it)</li>
          <li>Cybersecurity awareness</li>
          <li>Emotional intelligence and empathy</li>
        </ul>
        <h4>How to Develop These Skills</h4>
        <p>Use platforms like Coursera, Udemy, YouTube, and freeCodeCamp. Build real projects. Contribute to open source. Document your learning on LinkedIn or GitHub.</p>
      </div>
    `
  },
  interview: {
    tag: 'Interview Prep',
    title: 'How to Prepare for a Job Interview',
    content: `
      <div class="tip-modal-body">
        <p>A successful interview is 80% preparation. Here's a proven framework to help you walk into any interview with confidence.</p>
        <h4>Before the Interview</h4>
        <ul>
          <li>Research the company — product, mission, recent news, culture</li>
          <li>Study the job description and map your experience to it</li>
          <li>Prepare 3-5 STAR stories (Situation, Task, Action, Result)</li>
          <li>Practice answers to common questions out loud</li>
          <li>Prepare 5 thoughtful questions to ask the interviewer</li>
        </ul>
        <h4>Common Interview Questions</h4>
        <ul>
          <li>"Tell me about yourself" — Keep it professional, concise, and relevant</li>
          <li>"Why do you want to work here?" — Show genuine research and excitement</li>
          <li>"What's your greatest weakness?" — Be honest, show self-awareness</li>
          <li>"Where do you see yourself in 5 years?" — Be ambitious but realistic</li>
          <li>Behavioral questions — Use the STAR method every time</li>
        </ul>
        <h4>During the Interview</h4>
        <ul>
          <li>Arrive 5-10 minutes early (or log on early for video)</li>
          <li>Make good eye contact and sit with confident posture</li>
          <li>Listen carefully and ask for clarification if needed</li>
          <li>Take a brief pause before answering complex questions</li>
          <li>Always tie your answers back to the role requirements</li>
        </ul>
        <h4>After the Interview</h4>
        <p>Send a personalized thank-you email within 24 hours. Reference something specific from the conversation. Reiterate your interest and fit for the role.</p>
      </div>
    `
  }
};

function openTipModal(type) {
  const tip = TIP_CONTENT[type];
  if (!tip) return;

  const body = document.getElementById('tipModalBody');
  if (!body) return;

  body.innerHTML = `
    <div class="tip-modal-content">
      <span class="tip-modal-tag">${tip.tag}</span>
      <h2 class="tip-modal-title">${tip.title}</h2>
      ${tip.content}
      <div style="margin-top:28px;padding-top:20px;border-top:1px solid var(--border);display:flex;gap:12px;justify-content:flex-end;">
        <button class="btn-outline-primary" onclick="closeModal('tipModal')">Close</button>
        <button class="btn-primary" onclick="openSignupModal()">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          Join SmartHire for More
        </button>
      </div>
    </div>
  `;

  openModal('tipModal');
}

/* ─────────────────────────────────────────────────────────────
   CONTACT FORM VALIDATION
   ───────────────────────────────────────────────────────────── */
function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('contactName');
  const email = document.getElementById('contactEmail');
  const subject = document.getElementById('contactSubject');
  const message = document.getElementById('contactMessage');

  // Clear previous errors
  ['nameError', 'emailError', 'subjectError', 'messageError'].forEach(id => {
    document.getElementById(id).textContent = '';
  });
  [name, email, subject, message].forEach(el => el.classList.remove('error'));

  let isValid = true;

  function showError(input, errorId, msg) {
    input.classList.add('error');
    document.getElementById(errorId).textContent = msg;
    isValid = false;
  }

  if (!name.value.trim()) showError(name, 'nameError', 'Please enter your full name');
  else if (name.value.trim().length < 2) showError(name, 'nameError', 'Name must be at least 2 characters');

  if (!email.value.trim()) {
    showError(email, 'emailError', 'Please enter your email address');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    showError(email, 'emailError', 'Please enter a valid email address');
  }

  if (!subject.value.trim()) showError(subject, 'subjectError', 'Please enter a subject');

  if (!message.value.trim()) showError(message, 'messageError', 'Please enter your message');
  else if (message.value.trim().length < 10) showError(message, 'messageError', 'Message must be at least 10 characters');

  if (!isValid) return;

  // Show loading state
  const submitBtn = event.target.querySelector('button[type="submit"]');
  const originalHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = '⏳ Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    // Show success
    const successEl = document.getElementById('formSuccess');
    successEl.style.display = 'flex';
    submitBtn.innerHTML = '✓ Sent!';
    submitBtn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';

    // Reset form
    event.target.reset();
    [name, email, subject, message].forEach(el => el.classList.remove('error'));

    setTimeout(() => {
      successEl.style.display = 'none';
      submitBtn.innerHTML = originalHTML;
      submitBtn.disabled = false;
      submitBtn.style.background = '';
    }, 5000);
  }, 1500);
}

/* ─────────────────────────────────────────────────────────────
   TOAST NOTIFICATIONS
   ───────────────────────────────────────────────────────────── */
function showApplyToast() {
  const toast = document.getElementById('applyToast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function closeToast() {
  document.getElementById('applyToast')?.classList.remove('show');
}

function showToastMessage(message, icon = '✅') {
  const existing = document.querySelector('.toast-dynamic');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast toast-dynamic';
  toast.style.cssText = 'position:fixed;bottom:28px;left:28px;display:flex;align-items:center;gap:14px;padding:14px 20px;background:white;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,0.16);border-left:4px solid var(--primary);z-index:2000;max-width:340px;transform:translateY(120px);opacity:0;transition:all 0.4s cubic-bezier(0.4,0,0.2,1);';
  toast.innerHTML = `
    <div style="font-size:20px;">${icon}</div>
    <div style="font-size:14px;color:var(--text-primary);font-weight:500;flex:1;">${message}</div>
    <button onclick="this.parentElement.remove()" style="font-size:18px;color:var(--text-light);width:24px;height:24px;display:flex;align-items:center;justify-content:center;border-radius:50%;cursor:pointer;border:none;background:none;" aria-label="Dismiss">×</button>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  }, 50);

  setTimeout(() => {
    toast.style.transform = 'translateY(120px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ─────────────────────────────────────────────────────────────
   NUMBER COUNTER ANIMATION
   ───────────────────────────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        counters.forEach(counter => animateCounter(counter));
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('stats');
  if (statsSection) observer.observe(statsSection);
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const startTime = performance.now();

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.round(easeOut(progress) * target);

    if (value >= 1000) {
      el.textContent = (value / 1000).toFixed(value % 1000 === 0 ? 0 : 1) + 'K' + suffix;
    } else {
      el.textContent = value.toLocaleString() + suffix;
    }

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = (target >= 1000 ? (target / 1000) + 'K' : target) + suffix;
  }

  requestAnimationFrame(update);
}

/* ─────────────────────────────────────────────────────────────
   SCROLL REVEAL
   ───────────────────────────────────────────────────────────── */
function initScrollReveal() {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger cards within a grid
        const parent = entry.target.closest('.jobs-grid, .categories-grid, .features-grid, .tips-grid, .testimonials-grid, .stats-grid, .steps-container');
        if (parent) {
          const siblings = Array.from(parent.querySelectorAll('.reveal:not(.visible)'));
          const delay = siblings.indexOf(entry.target) * 80;
          setTimeout(() => entry.target.classList.add('visible'), delay);
        } else {
          entry.target.classList.add('visible');
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  const revealRightObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 200);
        revealRightObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  document.querySelectorAll('.reveal-right').forEach(el => revealRightObserver.observe(el));
}

/* ─────────────────────────────────────────────────────────────
   NAVBAR
   ───────────────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const overlay = document.getElementById('mobileOverlay');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
    setActiveNavLink();
  }, { passive: true });

  // Hamburger toggle
  hamburger?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('mobile-open');
    hamburger.classList.toggle('active', isOpen);
    overlay?.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Overlay closes menu
  overlay?.addEventListener('click', closeMobileMenu);

  // Nav link click → close menu on mobile
  navLinks?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileMenu();
      const target = link.getAttribute('href');
      if (target && target.startsWith('#')) {
        const section = document.querySelector(target);
        if (section) {
          setTimeout(() => {
            const offset = 80;
            const top = section.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
          }, 300);
        }
      }
    });
  });
}

function closeMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobileOverlay');
  navLinks?.classList.remove('mobile-open');
  hamburger?.classList.remove('active');
  overlay?.classList.remove('active');
  hamburger?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function setActiveNavLink() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}

/* ─────────────────────────────────────────────────────────────
   BACK TO TOP
   ───────────────────────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─────────────────────────────────────────────────────────────
   KEYBOARD NAVIGATION
   ───────────────────────────────────────────────────────────── */
function initKeyboardNav() {
  // Close modals on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileMenu();
    }
  });
}

/* ─────────────────────────────────────────────────────────────
   SMOOTH SCROLL UTILITY
   ───────────────────────────────────────────────────────────── */
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  const offset = 80;
  const top = section.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ─────────────────────────────────────────────────────────────
   HANDLE FOOTER LINKS THAT USE onclick
   ───────────────────────────────────────────────────────────── */
document.querySelectorAll('a[onclick]').forEach(link => {
  link.addEventListener('click', (e) => e.preventDefault());
});

/* ─────────────────────────────────────────────────────────────
   HERO SEARCH KEYBOARD SHORTCUT
   ───────────────────────────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + K to focus search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const input = document.getElementById('searchKeyword');
    if (input) {
      scrollToSection('home');
      setTimeout(() => input.focus(), 300);
    }
  }
});

/* ─────────────────────────────────────────────────────────────
   LAZY LOAD OBSERVER RE-INIT (for dynamically added cards)
   ───────────────────────────────────────────────────────────── */
function observeNewElements() {
  const newReveals = document.querySelectorAll('.reveal:not(.visible):not(.observed)');
  newReveals.forEach(el => {
    el.classList.add('observed');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });
    io.observe(el);
  });
}

/* ─────────────────────────────────────────────────────────────
   HERO ANIMATION: Stagger on load
   ───────────────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const heroContent = document.querySelector('.hero-content.reveal');
  if (heroContent) {
    setTimeout(() => heroContent.classList.add('visible'), 200);
  }
  const heroVisual = document.querySelector('.hero-visual.reveal-right');
  if (heroVisual) {
    setTimeout(() => heroVisual.classList.add('visible'), 500);
  }

  // Trigger initial reveal for above-fold elements
  observeNewElements();
});

/* ─────────────────────────────────────────────────────────────
   PRINT / SHARE JOB (Extra polish feature)
   ───────────────────────────────────────────────────────────── */
function shareJob(jobId) {
  const job = ALL_JOBS.find(j => j.id === jobId);
  if (!job) return;

  if (navigator.share) {
    navigator.share({
      title: `${job.title} at ${job.company}`,
      text: `Check out this job: ${job.title} at ${job.company} – ${job.salary}`,
      url: window.location.href
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToastMessage('Job link copied to clipboard!', '🔗');
    }).catch(() => {});
  }
}
