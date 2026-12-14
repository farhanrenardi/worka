/**
 * How It Works Page: End-to-end walkthrough of scraping, dbt modeling, and AI classification/CV matching.
 */
function renderHowItWorksPage() {
    return `
        <div class="animate-in">
            <h1>How It Works</h1>
            <p class="page-lead">
                Worka processes job data in five stages: scrape job portals, save an append-only raw JSON backup,
                build clean PostgreSQL tables with dbt, generate AI classifications and vector embeddings, and serve results via FastAPI.
            </p>

            ${renderPipelineFlowSvg()}

            <h2>1. Scraping &amp; HTML Fallback</h2>
            <p>
                Each portal scraper starts with its fastest deterministic method (direct REST/GraphQL API or BeautifulSoup CSS selectors
                that run in under 20 ms per page). When a job site renames its frontend CSS classes and selectors return 0 records on valid HTML
                (DOM drift), <code>SelfHealingScraperAdapter</code> sends the HTML snippet to Gemini Flash (<code>3.7 &gt; 3.6 &gt; 3.5</code>)
                to extract structured job cards instead of failing the run.
            </p>

            ${renderSelfHealingDecisionSvg()}

            <div class="doc-table-wrapper">
                <table class="doc-table">
                    <thead>
                        <tr>
                            <th>Portal</th>
                            <th>Primary Method</th>
                            <th>Fallback Method</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Glints</strong></td>
                            <td>CSS selectors / GraphQL API</td>
                            <td>Gemini Flash HTML card extraction</td>
                        </tr>
                        <tr>
                            <td><strong>JobStreet</strong></td>
                            <td>Direct HTTP fetch</td>
                            <td>Playwright browser (images and fonts blocked)</td>
                        </tr>
                        <tr>
                            <td><strong>LinkedIn</strong></td>
                            <td>Visible Chrome session (CDP)</td>
                            <td>Persistent logged-in browser profile</td>
                        </tr>
                        <tr>
                            <td><strong>Kalibrr</strong></td>
                            <td>Public REST API</td>
                            <td>Playwright browser extraction</td>
                        </tr>
                        <tr>
                            <td><strong>Talentics</strong></td>
                            <td>Public REST API</td>
                            <td>Playwright browser extraction</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p>
                For browser-rendered targets, Playwright launches a persistent Chrome profile with 7 anti-bot patches
                (overriding <code>navigator.webdriver</code>, mocking <code>window.chrome</code>, normalizing Permissions API responses,
                faking browser plugins, setting <code>['en-US', 'en', 'id']</code> locales, spoofing Intel WebGL strings, and fixing a 1920x1080 screen).
                If LinkedIn or Cloudflare still presents a login wall or CAPTCHA, Worka opens a visible Chrome window and waits for manual completion before continuing.
            </p>

            <h2>2. Raw Backup &amp; Star Schema Database</h2>
            <p>
                Scraped batches are written first as append-only JSON files under <code>./data/raw/{source}/{YYYY-MM-DD}/{batch_id}.json</code>
                with a composite <code>SHA256(url|title|company)</code> content hash. Keeping raw files separate from SQL transformations
                prevents data loss if a downstream step fails and guarantees repeated runs stay idempotent.
            </p>
            <p>
                <code>dbt-core</code> then deduplicates staging records by <code>scraped_at</code> and builds a four-table Kimball star schema
                in PostgreSQL using MD5 surrogate keys:
            </p>

            ${renderStarSchemaErdSvg()}

            <div class="doc-table-wrapper">
                <table class="doc-table">
                    <thead>
                        <tr>
                            <th>Table</th>
                            <th>Grain</th>
                            <th>What It Stores</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>fact_job_postings</code></td>
                            <td>1 row per active listing</td>
                            <td>Job title, canonical URL, source portal, SHA256 content hash, raw skills, active flag, and foreign keys.</td>
                        </tr>
                        <tr>
                            <td><code>dim_companies</code></td>
                            <td>1 row per employer</td>
                            <td>Normalized employer name and IT vs. Non-IT classification.</td>
                        </tr>
                        <tr>
                            <td><code>dim_skills</code></td>
                            <td>1 row per technical skill</td>
                            <td>Tokenized skill taxonomy (SQL, Python, dbt, Spark, etc.) used for demand counts.</td>
                        </tr>
                        <tr>
                            <td><code>dim_locations</code></td>
                            <td>1 row per location</td>
                            <td>Normalized city or region tagged as Remote, Hybrid, or On-site.</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2>3. AI Classification &amp; CV Matching</h2>
            <p>
                Gemini Flash classifies every job into one of five role tracks and labels each employer as an
                <strong>IT Company</strong> (software/tech product firms) or <strong>Non IT Company</strong> (banks, FMCG, consulting, industrial).
                When free-tier rate limits (15 RPM) are reached, requests step down from Gemini Flash 3.7 to 3.6 to 3.5, and finally to local keyword regex rules if no API quota remains.
            </p>

            <div style="display:flex;gap:var(--space-sm);flex-wrap:wrap;margin:var(--space-md) 0 var(--space-lg)">
                <span class="badge badge-da">Data Analyst</span>
                <span class="badge badge-ds">Data Scientist</span>
                <span class="badge badge-mt">Management Trainee</span>
                <span class="badge badge-cons">Consultant</span>
                <span class="badge badge-other">Other</span>
            </div>

            <p>
                For resume matching, keyword overlap alone misses differently worded experience, while pure vector search can rank vague resumes
                above candidates who know the required tools. Worka scores uploaded PDF/DOCX resumes by combining both:
            </p>

            ${renderHybridMatcherSvg()}

            <div class="callout callout-gold">
                <div class="callout-title"><i data-lucide="calculator" class="callout-icon"></i> CV Match Formula</div>
                <pre style="margin: var(--space-sm) 0; background: var(--bg-base); padding: var(--space-md); border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 13px; color: var(--gold-light);">MatchScore = (0.60 * CosineSimilarity(V_cv, V_job)) + (0.40 * JaccardSimilarity(S_cv, S_job))</pre>
                <ul style="margin-top: var(--space-sm); font-size: 13px; color: var(--text-secondary);">
                    <li><strong>Cosine Similarity (60%):</strong> Compares 768-dimensional vectors from <code>Gemini Embedding 1</code> (<code>text-embedding-004</code>) to measure overall role and domain similarity.</li>
                    <li><strong>Jaccard Skill Overlap (40%):</strong> Computes <code>|S_cv &cap; S_job| / |S_cv &cup; S_job|</code> across extracted technical skills so required tools carry explicit weight.</li>
                    <li><strong>Skill Gap Diagnostics:</strong> Each ranked match returns a score plus <code>matched_skills</code> and <code>missing_skills</code> arrays.</li>
                </ul>
            </div>
        </div>
    `;
}
