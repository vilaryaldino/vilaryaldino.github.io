/**
 * ============================================================================
 * PORTFOLIO BILINGUAL TRANSLATION CONTROLLER (ID <-> EN)
 * Author: Vilary Aldino Egrea, S.Kom.
 * Caches native Indonesian DOM baselines and switches smoothly to English.
 * ============================================================================
 */
(() => {
  'use strict';

  const EN_STRINGS = {
    meta_title: 'Vilary Aldino Egrea, S.Kom. | IT Support & Fullstack Web Developer',
    meta_desc: 'Official portfolio of Vilary Aldino Egrea, S.Kom., Informatics Graduate (GPA 3.90) & BNSP Certified Junior Network Administrator. Specialist in IT Support & Troubleshooting, Laravel, CodeIgniter, Oracle 11g, and Networking.',

    // Navbar & Mobile Drawer
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.portfolio': 'Portfolio',
    'nav.activities': 'Activities',
    'nav.contact': 'Contact',
    'nav.mobile_home': 'Home',
    'nav.mobile_about': 'About Me',
    'nav.mobile_skills': 'Technical Skills',
    'nav.mobile_portfolio': 'Experience & Projects',
    'nav.mobile_activities': 'Campus Activities',
    'nav.mobile_contact': 'Contact Me',
    'nav.mobile_wa': 'WhatsApp Chat',

    // Hero Section
    'hero.status': 'Available for IT Support, Fullstack & Network Roles',
    'hero.greeting': 'Hello, my name is',
    'hero.summary_html': 'Informatics graduate specializing in modern web development, enterprise relational database design (Oracle 11g &amp; MySQL), BNSP-certified network infrastructure, and hands-on <strong>IT Support</strong> resolving all types of technical <em>troubles</em> end to end.',
    'hero.tag_clean': 'Clean Code & MVC',
    'hero.tag_itsupport': 'IT Support & Troubleshooting',
    'hero.tag_db': 'Relational DB Architect',
    'hero.tag_net': 'Network Infra Certified',
    'hero.cta_projects': 'View Featured Work',
    'hero.cta_contact': 'Contact Me',
    'hero.socials_label': 'Quick Connect:',
    'hero.badge_edu_title': 'B.Sc. Informatics, Umsida',
    'hero.badge_edu_sub': 'GPA 3.90 • Cumlaude Honors',
    'hero.badge_cert_title': 'Junior Network Admin',
    'hero.badge_cert_sub': 'BNSP Certified 2026 • Mikrotik & Infra',
    'hero.showcase_role': 'Vilary Aldino, S.Kom. • Fullstack & IT Support',

    // About Section
    'about.badge': 'Professional Profile',
    'about.title': 'About Me',
    'about.subtitle': 'Combining modern web development, relational database management, network infrastructure, and comprehensive IT Support to resolve every technical challenge.',
    'about.p1_html': 'I am a <strong>Bachelor of Informatics graduate from Universitas Muhammadiyah Sidoarjo</strong> with a cumulative <strong>GPA of 3.90</strong>. My capabilities span not only web engineering (<strong>Frontend</strong> &amp; <strong>Fullstack</strong>) and network administration, but also practical <strong>IT Support</strong>—proactively diagnosing and resolving all kinds of technology <em>troubles</em> required by businesses and institutions.',
    'about.p2_html': 'My track record includes building enterprise <strong>relational database</strong> systems (Oracle Database 11g &amp; MySQL), configuring <strong>BNSP-certified network infrastructure</strong>, and delivering hands-on field support—from diagnosing and repairing staff PC hardware, deploying OS and work software, recovering network and peripheral faults, to keeping daily operations running smoothly without interruption.',
    'about.h4_title': 'End-to-End IT Support & Technical Troubleshooting',
    'about.h4_desc': 'Resolving all operational technology issues end to end: staff PC hardware diagnostics & repair, component replacement, OS & software setup, and office device maintenance.',
    'about.h1_title': 'Frontend & Fullstack Engineering',
    'about.h1_desc': 'Building responsive, intuitive, high-performance user interfaces integrated seamlessly with robust backend architectures.',
    'about.h2_title': 'Relational Database Architecture',
    'about.h2_desc': 'Proficient in 3NF schema normalization, sequence handling, database triggers, PL/SQL stored procedures, and query optimization.',
    'about.h3_title': 'Network Infrastructure & Administration',
    'about.h3_desc': 'Mikrotik router configuration, LAN topology design, routing, firewall security, and integrated CCTV surveillance deployment.',
    'about.m1_label': 'Cumulative GPA (Umsida)',
    'about.m2_label': 'Junior Network Admin Certification (2026)',
    'about.m3_label': 'Commitment to Clean Code & Best Practices',
    'about.m4_label': 'Major Enterprise & Institutional Projects',

    // Skills Section
    'skills.badge': 'Competencies & Stack',
    'skills.title': 'Technical Skills',
    'skills.subtitle': 'Core technologies and engineering capabilities I use to deliver end-to-end digital solutions.',
    'skills.c1_title': 'Web & Fullstack Engineering',
    'skills.c1_sub': 'Frameworks & Core',
    'skills.c1_desc': 'Building modular MVC web applications with responsive performance, resilient backend logic, and precision user interfaces.',
    'skills.c2_title': 'Database & PL/SQL Architecture',
    'skills.c2_sub': 'Relational Design',
    'skills.c2_desc': 'Normalized relational schema modeling (3NF), sequence handling for unique invoice codes, triggers, and ACID-safe transactions.',
    'skills.c3_title': 'IT Support, Infrastructure & Networking',
    'skills.c3_sub': 'Troubleshooting, Networking & Hardware',
    'skills.c3_desc': 'PC hardware/software troubleshooting, workstation maintenance, Mikrotik router configuration, resilient LAN topology design, and integrated CCTV installation.',
    'skills.c3_itsupport': 'IT Support & PC Maintenance',
    'skills.c3_bnsp': 'Junior Network Admin (BNSP 2026)',
    'skills.c3_cctv': 'CCTV Installation',
    'skills.c3_lan': 'LAN Topology & Switching',
    'skills.c4_title': 'Tools & Environment',
    'skills.c4_sub': 'Workflow & Staging',
    'skills.c4_desc': 'Modern tooling for version control, bulk Excel automation modules, package management, and local staging web servers.',

    // Portfolio Section
    'portfolio.badge': 'Work Showcase, Internship & Real Systems',
    'portfolio.title': 'Experience & Projects',
    'portfolio.subtitle': 'Industry internship experience (Front End Developer & IT Support) alongside enterprise software systems focused on performance, hardware reliability, and operational efficiency.',
    'portfolio.filter_all': 'All (8)',
    'portfolio.filter_enterprise': 'Enterprise & Logistics',
    'portfolio.filter_finance': 'Finance & HR',
    'portfolio.filter_portal': 'Web & Institutional Portals',
    'portfolio.filter_internship': 'Work & Internship (3)',
    'portfolio.prev': 'Previous',
    'portfolio.next': 'Next',
    'portfolio.zoom_system': 'Enlarge Preview',
    'portfolio.zoom_doc': 'Enlarge Documentation',
    'portfolio.btn_arch': 'View Architecture & Database Details',
    'portfolio.btn_intern': 'View Internship & Task Details',

    // Card: Magang Hub PT Usaha Bakti Perkasa
    'p_magang.bar': 'Magang Hub Batch 2 • 2026',
    'p_magang.index': 'INTERNSHIP #01',
    'p_magang.cat': 'Magang Hub Batch 2 (2026) • IT Division',
    'p_magang.title': 'Staff PC Maintenance & Troubleshooting at PT Usaha Bakti Perkasa',
    'p_magang.desc_html': 'Field internship experience under the <strong>Magang Hub Batch 2 (2026)</strong> program at <strong>PT Usaha Bakti Perkasa</strong>, directly assisting the IT Division in performing hardware maintenance and troubleshooting on staff desktop PCs experiencing technical failures.',
    'p_magang.f1_html': '<strong>Hardware Diagnostics &amp; Replacement:</strong> Inspected internal PC components (Power Supply Unit / PSU, motherboard power rails, and CPU cooling assemblies) and replaced faulty hardware units.',
    'p_magang.f2_html': '<strong>Reassembly &amp; Cable Management:</strong> Organized SATA and ATX motherboard power cabling, cleaned internal dust buildup, and verified POST/OS boot stability.',
    'p_magang.f3_html': '<strong>Workstation Operational Recovery:</strong> Restored staff office workstations to optimal working condition, minimizing daily operational downtime across departments.',

    // Card: Freelance Teknisi Replacement ONT Telkom HSA Sidoarjo
    'p_telkom.bar': 'Freelance • 2026',
    'p_telkom.index': 'FREELANCE #01',
    'p_telkom.cat': 'Freelance (2026) • Telkom HSA Sidoarjo',
    'p_telkom.title': 'ONT Replacement Technician — Telkom HSA Sidoarjo',
    'p_telkom.desc_html': 'Worked as a <strong>freelance</strong> <strong>ONT Replacement Technician</strong> in <strong>2026</strong> under the <strong>Telkom HSA Sidoarjo</strong> service area, performing on-site Optical Network Terminal (IndiHome FTTH) replacements at customer premises until internet and WiFi services were fully restored.',
    'p_telkom.f1_html': '<strong>ONT Unit Replacement &amp; Mounting:</strong> Removed faulty ONT devices, installed replacement units (e.g., ZTE Dual-Band IndiHome), and organized fiber optic patchcords and power cabling.',
    'p_telkom.f2_html': '<strong>Indicator &amp; Network Verification:</strong> Validated all optical/device LEDs (Power, PON, Internet, LAN, 2.4G/5G WiFi) and tested connection stability on customer devices.',
    'p_telkom.f3_html': '<strong>Field Documentation &amp; Customer Handover:</strong> Completed live service checks with customers, handed over the new unit, and logged geo-tagged field documentation per Telkom service standards.',

    // Card: PT Evolusi Teknologi Indonesia (Evotek)
    'p_evotek.chip': '2024 Intern',
    'p_evotek.index': 'INTERNSHIP #02',
    'p_evotek.cat': 'Internship (2024) • Front End Developer',
    'p_evotek.title': 'Front End Developer — PT Evolusi Teknologi Indonesia',
    'p_evotek.desc_html': 'Completed a <strong>2024</strong> internship as a <strong>Front End Developer</strong> at <strong>PT Evolusi Teknologi Indonesia (Evotek)</strong>, a Healthcare IT developer specializing in <strong>Hospital Management Information Systems (SIMRS)</strong> and the digitalization of hospital clinical and administrative workflows.',
    'p_evotek.f1_html': '<strong>Responsive SIMRS Interface Design:</strong> Built clean, responsive web interfaces for hospital modules using HTML5, CSS3, Bootstrap, and JavaScript tailored for medical staff and administrators.',
    'p_evotek.f2_html': '<strong>Patient Care &amp; Clinical Modules:</strong> Implemented UI screens for patient registration, outpatient clinic queues, Electronic Medical Records (EMR), pharmacy, and hospital billing dashboards.',
    'p_evotek.f3_html': '<strong>Clinical API Integration &amp; Cross-Device QA:</strong> Collaborated with backend engineers to connect hospital service endpoints and ensured form validation and UI consistency across desktop and mobile/tablet stations.',

    // Card: GudangKu
    'p_gudang.index': 'PROJECT #01',
    'p_gudang.cat': 'Enterprise • Oracle Database 11g',
    'p_gudang.title': 'Warehouse Management System (GudangKu)',
    'p_gudang.desc_html': 'Enterprise-scale warehouse inventory and logistics distribution system built on <strong>Laravel</strong> and dedicated <strong>Oracle 11g (OCI8 Active)</strong>. Engineered with strict transaction integrity (ACID compliance) for outbound delivery orders and real-time stock auditing.',
    'p_gudang.f1_html': '<strong>Automated Delivery Order Sequencing:</strong> Enterprise-standard unique numbering sequences for Outbound Delivery (BK) &amp; Purchase Invoices (FB).',
    'p_gudang.f2_html': '<strong>Dedicated Oracle 11g (OCI8 Active):</strong> Verified multi-table relational integrity, PL/SQL triggers, and optimized query execution.',
    'p_gudang.f3_html': '<strong>Real-Time Stock Mutation Audit:</strong> Physical inventory tracking across warehouse bins to prevent stock discrepancies.',

    // Card: SKS-Aisyiyah
    'p_sks.index': 'PROJECT #02',
    'p_sks.cat': 'Financial System • CodeIgniter 4',
    'p_sks.title': 'Student Financial Management System (SKS-Aisyiyah)',
    'p_sks.desc_html': 'School finance administration and treasury governance application powered by <strong>CodeIgniter 4</strong> &amp; <strong>MySQL</strong> at PG TK &lsquo;Aisyiyah VI Candi, digitizing student fee billing, real-time receivables tracking, and operational profit/loss reporting.',
    'p_sks.f1_html': '<strong>Real-Time Financial KPI Dashboard:</strong> Live metrics covering active students, incoming payment volume, and automated outstanding receivables.',
    'p_sks.f2_html': '<strong>Profit/Loss &amp; 1-Click Reporting:</strong> Automated cash balance sheets spanning registration fees, monthly tuition, and student savings.',
    'p_sks.f3_html': '<strong>Expense Tracking &amp; Teacher Payslips:</strong> Operational expenditure logging integrated with automated educator salary slips.',

    // Card: Payroll HRD
    'p_payroll.index': 'PROJECT #03',
    'p_payroll.cat': 'HR Management • Laravel Engine',
    'p_payroll.title': 'HRD Payroll & Employee Compensation System',
    'p_payroll.desc_html': 'Web-based payroll automation and HR management platform built with <strong>Laravel</strong> &amp; <strong>MySQL</strong> to process attendance logs, overtime work orders, meal/attendance allowances, and integrated payslip reporting.',
    'p_payroll.f1_html': '<strong>Multi-Shift &amp; Attendance Management:</strong> Employee master records, dynamic work calendars, and bulk Excel attendance log imports.',
    'p_payroll.f2_html': '<strong>Automated Overtime Orders (SPL):</strong> Exact overtime wage computation synchronized with actual recorded working hours.',
    'p_payroll.f3_html': '<strong>Unified Payslips &amp; Payroll Recap:</strong> Automated allowance calculations and audit-ready accounting summaries.',

    // Card: ACWA International
    'p_acwa.index': 'PROJECT #04',
    'p_acwa.cat': 'Corporate Portal • CodeIgniter CMS',
    'p_acwa.title': 'Corporate Company Profile Website (ACWA International)',
    'p_acwa.desc_html': 'Comprehensive corporate company profile website developed with <strong>PHP</strong>, <strong>CodeIgniter</strong>, and <strong>MySQL</strong> to showcase ACWA International&rsquo;s business credibility, services, and global project portfolio to international partners.',
    'p_acwa.f1_html': '<strong>CodeIgniter MVC Architecture:</strong> Clean, modular, fast, and maintainable codebase.',
    'p_acwa.f2_html': '<strong>Custom Dynamic Content CMS:</strong> Self-managed modules for updating news, service catalogs, and partner portfolios.',
    'p_acwa.f3_html': '<strong>Speed &amp; SEO Optimization:</strong> Query caching and asset compression delivering crisp responsiveness across all screens.',

    // Card: Profil Sekolah
    'p_sekolah.index': 'PROJECT #05',
    'p_sekolah.cat': 'Education System • 3NF Database',
    'p_sekolah.title': 'School Profile & Academic Information System',
    'p_sekolah.desc_html': 'Fullstack institutional portal backed by a normalized (3NF) relational database to digitize school profiles, faculty directories, campus facilities, and transparent academic announcements.',
    'p_sekolah.f1_html': '<strong>3NF Relational Database Normalization:</strong> Solid entity-relationship structure connecting students, teachers, classes, and subjects.',
    'p_sekolah.f2_html': '<strong>Role-Based Access Control (RBAC):</strong> Tiered access permissions separating administrative staff from public content managers.',
    'p_sekolah.f3_html': '<strong>Faculty &amp; Facility Directory:</strong> Parent-friendly public portal with fast search filtering and clean navigation.',

    // Activities Section
    'activities.badge': 'Campus Involvement & Leadership',
    'activities.title': 'University Activities',
    'activities.subtitle': 'Track record of student organization leadership, IT lab infrastructure management, national technology innovation, community service (ABDIMAS), and university outreach.',
    'activities.prev': 'Previous',
    'activities.next': 'Next',
    'activities.zoom_photo': 'View Full Photo',

    // Milestone 1: KMI
    'a_kmi.role': 'Innovation Team Leader',
    'a_kmi.period': 'KMI EXPO XV 2024',
    'a_kmi.instansi': 'Halu Oleo University Kendari • Belmawa Kemendikbudristek',
    'a_kmi.title': 'Team Leader at KMI EXPO XV 2024: Automated Tuber Slicing Machine',
    'a_kmi.desc_html': 'Led the Universitas Muhammadiyah Sidoarjo technology innovation delegation at the prestigious national <strong>Indonesian Student Entrepreneurship (KMI) EXPO XV 2024</strong> at Halu Oleo University, Kendari, presenting the <em>Multifunctional Tuber Cutting Machine</em>.',
    'a_kmi.h1_html': '<strong>Engineering Team Leadership:</strong> Coordinated mechanical design, automated electric motor integration, and ergonomic safety standards.',
    'a_kmi.h2_html': '<strong>National Exhibition &amp; Pitching:</strong> Presented commercial viability, technical specifications, and production efficiency to judges and exhibition visitors.',
    'a_kmi.h3_html': '<strong>Practical Solution for MSMEs:</strong> Delivered appropriate technology capable of slicing root crops at high capacity safely and energy-efficiently.',

    // Milestone 2: IMM
    'a_imm.role': 'General Secretary',
    'a_imm.period': 'Term 2024 / 2025',
    'a_imm.instansi': 'PK IMM Al-Farabi • Universitas Muhammadiyah Sidoarjo',
    'a_imm.title': 'General Secretary of Muhammadiyah Student Association (IMM) Al-Farabi',
    'a_imm.desc_html': 'Served as executive secretariat lead, overseeing organizational governance, official correspondence, formal documentation legality, and strategic commissariat agenda coordination throughout the 2024/2025 term.',
    'a_imm.h1_html': '<strong>Administrative &amp; Archive Governance:</strong> Orchestrated digital archiving systems, official organizational correspondence, and bureaucratic documentation standards.',
    'a_imm.h2_html': '<strong>Executive Board Coordination:</strong> Aligned cross-division communications, recorded plenary meeting minutes, and evaluated work programs.',
    'a_imm.h3_html': '<strong>Leadership &amp; Team Collaboration:</strong> Cultivated collaborative leadership, public speaking, team dynamics management, and structured problem solving.',

    // Milestone 3: ABDIMAS
    'a_abdimas.role': 'Technical Facilitator',
    'a_abdimas.period': 'Year 2024',
    'a_abdimas.instansi': 'BIMA Kemendikbudristek • Community Service',
    'a_abdimas.title': 'Flipped Classroom Learning Model Outreach & Digital Design Training',
    'a_abdimas.desc_html': 'Actively contributed to the official Kemendikbudristek BIMA 2024 Community Service Grant (ABDIMAS) empowering school teachers to adopt digital tools and modern interactive learning methodologies.',
    'a_abdimas.h1_html': '<strong>Flipped Classroom Methodology:</strong> Introduced modern blended pedagogy pairing self-paced digital study materials prior to interactive classroom discussions.',
    'a_abdimas.h2_html': '<strong>Canva Teaching Media Workshop:</strong> Guided educators hands-on in designing visual, communicative, and engaging digital learning posters.',
    'a_abdimas.h3_html': '<strong>Digital Transformation Mentoring:</strong> Provided direct technical assistance to teachers adopting digital education platforms.',

    // Milestone 4: Hizbul Wathan
    'a_hw.role': 'Event Coordinator',
    'a_hw.period': 'Year 2024',
    'a_hw.instansi': 'Kafilah HW K.H. Abdurrachim Nur • Umsida',
    'a_hw.title': 'Event Coordinator for Hizbul Wathan Pandu Penuntun Leadership Training',
    'a_hw.desc_html': 'Served as primary operational and rundown coordinator for the <em>Diklat Pandu Penuntun</em> leadership camp under the theme <em>&ldquo;Building Leadership Spirit to Shape Resilient &amp; Integrity-Driven Hizbul Wathan Cadres&rdquo;</em> at Umsida.',
    'a_hw.h1_html': '<strong>Event &amp; Rundown Management:</strong> Designed the leadership camp agenda, precision timekeeping, field logistics, and speaker coordination.',
    'a_hw.h2_html': '<strong>Character &amp; Discipline Formation:</strong> Guided scouting ethics, integrity-driven leadership, mental resilience, and team solidarity.',
    'a_hw.h3_html': '<strong>Cross-Division Field Coordination:</strong> Led operational committee divisions ensuring seamless execution from opening to closing ceremonies.',

    // Milestone 5: Expo DBL
    'a_expo.role': 'Campus Outreach & Promotion Team',
    'a_expo.period': 'Surabaya Campus Expo',
    'a_expo.instansi': 'Universitas Muhammadiyah Sidoarjo • DBL Arena Surabaya',
    'a_expo.title': 'Umsida Campus Outreach: Campus Expo & Edu Fair at DBL Arena Surabaya',
    'a_expo.desc_html': 'Represented Universitas Muhammadiyah Sidoarjo (Umsida) in the university outreach and promotion team at the <strong>Campus Expo &amp; Education Fair in DBL Arena Surabaya</strong>, engaging and guiding hundreds of prospective students.',
    'a_expo.h1_html': '<strong>Study Program &amp; Scholarship Advising:</strong> Guided high school students on academic majors, graduate career prospects, and available scholarship tracks.',
    'a_expo.h2_html': '<strong>Booth Service &amp; Admissions Info:</strong> Handled high visitor engagement at the Umsida booth, distributed informational materials, and explained registration procedures.',
    'a_expo.h3_html': '<strong>Public Relations &amp; Brand Ambassador:</strong> Strengthened public speaking and interpersonal diplomacy while representing Umsida&rsquo;s academic strengths.',

    // Milestone 6: Aslab IT Support
    'a_aslab.role': 'Head of IT Support Division',
    'a_aslab.period': 'Informatics Lab Assistant',
    'a_aslab.instansi': 'Faculty of Science & Technology • Universitas Muhammadiyah Sidoarjo',
    'a_aslab.title': 'Head of IT Support Division: Informatics Lab Assistant Organization (FST Umsida)',
    'a_aslab.desc_html': 'Led the IT Support division within the Informatics Laboratory Assistants organization at FST Umsida, responsible for computing infrastructure reliability, local area network (LAN) stability, hardware upkeep, and student lab readiness.',
    'a_aslab.h1_html': '<strong>Computer Lab Infrastructure Management:</strong> Coordinated routine maintenance across dozens of lab PCs, installed dev compilers/tools, and standardized lab environments.',
    'a_aslab.h2_html': '<strong>Network &amp; System Troubleshooting:</strong> Resolved hardware faults, LAN cabling/switching issues, and student programming environment setups promptly.',
    'a_aslab.h3_html': '<strong>Technical Team Leadership &amp; SOPs:</strong> Managed assistant technician shifts and established technical incident SOPs to ensure uninterrupted academic sessions.',

    // Contact Section
    'contact.badge': 'Let’s Collaborate',
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Interested in hiring, discussing job opportunities, or collaborating on a web development project? Reach out via any channel below.',
    'contact.email_title': 'Email Address',
    'contact.wa_title': 'WhatsApp Number',
    'contact.github_title': 'GitHub Repository',
    'contact.linkedin_title': 'LinkedIn Network',
    'contact.form_title': 'Send a Direct Message',
    'contact.form_sub': 'Choose your preferred delivery channel and send an inquiry or job offer directly.',
    'contact.ch_wa': 'Via WhatsApp (Fast)',
    'contact.ch_email': 'Via Email Client',
    'contact.lbl_name': 'Full Name *',
    'contact.ph_name': 'Enter your name',
    'contact.lbl_contact': 'Email or WhatsApp *',
    'contact.ph_contact': 'e.g., name@company.com or +62812...',
    'contact.lbl_subject': 'Subject / Topic',
    'contact.ph_subject': 'Job Opportunity / Web Development / Collaboration',
    'contact.lbl_msg': 'Your Message *',
    'contact.ph_msg': 'Write project details, requirements, or job opportunity...',
    'contact.btn_send': 'Send Message Now',

    // Footer
    'footer.desc': 'Official portfolio website of Vilary Aldino Egrea, S.Kom. Focused on IT Support & troubleshooting, modern web engineering, enterprise relational databases, and network reliability.',
    'footer.cred': 'B.Sc. Informatics Graduate, Umsida (GPA 3.90) • BNSP 2026',
    'footer.nav_title': 'Navigation',
    'footer.conn_title': 'Connections',
    'footer.nav_home': 'Home',
    'footer.nav_about': 'About Me',
    'footer.nav_skills': 'Technical Skills',
    'footer.nav_portfolio': 'Portfolio & Experience',
    'footer.nav_activities': 'Campus Activities',
    'footer.nav_contact': 'Direct Contact',
    'footer.rights_html': '&copy; 2026 <strong>Vilary Aldino Egrea, S.Kom.</strong> All rights reserved.',
    'footer.back_top': 'Back to Top'
  };

  const PROJECT_DB_EN = {
    usahabakti: {
      title: 'Staff PC Maintenance & Troubleshooting at PT Usaha Bakti Perkasa',
      category: 'Magang Hub Batch 2 (2026) • IT Division & Hardware Support',
      tech: ['PC Maintenance', 'Hardware Troubleshooting', 'Power Supply (PSU)', 'Motherboard & Cabling', 'System Diagnostics', 'Workstation Support'],
      image: 'assets/img/magang-usahabakti-pc.webp',
      imageLabel: 'Field Documentation (Magang Hub Batch 2 • 2026)',
      roleHeading: 'ROLE & INTERNSHIP PROGRAM:',
      featuresHeading: 'Responsibilities & Technical Execution:',
      techHeading: 'Relevant Skills & Hardware:',
      summary: 'Participated directly in the Magang Hub Batch 2 (2026) program at PT Usaha Bakti Perkasa, assisting the IT Division with preventive maintenance and hardware troubleshooting on staff desktop PCs experiencing technical issues.',
      features: [
        'Hardware Fault Diagnostics: Inspected internal desktop components (Power Supply Unit / PSU, motherboard power rails, RAM, and CPU cooling fans) to pinpoint failure root causes.',
        'Component Replacement & Reassembly: Replaced faulty Power Supply Units (PSU), routed SATA and ATX power cables cleanly, and removed internal chassis dust buildup.',
        'Stability Testing & System Recovery: Verified POST checks, operating system boot reliability, and peripheral connectivity until staff workstations returned to normal operation.',
        'IT Division Collaboration: Worked alongside PT Usaha Bakti Perkasa’s IT team to resolve workstation tickets swiftly and minimize employee downtime.'
      ],
      role: 'IT Support Intern (Magang Hub Batch 2)',
      status: 'PT Usaha Bakti Perkasa • 2026'
    },
    evotek: {
      title: 'Front End Developer — PT Evolusi Teknologi Indonesia',
      category: '2024 Internship • Hospital Management Information System (SIMRS)',
      tech: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap 5', 'SIMRS UI/UX', 'REST API Integration', 'Responsive Healthcare Web'],
      image: '',
      roleHeading: 'ROLE & INTERNSHIP TERM:',
      featuresHeading: 'Core Responsibilities (Evotek Hospital System / SIMRS Scope):',
      techHeading: 'Frontend Stack & Tools:',
      summary: 'Served as a Front End Developer Intern in 2024 at PT Evolusi Teknologi Indonesia (Evotek), a Healthcare IT company building Hospital Management Information Systems (SIMRS) to streamline patient care workflows, electronic medical records (EMR), and hospital unit operations.',
      features: [
        'SIMRS Web Interface Engineering: Converted hospital system UI designs into clean, fast, and responsive frontend components using HTML5, CSS3, Bootstrap, and JavaScript.',
        'Patient Service & EMR Modules: Built user interfaces for patient registration, outpatient/ER queue views, Electronic Medical Records (EMR), pharmacy workflows, and hospital billing summary tables.',
        'Frontend–Backend SIMRS Integration: Partnered with backend developers to integrate clinical and administrative API endpoints alongside client-side patient input validation.',
        'Reliability & Cross-Device QA: Ensured high readability, minimal data-entry friction, and consistent layouts across registration desktops, nurse tablets, and mobile devices.'
      ],
      role: 'Front End Developer Intern',
      status: 'PT Evolusi Teknologi Indonesia (Evotek) • 2024'
    },
    telkom: {
      title: 'ONT Replacement Technician — Telkom HSA Sidoarjo',
      category: '2026 Freelance • Fiber Optic (FTTH) & IndiHome',
      tech: ['ONT Replacement', 'Fiber Optic (FTTH)', 'ZTE Dual-Band ONT', 'WiFi 2.4G / 5G Diagnostics', 'Field Network Support', 'Telkom HSA Sidoarjo'],
      image: '',
      gallery: [
        'assets/img/telkom-ont-device.webp',
        'assets/img/telkom-ont-handover.webp'
      ],
      imageLabel: 'Field Documentation: ONT Installation & Customer Handover',
      roleHeading: 'ROLE & ENGAGEMENT STATUS:',
      featuresHeading: 'Core Field Responsibilities (Telkom HSA Sidoarjo):',
      techHeading: 'Equipment & Field Skills:',
      summary: 'Worked as a freelance ONT (Optical Network Terminal) Replacement Technician in 2026 covering the Telkom HSA Sidoarjo service area. Handled on-site replacement of faulty or legacy IndiHome customer fiber modems through verification, customer testing, and operational handover.',
      features: [
        'ONT Swap & Tidy Cabling: Replaced defective ONT hardware with new units (such as ZTE Dual-Band IndiHome modems), ensuring clean fiber patchcord routing and safe wall mounting.',
        'Optical Signal & LED Status Checks: Confirmed steady Power, PON (no LOS blinking), Internet, LAN, and Dual-Band WiFi (2.4GHz & 5GHz) status post-provisioning.',
        'Customer Device Connectivity Testing: Verified wireless and wired browsing stability directly with subscribers before closing the service ticket.',
        'Geo-Tagged Documentation & Handover: Completed formal device handover and field photo evidence with GPS timestamps in accordance with Telkom field standards.'
      ],
      role: 'Freelance ONT Replacement Technician',
      status: 'Telkom HSA Sidoarjo • 2026'
    },
    gudang: {
      title: 'Warehouse Management System (GudangKu)',
      category: 'Enterprise Solution & Logistics',
      tech: ['Laravel', 'Oracle 11g', 'OCI8 Active', 'Eloquent ORM', 'PL/SQL', 'Bootstrap', 'JavaScript'],
      image: 'assets/img/gudangku-preview.webp',
      summary: 'Enterprise-scale warehouse inventory and logistics distribution application built using Laravel and Oracle 11g (OCI8). Engineered for high transaction integrity and full ACID compliance.',
      features: [
        'Automated Transaction Sequencing: Unique enterprise numbering sequences (BK-YYYYMMDD-001 for Outbound Delivery Orders and FB for Purchase Invoices).',
        'Dedicated Oracle 11g Connectivity (OCI8 Active): Direct Laravel integration with Oracle 11g relational schemas and optimized SQL queries.',
        'Outbound Goods & Delivery Order Module: Multi-item logistics allocation directly from ready-to-ship master inventory.',
        'Purchase Invoice (Inbound) Module: Supplier procurement logging and verification with automatic stock balance updates.',
        'Stock Mutation Audit & Physical Control: Real-time goods movement tracking via Stock Mutation Cards to prevent inventory discrepancies.'
      ],
      role: 'Fullstack Developer & Database Architect',
      status: 'Completed & Tested'
    },
    sks: {
      title: 'Student Financial Management System (SKS-Aisyiyah)',
      category: 'School Administration & Finance System',
      tech: ['CodeIgniter 4', 'PHP 8.x', 'MySQL', 'Bootstrap 5', 'KPI Dashboard', 'SweetAlert2', 'JavaScript'],
      image: 'assets/img/sks-preview.webp',
      summary: "Integrated school financial administration and operational cash management web app at PG TK 'Aisyiyah VI Candi, delivering financial transparency, automated cash reconciliation, P&L reporting, and real-time receivables monitoring.",
      features: [
        'Executive Financial KPI Dashboard: Visualizes active student counts, incoming transaction volumes, and automated unpaid balance totals.',
        'School Profit/Loss Statement: Accurate mathematical reconciliation of incoming revenue versus operational school expenditures.',
        'One-Click Comprehensive Report Printing: Instant financial summaries across registration, monthly tuition, and student savings accounts.',
        'Expense Logging & Teacher Payslips: Tracks school operational spending and generates integrated educator salary slips.',
        'Cash Flow Trend Analytics: Interactive charts comparing weekly/annual cash inflows against operational spending.'
      ],
      role: 'Fullstack Web Developer & Database Designer',
      status: 'Production / Deployed'
    },
    payroll: {
      title: 'HRD Payroll Management System',
      category: 'Human Resource & Payroll Management',
      tech: ['Laravel', 'PHP 8.x', 'MySQL', 'Blade Engine', 'Vite', 'JavaScript', 'Excel Import Engine'],
      image: 'assets/img/payroll-preview.webp',
      summary: 'Web-based payroll automation and employee management platform built to accurately process attendance logs, overtime compensation, attendance allowances, and payslip reporting.',
      features: [
        'Employee master data, department management, holiday calendars, and dynamic multi-shift schedules.',
        'Comprehensive attendance module: manual entry, off-site duty letters, and bulk Excel attendance log imports.',
        'Automated Overtime Work Orders (SPL) with automated and manual overtime wage computation.',
        'Automated attendance & meal allowance calculation calibrated to actual recorded working hours.',
        'Printable overtime slips and integrated employee payroll summaries ready for HRD and accounting audits.'
      ],
      role: 'Fullstack Laravel Developer & System Analyst',
      status: 'Completed & Tested'
    },
    acwa: {
      title: 'Corporate Website (ACWA International)',
      category: 'Corporate Website & CMS',
      tech: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
      image: 'assets/img/acwa-preview.webp',
      summary: 'Responsive, high-performance, and SEO-optimized corporate profile website developed for ACWA International.',
      features: [
        'Clean, well-structured MVC architecture powered by CodeIgniter.',
        'Modern adaptive UI/UX responsive across Mobile, Tablet, and Desktop viewports.',
        'Custom CMS module for dynamically updating service profiles, client portfolios, and corporate news.',
        'Page load speed optimization via asset compression and query caching.',
        'Integrated business contact form with anti-spam validation.'
      ],
      role: 'Fullstack Web Developer',
      status: 'Production / Deployed'
    },
    sekolah: {
      title: 'School Profile Information System',
      category: 'Education Portal & Database System',
      tech: ['PHP', 'MySQL', 'Fullstack Web', 'JavaScript', 'Tailwind/CSS', 'Database Design'],
      image: 'assets/img/sekolah-preview.webp',
      summary: 'Fullstack relational database and school profile information portal built to streamline academic announcements and public transparency.',
      features: [
        'Normalized (3NF) relational database schema linking students, faculty, classes, and curriculum subjects.',
        'Interactive public portal for academic news, extracurricular activities, and school calendars.',
        'Role-Based Access Control (RBAC) managing permissions for administrative staff and content editors.',
        'Clean, intuitive user interface accessible to parents, students, and visitors.',
        'Summary dashboard displaying school facility and inventory statistics.'
      ],
      role: 'Fullstack Developer & Database Designer',
      status: 'Completed & Implemented'
    }
  };

  const TYPEWRITER_ROLES = {
    id: [
      'Frontend & Fullstack Developer',
      'IT Support & Technical Troubleshooting',
      'Junior Network Administrator (BNSP)'
    ],
    en: [
      'Frontend & Fullstack Developer',
      'IT Support & Technical Troubleshooting',
      'Junior Network Administrator (BNSP)'
    ]
  };

  const UI_MESSAGES = {
    id: {
      themeDark: 'Tema beralih ke mode Gelap (Onyx)',
      themeLight: 'Tema beralih ke mode Terang (Clean Minimal)',
      langSwitchedEn: 'Language switched to English',
      langSwitchedId: 'Bahasa beralih ke Bahasa Indonesia',
      copySuccess: '{label} berhasil disalin ke clipboard!',
      copyError: 'Gagal menyalin {label}',
      formMissing: 'Mohon lengkapi nama, kontak, dan pesan Anda!',
      waOpening: 'Membuka WhatsApp untuk mengirim pesan...',
      emailOpening: 'Membuka aplikasi email Anda...',
      modalImgLabel: 'Tampilan Antarmuka Sistem (Antarmuka Live)',
      modalFullRes: 'Resolusi Penuh',
      modalZoomTitle: 'Klik untuk memperbesar',
      modalRoleHeading: 'PERAN & STATUS PROYEK:',
      modalFeaturesHeading: 'Fitur Unggulan Sistem:',
      modalTechHeading: 'Teknologi Terkait:',
      portfolioPages: [
        {
          range: 'Menampilkan 1 – 2 dari 8 Pengalaman & Proyek',
          badge: 'Halaman 1 dari 4 (Item 1 – 2)',
          title: 'Ingin melihat Magang PT Evolusi Teknologi Indonesia dan Sistem GudangKu?',
          btnText: 'Lihat Selanjutnya (3 – 4)',
          nextIcon: true,
          targetNext: 1
        },
        {
          range: 'Menampilkan 3 – 4 dari 8 Pengalaman & Proyek',
          badge: 'Halaman 2 dari 4 (Item 3 – 4)',
          title: 'Ingin melihat Sistem Keuangan Siswa dan Sistem Payroll HRD?',
          btnText: 'Lihat Selanjutnya (5 – 6)',
          nextIcon: true,
          targetNext: 2
        },
        {
          range: 'Menampilkan 5 – 6 dari 8 Pengalaman & Proyek',
          badge: 'Halaman 3 dari 4 (Item 5 – 6)',
          title: 'Ingin melihat Web Company Profile dan Portal Akademik Sekolah?',
          btnText: 'Lihat Selanjutnya (7 – 8)',
          nextIcon: true,
          targetNext: 3
        },
        {
          range: 'Menampilkan 7 – 8 dari 8 Pengalaman & Proyek',
          badge: 'Halaman 4 dari 4 (Item 7 – 8)',
          title: 'Telah meninjau seluruh pengalaman & portofolio proyek',
          btnText: 'Kembali ke Awal (1 – 2)',
          nextIcon: false,
          targetNext: 0
        }
      ],
      timelinePages: [
        {
          range: 'Menampilkan 1 – 2 dari 6 Aktivitas',
          badge: 'Halaman 1 dari 3 (Milestone 1 – 2)',
          title: 'Ingin melihat pengabdian masyarakat (ABDIMAS) dan kepanduan?',
          btnText: 'Lihat Aktivitas Selanjutnya (3 – 4)',
          nextIcon: true,
          targetNext: 1
        },
        {
          range: 'Menampilkan 3 – 4 dari 6 Aktivitas',
          badge: 'Halaman 2 dari 3 (Milestone 3 – 4)',
          title: 'Ingin melihat sosialisasi expo kampus dan IT support laboratorium?',
          btnText: 'Lihat Aktivitas Selanjutnya (5 – 6)',
          nextIcon: true,
          targetNext: 2
        },
        {
          range: 'Menampilkan 5 – 6 dari 6 Aktivitas',
          badge: 'Halaman 3 dari 3 (Milestone 5 – 6)',
          title: 'Telah meninjau seluruh rekam jejak aktivitas kampus',
          btnText: 'Kembali ke Aktivitas Awal (1 – 2)',
          nextIcon: false,
          targetNext: 0
        }
      ]
    },
    en: {
      themeDark: 'Switched to Dark Mode (Onyx)',
      themeLight: 'Switched to Light Mode (Clean Minimal)',
      langSwitchedEn: 'Language switched to English',
      langSwitchedId: 'Bahasa beralih ke Bahasa Indonesia',
      copySuccess: '{label} copied to clipboard!',
      copyError: 'Failed to copy {label}',
      formMissing: 'Please fill in your name, contact info, and message!',
      waOpening: 'Opening WhatsApp to send your message...',
      emailOpening: 'Opening your email client...',
      modalImgLabel: 'System Interface Preview (Live UI)',
      modalFullRes: 'Full Resolution',
      modalZoomTitle: 'Click to enlarge',
      modalRoleHeading: 'ROLE & PROJECT STATUS:',
      modalFeaturesHeading: 'Key System Features:',
      modalTechHeading: 'Technologies Used:',
      portfolioPages: [
        {
          range: 'Showing 1 – 2 of 8 Experience & Projects',
          badge: 'Page 1 of 4 (Items 1 – 2)',
          title: 'Want to explore PT Evolusi Teknologi Indonesia Intern & GudangKu?',
          btnText: 'View Next (3 – 4)',
          nextIcon: true,
          targetNext: 1
        },
        {
          range: 'Showing 3 – 4 of 8 Experience & Projects',
          badge: 'Page 2 of 4 (Items 3 – 4)',
          title: 'Want to view the Student Finance and HRD Payroll systems?',
          btnText: 'View Next (5 – 6)',
          nextIcon: true,
          targetNext: 2
        },
        {
          range: 'Showing 5 – 6 of 8 Experience & Projects',
          badge: 'Page 3 of 4 (Items 5 – 6)',
          title: 'Want to explore ACWA Corporate and the School Academic Portal?',
          btnText: 'View Next (7 – 8)',
          nextIcon: true,
          targetNext: 3
        },
        {
          range: 'Showing 7 – 8 of 8 Experience & Projects',
          badge: 'Page 4 of 4 (Items 7 – 8)',
          title: 'You have reviewed all featured experiences & projects',
          btnText: 'Back to Start (1 – 2)',
          nextIcon: false,
          targetNext: 0
        }
      ],
      timelinePages: [
        {
          range: 'Showing 1 – 2 of 6 Activities',
          badge: 'Page 1 of 3 (Milestones 1 – 2)',
          title: 'Want to see community service (ABDIMAS) and scouting leadership?',
          btnText: 'View Next Activities (3 – 4)',
          nextIcon: true,
          targetNext: 1
        },
        {
          range: 'Showing 3 – 4 of 6 Activities',
          badge: 'Page 2 of 3 (Milestones 3 – 4)',
          title: 'Want to see campus expo outreach and informatics lab IT support?',
          btnText: 'View Next Activities (5 – 6)',
          nextIcon: true,
          targetNext: 2
        },
        {
          range: 'Showing 5 – 6 of 6 Activities',
          badge: 'Page 3 of 3 (Milestones 5 – 6)',
          title: 'You have reviewed all campus leadership & activity milestones',
          btnText: 'Back to Start (1 – 2)',
          nextIcon: false,
          targetNext: 0
        }
      ]
    }
  };

  let currentLang = localStorage.getItem('portfolio_lang') || 'id';
  if (currentLang !== 'id' && currentLang !== 'en') currentLang = 'id';

  const idCache = {
    metaTitle: '',
    metaDesc: '',
    text: new WeakMap(),
    html: new WeakMap(),
    placeholder: new WeakMap()
  };
  let isCached = false;

  const cacheIndonesianBaselines = () => {
    if (isCached) return;
    idCache.metaTitle = document.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) idCache.metaDesc = descMeta.getAttribute('content') || '';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      idCache.text.set(el, el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      idCache.html.set(el, el.innerHTML);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      idCache.placeholder.set(el, el.getAttribute('placeholder') || '');
    });
    isCached = true;
  };

  const applyTranslations = (lang) => {
    cacheIndonesianBaselines();
    currentLang = lang === 'en' ? 'en' : 'id';
    localStorage.setItem('portfolio_lang', currentLang);
    document.documentElement.setAttribute('lang', currentLang);

    const descMeta = document.querySelector('meta[name="description"]');
    if (currentLang === 'en') {
      document.title = EN_STRINGS.meta_title;
      if (descMeta) descMeta.setAttribute('content', EN_STRINGS.meta_desc);
    } else {
      if (idCache.metaTitle) document.title = idCache.metaTitle;
      if (descMeta && idCache.metaDesc) descMeta.setAttribute('content', idCache.metaDesc);
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (currentLang === 'en' && EN_STRINGS[key] !== undefined) {
        el.textContent = EN_STRINGS[key];
      } else if (idCache.text.has(el)) {
        el.textContent = idCache.text.get(el);
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (currentLang === 'en' && EN_STRINGS[key] !== undefined) {
        el.innerHTML = EN_STRINGS[key];
      } else if (idCache.html.has(el)) {
        el.innerHTML = idCache.html.get(el);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (currentLang === 'en' && EN_STRINGS[key] !== undefined) {
        el.setAttribute('placeholder', EN_STRINGS[key]);
      } else if (idCache.placeholder.has(el)) {
        el.setAttribute('placeholder', idCache.placeholder.get(el));
      }
    });

    // Update header toggle pill active state
    document.querySelectorAll('[data-lang-opt]').forEach(opt => {
      opt.classList.toggle('active', opt.getAttribute('data-lang-opt') === currentLang);
    });

    window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: currentLang } }));
  };

  window.PortfolioI18n = {
    getLang: () => currentLang,
    setLang: (lang, notify = false) => {
      applyTranslations(lang);
      if (notify && typeof window.showToast === 'function') {
        const msg = currentLang === 'en' ? UI_MESSAGES.en.langSwitchedEn : UI_MESSAGES.id.langSwitchedId;
        window.showToast(msg);
      }
    },
    getMsg: (key) => (UI_MESSAGES[currentLang] && UI_MESSAGES[currentLang][key]) || UI_MESSAGES.id[key],
    getTypewriterRoles: () => TYPEWRITER_ROLES[currentLang] || TYPEWRITER_ROLES.id,
    getProjectData: (key, idProject) => {
      if (currentLang === 'en' && PROJECT_DB_EN[key]) {
        return PROJECT_DB_EN[key];
      }
      return idProject;
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    cacheIndonesianBaselines();
    if (currentLang === 'en') {
      applyTranslations('en');
    } else {
      document.querySelectorAll('[data-lang-opt]').forEach(opt => {
        opt.classList.toggle('active', opt.getAttribute('data-lang-opt') === 'id');
      });
    }

    const langToggleBtn = document.getElementById('lang-toggle-btn');
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', (e) => {
        const clickedOpt = e.target.closest('[data-lang-opt]');
        const targetLang = clickedOpt
          ? clickedOpt.getAttribute('data-lang-opt')
          : (currentLang === 'id' ? 'en' : 'id');
        if (targetLang !== currentLang) {
          window.PortfolioI18n.setLang(targetLang, true);
        }
      });
    }
  });
})();
