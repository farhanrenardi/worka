/**
 * Tech Stack & Setup Page: Tools, REST API endpoints, and local setup commands.
 */
function renderTechStackPage() {
    return `
        <div class="animate-in">
            <h1>Tech Stack &amp; Setup</h1>
            <p class="page-lead">
                Worka runs locally on Python, Docker, and the Google AI Studio free tier with $0 infrastructure cost.
            </p>

            <h2>Stack Overview</h2>
            <div class="doc-table-wrapper">
                <table class="doc-table">
                    <thead>
                        <tr>
                            <th>Layer</th>
                            <th>Technology</th>
                            <th>Role in Worka</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Scraping</strong></td>
                            <td>Playwright (Python) + BeautifulSoup 4</td>
                            <td>Fetches job pages, keeps persistent Chrome sessions, and runs CSS parsers.</td>
                        </tr>
                        <tr>
                            <td><strong>Raw Storage</strong></td>
                            <td>Local JSON files</td>
                            <td>Append-only batches partitioned by source and date with SHA256 deduplication.</td>
                        </tr>
                        <tr>
                            <td><strong>Data Modeling</strong></td>
                            <td>dbt Core (1.7+)</td>
                            <td>Deduplicates staging views and builds the 4 star-schema tables.</td>
                        </tr>
                        <tr>
                            <td><strong>Database &amp; Vectors</strong></td>
                            <td>PostgreSQL 16 + pgvector</td>
                            <td>Stores dimensional tables and 768-dimensional job embeddings in Docker.</td>
                        </tr>
                        <tr>
                            <td><strong>AI Models</strong></td>
                            <td>Gemini Flash &amp; Gemini Embedding 1</td>
                            <td>Classifies roles and employers, extracts drifted HTML, and generates text vectors (free tier: 15 RPM Flash / 1,500 RPM Embedding).</td>
                        </tr>
                        <tr>
                            <td><strong>Backend API</strong></td>
                            <td>Python 3.9+ / FastAPI</td>
                            <td>Serves filtered job queries, skill demand counts, CV uploads, and pipeline triggers.</td>
                        </tr>
                        <tr>
                            <td><strong>Docs &amp; Demo UI</strong></td>
                            <td>Vanilla JS + CSS</td>
                            <td>Static single-page site hosted on GitHub Pages with no build step.</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2>REST API Endpoints</h2>
            <div class="doc-table-wrapper">
                <table class="doc-table">
                    <thead>
                        <tr>
                            <th>Method</th>
                            <th>Endpoint</th>
                            <th>Parameters / Body</th>
                            <th>Purpose</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>GET</code></td>
                            <td><code>/api/v2/jobs</code></td>
                            <td><code>skill</code>, <code>location</code>, <code>limit</code>, <code>offset</code></td>
                            <td>Paginated job listings from the star schema with skill and location filters.</td>
                        </tr>
                        <tr>
                            <td><code>GET</code></td>
                            <td><code>/api/v2/analytics/skills</code></td>
                            <td>None</td>
                            <td>Top technical skills ranked by job count and salary estimates.</td>
                        </tr>
                        <tr>
                            <td><code>POST</code></td>
                            <td><code>/api/v2/match-cv</code></td>
                            <td>PDF or DOCX file upload</td>
                            <td>Parses resume skills, embeds profile text, and returns ranked job matches with missing skills.</td>
                        </tr>
                        <tr>
                            <td><code>POST</code></td>
                            <td><code>/api/v2/pipeline/trigger</code></td>
                            <td><code>{"keywords": [...], "max_pages": 1}</code></td>
                            <td>Runs the 5-stage pipeline asynchronously and returns ingestion counts.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>
                Legacy v1 endpoints (<code>GET /api/jobs</code>, <code>GET /api/dashboard</code>, and <code>GET /api/export/csv</code>) remain available for backward compatibility.
            </p>

            <h2>Run Locally</h2>
            <p><strong>Prerequisites:</strong> Python 3.9+, Docker &amp; Docker Compose, Google Chrome, and a free Google AI Studio API key.</p>

            <h3>1. Clone and install dependencies</h3>
            <pre><code>git clone https://github.com/farhanrenardi/worka-jobmapper_and_scraper.git
cd worka-jobmapper_and_scraper

python3 -m venv venv
source venv/bin/activate

pip install -r backend/requirements.txt
playwright install</code></pre>

            <h3>2. Create <code>.env</code> in the project root</h3>
            <pre><code>GEMINI_API_KEY=your_gemini_api_key_here
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/jobmapper
RAW_DATA_DIR=./data/raw
DBT_PROJECT_DIR=./dbt_worka
HOST=0.0.0.0
PORT=8000</code></pre>

            <h3>3. Start PostgreSQL and FastAPI</h3>
            <pre><code>chmod +x start stop
./start</code></pre>

            <h3>4. Run a scrape and transformation batch</h3>
            <pre><code>python backend/pipeline_runner.py --keywords "data engineer" "data scientist" --pages 1</code></pre>

            <h3>5. Stop services</h3>
            <pre><code>./stop</code></pre>
        </div>
    `;
}
