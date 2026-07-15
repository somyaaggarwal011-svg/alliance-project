/* ==========================================================================
   Alliance University Portal - Interactive Portals Controller (portal.js)
   Handles: Student & Admin login states, GPA simulator, Admissions tracking,
             and dynamic event creation.
   ========================================================================== */

(function() {
    // Current session helper
    const getSession = () => JSON.parse(localStorage.getItem('portal_session') || 'null');
    const setSession = (session) => localStorage.setItem('portal_session', JSON.stringify(session));
    const clearSession = () => localStorage.removeItem('portal_session');

    // Register '/portal' route in Router
    Router.addRoute('/portal', (params) => {
        const session = getSession();
        
        if (!session) {
            renderLoginView();
        } else if (session.role === 'student') {
            renderStudentDashboard(session);
        } else if (session.role === 'admin') {
            renderAdminDashboard(session);
        }
    });

    // --- 1. Login Interface Renderer ---
    const renderLoginView = () => {
        const app = document.getElementById('app-content');
        app.innerHTML = `
            <div class="container py-section">
                <div class="portal-login-card">
                    <div class="portal-login-header">
                        <svg class="logo-icon" style="margin: 0 auto 12px; width:45px; height:45px; color:var(--accent-color);" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="25" cy="25" r="23" stroke="currentColor" stroke-width="4"/>
                            <path d="M25 7L13 22H37L25 7Z" fill="currentColor"/>
                            <rect x="19" y="22" width="12" height="18" fill="currentColor"/>
                            <path d="M25 15L21 22H29L25 15Z" fill="#FFF"/>
                        </svg>
                        <h2 class="portal-login-title">Alliance Portal</h2>
                        <p class="portal-login-subtitle">Sign in to access your administrative desk or student profiles.</p>
                    </div>

                    <form id="portal-login-form">
                        <div class="form-group">
                            <label class="form-label" for="login-username">Portal ID / Username</label>
                            <input type="text" class="form-input" id="login-username" placeholder="e.g. student123" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 24px;">
                            <label class="form-label" for="login-password">Password</label>
                            <input type="password" class="form-input" id="login-password" placeholder="••••••••" required>
                        </div>
                        <button type="submit" class="btn btn-primary w-full text-center" style="padding:14px; margin-bottom:20px;">Sign In to Portal</button>
                    </form>

                    <!-- Pre-fill help widgets -->
                    <div style="border-top:1px solid var(--border-color); padding-top:20px; text-align:center;">
                        <span style="font-size:0.75rem; font-weight:700; color:var(--text-light); text-transform:uppercase; display:block; margin-bottom:12px;">Testing Credentials</span>
                        <div style="display:flex; justify-content:center; gap:10px;">
                            <button class="btn btn-outline btn-sm quick-cred-btn" data-user="student123" data-role="student">Fill Student</button>
                            <button class="btn btn-outline btn-sm quick-cred-btn" data-user="admin123" data-role="admin">Fill Admin</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Register credentials quick fill button
        document.querySelectorAll('.quick-cred-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const user = this.getAttribute('data-user');
                document.getElementById('login-username').value = user;
                document.getElementById('login-password').value = 'password';
            });
        });

        // Register login form handler
        document.getElementById('portal-login-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const user = document.getElementById('login-username').value.trim();
            const pass = document.getElementById('login-password').value.trim();

            if (user === 'student123' && pass === 'password') {
                setSession({ username: 'student123', name: 'Rahul Deshmukh', role: 'student', details: 'B.Tech CSE, Sem III' });
                Router.navigate('/portal');
            } else if (user === 'admin123' && pass === 'password') {
                setSession({ username: 'admin123', name: 'Director of Admissions', role: 'admin', details: 'ASoB Administrative Council' });
                Router.navigate('/portal');
            } else {
                alert("Incorrect username or password. (Hint: Use the quick fill testing buttons below!)");
            }
        });
    };

    // --- 2. Student Dashboard Renderer ---
    const renderStudentDashboard = (session) => {
        const app = document.getElementById('app-content');
        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">WELCOME BACK</span>
                    <h1 class="section-title">Student Dashboard</h1>
                </div>

                <div class="dashboard-layout">
                    <!-- Sidebar menu -->
                    <aside class="dashboard-sidebar">
                        <div class="dashboard-user-card">
                            <div class="user-avatar-circle">RD</div>
                            <div class="user-meta-info">
                                <span class="user-name-title">${session.name}</span>
                                <span class="user-role-tag">${session.details}</span>
                            </div>
                        </div>
                        <nav class="dashboard-nav-menu">
                            <div class="dashboard-nav-item active" data-target="desk">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                                <span>Academic Desk</span>
                            </div>
                            <div class="dashboard-nav-item" data-target="grades-calc">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                                <span>GPA Simulator</span>
                            </div>
                            <div class="dashboard-nav-item logout" id="portal-logout-btn">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
                                <span>Logout</span>
                            </div>
                        </nav>
                    </aside>

                    <!-- Main dashboard views -->
                    <main class="dashboard-content-area">
                        <!-- Pane 1: Academic Desk -->
                        <div class="dashboard-pane" id="pane-desk">
                            <div class="dashboard-welcome-banner" style="margin-bottom: 24px;">
                                <h2 class="welcome-title-msg">Welcome, ${session.name}!</h2>
                                <p class="welcome-sub-msg">You have no pending fee dues. Keep completing modules to maintain your scholarship tier.</p>
                            </div>

                            <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap: 24px;">
                                <!-- Left: Attendance & Syllabus tracker -->
                                <div class="card" style="padding: 24px;">
                                    <h3 class="program-title" style="margin-bottom:20px; font-size:1.1rem;">Active Attendance Registry</h3>
                                    <div style="display:flex; flex-direction:column; gap:16px;">
                                        <div>
                                            <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:600; margin-bottom:4px;">
                                                <span>Data Structures & Algorithms (CSE301)</span>
                                                <span style="color:var(--success);">88.4% (Present)</span>
                                            </div>
                                            <div style="width:100%; height:8px; background:var(--border-color); border-radius:4px; overflow:hidden;">
                                                <div style="width:88.4%; height:100%; background:var(--success);"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:600; margin-bottom:4px;">
                                                <span>Discrete Mathematics (MAT303)</span>
                                                <span style="color:var(--warning);">76.0% (Warning)</span>
                                            </div>
                                            <div style="width:100%; height:8px; background:var(--border-color); border-radius:4px; overflow:hidden;">
                                                <div style="width:76%; height:100%; background:var(--warning);"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:600; margin-bottom:4px;">
                                                <span>Computer Architecture (CSE302)</span>
                                                <span style="color:var(--success);">91.2% (Excellent)</span>
                                            </div>
                                            <div style="width:100%; height:8px; background:var(--border-color); border-radius:4px; overflow:hidden;">
                                                <div style="width:91.2%; height:100%; background:var(--success);"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Right: Library Checklist -->
                                <div class="card" style="padding: 24px;">
                                    <h3 class="program-title" style="margin-bottom:20px; font-size:1.1rem;">Library Book Registry</h3>
                                    <ul style="display:flex; flex-direction:column; gap:12px;" class="library-checklist-container">
                                        <li style="display:flex; justify-content:space-between; font-size:0.85rem; border-bottom:1px solid var(--border-light); padding-bottom:8px;">
                                            <span>Introduction to Algorithms (Cormen)</span>
                                            <span style="font-weight:700; color:var(--text-light);">Due: July 28</span>
                                        </li>
                                        <li style="display:flex; justify-content:space-between; font-size:0.85rem; border-bottom:1px solid var(--border-light); padding-bottom:8px;">
                                            <span>Computer Architecture (Patterson)</span>
                                            <span style="font-weight:700; color:var(--danger);">Due: Overdue (July 12)</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <!-- Pane 2: GPA Simulator -->
                        <div class="dashboard-pane" id="pane-grades-calc" style="display:none;">
                            <div class="card" style="padding: 30px;">
                                <h3 class="program-title" style="margin-bottom:12px;">SGPA Calculator & Simulator</h3>
                                <p style="font-size:0.85rem; color:var(--text-light); margin-bottom:24px;">Adjust slide bars to simulate semester marks performance. See computed GPA dynamically update instantly.</p>
                                
                                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:30px;">
                                    <div style="display:flex; flex-direction:column; gap:20px;">
                                        <div>
                                            <div style="display:flex; justify-content:space-between; font-size:0.9rem; font-weight:600; margin-bottom:6px;">
                                                <span>Data Structures (CSE301) [4 Credits]</span>
                                                <span id="grade-val-cse">85%</span>
                                            </div>
                                            <input type="range" class="form-input grade-slider" id="slider-cse" min="30" max="100" value="85" style="padding:0; height:6px;">
                                        </div>
                                        <div>
                                            <div style="display:flex; justify-content:space-between; font-size:0.9rem; font-weight:600; margin-bottom:6px;">
                                                <span>Discrete Math (MAT303) [4 Credits]</span>
                                                <span id="grade-val-mat">75%</span>
                                            </div>
                                            <input type="range" class="form-input grade-slider" id="slider-mat" min="30" max="100" value="75" style="padding:0; height:6px;">
                                        </div>
                                        <div>
                                            <div style="display:flex; justify-content:space-between; font-size:0.9rem; font-weight:600; margin-bottom:6px;">
                                                <span>Computer Org (CSE302) [3 Credits]</span>
                                                <span id="grade-val-co">78%</span>
                                            </div>
                                            <input type="range" class="form-input grade-slider" id="slider-co" min="30" max="100" value="78" style="padding:0; height:6px;">
                                        </div>
                                    </div>
                                    <div style="background:var(--primary-color); color:white; border-radius:12px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:30px;">
                                        <span style="font-size:0.8rem; text-transform:uppercase; letter-spacing:1.5px; color:var(--accent-light);">Simulated Sem Grade</span>
                                        <div style="font-family:var(--font-heading); font-size:3.5rem; font-weight:800; color:var(--accent-color); line-height:1;" id="simulated-gpa-display">0.00</div>
                                        <span style="font-size:0.85rem; color:rgba(255,255,255,0.7); margin-top:10px;" id="simulated-grade-comment">First Class Distinction</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        `;

        // Bind logout button action
        document.getElementById('portal-logout-btn').addEventListener('click', () => {
            clearSession();
            Router.navigate('/portal');
        });

        // Dashboard pane tab switcher
        document.querySelectorAll('.dashboard-nav-item').forEach(item => {
            item.addEventListener('click', function() {
                if (this.id === 'portal-logout-btn') return;
                
                document.querySelectorAll('.dashboard-nav-item').forEach(i => i.classList.remove('active'));
                document.querySelectorAll('.dashboard-pane').forEach(p => p.style.display = 'none');

                this.classList.add('active');
                const target = this.getAttribute('data-target');
                document.getElementById(`pane-${target}`).style.display = 'block';
            });
        });

        // Interactive GPA Simulator Calculation logic
        const calculateGpaPoints = (percentage) => {
            if (percentage >= 90) return 10.0;
            if (percentage >= 80) return 9.0;
            if (percentage >= 70) return 8.0;
            if (percentage >= 60) return 7.0;
            if (percentage >= 50) return 6.0;
            if (percentage >= 40) return 5.0;
            return 0.0; // Fail
        };

        const updateGpaSimulation = () => {
            const valCse = parseInt(document.getElementById('slider-cse').value);
            const valMat = parseInt(document.getElementById('slider-mat').value);
            const valCo = parseInt(document.getElementById('slider-co').value);

            document.getElementById('grade-val-cse').innerText = `${valCse}%`;
            document.getElementById('grade-val-mat').innerText = `${valMat}%`;
            document.getElementById('grade-val-co').innerText = `${valCo}%`;

            const pointsCse = calculateGpaPoints(valCse);
            const pointsMat = calculateGpaPoints(valMat);
            const pointsCo = calculateGpaPoints(valCo);

            const totalWeightedPoints = (pointsCse * 4) + (pointsMat * 4) + (pointsCo * 3);
            const totalCredits = 11;
            const gpa = totalWeightedPoints / totalCredits;

            document.getElementById('simulated-gpa-display').innerText = gpa.toFixed(2);

            let comment = "Class Distinction";
            if (gpa >= 9.0) comment = "Exemplary Academic honors";
            else if (gpa >= 8.0) comment = "First Class Distinction";
            else if (gpa >= 6.5) comment = "First Class Division";
            else if (gpa >= 5.0) comment = "Pass Division";
            else comment = "Academic Warning (Fail)";

            document.getElementById('simulated-grade-comment').innerText = comment;
        };

        document.querySelectorAll('.grade-slider').forEach(slider => {
            slider.addEventListener('input', updateGpaSimulation);
        });

        // Calculate initial GPA simulation values
        updateGpaSimulation();
    };

    // --- 3. Faculty / Admin Dashboard Renderer ---
    const renderAdminDashboard = (session) => {
        const app = document.getElementById('app-content');
        
        // Read active inquires & applications from mock DB localstorage
        const inquiries = JSON.parse(localStorage.getItem('portal_inquiries') || '[]');
        const applications = JSON.parse(localStorage.getItem('portal_applications') || '[]');

        app.innerHTML = `
            <div class="container py-section">
                <div class="section-header">
                    <span class="section-subtitle">ADMINISTRATIVE COUNSELS</span>
                    <h1 class="section-title">Admissions & Events Management</h1>
                </div>

                <div class="dashboard-layout">
                    <!-- Sidebar menu -->
                    <aside class="dashboard-sidebar">
                        <div class="dashboard-user-card">
                            <div class="user-avatar-circle">AD</div>
                            <div class="user-meta-info">
                                <span class="user-name-title">${session.name}</span>
                                <span class="user-role-tag">${session.details}</span>
                            </div>
                        </div>
                        <nav class="dashboard-nav-menu">
                            <div class="dashboard-nav-item active" data-target="admin-intake">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                                <span>Applications (${applications.length})</span>
                            </div>
                            <div class="dashboard-nav-item" data-target="admin-inquiries">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                                <span>Inquiries (${inquiries.length})</span>
                            </div>
                            <div class="dashboard-nav-item" data-target="admin-create-event">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                <span>Add Campus Event</span>
                            </div>
                            <div class="dashboard-nav-item logout" id="portal-logout-btn">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
                                <span>Logout</span>
                            </div>
                        </nav>
                    </aside>

                    <!-- Main dashboard views -->
                    <main class="dashboard-content-area">
                        <!-- Pane 1: Applications Listing Desk -->
                        <div class="dashboard-pane" id="pane-admin-intake">
                            <h3 class="program-title" style="margin-bottom:20px; font-size:1.3rem;">Admissions Intake Registry</h3>
                            
                            <div class="table-responsive">
                                <table class="custom-table" style="box-shadow:none; border:none; font-size:0.85rem;" id="applications-table-node">
                                    <thead>
                                        <tr>
                                            <th>Application ID</th>
                                            <th>Candidate Name</th>
                                            <th>Program</th>
                                            <th>Prior Score (12th)</th>
                                            <th>Intake Status</th>
                                            <th>Action Desk</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${applications.length === 0 ? `
                                            <tr>
                                                <td colspan="6" class="text-center" style="padding:40px; color:var(--text-light);">No student applications submitted yet.</td>
                                            </tr>
                                        ` : applications.map((app, idx) => `
                                            <tr>
                                                <td><code>${app.id}</code></td>
                                                <td><strong>${app.name}</strong><br><span style="font-size:0.75rem; color:var(--text-light);">${app.email}</span></td>
                                                <td><span class="badge badge-accent">${app.program}</span></td>
                                                <td><strong>${app.score12}%</strong></td>
                                                <td><span class="badge ${app.status === 'Under Review' ? 'badge-warning' : (app.status === 'Approved' ? 'badge-success' : 'badge-danger')}">${app.status}</span></td>
                                                <td>
                                                    ${app.status === 'Under Review' ? `
                                                        <button class="btn btn-primary btn-sm approve-app-btn" data-index="${idx}" style="padding:4px 8px; font-size:0.7rem;">Approve</button>
                                                    ` : `<span style="font-size:0.75rem; font-weight:700; color:var(--text-light);">No Action</span>`}
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <!-- Pane 2: Inquiries Desk -->
                        <div class="dashboard-pane" id="pane-admin-inquiries" style="display:none;">
                            <h3 class="program-title" style="margin-bottom:20px; font-size:1.3rem;">Inquiry Inbox Desk</h3>
                            
                            <div class="table-responsive">
                                <table class="custom-table" style="box-shadow:none; border:none; font-size:0.85rem;" id="inquiries-table-node">
                                    <thead>
                                        <tr>
                                            <th>Inquiry Date</th>
                                            <th>Candidate Contact</th>
                                            <th>Program Option</th>
                                            <th>Message Details</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${inquiries.length === 0 ? `
                                            <tr>
                                                <td colspan="5" class="text-center" style="padding:40px; color:var(--text-light);">No message inquiries received yet.</td>
                                            </tr>
                                        ` : inquiries.map((inq, idx) => `
                                            <tr>
                                                <td>${inq.date.split(',')[0]}</td>
                                                <td><strong>${inq.name}</strong><br><span style="font-size:0.75rem; color:var(--text-light);">${inq.phone}</span></td>
                                                <td><span class="badge badge-primary">${inq.program}</span></td>
                                                <td style="max-width:280px; white-space:normal; line-height:1.4;">${inq.msg || 'N/A'}</td>
                                                <td><span class="badge badge-success" style="cursor:pointer;" onclick="alert('Inquiry status updated to resolved.');">Resolve Inquiry</span></td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <!-- Pane 3: Add Event form -->
                        <div class="dashboard-pane" id="pane-admin-create-event" style="display:none;">
                            <div class="card" style="padding: 30px;">
                                <h3 class="program-title" style="margin-bottom:20px; font-size:1.3rem;">Schedule & Push Campus Event</h3>
                                
                                <form id="admin-add-event-form">
                                    <div class="form-group">
                                        <label class="form-label">Event Name *</label>
                                        <input type="text" class="form-input" id="event-name" placeholder="e.g. Robotics Symposium 2026" required>
                                    </div>
                                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
                                        <div class="form-group">
                                            <label class="form-label">Event Category *</label>
                                            <select class="form-select" id="event-category" required>
                                                <option value="cultural">Cultural</option>
                                                <option value="technical">Technical</option>
                                                <option value="sports">Sports</option>
                                                <option value="seminars">Seminars & Workshops</option>
                                            </select>
                                        </div>
                                        <div class="form-group">
                                            <label class="form-label">Event Commencement Date *</label>
                                            <input type="datetime-local" class="form-input" id="event-date" required>
                                        </div>
                                    </div>
                                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
                                        <div class="form-group">
                                            <label class="form-label">Venue *</label>
                                            <input type="text" class="form-input" id="event-venue" placeholder="e.g. Seminar Hall III, CSE Block" required>
                                        </div>
                                        <div class="form-group">
                                            <label class="form-label">Illustration Banner Image (URL)</label>
                                            <input type="url" class="form-input" id="event-banner" placeholder="https://images.unsplash.com/...">
                                        </div>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Event Description Narrative *</label>
                                        <textarea class="form-textarea" id="event-desc" required placeholder="Outline key topics, eligibility registration details..."></textarea>
                                    </div>
                                    <button type="submit" class="btn btn-primary" style="margin-top:10px;">Push Live to Portal Calendar</button>
                                </form>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        `;

        // Bind logout button action
        document.getElementById('portal-logout-btn').addEventListener('click', () => {
            clearSession();
            Router.navigate('/portal');
        });

        // Dashboard pane tab switcher
        document.querySelectorAll('.dashboard-nav-item').forEach(item => {
            item.addEventListener('click', function() {
                if (this.id === 'portal-logout-btn') return;
                
                document.querySelectorAll('.dashboard-nav-item').forEach(i => i.classList.remove('active'));
                document.querySelectorAll('.dashboard-pane').forEach(p => p.style.display = 'none');

                this.classList.add('active');
                const target = this.getAttribute('data-target');
                document.getElementById(`pane-${target}`).style.display = 'block';
            });
        });

        // Approve Student application action trigger
        document.querySelectorAll('.approve-app-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                const apps = JSON.parse(localStorage.getItem('portal_applications') || '[]');
                if (apps[index]) {
                    apps[index].status = 'Approved';
                    localStorage.setItem('portal_applications', JSON.stringify(apps));
                    alert("Application approved successfully!");
                    renderAdminDashboard(session); // reload view
                }
            });
        });

        // Add campus event live push handler
        document.getElementById('admin-add-event-form').addEventListener('submit', function(e) {
            e.preventDefault();

            const title = document.getElementById('event-name').value;
            const category = document.getElementById('event-category').value;
            const date = document.getElementById('event-date').value;
            const venue = document.getElementById('event-venue').value;
            const banner = document.getElementById('event-banner').value || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';
            const description = document.getElementById('event-desc').value;

            // Form date strings format
            const parsedDate = new Date(date);
            const dateText = parsedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

            // Push into static DB events list
            window.UniversityDB.events.unshift({
                id: 'ev-' + Math.floor(100 + Math.random() * 900),
                title, category, date, dateText, venue, description, banner,
                registeredCount: 0,
                registrationOpen: true
            });

            alert(`Event "${title}" has been added live! You can verify this inside the primary Events Navigation section.`);
            this.reset();
            
            // Redirect to verify
            Router.navigate('/events');
        });
    };
})();
