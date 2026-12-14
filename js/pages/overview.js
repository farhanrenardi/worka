/**
 * Overview Page: Plain-language product summary, core capabilities, and manual vs. automated benchmark.
 */
function renderOverviewPage() {
    return `
        <div class="animate-in">
            <h1>Worka</h1>
            <p class="page-lead">
                Worka collects job listings from 5 Indonesian job portals (Glints, JobStreet, LinkedIn, Kalibrr, and Talentics),
                groups each role and employer type with AI, and scores how well each opening matches your CV.
            </p>

            <div class="card-grid stagger">
                <div class="stat-card animate-in">
                    <div class="stat-number">2,007</div>
                    <div class="stat-label">Indexed Listings</div>
                </div>
                <div class="stat-card animate-in">
                    <div class="stat-number">5 Portals</div>
                    <div class="stat-label">Collected in One Run</div>
                </div>
                <div class="stat-card animate-in">
                    <div class="stat-number">5 Tracks</div>
                    <div class="stat-label">Role Categories</div>
                </div>
                <div class="stat-card animate-in">
                    <div class="stat-number">&lt; 5 Min</div>
                    <div class="stat-label">Full Pipeline Run</div>
                </div>
            </div>

            <h2>Why Worka Exists</h2>
            <p>
                Searching multiple job boards by hand takes hours. Every site formats job titles differently, reposts old openings,
                and buries required tools inside long descriptions. Tracking ~200 listings in a spreadsheet means copying links one by one,
                checking whether each employer is a tech or non-tech company, and comparing skill requirements line by line against your resume.
            </p>
            <p>
                Worka runs that collection and sorting process in one command, removes duplicate postings across portals,
                and highlights both the jobs that match your background and the technical skills you are missing.
            </p>

            <h2>What It Does</h2>
            <div class="card-grid">
                <div class="doc-card">
                    <h3><i data-lucide="search" class="inline-icon"></i> Collects From 5 Portals</h3>
                    <p>Scrapes public listings from Glints, JobStreet, LinkedIn, Kalibrr, and Talentics. If a site changes its HTML layout and normal CSS selectors return zero results, Gemini AI extracts the job cards from raw HTML as a fallback.</p>
                </div>
                <div class="doc-card">
                    <h3><i data-lucide="database" class="inline-icon"></i> Removes Duplicates</h3>
                    <p>Saves a raw JSON backup of every batch and fingerprints each listing by URL, title, and company name so reposted openings are not counted twice.</p>
                </div>
                <div class="doc-card">
                    <h3><i data-lucide="tag" class="inline-icon"></i> Groups Roles &amp; Employers</h3>
                    <p>Classifies listings into Data Analyst, Data Scientist, Management Trainee, Consultant, or Other, and tags each employer as an IT Company or Non IT Company.</p>
                </div>
                <div class="doc-card">
                    <h3><i data-lucide="file-check" class="inline-icon"></i> Matches Your CV</h3>
                    <p>Compares an uploaded PDF or DOCX resume against indexed listings using 60% experience similarity and 40% exact skill overlap, returning matched and missing skills for every job.</p>
                </div>
            </div>

            <h2>Manual Job Tracking vs. Worka</h2>
            <p>
                Timed against ~200 job postings across 5 portals for Data Analyst, Data Scientist, Management Trainee, and Consultant roles:
            </p>

            <div class="comparison-grid">
                <div class="comparison-col">
                    <div class="comparison-title"><i data-lucide="user" class="inline-icon"></i> Manual Spreadsheet Tracking</div>

                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <div class="step-label">Log in and search keywords across 5 portals</div>
                            <div class="step-time">~25 min</div>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <div class="step-label">Open tabs and copy title, company, location, salary, and URL</div>
                            <div class="step-time">~55 min</div>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <div class="step-label">Read descriptions to group role tracks and IT vs. Non-IT employers</div>
                            <div class="step-time">~75 min</div>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <div class="step-label">Clean messy text and delete duplicate postings</div>
                            <div class="step-time">~25 min</div>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <div class="step-label">Compare CV skills against listings and build summary charts</div>
                            <div class="step-time">~75 min</div>
                        </div>
                    </div>

                    <div class="time-total">
                        <div class="time-total-number">~4.2 hours</div>
                        <div class="time-total-label">Manual Survey Time</div>
                    </div>
                </div>

                <div class="comparison-col highlight">
                    <div class="comparison-title"><i data-lucide="zap" class="inline-icon"></i> Worka Automated Run</div>

                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <div class="step-label">Run one CLI command or API trigger</div>
                            <div class="step-time">&lt; 2 sec (<code>pipeline_runner.py</code>)</div>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <div class="step-label">Scrape 5 portals concurrently with automatic HTML fallback</div>
                            <div class="step-time">~90 sec</div>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <div class="step-label">Save raw JSON backup, deduplicate, and build SQL tables</div>
                            <div class="step-time">~30 sec</div>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <div class="step-label">Classify role tracks and IT vs. Non-IT companies with Gemini</div>
                            <div class="step-time">~35 sec</div>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <div class="step-label">Score CV matches and render dashboard analytics</div>
                            <div class="step-time">~20 sec</div>
                        </div>
                    </div>

                    <div class="time-total">
                        <div class="time-total-number" style="color: var(--gold-light);">&lt; 5 minutes</div>
                        <div class="time-total-label">Total Pipeline Duration (~98% Time Saved)</div>
                    </div>
                </div>
            </div>

            <p>
                Browse <a href="#demo" data-page="demo">2,007 real scraped listings in the Interactive Demo</a>,
                or see <a href="#how-it-works" data-page="how-it-works">How It Works</a> for the scraper fallback logic, database schema, and CV scoring formula.
            </p>
        </div>
    `;
}
