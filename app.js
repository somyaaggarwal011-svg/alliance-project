/* ==========================================================================
   Alliance University Portal - Core Application Logic (app.js)
   Contains: Routing views controllers, interactive calculators, search filters
             and scrolling behaviors.
   ========================================================================== */

(function() {
    // --- Global Scroll & Navigation Layout Control ---
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.main-header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Navigation Drawer Toggle Controls
    document.addEventListener('DOMContentLoaded', () => {
        const burgerBtn = document.querySelector('.mobile-nav-toggle');
        const closeBtn = document.querySelector('.mobile-drawer-close');
        const drawer = document.querySelector('.mobile-drawer');
        const overlay = document.querySelector('.mobile-drawer-overlay');

        if (burgerBtn && drawer && overlay) {
            const openDrawer = () => {
                drawer.classList.add('open');
                overlay.classList.add('open');
            };
            const closeDrawer = () => {
                drawer.classList.remove('open');
                overlay.classList.remove('open');
            };

            burgerBtn.addEventListener('click', openDrawer);
            closeBtn.addEventListener('click', closeDrawer);
            overlay.addEventListener('click', closeDrawer);
        }
    });

    // --- Dynamic View Renderers ---

    // 1. Home View
    Router.addRoute('/', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        // Extract 2 news items and 2 events for landing previews
        const newsItems = db.news.articles.slice(0, 2);
        const eventItems = db.events.slice(0, 2);

        app.innerHTML = `
            <!-- Hero Banner -->
            <section class="hero-section">
                <div class="container">
                    <div class="hero-content">
                        <span class="hero-badge">ADMISSIONS OPEN 2026-27</span>
                        <h1 class="hero-title">Forge Your Future at <span>Alliance University</span></h1>
                        <p class="hero-lead">Ranked among the premier private universities in India, offering world-class academics, interdisciplinary research, and a global placement network.</p>
                        <div class="hero-actions-container">
                            <a href="#/apply" class="btn btn-primary btn-lg">Apply Online Now</a>
                            <a href="#/academics" class="btn btn-light-outline btn-lg">Explore Programs</a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Stats Bar -->
            <section class="quick-stats-bar">
                <div class="container">
                    <div class="stats-grid">
                        ${db.general.statistics.map(stat => `
                            <div class="stat-item">
                                <div class="stat-num" data-val="${stat.value}">${stat.value}<span>${stat.suffix}</span></div>
                                <div class="stat-label">${stat.label}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <!-- Quick Welcome -->
            <section class="py-section">
                <div class="container about-grid">
                    <div class="about-graphics">
                        <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Alliance Campus View">
                        <div class="about-badge-card">
                            <span class="about-badge-year">29+</span>
                            <span class="about-badge-text">Years of Legacy</span>
                        </div>
                    </div>
                    <div>
                        <span class="section-subtitle">WELCOME TO ALLIANCE</span>
                        <h2 class="section-title">An Ecosystem Built on Academic Excellence</h2>
                        <p class="section-desc" style="margin-bottom: 20px;">
                            Alliance University is a private University established in Karnataka State by Act No. 34 of year 2010. The University is recognized by the University Grants Commission (UGC), New Delhi.
                        </p>
                        <p style="color: var(--text-light); margin-bottom: 24px;">
                            We design flexible, technology-driven courses allowing students to pursue joint degrees, honors tracks, and intensive research labs across Business, Computing, and Law divisions.
                        </p>
                        <a href="#/about" class="btn btn-outline">Read Our History &rarr;</a>
                    </div>
                </div>
            </section>

            <!-- Schools Grid Section -->
            <section class="py-section" style="background-color: var(--bg-alt);">
                <div class="container">
                    <div class="section-header">
                        <span class="section-subtitle">Academic Divisions</span>
                        <h2 class="section-title">Explore Our Schools</h2>
                        <p class="section-desc">Acquire specialized learning modules designed by academic researchers and industry pioneers.</p>
                    </div>
                    <div class="programs-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
                        <div class="card card-accent">
                            <h3 class="program-title" style="margin-bottom: 12px;">School of Business</h3>
                            <p style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 20px;">Highly acclaimed management programs (BBA, MBA, Executive PG) featuring global corporate linkages and case study modules.</p>
                            <a href="#/academics?school=asob" class="btn btn-outline btn-sm">Explore Courses</a>
                        </div>
                        <div class="card card-accent" style="border-left-color: var(--accent-color);">
                            <h3 class="program-title" style="margin-bottom: 12px;">College of Engineering</h3>
                            <p style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 20px;">Cutting-edge engineering labs focusing on CS/IT, Artificial Intelligence, Robotics, and Aerospace systems.</p>
                            <a href="#/academics?school=asoe" class="btn btn-outline btn-sm">Explore Courses</a>
                        </div>
                        <div class="card card-accent">
                            <h3 class="program-title" style="margin-bottom: 12px;">School of Law</h3>
                            <p style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 20px;">Accredited BA LLB and LLM courses featuring moot court training, legal aid chambers, and human rights studies.</p>
                            <a href="#/academics?school=asol" class="btn btn-outline btn-sm">Explore Courses</a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- News & Events Landing Previews -->
            <section class="py-section">
                <div class="container news-board-grid">
                    <div>
                        <div class="section-header" style="text-align: left; margin-bottom: 30px;">
                            <span class="section-subtitle">UNIVERSITY PULSE</span>
                            <h2 class="section-title">Latest Campus News</h2>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                            ${newsItems.map(item => `
                                <div class="news-card-vertical" style="margin-bottom:0;">
                                    <div class="news-card-img" style="height: 180px;">
                                        <img src="${item.image}" alt="${item.title}">
                                    </div>
                                    <div class="news-card-body">
                                        <span class="news-date">${item.date}</span>
                                        <h3 class="news-title" style="font-size:1.1rem; margin-top:8px;">${item.title}</h3>
                                        <p style="font-size: 0.85rem; color:var(--text-light);">${item.excerpt}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <a href="#/news" class="btn btn-outline mt-4" style="margin-top:20px;">View All News &rarr;</a>
                    </div>
                    <div>
                        <div class="section-header" style="text-align: left; margin-bottom: 30px;">
                            <span class="section-subtitle">WHAT'S ON</span>
                            <h2 class="section-title">Upcoming Events</h2>
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 16px;">
                            ${eventItems.map(ev => `
                                <div class="card" style="padding: 16px; border-left: 4px solid var(--accent-color);">
                                    <span class="event-date-row" style="font-size: 0.75rem; color:var(--accent-dark);">${ev.dateText}</span>
                                    <h4 style="font-size: 0.95rem; font-weight:700; color:var(--text-dark); margin: 4px 0 8px;">${ev.title}</h4>
                                    <span style="font-size: 0.8rem; color:var(--text-light); display:flex; align-items:center; gap:6px;">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                        ${ev.venue.split(',')[0]}
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                        <a href="#/events" class="btn btn-outline" style="margin-top:20px; width: 100%; text-align:center;">Full Events Calendar</a>
                    </div>
                </div>
            </section>
        `;
    });

    // 2. About View
    Router.addRoute('/about', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">OUR LEGACY</span>
                    <h1 class="section-title">About Alliance University</h1>
                    <p class="section-desc">Established in Karnataka State, Alliance is built on a reputation for premium academic execution, internationalization, and high-impact scholarship.</p>
                </div>

                <!-- Tabbed details for History, Vision, Mission -->
                <div class="tab-container" style="margin-bottom: 60px;">
                    <div class="tab-nav">
                        <button class="tab-btn active" data-tab="history">Our History</button>
                        <button class="tab-btn" data-tab="vision">Vision & Mission</button>
                        <button class="tab-btn" data-tab="rankings">Rankings & Accreditation</button>
                    </div>

                    <div class="tab-content active" id="tab-history">
                        <div class="card" style="padding: 40px; display:flex; flex-direction:column; gap:20px;">
                            <h3 class="program-title">Historical Roots (Since 1997)</h3>
                            <p>Founded initially as the Alliance Business Academy, our vision was to seed global executive standards in Southern India's business landscape. Recognizing the rapid transformation in academic frameworks, Karnataka State legislated Alliance University under Act No 34 of 2010.</p>
                            <p>Over the past decades, the university has expanded into engineering, design, legal systems, and liberal arts, building a modern 55-acre residential campus hosting more than 7,000 students from all over the world.</p>
                            <div style="border-left: 3px solid var(--accent-color); padding-left: 15px; margin: 15px 0; font-style: italic; color: var(--text-light);">
                                "We aim to create an inclusive incubator where ideas are tested, software is compiled, laws are evaluated, and leaders are launched."
                            </div>
                        </div>
                    </div>

                    <div class="tab-content" id="tab-vision">
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 30px;">
                            <div class="card card-accent" style="padding: 40px;">
                                <h3 class="program-title" style="color: var(--primary-color); margin-bottom: 15px;">Our Vision</h3>
                                <p style="font-size: 0.95rem; line-height: 1.7;">To be a world-class university that nurtures talent and transformational leaders who shape a better world. We seek to integrate technological capabilities with humanistic values, preparing our students for a rapidly changing landscape.</p>
                            </div>
                            <div class="card card-accent" style="padding: 40px; border-left-color: var(--primary-color);">
                                <h3 class="program-title" style="color: var(--primary-color); margin-bottom: 15px;">Our Mission</h3>
                                <p style="font-size: 0.95rem; line-height: 1.7;">To provide high-quality, holistic education across diverse domains, to foster interdisciplinary research, to build collaborative global ecosystems, and to cultivate social accountability and entrepreneurial mindsets in scholars.</p>
                            </div>
                        </div>
                    </div>

                    <div class="tab-content" id="tab-rankings">
                        <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap: 30px;">
                            <div class="card" style="padding: 30px;">
                                <h3 class="program-title" style="margin-bottom: 20px;">National Rankings</h3>
                                <table class="custom-table" style="box-shadow: none; border:none;">
                                    <thead>
                                        <tr>
                                            <th>Framework</th>
                                            <th>Rank Category</th>
                                            <th>Category</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${db.general.rankings.map(rank => `
                                            <tr>
                                                <td><strong>${rank.organization}</strong></td>
                                                <td>${rank.rank}</td>
                                                <td><span class="badge badge-accent">${rank.category}</span></td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                            <div class="card" style="padding: 30px;">
                                <h3 class="program-title" style="margin-bottom: 20px;">Key Accreditations</h3>
                                <ul style="display:flex; flex-direction:column; gap:16px;">
                                    ${db.general.accreditations.map(acc => `
                                        <li style="display:flex; align-items:center; gap:12px; font-weight:600; color:var(--primary-color);">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dark)" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                                            ${acc}
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Leadership Section -->
                <div class="section-header" style="margin-top: 80px;">
                    <span class="section-subtitle">GOVERNANCE</span>
                    <h2 class="section-title">University Leadership</h2>
                    <p class="section-desc">Guiding Alliance toward scholarly impact and strategic innovation.</p>
                </div>
                <div class="leadership-grid">
                    ${db.general.leaders.map(leader => `
                        <div class="leader-card">
                            <div class="leader-img-wrapper">
                                <img src="${leader.image}" alt="${leader.name}">
                            </div>
                            <div class="leader-info">
                                <h3 class="leader-name">${leader.name}</h3>
                                <div class="leader-title">${leader.title}</div>
                                <p class="leader-bio">${leader.bio}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // Register tab event listeners
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                this.classList.add('active');
                const target = this.getAttribute('data-tab');
                document.getElementById(`tab-${target}`).classList.add('active');
            });
        });
    });

    // 3. Academics Explorer Route
    Router.addRoute('/academics', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        // Extract filters from params
        const querySchool = params.school || 'all';
        const querySearch = params.search || '';

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">ACADEMIC PATHWAYS</span>
                    <h1 class="section-title">Academics & Program Explorer</h1>
                    <p class="section-desc">Search, filter, and review the detailed curricula of our undergraduate, postgraduate, and research degrees.</p>
                </div>

                <div class="academics-explorer-layout">
                    <!-- Filters Sidebar -->
                    <aside class="filter-sidebar">
                        <div class="filter-section">
                            <h3 class="filter-title">Search Programs</h3>
                            <div class="search-box-wrapper">
                                <input type="text" id="course-search-input" class="search-input-field" placeholder="Search by name, code..." value="${querySearch}">
                                <svg class="search-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                                </svg>
                            </div>
                        </div>

                        <div class="filter-section">
                            <h3 class="filter-title">School Division</h3>
                            <ul style="display:flex; flex-direction:column; gap:10px;">
                                <li>
                                    <label class="form-checkbox-label">
                                        <input type="radio" name="school-filter" value="all" class="form-checkbox" ${querySchool === 'all' ? 'checked' : ''}>
                                        <span>All Schools</span>
                                    </label>
                                </li>
                                ${db.schools.map(school => `
                                    <li>
                                        <label class="form-checkbox-label">
                                            <input type="radio" name="school-filter" value="${school.id}" class="form-checkbox" ${querySchool === school.id ? 'checked' : ''}>
                                            <span>${school.name}</span>
                                        </label>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>

                        <div class="filter-section">
                            <h3 class="filter-title">Program Level</h3>
                            <ul style="display:flex; flex-direction:column; gap:10px;">
                                <li>
                                    <label class="form-checkbox-label">
                                        <input type="checkbox" name="level-filter" value="ug" class="form-checkbox" checked>
                                        <span>Undergraduate (UG)</span>
                                    </label>
                                </li>
                                <li>
                                    <label class="form-checkbox-label">
                                        <input type="checkbox" name="level-filter" value="pg" class="form-checkbox" checked>
                                        <span>Postgraduate (PG)</span>
                                    </label>
                                </li>
                                <li>
                                    <label class="form-checkbox-label">
                                        <input type="checkbox" name="level-filter" value="phd" class="form-checkbox" checked>
                                        <span>Doctoral (Ph.D.)</span>
                                    </label>
                                </li>
                            </ul>
                        </div>
                    </aside>

                    <!-- Programs Listing Area -->
                    <section class="programs-listing-wrapper">
                        <div style="margin-bottom: 20px; display:flex; justify-content:space-between; align-items:center;">
                            <span style="font-size:0.9rem; color:var(--text-light);" id="programs-count-display">Showing 0 programs</span>
                        </div>
                        <div class="programs-grid" id="programs-render-target" style="grid-template-columns: 1fr; gap: 20px;">
                            <!-- Injected dynamically by JS -->
                        </div>
                    </section>
                </div>
            </div>

            <!-- Syllabus Viewer Modal -->
            <div class="modal-overlay" id="syllabus-modal">
                <div class="modal-container" style="max-width: 750px;">
                    <div class="modal-header">
                        <h3 class="modal-title" id="modal-syllabus-title">Course Curriculum Details</h3>
                        <button class="modal-close" id="modal-syllabus-close">&times;</button>
                    </div>
                    <div class="modal-body" id="modal-syllabus-body">
                        <!-- Loaded dynamically -->
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-outline" id="modal-syllabus-print">Print Syllabus</button>
                        <button class="btn btn-primary" id="modal-syllabus-ok">Download PDF</button>
                    </div>
                </div>
            </div>
        `;

        // Execution logic for Academics filters
        const performFiltering = () => {
            const searchVal = document.getElementById('course-search-input').value.toLowerCase();
            const schoolVal = document.querySelector('input[name="school-filter"]:checked').value;
            
            const levelCheckboxes = document.querySelectorAll('input[name="level-filter"]:checked');
            const levels = Array.from(levelCheckboxes).map(cb => cb.value);

            const filtered = db.programs.filter(prog => {
                const matchesSearch = prog.name.toLowerCase().includes(searchVal) || prog.code.toLowerCase().includes(searchVal);
                const matchesSchool = schoolVal === 'all' || prog.school === schoolVal;
                const matchesLevel = levels.includes(prog.level);
                return matchesSearch && matchesSchool && matchesLevel;
            });

            document.getElementById('programs-count-display').innerText = `Showing ${filtered.length} programs`;

            const targetNode = document.getElementById('programs-render-target');
            if (filtered.length === 0) {
                targetNode.innerHTML = `
                    <div class="card text-center" style="padding: 50px;">
                        <h4 style="color:var(--text-light); margin-bottom:12px;">No matching programs found</h4>
                        <p style="font-size:0.9rem;">Try adjusting your keywords or clearing selected filters.</p>
                    </div>
                `;
                return;
            }

            targetNode.innerHTML = filtered.map(prog => {
                const schoolName = db.schools.find(s => s.id === prog.school)?.name || '';
                return `
                    <div class="card" style="padding: 30px;">
                        <div class="program-header">
                            <div>
                                <span class="badge badge-accent" style="margin-bottom:8px;">${schoolName}</span>
                                <h3 class="program-title">${prog.name}</h3>
                            </div>
                            <span class="badge badge-primary" style="font-size:0.85rem; padding: 6px 12px;">${prog.code}</span>
                        </div>
                        <div class="program-meta" style="margin: 16px 0;">
                            <div class="program-meta-item">
                                <svg class="program-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                <span>Duration: ${prog.duration}</span>
                            </div>
                            <div class="program-meta-item">
                                <svg class="program-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
                                <span>Yearly Tuition: INR ${prog.tuitionFee.toLocaleString()}</span>
                            </div>
                        </div>
                        <p style="font-size:0.9rem; color:var(--text-light); margin-bottom: 20px;">
                            <strong>Eligibility:</strong> ${prog.eligibility}
                        </p>
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <button class="btn btn-outline btn-sm view-syllabus-btn" data-code="${prog.code}">View Syllabus</button>
                            <a href="#/apply?program=${prog.code}" class="btn btn-primary btn-sm">Apply for Course</a>
                        </div>
                    </div>
                `;
            }).join('');

            // Register syllabus view modal clicks
            document.querySelectorAll('.view-syllabus-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const code = this.getAttribute('data-code');
                    const program = db.programs.find(p => p.code === code);
                    if (program) {
                        openSyllabusModal(program);
                    }
                });
            });
        };

        // Modal triggers logic
        const modal = document.getElementById('syllabus-modal');
        const closeModal = () => modal.classList.remove('open');
        document.getElementById('modal-syllabus-close').addEventListener('click', closeModal);
        document.getElementById('modal-syllabus-ok').addEventListener('click', closeModal);
        document.getElementById('modal-syllabus-print').addEventListener('click', () => {
            window.print();
        });

        const openSyllabusModal = (program) => {
            document.getElementById('modal-syllabus-title').innerText = `${program.name} - Course Curriculum`;
            const body = document.getElementById('modal-syllabus-body');

            let html = `
                <div style="margin-bottom: 20px;">
                    <p style="font-size: 0.95rem; color: var(--text-dark); margin-bottom: 8px;"><strong>Learning Objectives & Outcomes:</strong></p>
                    <p style="font-size: 0.9rem; color: var(--text-light); line-height: 1.6;">${program.outcomes}</p>
                </div>
                <div>
                    <p style="font-size: 0.95rem; color: var(--text-dark); margin-bottom: 12px;"><strong>Semester-Wise Subjects & Credits Breakdown:</strong></p>
            `;

            program.curriculum.semesters.forEach(sem => {
                html += `
                    <div style="margin-bottom: 20px;">
                        <h4 style="font-family: var(--font-heading); color: var(--primary-color); border-bottom: 2px solid var(--accent-color); padding-bottom: 4px; margin-bottom: 10px;">Semester ${sem.num}</h4>
                        <div class="table-responsive">
                            <table class="custom-table" style="font-size: 0.85rem; box-shadow: none; border:none;">
                                <thead>
                                    <tr>
                                        <th>Code</th>
                                        <th>Subject Name</th>
                                        <th>Credits</th>
                                        <th>Course Category</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${sem.subjects.map(sub => `
                                        <tr>
                                            <td><code>${sub.code}</code></td>
                                            <td><strong>${sub.name}</strong></td>
                                            <td>${sub.credits} Credits</td>
                                            <td><span class="badge ${sub.type === 'Lab Course' ? 'badge-danger' : 'badge-primary'}">${sub.type}</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
            });

            html += `</div>`;
            body.innerHTML = html;
            modal.classList.add('open');
        };

        // Attach listeners for interactive filters
        document.getElementById('course-search-input').addEventListener('input', performFiltering);
        document.querySelectorAll('input[name="school-filter"]').forEach(radio => {
            radio.addEventListener('change', performFiltering);
        });
        document.querySelectorAll('input[name="level-filter"]').forEach(checkbox => {
            checkbox.addEventListener('change', performFiltering);
        });

        // Run filter initial
        performFiltering();
    });

    // 4. Admissions View & Fee Calculator
    Router.addRoute('/admissions', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">ADMISSIONS 2026</span>
                    <h1 class="section-title">Admission Process & Guidelines</h1>
                    <p class="section-desc">Review details on eligibility criteria, scholarships, step-by-step procedures, and calculate custom tuition fees.</p>
                </div>

                <!-- Process flow steps -->
                <div class="admission-process-grid">
                    <div class="process-step">
                        <div class="step-number">01</div>
                        <h3 class="step-title">Submit Inquiry</h3>
                        <p class="step-desc">Fill out the quick inquiry form with study preferences and general details.</p>
                    </div>
                    <div class="process-step">
                        <div class="step-number">02</div>
                        <h3 class="step-title">Entrance Exam</h3>
                        <p class="step-desc">Appear for national examinations (JEE, CAT, CLAT) or Alliance entrance tests (AUEET/AMAT).</p>
                    </div>
                    <div class="process-step">
                        <div class="step-number">03</div>
                        <h3 class="step-title">Personal Interview</h3>
                        <p class="step-desc">Shortlisted candidates are invited for institutional review interviews and counseling.</p>
                    </div>
                    <div class="process-step">
                        <div class="step-number">04</div>
                        <h3 class="step-title">Seat Locking</h3>
                        <p class="step-desc">Submit required documents, secure merit scholarships, and pay registration fees.</p>
                    </div>
                </div>

                <!-- Interactive Fee Calculator Widget -->
                <div class="section-header" style="margin-top: 80px; margin-bottom: 30px;">
                    <span class="section-subtitle">COMPUTE EXPENSES</span>
                    <h2 class="section-title">Tuition & Boarding Fee Calculator</h2>
                </div>
                <div class="calculator-grid">
                    <div class="calculator-form-side">
                        <h3 class="program-title" style="margin-bottom: 20px;">Select Preferences</h3>
                        <div class="form-group">
                            <label class="form-label" for="calc-program-select">Select Academic Program</label>
                            <select id="calc-program-select" class="form-select">
                                ${db.programs.map(prog => `<option value="${prog.code}">${prog.name} (${prog.code})</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="calc-hostel-select">Select Boarding Option</label>
                            <select id="calc-hostel-select" class="form-select">
                                <option value="none">No Hostel Accommodation (Day Scholar)</option>
                                <option value="triple">Boys / Girls Triple Sharing Room</option>
                                <option value="double">Boys / Girls Double Sharing Room</option>
                                <option value="single">Boys / Girls Single Occupancy (AC)</option>
                                <option value="studio">International Studio Suite Apartment</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="calc-scholarship-select">Scholarship Qualification</label>
                            <select id="calc-scholarship-select" class="form-select">
                                <option value="0">No Scholarship Applied</option>
                                <option value="0.15">15% Fee Waiver (Merit Category III)</option>
                                <option value="0.25">25% Fee Waiver (Merit Category II / Sports State)</option>
                                <option value="0.50">50% Fee Waiver (Merit Category I / National Topper)</option>
                            </select>
                        </div>
                    </div>
                    <div class="calculator-result-side">
                        <h3 class="calc-title">Estimated Annual Fees</h3>
                        <div class="calc-breakdown-list">
                            <div class="calc-breakdown-item">
                                <span>Base Tuition Fee:</span>
                                <span id="calc-breakdown-tuition">INR 0</span>
                            </div>
                            <div class="calc-breakdown-item">
                                <span>Boarding & Mess Fee:</span>
                                <span id="calc-breakdown-hostel">INR 0</span>
                            </div>
                            <div class="calc-breakdown-item">
                                <span>Scholarship discount:</span>
                                <span id="calc-breakdown-discount" style="color: var(--accent-light);">- INR 0</span>
                            </div>
                        </div>
                        <div class="calc-total-box">
                            <span class="calc-total-label">Grand Total (Per Year)</span>
                            <div class="calc-total-amount" id="calc-total-display">INR 0</div>
                        </div>
                    </div>
                </div>

                <!-- Online Inquiry Form & FAQs Section -->
                <div class="news-board-grid" style="margin-top: 80px;">
                    <div>
                        <h3 class="section-title" style="margin-bottom: 24px; font-size:1.6rem;">Online Inquiry Form</h3>
                        <form class="card" id="admission-inquiry-form">
                            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
                                <div class="form-group">
                                    <label class="form-label">Full Name *</label>
                                    <input type="text" class="form-input" required id="inquiry-name" placeholder="John Doe">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Email Address *</label>
                                    <input type="email" class="form-input" required id="inquiry-email" placeholder="john@example.com">
                                </div>
                            </div>
                            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
                                <div class="form-group">
                                    <label class="form-label">Contact Number *</label>
                                    <input type="tel" class="form-input" required id="inquiry-phone" placeholder="+91 99999 99999">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Interested Program</label>
                                    <select class="form-select" id="inquiry-program">
                                        ${db.programs.map(prog => `<option value="${prog.code}">${prog.name}</option>`).join('')}
                                    </select>
                                </div>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Your Inquiry Message</label>
                                <textarea class="form-textarea" id="inquiry-msg" placeholder="Write any queries relating to eligibility, scholarships or examinations..."></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary" style="margin-top:10px;">Submit Inquiry</button>
                        </form>
                    </div>

                    <div>
                        <h3 class="section-title" style="margin-bottom: 24px; font-size:1.6rem;">Admissions FAQ</h3>
                        <div class="accordion">
                            ${db.faqs.map((faq, index) => `
                                <div class="accordion-item ${index === 0 ? 'active' : ''}">
                                    <div class="accordion-header">
                                        <span>${faq.q}</span>
                                        <span class="accordion-icon">+</span>
                                    </div>
                                    <div class="accordion-content" style="${index === 0 ? 'max-height: 200px;' : ''}">
                                        <div class="accordion-body">${faq.a}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Execution logic for interactive fee calculator
        const recalculateFees = () => {
            const progCode = document.getElementById('calc-program-select').value;
            const hostelType = document.getElementById('calc-hostel-select').value;
            const discountPct = parseFloat(document.getElementById('calc-scholarship-select').value);

            const program = db.programs.find(p => p.code === progCode);
            const baseTuition = program ? program.tuitionFee : 0;

            let boardingFee = 0;
            switch (hostelType) {
                case 'triple': boardingFee = 95000; break;
                case 'double': boardingFee = 125000; break;
                case 'single': boardingFee = 180000; break;
                case 'studio': boardingFee = 290000; break;
                default: boardingFee = 0;
            }

            const discountAmount = baseTuition * discountPct;
            const grandTotal = (baseTuition - discountAmount) + boardingFee;

            document.getElementById('calc-breakdown-tuition').innerText = `INR ${baseTuition.toLocaleString()}`;
            document.getElementById('calc-breakdown-hostel').innerText = `INR ${boardingFee.toLocaleString()}`;
            document.getElementById('calc-breakdown-discount').innerText = `- INR ${discountAmount.toLocaleString()}`;
            document.getElementById('calc-total-display').innerText = `INR ${grandTotal.toLocaleString()}`;
        };

        // Attach listeners for Fee Calculator
        document.getElementById('calc-program-select').addEventListener('change', recalculateFees);
        document.getElementById('calc-hostel-select').addEventListener('change', recalculateFees);
        document.getElementById('calc-scholarship-select').addEventListener('change', recalculateFees);
        recalculateFees(); // trigger calculation initial

        // Accordion functionality controls
        document.querySelectorAll('.accordion-header').forEach(hdr => {
            hdr.addEventListener('click', function() {
                const item = this.parentElement;
                const wasActive = item.classList.contains('active');
                
                document.querySelectorAll('.accordion-item').forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.accordion-content').style.maxHeight = '0px';
                });

                if (!wasActive) {
                    item.classList.add('active');
                    const content = item.querySelector('.accordion-content');
                    content.style.maxHeight = content.scrollHeight + 'px';
                }
            });
        });

        // Admissions inquiry submission mockup handler
        document.getElementById('admission-inquiry-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('inquiry-name').value;
            const email = document.getElementById('inquiry-email').value;
            const phone = document.getElementById('inquiry-phone').value;
            const program = document.getElementById('inquiry-program').value;
            const msg = document.getElementById('inquiry-msg').value;

            const inquiries = JSON.parse(localStorage.getItem('portal_inquiries') || '[]');
            inquiries.push({ name, email, phone, program, msg, date: new Date().toLocaleString() });
            localStorage.setItem('portal_inquiries', JSON.stringify(inquiries));

            alert(`Thank you, ${name}! Your inquiry has been received. Our Admissions Officer will contact you within 24 hours.`);
            this.reset();
        });
    });

    // 5. Faculty Directory View
    Router.addRoute('/faculty', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">SCHOLARSHIP LEADERS</span>
                    <h1 class="section-title">Faculty Directory</h1>
                    <p class="section-desc">Search and filter profiles of our international scholars, patent holders, and industry instructors.</p>
                </div>

                <!-- Faculty Search Controls -->
                <div style="display:flex; flex-wrap:wrap; gap:16px; margin-bottom: 40px; justify-content:space-between; align-items:center;">
                    <div class="search-box-wrapper" style="width: 320px; margin-bottom: 0;">
                        <input type="text" id="faculty-search-input" class="search-input-field" placeholder="Search by name, research area...">
                        <svg class="search-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        </svg>
                    </div>
                    <div style="display:flex; gap:10px; overflow-x:auto;">
                        <button class="btn btn-primary btn-sm faculty-filter-btn active" data-school="all">All Schools</button>
                        ${db.schools.map(s => `
                            <button class="btn btn-outline btn-sm faculty-filter-btn" data-school="${s.id}">${s.name.split('School of')[1] || s.name.split('College of')[1] || s.name}</button>
                        `).join('')}
                    </div>
                </div>

                <!-- Grid wrapper for Faculty Cards -->
                <div class="faculty-grid" id="faculty-render-target">
                    <!-- Injected dynamically -->
                </div>
            </div>

            <!-- Faculty Contact Modal Overlay -->
            <div class="modal-overlay" id="faculty-contact-modal">
                <div class="modal-container" style="max-width: 500px;">
                    <div class="modal-header">
                        <h3 class="modal-title">Contact Faculty Member</h3>
                        <button class="modal-close" id="faculty-modal-close">&times;</button>
                    </div>
                    <form class="modal-body" id="faculty-email-form">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" required placeholder="John Doe">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Your Email</label>
                            <input type="email" class="form-input" required placeholder="john@example.com">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Message Subject</label>
                            <input type="text" class="form-input" required id="faculty-email-subject" value="" readonly>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Inquiry Message</label>
                            <textarea class="form-textarea" required placeholder="Write your academic inquiry details here..."></textarea>
                        </div>
                        <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:20px;">
                            <button type="button" class="btn btn-outline" id="faculty-modal-cancel">Cancel</button>
                            <button type="submit" class="btn btn-primary">Send Email</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        // Execution filtering logic for Faculty profiles
        const renderFaculty = () => {
            const searchVal = document.getElementById('faculty-search-input').value.toLowerCase();
            const schoolVal = document.querySelector('.faculty-filter-btn.active').getAttribute('data-school');

            const filtered = db.faculty.filter(fac => {
                const matchesSearch = fac.name.toLowerCase().includes(searchVal) || fac.research.toLowerCase().includes(searchVal) || fac.department.toLowerCase().includes(searchVal);
                const matchesSchool = schoolVal === 'all' || fac.school === schoolVal;
                return matchesSearch && matchesSchool;
            });

            const target = document.getElementById('faculty-render-target');
            if (filtered.length === 0) {
                target.innerHTML = `
                    <div class="card text-center" style="grid-column: 1/-1; padding: 50px;">
                        <h4 style="color:var(--text-light); margin-bottom:12px;">No faculty profiles found</h4>
                        <p style="font-size:0.9rem;">Try selecting a different school or adjusting keywords.</p>
                    </div>
                `;
                return;
            }

            target.innerHTML = filtered.map(fac => `
                <div class="faculty-card">
                    <div class="faculty-img-wrapper">
                        <img src="${fac.image}" alt="${fac.name}">
                        <span class="faculty-dept-badge">${fac.department}</span>
                    </div>
                    <div class="faculty-info">
                        <h3 class="faculty-name">${fac.name}</h3>
                        <span class="faculty-designation">${fac.designation}</span>
                        <div class="faculty-meta-list">
                            <div class="faculty-meta-row">
                                <span class="faculty-meta-label">Qual:</span>
                                <span>${fac.qualification}</span>
                            </div>
                            <div class="faculty-meta-row">
                                <span class="faculty-meta-label">Exp:</span>
                                <span>${fac.experience}</span>
                            </div>
                            <div class="faculty-meta-row">
                                <span class="faculty-meta-label">Focus:</span>
                                <span>${fac.research}</span>
                            </div>
                        </div>
                        <div class="faculty-card-footer">
                            <span style="font-size:0.8rem; color:var(--text-light);">${fac.email}</span>
                            <button class="faculty-contact-link contact-fac-btn-trigger" data-email="${fac.email}" data-name="${fac.name}">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                Contact
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            // Register contact popup modal clicks
            document.querySelectorAll('.contact-fac-btn-trigger').forEach(btn => {
                btn.addEventListener('click', function() {
                    const name = this.getAttribute('data-name');
                    document.getElementById('faculty-email-subject').value = `Academic Inquiry to ${name}`;
                    document.getElementById('faculty-contact-modal').classList.add('open');
                });
            });
        };

        // Modal triggers settings
        const emailModal = document.getElementById('faculty-contact-modal');
        const closeEmailModal = () => emailModal.classList.remove('open');
        document.getElementById('faculty-modal-close').addEventListener('click', closeEmailModal);
        document.getElementById('faculty-modal-cancel').addEventListener('click', closeEmailModal);
        document.getElementById('faculty-email-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Your message has been sent successfully! The faculty member will revert on the provided email ID.");
            closeEmailModal();
            this.reset();
        });

        // Search and Filter tab binders
        document.getElementById('faculty-search-input').addEventListener('input', renderFaculty);
        document.querySelectorAll('.faculty-filter-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.faculty-filter-btn').forEach(b => b.classList.remove('active', 'btn-primary'));
                document.querySelectorAll('.faculty-filter-btn').forEach(b => b.classList.add('btn-outline'));
                
                this.classList.add('active', 'btn-primary');
                this.classList.remove('btn-outline');
                renderFaculty();
            });
        });

        // Execute initial render load
        renderFaculty();
    });

    // 6. Hostels View
    Router.addRoute('/hostel', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">CAMPUS RESIDENCES</span>
                    <h1 class="section-title">Hostels & Boarding Infrastructure</h1>
                    <p class="section-desc">Experience comfortable residential suites across Boys, Girls, and International residence structures featuring premium support circles.</p>
                </div>

                <!-- Residence option tabs -->
                <div class="tab-container">
                    <div class="tab-nav">
                        ${db.hostels.map((h, i) => `
                            <button class="tab-btn ${i === 0 ? 'active' : ''}" data-tab="${h.id}">${h.gender}</button>
                        `).join('')}
                    </div>

                    ${db.hostels.map((h, i) => `
                        <div class="tab-content ${i === 0 ? 'active' : ''}" id="tab-${h.id}">
                            <div class="hostel-showcase-grid">
                                <div class="hostel-images-slider">
                                    <img src="${h.images[0]}" alt="${h.name}">
                                </div>
                                <div class="hostel-details-panel">
                                    <div class="hostel-header-row">
                                        <div>
                                            <h2 class="hostel-name-title">${h.name}</h2>
                                            <span style="font-size:0.9rem; color:var(--text-light);">${h.gender} Complex</span>
                                        </div>
                                        <div class="hostel-status-indicator ${h.status === 'available' ? 'available' : 'full'}">
                                            <span>●</span> ${h.availabilityText}
                                        </div>
                                    </div>

                                    <p style="color:var(--text-color); font-size:0.95rem;">${h.description}</p>

                                    <div>
                                        <h3 style="font-size:1rem; font-weight:700; color:var(--text-dark); margin-bottom:12px;">Accommodations & Annual Charges</h3>
                                        <div class="table-responsive">
                                            <table class="custom-table" style="box-shadow:none; border:none; font-size:0.85rem;">
                                                <thead>
                                                    <tr>
                                                        <th>Sharing Pattern</th>
                                                        <th>Hostel Fee (INR / Year)</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    ${h.roomTypes.map(rt => `
                                                        <tr>
                                                            <td><strong>${rt.type}</strong></td>
                                                            <td>INR ${rt.fee.toLocaleString()}</td>
                                                        </tr>
                                                    `).join('')}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 style="font-size:1rem; font-weight:700; color:var(--text-dark); margin-bottom:12px;">Features & Amenities</h3>
                                        <div class="hostel-amenities-list">
                                            ${h.amenities.map(a => `
                                                <div class="amenity-item">
                                                    <svg class="amenity-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                                                    <span>${a}</span>
                                                </div>
                                            `).join('')}
                                        </div>
                                    </div>

                                    <!-- Accordion mess weekly schedule menu -->
                                    <div class="card" style="padding: 20px;">
                                        <h4 style="font-family:var(--font-heading); color:var(--primary-color); font-weight:700; font-size:0.95rem; margin-bottom:12px; display:flex; justify-content:space-between; cursor:pointer;" class="hostel-food-menu-header">
                                            <span>Weekly Mess Food Menu Layout</span>
                                            <span style="color:var(--accent-color); font-size:1.1rem;">▼</span>
                                        </h4>
                                        <div class="hostel-food-menu-content" style="max-height:0; overflow:hidden; transition:max-height 0.3s ease;">
                                            <div style="display:flex; flex-direction:column; gap:10px; font-size:0.85rem; padding-top:10px;">
                                                <div><strong>Mon:</strong> ${h.foodMenu.monday}</div>
                                                <div><strong>Tue:</strong> ${h.foodMenu.tuesday}</div>
                                                <div><strong>Wed:</strong> ${h.foodMenu.wednesday}</div>
                                                <div><strong>Thu:</strong> ${h.foodMenu.thursday}</div>
                                                <div><strong>Fri:</strong> ${h.foodMenu.friday}</div>
                                                <div><strong>Sat:</strong> ${h.foodMenu.saturday}</div>
                                                <div><strong>Sun:</strong> ${h.foodMenu.sunday}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="card card-accent" style="padding: 16px;">
                                        <span style="font-size:0.8rem; font-weight:700; color:var(--accent-dark);">WARDEN ADVISORY DESK</span>
                                        <div style="font-size:0.85rem; color:var(--text-dark); margin-top:6px;">
                                            <strong>${h.warden.name}</strong> • Phone: ${h.warden.contact} • Email: ${h.warden.email}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // Register tab selectors
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                this.classList.add('active');
                const target = this.getAttribute('data-tab');
                document.getElementById(`tab-${target}`).classList.add('active');
            });
        });

        // Register food menu toggle accordions
        document.querySelectorAll('.hostel-food-menu-header').forEach(hdr => {
            hdr.addEventListener('click', function() {
                const content = this.nextElementSibling;
                if (content.style.maxHeight === '0px' || !content.style.maxHeight) {
                    content.style.maxHeight = '400px';
                    this.querySelector('span:last-child').innerText = '▲';
                } else {
                    content.style.maxHeight = '0px';
                    this.querySelector('span:last-child').innerText = '▼';
                }
            });
        });
    });

    // 7. Placements View & SVG Graph
    Router.addRoute('/placements', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">CAREER LAUNCHPAD</span>
                    <h1 class="section-title">Placements & Career Operations</h1>
                    <p class="section-desc">We foster linkages across international recruiters, preparing graduates to excel in corporate networks.</p>
                </div>

                <!-- Highlights statistics cards -->
                <div class="placements-summary-row">
                    <div class="placement-stat-card">
                        <div class="placement-stat-num">${db.placements.highestPackage}</div>
                        <div class="stat-label" style="color:var(--text-white);">Highest Annual Package</div>
                    </div>
                    <div class="placement-stat-card accented">
                        <div class="placement-stat-num">${db.placements.averagePackage}</div>
                        <div class="stat-label">Average Package</div>
                    </div>
                    <div class="placement-stat-card">
                        <div class="placement-stat-num">${db.placements.placementPercentage}</div>
                        <div class="stat-label" style="color:var(--text-white);">Placement Rate</div>
                    </div>
                </div>

                <!-- Custom SVG placements packages trend chart -->
                <div class="placement-chart-section">
                    <h3 class="program-title text-center" style="margin-bottom:12px;">Placement Package Trends (LPA)</h3>
                    <p class="text-center" style="font-size:0.85rem; color:var(--text-light); margin-bottom:30px;">Graph plotting the annual salary trajectory growth from 2021 to 2025.</p>
                    <div class="chart-container-box">
                        <!-- Responsive SVG Chart -->
                        <svg viewBox="0 0 500 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                            <!-- Grid Lines -->
                            <line x1="50" y1="20" x2="480" y2="20" stroke="#F1F5F9" stroke-width="1.5" />
                            <line x1="50" y1="70" x2="480" y2="70" stroke="#F1F5F9" stroke-width="1.5" />
                            <line x1="50" y1="120" x2="480" y2="120" stroke="#F1F5F9" stroke-width="1.5" />
                            <line x1="50" y1="170" x2="480" y2="170" stroke="#E2E8F0" stroke-width="2" />
                            
                            <!-- Grid Y axis scale label -->
                            <text x="25" y="24" font-size="10" fill="#94A3B8" font-weight="600">60 LPA</text>
                            <text x="25" y="74" font-size="10" fill="#94A3B8" font-weight="600">40 LPA</text>
                            <text x="25" y="124" font-size="10" fill="#94A3B8" font-weight="600">20 LPA</text>
                            <text x="30" y="174" font-size="10" fill="#64748B" font-weight="700">0</text>

                            <!-- Polyline Highest Packages -->
                            <polyline fill="none" stroke="var(--accent-dark)" stroke-width="4" points="
                                80,110 
                                170,95 
                                260,80 
                                350,45 
                                440,25
                            " stroke-linecap="round" />
                            
                            <!-- Polyline Average Packages -->
                            <polyline fill="none" stroke="var(--primary-color)" stroke-width="3" points="
                                80,154
                                170,152
                                260,151
                                350,150
                                440,149
                            " stroke-linecap="round" stroke-dasharray="2, 2" />

                            <!-- X Axis scale Years labels -->
                            <text x="80" y="195" font-size="10" fill="#64748B" font-weight="700" text-anchor="middle">2021</text>
                            <text x="170" y="195" font-size="10" fill="#64748B" font-weight="700" text-anchor="middle">2022</text>
                            <text x="260" y="195" font-size="10" fill="#64748B" font-weight="700" text-anchor="middle">2023</text>
                            <text x="350" y="195" font-size="10" fill="#64748B" font-weight="700" text-anchor="middle">2024</text>
                            <text x="440" y="195" font-size="10" fill="#64748B" font-weight="700" text-anchor="middle">2025</text>

                            <!-- Interactive Tooltip Value Indicators -->
                            <!-- Year 2025 details -->
                            <circle cx="440" cy="25" r="5" fill="var(--accent-color)" />
                            <text x="440" y="14" font-size="9" fill="var(--primary-color)" font-weight="700" text-anchor="middle">60.1 LPA</text>
                            <!-- Year 2024 details -->
                            <circle cx="350" cy="45" r="5" fill="var(--accent-color)" />
                            <text x="350" y="34" font-size="9" fill="var(--primary-color)" font-weight="700" text-anchor="middle">52.0 LPA</text>
                        </svg>
                        
                        <!-- Legend keys -->
                        <div style="display:flex; justify-content:center; gap:24px; margin-top:20px; font-size:0.85rem; font-weight:600;">
                            <span style="display:flex; align-items:center; gap:8px;">
                                <span style="width:20px; height:4px; background:var(--accent-dark); display:inline-block;"></span>
                                Highest Package (LPA)
                            </span>
                            <span style="display:flex; align-items:center; gap:8px;">
                                <span style="width:20px; height:4px; border-bottom: 2px dashed var(--primary-color); display:inline-block;"></span>
                                Average Package (LPA)
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Infinite Recruiters Wall Marquee -->
                <div class="section-header" style="margin-bottom: 30px;">
                    <span class="section-subtitle">OUR RECRUITERS</span>
                    <h2 class="section-title">Top Hiring Partners</h2>
                </div>
                <div class="recruiters-marquee-container">
                    <div class="marquee-track">
                        ${db.placements.recruiters.map(r => `
                            <div class="marquee-logo-wrapper">
                                <span style="font-family:var(--font-heading); font-size: 1.3rem; font-weight:800; color:var(--primary-color); letter-spacing:1px;">${r.toUpperCase()}</span>
                            </div>
                        `).join('')}
                        <!-- Duplicate array for infinite scroll smoothness loop -->
                        ${db.placements.recruiters.map(r => `
                            <div class="marquee-logo-wrapper">
                                <span style="font-family:var(--font-heading); font-size: 1.3rem; font-weight:800; color:var(--primary-color); letter-spacing:1px;">${r.toUpperCase()}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Alumni Stories section -->
                <div class="section-header" style="margin-top: 80px; margin-bottom: 50px;">
                    <span class="section-subtitle">SUCCESS STORIES</span>
                    <h2 class="section-title">Alumni Success Records</h2>
                </div>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
                    ${db.placements.successStories.map(story => `
                        <div class="card card-accent" style="padding: 30px; display:flex; flex-direction:column; justify-content:space-between; gap:20px;">
                            <p style="font-size:0.95rem; font-style:italic; line-height:1.7; color:var(--text-color);">
                                "${story.story}"
                            </p>
                            <div style="display:flex; align-items:center; gap:12px; border-top:1px solid var(--border-light); padding-top:16px;">
                                <div class="user-avatar-circle" style="width:40px; height:40px; font-size:0.95rem; flex-shrink:0;">${story.avatar}</div>
                                <div style="display:flex; flex-direction:column; line-height:1.2;">
                                    <strong style="font-size:0.95rem; color:var(--text-dark);">${story.name}</strong>
                                    <span style="font-size:0.75rem; color:var(--text-light);">${story.batch}</span>
                                    <span style="font-size:0.8rem; font-weight:700; color:var(--accent-dark); margin-top:2px;">Placed: ${story.company} (${story.package})</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });

    // 8. Research View
    Router.addRoute('/research', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">INNOVATION HUB</span>
                    <h1 class="section-title">Research & Publications</h1>
                    <p class="section-desc">Alliance is devoted to discovery, filing engineering patents, compiling journal reviews, and addressing industry questions.</p>
                </div>

                <!-- Stats summary grid -->
                <div class="stats-grid" style="margin-bottom: 60px;">
                    <div class="stat-item card">
                        <div class="stat-num">${db.research.summary.publicationsCount}</div>
                        <div class="stat-label">Journal Articles</div>
                    </div>
                    <div class="stat-item card">
                        <div class="stat-num">${db.research.summary.patentsFiled}</div>
                        <div class="stat-label">Patents Filed</div>
                    </div>
                    <div class="stat-item card">
                        <div class="stat-num">${db.research.summary.activeGrants.split(' ')[1]}<span>Lakhs+</span></div>
                        <div class="stat-label">Research Funding</div>
                    </div>
                    <div class="stat-item card">
                        <div class="stat-num">${db.research.summary.researchLabs.split(' ')[0]}</div>
                        <div class="stat-label">Labs of Excellence</div>
                    </div>
                </div>

                <div class="news-board-grid">
                    <!-- Publications list -->
                    <div>
                        <h3 style="font-size:1.4rem; font-weight:700; color:var(--text-dark); margin-bottom:20px;">Selected Publications</h3>
                        <div class="table-responsive">
                            <table class="custom-table" style="font-size:0.85rem; box-shadow:none; border:none;">
                                <thead>
                                    <tr>
                                        <th>Research Title</th>
                                        <th>Lead Author</th>
                                        <th>Journal Scope</th>
                                        <th>Year</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${db.research.publications.map(pub => `
                                        <tr>
                                            <td><strong>${pub.title}</strong></td>
                                            <td>${pub.author}</td>
                                            <td><span class="badge badge-accent">${pub.journal}</span></td>
                                            <td>${pub.year}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Active Patents list -->
                    <div>
                        <h3 style="font-size:1.4rem; font-weight:700; color:var(--text-dark); margin-bottom:20px;">Patents Directory</h3>
                        <div style="display:flex; flex-direction:column; gap:16px;">
                            ${db.research.patents.map(pat => `
                                <div class="card" style="padding:20px;">
                                    <span class="badge badge-success" style="margin-bottom:8px; font-size:0.65rem;">${pat.year} • ${pat.status.split(' (')[0]}</span>
                                    <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-dark); margin-bottom:6px;">${pat.title}</h4>
                                    <p style="font-size:0.8rem; color:var(--text-light);">Inventors: ${pat.inventors}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    // 9. Masonry Gallery View
    Router.addRoute('/gallery', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">VISUAL HIGHLIGHTS</span>
                    <h1 class="section-title">Media & Campus Gallery</h1>
                    <p class="section-desc">Take a tour of our academic structures, hostels, cultural celebrations, and sports activities.</p>
                </div>

                <!-- Gallery tab filtering -->
                <div style="display:flex; justify-content:center; gap:10px; margin-bottom: 40px; overflow-x:auto;">
                    <button class="btn btn-primary btn-sm gallery-filter-btn active" data-category="all">All Media</button>
                    <button class="btn btn-outline btn-sm gallery-filter-btn" data-category="campus">Campus</button>
                    <button class="btn btn-outline btn-sm gallery-filter-btn" data-category="events">Events</button>
                    <button class="btn btn-outline btn-sm gallery-filter-btn" data-category="sports">Sports</button>
                    <button class="btn btn-outline btn-sm gallery-filter-btn" data-category="hostel">Hostels</button>
                    <button class="btn btn-outline btn-sm gallery-filter-btn" data-category="graduation">Graduation</button>
                </div>

                <!-- Masonry gallery grid container -->
                <div class="gallery-masonry-grid" id="gallery-render-target">
                    <!-- Injected dynamically -->
                </div>
            </div>

            <!-- Lightbox photo Modal -->
            <div class="modal-overlay" id="gallery-lightbox-modal">
                <div class="modal-container" style="background:transparent; border:none; box-shadow:none; max-width:850px; overflow:hidden;">
                    <button class="modal-close" id="lightbox-close-btn" style="position:absolute; right:15px; top:15px; z-index:3; color:white; font-size:2.5rem;">&times;</button>
                    <div id="lightbox-media-container" style="width:100%; display:flex; align-items:center; justify-content:center;">
                        <!-- media loader -->
                    </div>
                    <div style="background:rgba(10,25,47,0.9); padding:20px; color:white; font-family:var(--font-heading); text-align:center;">
                        <h4 id="lightbox-media-title" style="font-weight:700; font-size:1.1rem;">Media Title</h4>
                    </div>
                </div>
            </div>
        `;

        // Execution gallery filter logic
        const renderGallery = () => {
            const cat = document.querySelector('.gallery-filter-btn.active').getAttribute('data-category');
            
            const filtered = db.gallery.filter(item => cat === 'all' || item.category === cat);
            const target = document.getElementById('gallery-render-target');

            target.innerHTML = filtered.map(item => {
                const imgUrl = item.type === 'video' ? item.thumbnail : item.url;
                return `
                    <div class="gallery-item gallery-media-trigger" data-type="${item.type}" data-url="${item.url}" data-title="${item.title}">
                        <img src="${imgUrl}" alt="${item.title}">
                        <div class="gallery-overlay">
                            <span class="gallery-category-label">${item.category}</span>
                            <h4 class="gallery-title">${item.title}</h4>
                        </div>
                        ${item.type === 'video' ? `
                            <div class="video-play-indicator">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('');

            // Register lightbox click listeners
            document.querySelectorAll('.gallery-media-trigger').forEach(card => {
                card.addEventListener('click', function() {
                    const type = this.getAttribute('data-type');
                    const url = this.getAttribute('data-url');
                    const title = this.getAttribute('data-title');
                    openLightbox(type, url, title);
                });
            });
        };

        // Lightbox modal operations
        const lightbox = document.getElementById('gallery-lightbox-modal');
        const mediaContainer = document.getElementById('lightbox-media-container');
        const mediaTitle = document.getElementById('lightbox-media-title');

        const openLightbox = (type, url, title) => {
            mediaTitle.innerText = title;
            if (type === 'video') {
                mediaContainer.innerHTML = `
                    <video src="${url}" controls autoplay style="max-width:100%; max-height:75vh; border-radius:8px;"></video>
                `;
            } else {
                mediaContainer.innerHTML = `
                    <img src="${url}" style="max-width:100%; max-height:75vh; object-fit:contain; border-radius:8px;" alt="${title}">
                `;
            }
            lightbox.classList.add('open');
        };

        const closeLightbox = () => {
            lightbox.classList.remove('open');
            mediaContainer.innerHTML = ''; // release video memory
        };

        document.getElementById('lightbox-close-btn').addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) closeLightbox();
        });

        // Tab filters triggers
        document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active', 'btn-primary'));
                document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.add('btn-outline'));

                this.classList.add('active', 'btn-primary');
                this.classList.remove('btn-outline');
                renderGallery();
            });
        });

        // Load initial grid
        renderGallery();
    });

    // 10. News & Academic Calendar View
    Router.addRoute('/news', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">BULLETIN BOARD</span>
                    <h1 class="section-title">News, Circulars, & Academic Calendar</h1>
                    <p class="section-desc">Access official announcements, calendar schedules, and circular notices released by registration services.</p>
                </div>

                <div class="news-board-grid">
                    <!-- News feeds & Academic Calendar -->
                    <div>
                        <h3 style="font-size:1.4rem; font-weight:700; color:var(--text-dark); margin-bottom:20px;">Latest Press Releases</h3>
                        <div style="display:flex; flex-direction:column; gap:24px;">
                            ${db.news.articles.map(art => `
                                <div class="news-card-vertical" style="flex-direction:row; height: 180px; margin-bottom:0;">
                                    <div class="news-card-img" style="width: 200px; height: 100%; flex-shrink:0;">
                                        <img src="${art.image}" alt="${art.title}">
                                    </div>
                                    <div class="news-card-body" style="display:flex; flex-direction:column; justify-content:center;">
                                        <span class="news-date">${art.date}</span>
                                        <h4 class="news-title" style="font-size: 1.1rem; margin-top:6px; margin-bottom:6px;">${art.title}</h4>
                                        <p style="font-size: 0.85rem; color:var(--text-light);">${art.excerpt}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>

                        <!-- Academic Calendar -->
                        <h3 style="font-size:1.4rem; font-weight:700; color:var(--text-dark); margin-top:50px; margin-bottom:20px;">Academic Calendar 2026</h3>
                        <div class="table-responsive">
                            <table class="custom-table" style="box-shadow:none; border:none; font-size:0.9rem;">
                                <thead>
                                    <tr>
                                        <th>Academic Event Scope</th>
                                        <th>Tentative Date Range</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${db.news.calendar.map(cal => `
                                        <tr>
                                            <td><strong>${cal.event}</strong></td>
                                            <td><span class="badge badge-accent">${cal.date}</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Notices Sidebar -->
                    <aside class="notices-sidebar">
                        <h3 style="font-size:1.2rem; font-weight:700; color:var(--text-dark); margin-bottom:20px; border-bottom: 2px solid var(--accent-color); padding-bottom:8px;">Administrative Notices</h3>
                        <div class="notices-list">
                            ${db.news.notices.map(not => `
                                <a href="#" class="notice-item-link" onclick="event.preventDefault(); alert('Redirecting to secure notice document host...');">
                                    <span class="notice-meta-tag" style="color: ${not.urgent ? 'var(--danger)' : 'var(--info)'};">${not.urgent ? 'CRITICAL ALERT' : 'GENERAL CIRCULAR'}</span>
                                    <h4 class="notice-title-text">${not.title}</h4>
                                    <span class="notice-date-text">${not.date}</span>
                                </a>
                            `).join('')}
                        </div>
                    </aside>
                </div>
            </div>
        `;
    });

    // 11. Contact View
    Router.addRoute('/contact', (params) => {
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">GET IN TOUCH</span>
                    <h1 class="section-title">Contact & Help Desk</h1>
                    <p class="section-desc">Reach out directly to administrative offices, admission teams, or locate our campus using mapping systems.</p>
                </div>

                <div class="contact-grid">
                    <!-- Details & Inquiry form -->
                    <div>
                        <h3 style="font-size:1.4rem; font-weight:700; color:var(--text-dark); margin-bottom:24px;">Send Message</h3>
                        <form class="card" id="contact-feedback-form">
                            <div class="form-group">
                                <label class="form-label">Full Name</label>
                                <input type="text" class="form-input" required placeholder="John Doe">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Email Address</label>
                                <input type="email" class="form-input" required placeholder="john@example.com">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Feedback/Query Message</label>
                                <textarea class="form-textarea" required placeholder="Write your message here..."></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary" style="margin-top:10px;">Send Feedback</button>
                        </form>
                    </div>

                    <!-- Campus Map Wrapper -->
                    <div class="map-card-wrapper">
                        <!-- Embedded mock mapping iframe representing Alliance Campus -->
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.3168863673523!2d77.7088237!3d12.8228308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6de4fffffffd%3A0xc0787e35b7194f1!2sAlliance%20University!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" allowfullscreen="" loading="lazy"></iframe>
                    </div>
                </div>
            </div>
        `;

        // Handle contact form submission mockup
        document.getElementById('contact-feedback-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Your message feedback has been sent! We will revert shortly.");
            this.reset();
        });
    });

    // 12. Apply Intake Form View
    Router.addRoute('/apply', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');
        const targetProgram = params.program || '';

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header" style="max-width:600px;">
                    <span class="section-subtitle">APPLICATIONS 2026-27</span>
                    <h1 class="section-title">Online Admission Intake Form</h1>
                    <p class="section-desc">Submit your personal details, academic scores, and select your preferred course of study to lock your seat review.</p>
                </div>

                <div style="max-width: 650px; margin: 0 auto;">
                    <form class="card" style="padding: 40px;" id="online-intake-apply-form">
                        <h3 class="program-title" style="margin-bottom:24px; border-bottom:1px solid var(--border-light); padding-bottom:12px;">Candidate Personal Information</h3>
                        <div class="form-group">
                            <label class="form-label">Full Legal Name *</label>
                            <input type="text" class="form-input" required id="apply-name" placeholder="John Doe">
                        </div>
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
                            <div class="form-group">
                                <label class="form-label">Email ID *</label>
                                <input type="email" class="form-input" required id="apply-email" placeholder="john@example.com">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Mobile Number *</label>
                                <input type="tel" class="form-input" required id="apply-phone" placeholder="+91 99999 99999">
                            </div>
                        </div>

                        <h3 class="program-title" style="margin-top:30px; margin-bottom:24px; border-bottom:1px solid var(--border-light); padding-bottom:12px;">Academic Course Selection</h3>
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
                            <div class="form-group">
                                <label class="form-label">Select School Division *</label>
                                <select class="form-select" id="apply-school-select" required>
                                    <option value="" disabled selected>Select School</option>
                                    ${db.schools.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Select Course Program *</label>
                                <select class="form-select" id="apply-program-select" required>
                                    <option value="" disabled selected>Select Course</option>
                                    <!-- Loaded dynamically on school selection -->
                                </select>
                            </div>
                        </div>

                        <h3 class="program-title" style="margin-top:30px; margin-bottom:24px; border-bottom:1px solid var(--border-light); padding-bottom:12px;">Prior Academic Qualification Scores</h3>
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
                            <div class="form-group">
                                <label class="form-label">Grade 10 Score (%) *</label>
                                <input type="number" step="0.01" min="0" max="100" class="form-input" required id="apply-grade10" placeholder="e.g. 91.5">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Grade 12 Score (%) *</label>
                                <input type="number" step="0.01" min="0" max="100" class="form-input" required id="apply-grade12" placeholder="e.g. 88.4">
                            </div>
                        </div>
                        <div class="form-group" style="margin-top:10px;">
                            <label class="form-checkbox-label">
                                <input type="checkbox" required class="form-checkbox">
                                <span style="font-size:0.85rem; color:var(--text-light);">I hereby declare that all academic entries provided above match my physical certification scores.</span>
                            </label>
                        </div>
                        <button type="submit" class="btn btn-primary w-full text-center" style="margin-top:20px; padding:16px;">Submit Application Portal</button>
                    </form>
                </div>
            </div>
        `;

        // Interactive cascading dropdowns logic (School -> Course)
        const schoolDropdown = document.getElementById('apply-school-select');
        const courseDropdown = document.getElementById('apply-program-select');

        const populatePrograms = (schoolId, preSelectedVal = '') => {
            const progs = db.programs.filter(p => p.school === schoolId);
            let optionsHtml = `<option value="" disabled ${!preSelectedVal ? 'selected' : ''}>Select Course</option>`;
            progs.forEach(p => {
                optionsHtml += `<option value="${p.code}" ${p.code === preSelectedVal ? 'selected' : ''}>${p.name}</option>`;
            });
            courseDropdown.innerHTML = optionsHtml;
        };

        schoolDropdown.addEventListener('change', function() {
            populatePrograms(this.value);
        });

        // Handle pre-selection of program if passed in hash query
        if (targetProgram) {
            const matchingProg = db.programs.find(p => p.code === targetProgram);
            if (matchingProg) {
                schoolDropdown.value = matchingProg.school;
                populatePrograms(matchingProg.school, targetProgram);
            }
        }

        // Form submit handler saving to mock admissions list
        document.getElementById('online-intake-apply-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('apply-name').value;
            const email = document.getElementById('apply-email').value;
            const phone = document.getElementById('apply-phone').value;
            const school = document.getElementById('apply-school-select').value;
            const program = document.getElementById('apply-program-select').value;
            const score10 = document.getElementById('apply-grade10').value;
            const score12 = document.getElementById('apply-grade12').value;

            // Save application in mock DB
            const applications = JSON.parse(localStorage.getItem('portal_applications') || '[]');
            applications.push({
                id: 'APP-' + Math.floor(100000 + Math.random() * 900000),
                name, email, phone, school, program, score10, score12,
                status: 'Under Review',
                date: new Date().toLocaleDateString()
            });
            localStorage.setItem('portal_applications', JSON.stringify(applications));

            alert(`Congratulations, ${name}! Your application has been successfully submitted and saved under review. You can track this in the student portal dashboard.`);
            Router.navigate('/portal');
        });
    });

    // 13. Events Listing View with Countdown Timer (and dynamic timers update)
    Router.addRoute('/events', (params) => {
        const db = window.UniversityDB;
        const app = document.getElementById('app-content');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">DIVERSE CLUBS</span>
                    <h1 class="section-title">Events Calendar & Registrations</h1>
                    <p class="section-desc">Participate in tech hackathons, sports tourneys, guest lectures, and cultural celebrations hosted inside Alliance.</p>
                </div>

                <!-- Event category buttons -->
                <div style="display:flex; justify-content:center; gap:10px; margin-bottom: 40px; overflow-x:auto;">
                    <button class="btn btn-primary btn-sm event-filter-btn active" data-category="all">All Events</button>
                    <button class="btn btn-outline btn-sm event-filter-btn" data-category="cultural">Cultural Fests</button>
                    <button class="btn btn-outline btn-sm event-filter-btn" data-category="technical">Technical</button>
                    <button class="btn btn-outline btn-sm event-filter-btn" data-category="sports">Sports</button>
                    <button class="btn btn-outline btn-sm event-filter-btn" data-category="seminars">Seminars & Conclaves</button>
                </div>

                <!-- Vertical Cards List -->
                <div class="events-list-wrapper" id="events-render-target">
                    <!-- Loaded dynamically -->
                </div>
            </div>

            <!-- Event Register Modal Overlay -->
            <div class="modal-overlay" id="event-reg-modal">
                <div class="modal-container" style="max-width: 500px;">
                    <div class="modal-header">
                        <h3 class="modal-title" id="event-reg-modal-title">Register for Event</h3>
                        <button class="modal-close" id="event-reg-close">&times;</button>
                    </div>
                    <form class="modal-body" id="event-reg-form">
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-input" required id="event-reg-name" placeholder="John Doe">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email Address</label>
                            <input type="email" class="form-input" required id="event-reg-email" placeholder="john@example.com">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Contact Number</label>
                            <input type="tel" class="form-input" required id="event-reg-phone" placeholder="+91 99999 99999">
                        </div>
                        <input type="hidden" id="event-reg-target-id" value="">
                        <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:20px;">
                            <button type="button" class="btn btn-outline" id="event-reg-cancel">Cancel</button>
                            <button type="submit" class="btn btn-primary">Confirm Booking</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        // Dynamic countdown formatter
        const formatTimeRemaining = (targetDateStr) => {
            const diff = new Date(targetDateStr) - new Date();
            if (diff <= 0) return "Event Commenced";

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const mins = Math.floor((diff / (1000 * 60)) % 60);
            
            return `${days}d ${hours}h ${mins}m`;
        };

        // Render function for Events list
        const renderEvents = () => {
            const category = document.querySelector('.event-filter-btn.active').getAttribute('data-category');
            const filtered = db.events.filter(ev => category === 'all' || ev.category === category);
            const target = document.getElementById('events-render-target');

            if (filtered.length === 0) {
                target.innerHTML = `
                    <div class="card text-center" style="padding: 50px;">
                        <h4 style="color:var(--text-light); margin-bottom:12px;">No scheduled events found in this category</h4>
                        <p style="font-size:0.9rem;">Check back later or browse other categories.</p>
                    </div>
                `;
                return;
            }

            target.innerHTML = filtered.map(ev => `
                <div class="event-horizontal-card">
                    <div class="event-banner-wrapper">
                        <img src="${ev.banner}" alt="${ev.title}">
                    </div>
                    <div class="event-main-details">
                        <span class="event-date-row">${ev.dateText}</span>
                        <h3 class="event-card-title">${ev.title}</h3>
                        <p class="event-card-desc">${ev.description}</p>
                        <div class="event-venue-row">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                            <span>Venue: ${ev.venue}</span>
                        </div>
                    </div>
                    <div class="event-action-panel">
                        <div class="countdown-box">
                            <span class="countdown-label">Time Remaining</span>
                            <div class="countdown-timer-text live-countdown" data-date="${ev.date}">
                                ${formatTimeRemaining(ev.date)}
                            </div>
                        </div>
                        <button class="btn btn-primary btn-sm register-event-trigger-btn w-full" data-id="${ev.id}" data-title="${ev.title}">Register Now</button>
                    </div>
                </div>
            `).join('');

            // Register modal triggers
            document.querySelectorAll('.register-event-trigger-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    const title = this.getAttribute('data-title');
                    document.getElementById('event-reg-target-id').value = id;
                    document.getElementById('event-reg-modal-title').innerText = `Register: ${title}`;
                    document.getElementById('event-reg-modal').classList.add('open');
                });
            });
        };

        // Modal triggers binding
        const regModal = document.getElementById('event-reg-modal');
        const closeRegModal = () => regModal.classList.remove('open');
        document.getElementById('event-reg-close').addEventListener('click', closeRegModal);
        document.getElementById('event-reg-cancel').addEventListener('click', closeRegModal);

        document.getElementById('event-reg-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const eventId = document.getElementById('event-reg-target-id').value;
            const name = document.getElementById('event-reg-name').value;
            
            // Increment registration count in dynamic db simulation
            const event = db.events.find(ev => ev.id === eventId);
            if (event) {
                event.registeredCount += 1;
            }

            alert(`Awesome, ${name}! Your seat registration booking for the event has been logged! Your digital entry pass is sent to your email.`);
            closeRegModal();
            this.reset();
            renderEvents(); // refresh counts
        });

        // Filter tab selection binders
        document.querySelectorAll('.event-filter-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.event-filter-btn').forEach(b => b.classList.remove('active', 'btn-primary'));
                document.querySelectorAll('.event-filter-btn').forEach(b => b.classList.add('btn-outline'));

                this.classList.add('active', 'btn-primary');
                this.classList.remove('btn-outline');
                renderEvents();
            });
        });

        // Active countdown loop updater (refreshes live-countdown elements every 30 seconds)
        const timerInterval = setInterval(() => {
            const countNodes = document.querySelectorAll('.live-countdown');
            if (countNodes.length === 0) {
                clearInterval(timerInterval); // cleanup if transitioned away
                return;
            }
            countNodes.forEach(node => {
                const target = node.getAttribute('data-date');
                node.innerText = formatTimeRemaining(target);
            });
        }, 15000);

        // Initial render execution
        renderEvents();
    });

})();
