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
  1: {
    title: 'Fundamental Cloud Computing and Virtualization',
    description: 'Build a foundation in cloud computing and understand how virtualization allows physical resources to be shared as flexible virtual environments.',
    concepts: [
      ['Cloud computing', 'On-demand access to computing resources over a network, with the ability to scale as needs change.'],
      ['Virtualization', 'A software layer lets multiple isolated virtual machines use the resources of a physical computer.'],
      ['Virtual machines', 'Virtualized systems run their own operating systems and workloads on shared host hardware.']
    ]
  },
  2: {
    title: 'Understanding Cloud Models and Architectures',
    description: 'Explore how cloud environments are organized, deployed, and connected to meet different organizational needs.',
    concepts: [
      ['Service models', 'Compare infrastructure, platform, and software services by how much the provider manages.'],
      ['Deployment models', 'Understand public, private, and hybrid environments and their different ownership boundaries.'],
      ['Cloud architecture', 'Consider how components, networks, identities, and data fit together in a cloud environment.']
    ]
  },
  3: {
    title: 'Understanding Cloud Services, Applications and Capacity Planning',
    description: 'Relate cloud services to application needs and consider how to estimate and adjust capacity for changing workloads.',
    concepts: [
      ['Cloud services', 'Match compute, storage, and networking capabilities to an application’s requirements.'],
      ['Applications', 'Consider how application components, dependencies, and traffic affect resource needs.'],
      ['Capacity planning', 'Estimate demand, monitor usage, and adjust resources as workloads change.']
    ]
  },
  4: {
    title: 'Exploring Platform as a Service (PaaS)',
    description: 'Learn how PaaS provides a managed application platform so development teams can focus on building and deploying software.',
    concepts: [
      ['Managed platform', 'The provider manages much of the underlying infrastructure and runtime environment.'],
      ['Development workflow', 'Developers deploy application code using the platform’s supported tools and services.'],
      ['Trade-offs', 'Evaluate platform capabilities, supported technologies, portability, and operational control.']
    ]
  },
  5: {
    title: 'Exploring Infrastructure as a Service',
    description: 'Understand how IaaS provides configurable computing, storage, and networking resources while leaving more system management to the customer.',
    concepts: [
      ['Compute', 'Provision virtual machines and select resources to support application workloads.'],
      ['Storage and networking', 'Configure data storage and network connectivity for cloud-hosted systems.'],
      ['Shared responsibilities', 'The provider operates the physical infrastructure; customers configure and secure their cloud workloads.']
    ]
  }
};

const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .4-8A6 6 0 0 0 6 8.5 4.8 4.8 0 0 0 7 18Z"/>',
  subject: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h7"/>',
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
  const subjectExpanded = activePage === 'subject';
  const modulesExpanded = activePage === 'cloud';
  return `<aside class="sidebar" id="sidebar">
    <a class="brand" href="index.html" aria-label="CLOUD COMPUTING home"><span class="brand-mark"><img src="assets/mbu-logo.png" alt="Mohan Babu University"></span><span class="brand-name">CLOUD<br>COMPUTING</span></a>
    <div class="sidebar-caption">WORKSPACE</div>
    <nav class="primary-nav" aria-label="Main navigation">
      ${navLink('home', activePage)}
      <div class="nav-group">
        <div class="nav-row">${navLink('cloud', activePage)}<button class="submenu-toggle" type="button" aria-label="Toggle Cloud Computing modules" aria-expanded="${modulesExpanded}" aria-controls="module-submenu">${icon('chevron')}</button></div>
        <div class="submenu module-submenu${modulesExpanded ? ' is-expanded' : ''}" id="module-submenu">
          ${Object.entries(modules).map(([number, module]) => `<a href="assets/pdfs/module-${number}.pdf" class="submenu-link"${Number(number) === moduleNumber ? ' aria-current="page"' : ''}>Module ${number}: ${module.title}</a>`).join('')}
        </div>
      </div>
      <div class="nav-group">
        <div class="nav-row">${navLink('subject', activePage)}<button class="submenu-toggle" type="button" aria-label="Toggle subject links" aria-expanded="${subjectExpanded}" aria-controls="subject-submenu">${icon('chevron')}</button></div>
        <div class="submenu${subjectExpanded ? ' is-expanded' : ''}" id="subject-submenu">
          <a href="https://digital-portal-delta.vercel.app/" target="_blank" rel="noreferrer" class="submenu-link">Data Science<span class="external-mark" aria-hidden="true">↗</span></a>
          <a href="cloud-computing.html" class="submenu-link">Cloud Computing</a>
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
  return `<header class="topbar"><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">${icon('menu')}</button><div class="breadcrumbs"><span>Workspace</span><span class="crumb-separator">/</span><strong>${pages[activePage].label}</strong></div><div class="topbar-right"><span class="topbar-date">LEARN AT YOUR PACE</span><span class="user-avatar" aria-label="Your workspace">CC</span></div></header>`;
}

function homePage() {
  const shortcuts = ['cloud', 'subject', 'hackathon', 'projects', 'skills', 'careers'];
  return `<section class="welcome-row"><div><p class="eyebrow"><span class="eyebrow-line"></span> YOUR CLOUD LEARNING SPACE</p><h1>Welcome to your<br><span>next big idea.</span></h1><p class="lead">Build your understanding of cloud computing, find your next challenge, and turn what you learn into something real.</p><div class="button-row"><a class="button button-primary" href="cloud-computing.html">Explore cloud computing ${icon('arrow')}</a><a class="button button-quiet" href="subject.html">Browse subjects</a></div></div><div class="hero-art" role="img" aria-label="Illustration of connected cloud services and servers"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-node node-one"></div><div class="art-node node-two"></div><div class="art-node node-three"></div><div class="cloud-shape"><span></span></div><div class="cloud-label">CLOUD<br><b>COMPUTING</b></div><div class="server-stack"><i></i><i></i><i></i></div><div class="art-caption">EVERYTHING, CONNECTED</div></div></section>
    <section class="section-block"><div class="section-heading"><div><p class="eyebrow">A GOOD PLACE TO START</p><h2>Explore your workspace</h2></div><span class="section-note">Six paths. One place to begin.</span></div><div class="shortcut-grid">${shortcuts.map((key, index) => `<a class="shortcut-card" href="${pages[key].file}"><span class="shortcut-icon shortcut-${key}">${icon(key)}</span><span class="shortcut-copy"><strong>${pages[key].label}</strong><small>${['Understand the cloud','Choose a subject','Build something together','See what you create','Grow practical skills','Find your next step'][index]}</small></span><span class="card-arrow">↗</span></a>`).join('')}</div></section>
    <section class="section-block feature-section"><div class="section-heading"><div><p class="eyebrow">THE FOUNDATIONS</p><h2>Featured cloud topics</h2></div><a class="text-link" href="cloud-computing.html">View all topics <span>→</span></a></div><div class="topic-grid"><a href="cloud-computing.html#service-models" class="topic-card topic-blue"><span class="topic-number">01 / CORE CONCEPT</span><span class="topic-symbol">01</span><h3>Cloud service models</h3><p>Get to know IaaS, PaaS, and SaaS, and where each one fits.</p><span class="topic-link">Explore topic <b>↗</b></span></a><a href="cloud-computing.html#deployment-models" class="topic-card topic-mint"><span class="topic-number">02 / ARCHITECTURE</span><span class="topic-symbol">02</span><h3>Deployment models</h3><p>Compare public, private, and hybrid cloud environments.</p><span class="topic-link">Explore topic <b>↗</b></span></a><a href="cloud-computing.html#fundamentals" class="topic-card topic-coral"><span class="topic-number">03 / FUNDAMENTALS</span><span class="topic-symbol">03</span><h3>Cloud foundations</h3><p>Start with the principles behind modern cloud platforms.</p><span class="topic-link">Explore topic <b>↗</b></span></a></div></section>
    <section class="updates-section"><div class="updates-intro"><p class="eyebrow">FRESH FROM THE WORKSPACE</p><h2>Latest updates</h2><p>Small steps make big progress. Here are a few ways to keep moving.</p><a class="text-link" href="skill-learn.html">Keep learning <span>→</span></a></div><div class="update-list"><a class="update-item" href="hackathon.html"><span class="update-date">01</span><span><strong>Find your next build challenge</strong><small>Explore the hackathon space and start shaping an idea.</small></span><b>↗</b></a><a class="update-item" href="skill-learn.html"><span class="update-date update-lime">02</span><span><strong>Make a skills roadmap</strong><small>Choose a learning path and build knowledge one layer at a time.</small></span><b>↗</b></a><a class="update-item" href="careers.html"><span class="update-date update-coral">03</span><span><strong>See where cloud skills can take you</strong><small>Explore roles across the cloud and technology landscape.</small></span><b>↗</b></a></div></section>`;
}

function cloudPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> THE BIG PICTURE</p><h1>Cloud computing,<br><span>without the fog.</span></h1><p class="lead">A practical guide to the ideas, services, and architecture powering the digital world.</p></section><section class="section-block module-section" id="modules"><div class="section-heading"><div><p class="eyebrow">YOUR LEARNING PATH</p><h2>Explore the five modules</h2></div><span class="section-note">View or download the course material.</span></div><div class="module-grid">${Object.entries(modules).map(([number, module]) => `<article class="topic-card topic-blue module-card"><span class="topic-number">MODULE ${number.padStart(2, '0')}</span><span class="topic-symbol">${number.padStart(2, '0')}</span><h3><a class="module-title-link" href="assets/pdfs/module-${number}.pdf">${module.title}</a></h3><div class="module-actions"><a href="assets/pdfs/module-${number}.pdf" target="_blank" rel="noreferrer">View PDF <b aria-hidden="true">↗</b></a><a href="assets/pdfs/module-${number}.pdf" download="module-${number}.pdf">Download PDF <b aria-hidden="true">↓</b></a></div></article>`).join('')}</div></section><section class="cloud-banner"><div><span class="banner-index">01 — START HERE</span><h2>Computing that<br>moves with you.</h2><p>Use computing resources over the internet, when you need them, and scale them as you grow.</p><a href="#fundamentals" class="button button-light">Explore the fundamentals ${icon('arrow')}</a></div><div class="mini-cloud-art" aria-hidden="true"><div class="mini-cloud"></div><div class="mini-server"><i></i><i></i><i></i></div><div class="mini-orbit"></div><span class="mini-chip chip-a">ON DEMAND</span><span class="mini-chip chip-b">SCALABLE</span></div></section><section class="section-block" id="fundamentals"><div class="section-heading"><div><p class="eyebrow">START WITH THE BASICS</p><h2>What makes cloud, cloud?</h2></div></div><div class="principle-grid"><article class="principle-card"><span class="principle-icon">01</span><h3>On-demand access</h3><p>Provision resources as you need them, without waiting for physical infrastructure.</p></article><article class="principle-card"><span class="principle-icon principle-cyan">02</span><h3>Flexible scale</h3><p>Adjust capacity to match your workload, whether it grows or quiets down.</p></article><article class="principle-card"><span class="principle-icon principle-orange">03</span><h3>Pay for use</h3><p>Measure consumption and align costs with the resources you actually use.</p></article></div></section><section class="section-block" id="service-models"><div class="section-heading"><div><p class="eyebrow">HOW SERVICES ARE DELIVERED</p><h2>Three service models</h2></div></div><div class="model-list"><article><span>IaaS</span><div><h3>Infrastructure as a Service</h3><p>Virtual machines, networking, and storage you configure and manage.</p></div><span class="model-tag">MORE CONTROL</span></article><article><span>PaaS</span><div><h3>Platform as a Service</h3><p>A managed platform for building and deploying applications.</p></div><span class="model-tag">BUILD FASTER</span></article><article><span>SaaS</span><div><h3>Software as a Service</h3><p>Ready-to-use software delivered through a browser or app.</p></div><span class="model-tag">READY TO USE</span></article></div></section><section class="section-block" id="deployment-models"><div class="section-heading"><div><p class="eyebrow">WHERE IT RUNS</p><h2>Deployment models</h2></div></div><div class="deployment-grid"><article><span class="deployment-mark">PUB</span><h3>Public cloud</h3><p>Shared provider infrastructure, available over the internet.</p></article><article><span class="deployment-mark mark-mint">PRI</span><h3>Private cloud</h3><p>Cloud infrastructure dedicated to one organization.</p></article><article><span class="deployment-mark mark-coral">HYB</span><h3>Hybrid cloud</h3><p>A connected mix of public and private environments.</p></article></div></section><section class="closing-cta"><div><p class="eyebrow">KEEP THE MOMENTUM</p><h2>Choose what to explore next.</h2></div><a href="subject.html" class="button button-primary">Browse subjects ${icon('arrow')}</a></section>`;
}

function modulePage(number) {
  const module = modules[number];
  return `<section class="page-intro module-intro"><p class="eyebrow"><span class="eyebrow-line"></span> MODULE ${String(number).padStart(2, '0')}</p><h1>${module.title}</h1><p class="lead">${module.description}</p><a class="button button-primary" href="cloud-computing.html#modules">Back to Cloud Computing</a></section><section class="section-block module-overview"><div class="section-heading"><div><p class="eyebrow">MODULE ${String(number).padStart(2, '0')} OVERVIEW</p><h2>Key concepts</h2></div></div><div class="principle-grid">${module.concepts.map(([title, description], index) => `<article class="principle-card"><span class="principle-icon${index === 1 ? ' principle-cyan' : index === 2 ? ' principle-orange' : ''}">${String(index + 1).padStart(2, '0')}</span><h3>${title}</h3><p>${description}</p></article>`).join('')}</div></section>`;
}

function subjectPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> LEARNING AREAS</p><h1>Follow your<br><span>curiosity.</span></h1><p class="lead">Explore the subjects connected to cloud computing and find a direction that feels right for you.</p></section><section class="subject-grid"><a class="subject-feature subject-data" href="https://digital-portal-delta.vercel.app/" target="_blank" rel="noreferrer"><span class="subject-kicker">01 / EXTERNAL PROJECT</span><span class="subject-art data-art" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></span><h2>Data Science</h2><p>Explore experiments and practical work in the existing Data Science Lab.</p><span class="button button-primary">Open Data Science Lab ${icon('arrow')}</span><span class="external-note">Opens the deployed Data Science Lab in a new tab.</span></a><a class="subject-feature subject-cloud" href="cloud-computing.html"><span class="subject-kicker">02 / LEARNING GUIDE</span><span class="subject-art cloud-art" aria-hidden="true"><i></i><i></i><b></b></span><h2>Cloud Computing</h2><p>Explore cloud concepts, service models, and deployment architecture.</p><span class="button button-light">Explore cloud topics ${icon('arrow')}</span><span class="external-note">A guide in this workspace.</span></a></section><section class="section-block subject-note"><div class="subject-note-mark">+</div><div><p class="eyebrow">A NOTE ON YOUR LAB</p><h2>Your Data Science Lab stays yours.</h2><p>This page links directly to the project you already have. Nothing is copied or recreated here.</p></div></section>`;
}

function hackathonPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> IDEAS INTO ACTION</p><h1>Build something<br><span>that matters.</span></h1><p class="lead">Hackathons turn curiosity into prototypes. Start with a clear problem, a small team, and room to experiment.</p></section><section class="hackathon-hero" id="challenge"><div class="challenge-mark"><span>MAKE</span><strong>IT<br>REAL</strong><i>↗</i></div><div class="challenge-copy"><span class="banner-index">YOUR NEXT CHALLENGE</span><h2>Imagine a better way<br>to learn in the cloud.</h2><p>Sketch a small cloud-powered tool that helps someone learn, collaborate, or solve a real problem. Keep the scope focused and the impact clear.</p><a class="button button-primary" href="mailto:?subject=Hackathon%20interest">Register your interest ${icon('arrow')}</a></div></section><section class="section-block"><div class="section-heading"><div><p class="eyebrow">A SIMPLE STARTING POINT</p><h2>From idea to demo</h2></div></div><div class="step-grid"><article><span>01</span><h3>Pick a problem</h3><p>Find a real friction point worth fixing.</p></article><article><span>02</span><h3>Build a small team</h3><p>Bring together different strengths.</p></article><article><span>03</span><h3>Make a prototype</h3><p>Show the core idea, not every feature.</p></article><article><span>04</span><h3>Share what you learned</h3><p>Demo the result and explain what is next.</p></article></div></section><section class="closing-cta"><div><p class="eyebrow">NEED A TECHNICAL BASE?</p><h2>Get familiar with cloud concepts.</h2></div><a href="cloud-computing.html" class="button button-primary">Explore cloud computing ${icon('arrow')}</a></section>`;
}

function skillsPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> LEARN BY DOING</p><h1>Skills that grow<br><span>with you.</span></h1><p class="lead">Choose a path, build a strong foundation, and use trusted learning resources to keep moving forward.</p></section><section class="learning-path"><div class="path-heading"><div><span class="banner-index">SUGGESTED PATH</span><h2>Your cloud learning route</h2></div><span class="path-level">BEGINNER FRIENDLY</span></div><div class="path-steps"><article class="path-step is-current"><span class="path-step-number">01</span><div><small>FOUNDATION</small><h3>Cloud concepts</h3><p>Understand cloud basics and common terminology.</p></div><span class="step-state">START HERE</span></article><article class="path-step"><span class="path-step-number">02</span><div><small>CORE KNOWLEDGE</small><h3>Services and architecture</h3><p>Learn compute, storage, networking, and service models.</p></div><span class="step-state">NEXT</span></article><article class="path-step"><span class="path-step-number">03</span><div><small>HANDS-ON</small><h3>Build a small project</h3><p>Apply your knowledge to a practical cloud workflow.</p></div><span class="step-state">THEN</span></article></div></section><section class="section-block"><div class="section-heading"><div><p class="eyebrow">TRUSTED LEARNING RESOURCES</p><h2>Learn from the builders</h2></div></div><div class="resource-grid"><a href="https://learn.microsoft.com/training/azure/" target="_blank" rel="noreferrer" class="resource-card"><span class="resource-provider">MICROSOFT LEARN</span><h3>Azure learning paths</h3><p>Guided modules for cloud fundamentals and Azure services.</p><span class="resource-link">Open learning path ↗</span></a><a href="https://aws.amazon.com/training/learn-about/" target="_blank" rel="noreferrer" class="resource-card"><span class="resource-provider resource-aws">AWS SKILL BUILDER</span><h3>AWS cloud learning</h3><p>Explore cloud concepts and role-based digital training.</p><span class="resource-link">Explore AWS training ↗</span></a><a href="https://cloud.google.com/learn/training" target="_blank" rel="noreferrer" class="resource-card"><span class="resource-provider resource-google">GOOGLE CLOUD</span><h3>Cloud training</h3><p>Find courses and hands-on labs for Google Cloud.</p><span class="resource-link">Explore training ↗</span></a></div></section><section class="closing-cta"><div><p class="eyebrow">PUT YOUR SKILLS TO WORK</p><h2>Ready to find a direction?</h2></div><a href="careers.html" class="button button-primary">Explore careers ${icon('arrow')}</a></section>`;
}

function careersPage() {
  return `<section class="page-intro"><p class="eyebrow"><span class="eyebrow-line"></span> WHAT COMES NEXT</p><h1>Make room for<br><span>what's possible.</span></h1><p class="lead">Cloud skills open doors across engineering, security, data, and operations. Start with the work that interests you.</p></section><section class="career-banner"><div><span class="banner-index">CAREER FIELD NOTES</span><h2>Technology is a team sport.</h2><p>Every reliable cloud service needs people who can design, build, protect, and support it.</p><a class="button button-primary" href="#roles">Explore career paths ${icon('arrow')}</a></div><div class="career-orbit" aria-hidden="true"><span>DESIGN</span><span>BUILD</span><span>SECURE</span><b>YOU</b></div></section><section class="section-block" id="roles"><div class="section-heading"><div><p class="eyebrow">PICK A DIRECTION</p><h2>Where could you start?</h2></div></div><div class="role-list"><article><span class="role-index">01</span><div><h3>Cloud support associate</h3><p>Help teams troubleshoot services and keep systems running.</p></div><span class="role-skills">SUPPORT · NETWORKING</span></article><article><span class="role-index role-two">02</span><div><h3>Cloud engineer</h3><p>Build and maintain the infrastructure behind applications.</p></div><span class="role-skills">INFRASTRUCTURE · AUTOMATION</span></article><article><span class="role-index role-three">03</span><div><h3>Cloud security analyst</h3><p>Help protect cloud environments, identities, and data.</p></div><span class="role-skills">SECURITY · RISK</span></article><article><span class="role-index role-four">04</span><div><h3>Cloud data engineer</h3><p>Design systems that make data useful, available, and reliable.</p></div><span class="role-skills">DATA · PIPELINES</span></article></div></section><section class="closing-cta"><div><p class="eyebrow">BUILD THE FOUNDATION</p><h2>Start with one skill at a time.</h2></div><a href="skill-learn.html" class="button button-primary">Open Skill Learn ${icon('arrow')}</a></section>`;
}

function pageContent(page, moduleNumber) {
  if (page === 'cloud' && modules[moduleNumber]) return modulePage(moduleNumber);
  const templates = { home: homePage, cloud: cloudPage, subject: subjectPage, hackathon: hackathonPage, skills: skillsPage, careers: careersPage };
  if (page === 'projects') return '<section class="projects-empty"><h1>Projects</h1><p>No projects added yet.</p></section>';
  return (templates[page] || homePage)();
}

const activePage = document.body.dataset.page || 'home';
const moduleNumber = Number(document.body.dataset.module);
document.title = modules[moduleNumber] ? `Module ${moduleNumber}: ${modules[moduleNumber].title} | CLOUD COMPUTING` : `${pages[activePage]?.label || 'Home'} | CLOUD COMPUTING`;
const footer = activePage === 'projects' ? '' : '<footer class="site-footer"><a href="index.html">CLOUD COMPUTING</a><span>Learn. Build. Keep going.</span></footer>';
document.getElementById('app').innerHTML = `${sidebar(activePage, moduleNumber)}<div class="site-frame">${topbar(activePage)}<main class="page-content">${pageContent(activePage, moduleNumber)}${footer}</main></div>`;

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
document.querySelectorAll('.submenu-toggle').forEach((button) => button.addEventListener('click', (event) => {
  const toggle = event.currentTarget;
  const submenu = document.getElementById(toggle.getAttribute('aria-controls'));
  const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isExpanded));
  submenu.classList.toggle('is-expanded', !isExpanded);
}));