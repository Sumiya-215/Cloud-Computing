const pages = {
  home: { label: 'Home', file: 'index.html' },
  cloud: { label: 'Cloud Computing', file: 'cloud-computing.html' },
  subject: { label: 'Subject', file: 'subject.html' },
  hackathon: { label: 'Hackathon', file: 'hackathon.html' },
  projects: { label: 'Projects', file: 'projects.html' },
  skills: { label: 'Skill Learn', file: 'skill-learn.html' },
  careers: { label: 'Careers', file: 'careers.html' }
};

const modules = {
  1: { title: 'Fundamental Cloud Computing and Virtualization', pageCount: 24 },
  2: { title: 'Understanding Cloud Models and Architectures', pageCount: 7 },
  3: { title: 'Understanding Cloud Services, Applications and Capacity Planning', pageCount: 9 },
  4: { title: 'Exploring Platform as a Service (PaaS)', pageCount: 16 },
  5: { title: 'Exploring Infrastructure as a Service (IaaS)', pageCount: 21 }
};

const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .4-8A6 6 0 0 0 6 8.5 4.8 4.8 0 0 0 7 18Z"/>',
  subject: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h7"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
  hackathon: '<path d="m12 3 2.3 5.7L20 11l-5.7 2.3L12 19l-2.3-5.7L4 11l5.7-2.3z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2z"/>',
  projects: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4V2h8v2M3 10h18M10 10v3h4v-3"/>',
  skills: '<path d="M12 3 3 8l9 5 9-5z"/><path d="m7 10.2 5 2.8 5-2.8M5 9v6l7 4 7-4V9"/>',
  careers: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0M18 8h4M20 6v4"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
};

function icon(name, className = '') {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
}

function navLink(key, activePage) {
  const active = key === activePage ? ' is-active' : '';
  return `<a class="nav-link${active}" href="${pages[key].file}"${key === activePage ? ' aria-current="page"' : ''}>${icon(key)}<span>${pages[key].label}</span></a>`;
}

function sidebar(activePage, moduleNumber) {
  const subjectExpanded = activePage === 'subject' || activePage === 'cloud';
  const modulesExpanded = activePage === 'cloud';
  return `<aside class="sidebar" id="sidebar">
    <a class="brand" href="index.html" aria-label="CLOUD COMPUTING home"><span class="brand-mark"><img src="assets/mbu-logo.png" alt="Mohan Babu University"></span><span class="brand-name">CLOUD<br>COMPUTING</span></a>
    <div class="sidebar-caption">WORKSPACE</div>
    <nav class="primary-nav" aria-label="Main navigation">
      ${navLink('home', activePage)}
      <div class="nav-group">
        <button class="nav-link subject-nav-toggle${activePage === 'subject' ? ' is-active' : ''}" type="button" aria-expanded="${subjectExpanded}" aria-controls="subject-submenu" data-submenu-toggle>${icon('subject')}<span>Subject</span>${icon('chevron', 'subject-nav-chevron')}</button>
        <div class="submenu${subjectExpanded ? ' is-expanded' : ''}" id="subject-submenu">
          <a href="https://digital-portal-delta.vercel.app/" target="_blank" rel="noreferrer" class="submenu-link">Data Science<span class="external-mark" aria-hidden="true">↗</span></a>
          <div class="subject-cloud-group">
            <div class="nav-row subject-cloud-row"><a href="cloud-computing.html" class="submenu-link subject-cloud-link"${activePage === 'cloud' ? ' aria-current="page"' : ''}>Cloud Computing</a><button class="submenu-toggle" type="button" aria-label="Toggle Cloud Computing modules" aria-expanded="${modulesExpanded}" aria-controls="module-submenu" data-submenu-toggle>${icon('chevron')}</button></div>
            <div class="submenu module-submenu subject-module-submenu${modulesExpanded ? ' is-expanded' : ''}" id="module-submenu">
              ${Object.entries(modules).map(([number, module]) => `<a href="module-${number}.html" class="submenu-link"${Number(number) === moduleNumber ? ' aria-current="page"' : ''}>Module ${number}: ${module.title}</a>`).join('')}
            </div>
          </div>
        </div>
      </div>
      ${navLink('hackathon', activePage)}
      ${navLink('projects', activePage)}
      ${navLink('skills', activePage)}
      ${navLink('careers', activePage)}
    </nav>
    <div class="sidebar-bottom"><span class="status-dot"></span><span>Ready to explore</span></div>
  </aside>
  <button class="mobile-overlay" type="button" aria-label="Close navigation"></button>`;
}

function topbar(activePage) {
  return `<header class="topbar"><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">${icon('menu')}</button><div class="breadcrumbs"><span>Workspace</span><span class="crumb-separator">/</span><strong>${pages[activePage].label}</strong></div><div class="topbar-right"><span class="topbar-date">LEARN AT YOUR PACE</span><button class="profile-trigger" id="profile-open" type="button" aria-label="Open student profile" aria-haspopup="dialog" aria-controls="student-profile">${icon('profile')}<span>Profile</span></button></div></header>`;
}

function homePage() {
  const shortcuts = [
    ['hackathon', 'Build something together'],
    ['projects', 'See what you create'],
    ['skills', 'Grow practical skills'],
    ['careers', 'Find your next step']
  ];
  return `<section class="welcome-row student-welcome-row"><article class="student-welcome-card"><img class="student-welcome-photo" src="assets/shaik-sumiya.png" alt="Shaik Sumiya"><div class="student-welcome-heading"><p class="eyebrow"><span class="eyebrow-line"></span> STUDENT WELCOME</p><h1>Shaik <span>Sumiya</span></h1><p class="student-welcome-college">Mohan Babu University (MBU)</p></div><dl class="student-welcome-details"><div><dt>Roll Number</dt><dd>24102A030118</dd></div><div><dt>Section</dt><dd>2</dd></div><div class="student-detail-wide"><dt>Department</dt><dd>Computer Science and Engineering – Data Science (CSE-DS)</dd></div></dl></article><div class="hero-art" role="img" aria-label="Illustration of connected cloud services and servers"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-node node-one"></div><div class="art-node node-two"></div><div class="art-node node-three"></div><div class="cloud-shape"><span></span></div><div class="cloud-label">CLOUD<br><b>COMPUTING</b></div><div class="server-stack"><i></i><i></i><i></i></div><div class="art-caption">EVERYTHING, CONNECTED</div></div></section>
    <section class="section-block"><div class="section-heading"><div><p class="eyebrow">A GOOD PLACE TO START</p><h2>Explore your workspace</h2></div><span class="section-note">Four paths. One place to begin.</span></div><div class="shortcut-grid">${shortcuts.map(([key, description]) => `<a class="shortcut-card" href="${pages[key].file}"><span class="shortcut-icon shortcut-${key}">${icon(key)}</span><span class="shortcut-copy"><strong>${pages[key].label}</strong><small>${description}</small></span><span class="card-arrow">↗</span></a>`).join('')}</div></section>
    <section class="section-block feature-section"><div class="section-heading"><div><p class="eyebrow">THE FOUNDATIONS</p><h2>Featured cloud topics</h2></div><span class="section-note">Browse subjects from the sidebar.</span></div><div class="topic-grid"><article class="topic-card topic-blue"><span class="topic-number">01 / CORE CONCEPT</span><span class="topic-symbol">01</span><h3>Cloud service models</h3><p>Get to know IaaS, PaaS, and SaaS, and where each one fits.</p></article><article class="topic-card topic-mint"><span class="topic-number">02 / ARCHITECTURE</span><span class="topic-symbol">02</span><h3>Deployment models</h3><p>Compare public, private, and hybrid cloud environments.</p></article><article class="topic-card topic-coral"><span class="topic-number">03 / FUNDAMENTALS</span><span class="topic-symbol">03</span><h3>Cloud foundations</h3><p>Start with the principles behind modern cloud platforms.</p></article></div></section>
    <section class="updates-section"><div class="updates-intro"><p class="eyebrow">FRESH FROM THE WORKSPACE</p><h2>Latest updates</h2><p>Small steps make big progress. Here are a few ways to keep moving.</p><a class="text-link" href="skill-learn.html">Keep learning <span>→</span></a></div><div class="update-list"><a class="update-item" href="hackathon.html"><span class="update-date">01</span><span><strong>Find your next build challenge</strong><small>Explore the hackathon space and start shaping an idea.</small></span><b>↗</b></a><a class="update-item" href="skill-learn.html"><span class="update-date update-lime">02</span><span><strong>Make a skills roadmap</strong><small>Choose a learning path and build knowledge one layer at a time.</small></span><b>↗</b></a><a class="update-item" href="careers.html"><span class="update-date update-coral">03</span><span><strong>See where cloud skills can take you</strong><small>Explore roles across the cloud and technology landscape.</small></span><b>↗</b></a></div></section>`;
}

function cloudPage() {
  return `<section class="page-intro cloud-subject-intro"><div class="cloud-subject-copy"><p class="eyebrow"><span class="eyebrow-line"></span> THE BIG PICTURE</p><h1>Cloud computing,<br><span>without the fog.</span></h1><p class="lead">A practical guide to the ideas, services, and architecture powering the digital world.</p></div><div class="course-chip"><span>COURSE CODE</span><strong>22IT102003</strong></div></section>
    <section class="section-block module-section" id="modules"><div class="section-heading"><div><p class="eyebrow">YOUR LEARNING PATH</p><h2>Explore the five modules</h2></div><span class="section-note">Read the material online or download the PDF.</span></div><div class="module-grid">${Object.entries(modules).map(([number, module]) => `<article class="topic-card topic-blue module-card"><span class="topic-number">MODULE ${number.padStart(2, '0')}</span><span class="topic-symbol">${number.padStart(2, '0')}</span><h3><a class="module-title-link" href="module-${number}.html">${module.title}</a></h3><div class="module-actions"><a href="module-${number}.html">Open module <b aria-hidden="true">↗</b></a><a href="assets/pdfs/module-${number}.pdf" download="module-${number}.pdf">Download PDF <b aria-hidden="true">↓</b></a></div></article>`).join('')}</div></section><section class="cloud-banner"><div><span class="banner-index">01 — START HERE</span><h2>Computing that<br>moves with you.</h2><p>Use computing resources over the internet, when you need them, and scale them as you grow.</p><a href="#fundamentals" class="button button-light">Explore the fundamentals ${icon('arrow')}</a></div><div class="mini-cloud-art" aria-hidden="true"><div class="mini-cloud"></div><div class="mini-server"><i></i><i></i><i></i></div><div class="mini-orbit"></div><span class="mini-chip chip-a">ON DEMAND</span><span class="mini-chip chip-b">SCALABLE</span></div></section><section class="section-block" id="fundamentals"><div class="section-heading"><div><p class="eyebrow">START WITH THE BASICS</p><h2>What makes cloud, cloud?</h2></div></div><div class="principle-grid"><article class="principle-card"><span class="principle-icon">01</span><h3>On-demand access</h3><p>Provision resources as you need them, without waiting for physical infrastructure.</p></article><article class="principle-card"><span class="principle-icon principle-cyan">02</span><h3>Flexible scale</h3><p>Adjust capacity to match your workload, whether it grows or quiets down.</p></article><article class="principle-card"><span class="principle-icon principle-orange">03</span><h3>Pay for use</h3><p>Measure consumption and align costs with the resources you actually use.</p></article></div></section><section class="section-block" id="service-models"><div class="section-heading"><div><p class="eyebrow">HOW SERVICES ARE DELIVERED</p><h2>Three service models</h2></div></div><div class="model-list"><article><span>IaaS</span><div><h3>Infrastructure as a Service</h3><p>Virtual machines, networking, and storage you configure and manage.</p></div><span class="model-tag">MORE CONTROL</span></article><article><span>PaaS</span><div><h3>Platform as a Service</h3><p>A managed platform for building and deploying applications.</p></div><span class="model-tag">BUILD FASTER</span></article><article><span>SaaS</span><div><h3>Software as a Service</h3><p>Ready-to-use software delivered through a browser or app.</p></div><span class="model-tag">READY TO USE</span></article></div></section><section class="section-block" id="deployment-models"><div class="section-heading"><div><p class="eyebrow">WHERE IT RUNS</p><h2>Deployment models</h2></div></div><div class="deployment-grid"><article><span class="deployment-mark">PUB</span><h3>Public cloud</h3><p>Shared provider infrastructure, available over the internet.</p></article><article><span class="deployment-mark mark-mint">PRI</span><h3>Private cloud</h3><p>Cloud infrastructure dedicated to one organization.</p></article><article><span class="deployment-mark mark-coral">HYB</span><h3>Hybrid cloud</h3><p>A connected mix of public and private environments.</p></article></div></section><section class="closing-cta"><div><p class="eyebrow">KEEP THE MOMENTUM</p><h2>Choose what to explore next.</h2></div><a href="subject.html" class="button button-primary">Browse subjects ${icon('arrow')}</a></section>`;
}

function modulePage(number) {
  const module = modules[number];
  const documentPages = Array.from({ length: module.pageCount }, (_, index) => index + 1);
  const studyMaterial = documentPages.map((page) => `<figure class="study-page"><img src="assets/module-pages/module-${number}/page-${String(page).padStart(2, '0')}.webp" alt="Original study material, Module ${number}, page ${page}" loading="${page === 1 ? 'eager' : 'lazy'}" decoding="async"><figcaption>Page ${page}</figcaption></figure>`).join('');
  return `<div class="module-page-header"><section class="page-intro module-intro"><p class="eyebrow"><span class="eyebrow-line"></span> MODULE ${String(number).padStart(2, '0')}</p><h1>${module.title}</h1><a class="button button-quiet" href="cloud-computing.html#modules">Back to Cloud Computing</a></section><a class="button button-primary module-download" href="assets/pdfs/module-${number}.pdf" download="module-${number}.pdf">Download PDF <span aria-hidden="true">↓</span></a></div><section class="section-block module-content"><div class="section-heading"><div><p class="eyebrow">ORIGINAL STUDY MATERIAL</p><h2>Module ${number}</h2></div><span class="section-note">${module.pageCount} pages</span></div><div class="study-pages">${studyMaterial}</div></section>`;
}

function subjectPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> SUBJECTS</p><h1>Choose a subject.</h1><p class="lead">Select one of the two subject links in the sidebar.</p></section>`;
}

function hackathonPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> IDEAS INTO ACTION</p><h1>Build something<br><span>that matters.</span></h1><p class="lead">Hackathons turn curiosity into prototypes. Start with a clear problem, a small team, and room to experiment.</p></section><section class="hackathon-hero" id="challenge"><div class="challenge-mark"><span>MAKE</span><strong>IT<br>REAL</strong><i>↗</i></div><div class="challenge-copy"><span class="banner-index">YOUR NEXT CHALLENGE</span><h2>Imagine a better way<br>to learn in the cloud.</h2><p>Sketch a small cloud-powered tool that helps someone learn, collaborate, or solve a real problem. Keep the scope focused and the impact clear.</p><a class="button button-primary" href="mailto:?subject=Hackathon%20interest">Register your interest ${icon('arrow')}</a></div></section><section class="section-block"><div class="section-heading"><div><p class="eyebrow">A SIMPLE STARTING POINT</p><h2>From idea to demo</h2></div></div><div class="step-grid"><article><span>01</span><h3>Pick a problem</h3><p>Find a real friction point worth fixing.</p></article><article><span>02</span><h3>Build a small team</h3><p>Bring together different strengths.</p></article><article><span>03</span><h3>Make a prototype</h3><p>Show the core idea, not every feature.</p></article><article><span>04</span><h3>Share what you learned</h3><p>Demo the result and explain what is next.</p></article></div></section><section class="closing-cta"><div><p class="eyebrow">NEED A TECHNICAL BASE?</p><h2>Get familiar with cloud concepts.</h2></div><a href="cloud-computing.html" class="button button-primary">Explore cloud computing ${icon('arrow')}</a></section>`;
}

function projectsPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> STUDENT WORK</p><h1>Projects</h1></section><section class="project-grid" aria-label="Student projects"><article class="project-card"><div class="project-brand" aria-hidden="true"><strong>DS</strong><span>DATA SCIENCE</span></div><div class="project-copy"><p class="eyebrow">WEB APPLICATION</p><h2>Data Science Lab</h2><p>A responsive course hub for the MBU Data Science lab, student profile, course modules, practicals, and references.</p><div class="project-tech-list" aria-label="Technologies"><span>HTML</span><span>CSS</span><span>JavaScript</span></div><a class="button button-primary" href="https://digital-portal-delta.vercel.app/" target="_blank" rel="noreferrer">Open Data Science Lab ${icon('arrow')}</a></div></article></section>`;
}

function skillsPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> LEARN BY DOING</p><h1>Skills that grow<br><span>with you.</span></h1><p class="lead">Choose a path, build a strong foundation, and use trusted learning resources to keep moving forward.</p></section><section class="section-block verified-skills"><div class="section-heading"><div><p class="eyebrow">FROM YOUR STUDENT RESUME</p><h2>Technical skills</h2></div></div><div class="skill-category-grid"><article class="skill-category"><h3>Programming languages</h3><div class="skill-tags"><span>Java</span><span>JavaScript</span><span>Python</span></div></article><article class="skill-category"><h3>Data and problem solving</h3><div class="skill-tags"><span>Data Structures and Algorithms</span><span>SQL</span></div></article><article class="skill-category"><h3>Web technologies</h3><div class="skill-tags"><span>HTML</span><span>CSS</span></div></article><article class="skill-category"><h3>Version control</h3><div class="skill-tags"><span>Git and GitHub</span></div></article></div></section><section class="learning-path"><div class="path-heading"><div><span class="banner-index">SUGGESTED PATH</span><h2>Your cloud learning route</h2></div><span class="path-level">BEGINNER FRIENDLY</span></div><div class="path-steps"><article class="path-step is-current"><span class="path-step-number">01</span><div><small>FOUNDATION</small><h3>Cloud concepts</h3><p>Understand cloud basics and common terminology.</p></div><span class="step-state">START HERE</span></article><article class="path-step"><span class="path-step-number">02</span><div><small>CORE KNOWLEDGE</small><h3>Services and architecture</h3><p>Learn compute, storage, networking, and service models.</p></div><span class="step-state">NEXT</span></article><article class="path-step"><span class="path-step-number">03</span><div><small>HANDS-ON</small><h3>Build a small project</h3><p>Apply your knowledge to a practical cloud workflow.</p></div><span class="step-state">THEN</span></article></div></section><section class="section-block"><div class="section-heading"><div><p class="eyebrow">TRUSTED LEARNING RESOURCES</p><h2>Learn from the builders</h2></div></div><div class="resource-grid"><a href="https://learn.microsoft.com/training/azure/" target="_blank" rel="noreferrer" class="resource-card"><span class="resource-provider">MICROSOFT LEARN</span><h3>Azure learning paths</h3><p>Guided modules for cloud fundamentals and Azure services.</p><span class="resource-link">Open learning path ↗</span></a><a href="https://aws.amazon.com/training/learn-about/" target="_blank" rel="noreferrer" class="resource-card"><span class="resource-provider resource-aws">AWS SKILL BUILDER</span><h3>AWS cloud learning</h3><p>Explore cloud concepts and role-based digital training.</p><span class="resource-link">Explore AWS training ↗</span></a><a href="https://cloud.google.com/learn/training" target="_blank" rel="noreferrer" class="resource-card"><span class="resource-provider resource-google">GOOGLE CLOUD</span><h3>Cloud training</h3><p>Find courses and hands-on labs for Google Cloud.</p><span class="resource-link">Explore training ↗</span></a></div></section><section class="closing-cta"><div><p class="eyebrow">PUT YOUR SKILLS TO WORK</p><h2>Ready to find a direction?</h2></div><a href="careers.html" class="button button-primary">Explore careers ${icon('arrow')}</a></section>`;
}

function careersPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> WHAT COMES NEXT</p><h1>Make room for<br><span>what's possible.</span></h1><p class="lead">Cloud skills open doors across engineering, security, data, and operations. Start with the work that interests you.</p></section><section class="career-banner"><div><span class="banner-index">CAREER FIELD NOTES</span><h2>Technology is a team sport.</h2><p>Every reliable cloud service needs people who can design, build, protect, and support it.</p><a class="button button-primary" href="#roles">Explore career paths ${icon('arrow')}</a></div><div class="career-orbit" aria-hidden="true"><span>DESIGN</span><span>BUILD</span><span>SECURE</span><b>YOU</b></div></section><section class="section-block" id="roles"><div class="section-heading"><div><p class="eyebrow">PICK A DIRECTION</p><h2>Where could you start?</h2></div></div><div class="role-list"><article><span class="role-index">01</span><div><h3>Cloud support associate</h3><p>Help teams troubleshoot services and keep systems running.</p></div><span class="role-skills">SUPPORT · NETWORKING</span></article><article><span class="role-index role-two">02</span><div><h3>Cloud engineer</h3><p>Build and maintain the infrastructure behind applications.</p></div><span class="role-skills">INFRASTRUCTURE · AUTOMATION</span></article><article><span class="role-index role-three">03</span><div><h3>Cloud security analyst</h3><p>Help protect cloud environments, identities, and data.</p></div><span class="role-skills">SECURITY · RISK</span></article><article><span class="role-index role-four">04</span><div><h3>Cloud data engineer</h3><p>Design systems that make data useful, available, and reliable.</p></div><span class="role-skills">DATA · PIPELINES</span></article></div></section><section class="closing-cta"><div><p class="eyebrow">BUILD THE FOUNDATION</p><h2>Start with one skill at a time.</h2></div><a href="skill-learn.html" class="button button-primary">Open Skill Learn ${icon('arrow')}</a></section>`;
}

function pageContent(page, moduleNumber) {
  if (page === 'cloud' && modules[moduleNumber]) return modulePage(moduleNumber);
  const templates = { home: homePage, cloud: cloudPage, subject: subjectPage, hackathon: hackathonPage, skills: skillsPage, careers: careersPage };
  if (page === 'projects') return projectsPage();
  return (templates[page] || homePage)();
}

const activePage = document.body.dataset.page || 'home';
const moduleNumber = Number(document.body.dataset.module);
document.title = modules[moduleNumber] ? `Module ${moduleNumber}: ${modules[moduleNumber].title} | CLOUD COMPUTING` : `${pages[activePage]?.label || 'Home'} | CLOUD COMPUTING`;
const footer = activePage === 'projects' ? '' : '<footer class="site-footer"><a href="index.html">CLOUD COMPUTING</a><span>Learn. Build. Keep going.</span></footer>';
document.getElementById('app').innerHTML = `${sidebar(activePage, moduleNumber)}<div class="site-frame">${topbar(activePage)}<main class="page-content">${pageContent(activePage, moduleNumber)}${footer}</main></div>`;
document.getElementById('app').insertAdjacentHTML('beforeend', `<dialog class="profile-dialog" id="student-profile" aria-labelledby="profile-title"><div class="profile-dialog-header"><img class="profile-photo" src="assets/shaik-sumiya.png" alt="Shaik Sumiya"><div><p class="eyebrow">STUDENT PROFILE</p><h2 id="profile-title">Shaik Sumiya</h2></div><button class="profile-close" type="button" aria-label="Close student profile" data-profile-close>×</button></div><dl class="profile-details"><div><dt>Roll Number</dt><dd>24102A030118</dd></div><div><dt>Section</dt><dd>2</dd></div><div><dt>Department</dt><dd>Computer Science and Engineering – Data Science (CSE-DS)</dd></div><div><dt>College</dt><dd>Mohan Babu University (MBU)</dd></div><div><dt>Email</dt><dd><a href="mailto:215summisumiya@gmail.com">215summisumiya@gmail.com</a></dd></div><div><dt>Phone</dt><dd><a href="tel:9963076215">9963076215</a></dd></div></dl><div class="profile-links"><p class="eyebrow">PROFILES</p><a href="https://github.com/Sumiya-215" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/shaik-sumiya-53bb6534a/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://leetcode.com/u/Shaik_Sumiya_215/" target="_blank" rel="noreferrer">LeetCode</a><a href="https://www.youtube.com/@sumiyasumiya-tc5ic" target="_blank" rel="noreferrer">YouTube</a></div></dialog>`);

const menuToggle = document.querySelector('.menu-toggle');
const sidebarElement = document.querySelector('.sidebar');
const overlay = document.querySelector('.mobile-overlay');

function closeNavigation() {
  sidebarElement.classList.remove('is-open');
  overlay.classList.remove('is-visible');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = sidebarElement.classList.toggle('is-open');
  overlay.classList.toggle('is-visible', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
overlay.addEventListener('click', closeNavigation);
document.querySelectorAll('[data-submenu-toggle]').forEach((button) => button.addEventListener('click', (event) => {
  const toggle = event.currentTarget;
  const submenu = document.getElementById(toggle.getAttribute('aria-controls'));
  const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isExpanded));
  submenu.classList.toggle('is-expanded', !isExpanded);
}));

const profileDialog = document.getElementById('student-profile');
document.getElementById('profile-open').addEventListener('click', () => profileDialog.showModal());
document.querySelector('[data-profile-close]').addEventListener('click', () => profileDialog.close());