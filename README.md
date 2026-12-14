# Worka

Worka collects job listings from 5 Indonesian job portals (Glints, JobStreet, LinkedIn, Kalibrr, and Talentics), categorizes roles and employer types with AI, and scores how well each opening matches your CV.

- **Live Documentation & Interactive Demo:** [https://farhanrenardi.github.io/-worka-jobmapper_and_scraper/](https://farhanrenardi.github.io/-worka-jobmapper_and_scraper/)
- **Main Codebase Repository:** [https://github.com/farhanrenardi/worka-jobmapper_and_scraper](https://github.com/farhanrenardi/worka-jobmapper_and_scraper)

---

## What It Does

- **Scrapes 5 Job Portals With HTML Fallback:** Uses fast REST/GraphQL calls and BeautifulSoup CSS selectors (< 20 ms/page) first. If a portal changes its frontend layout and selectors return 0 records, Gemini Flash (`3.7 > 3.6 > 3.5`) extracts job cards from raw HTML.
- **Deduplicates & Models Data in SQL:** Saves append-only raw JSON batches partitioned by portal and date with a `SHA256(url|title|company)` hash, then models them with `dbt-core` into a 4-table PostgreSQL star schema (`fact_job_postings`, `dim_companies`, `dim_skills`, `dim_locations`).
- **Classifies Roles & Employer Types:** Groups postings into `Data Analyst`, `Data Scientist`, `Management Trainee`, `Consultant`, or `Other`, and labels employers as `IT Company` or `Non IT Company` (with local regex fallback if API quota runs out).
- **Matches CVs & Lists Missing Skills:** Scores uploaded PDF/DOCX resumes using 60% vector cosine similarity (`Gemini Embedding 1`, 768 dimensions) + 40% Jaccard technical skill overlap, returning both matched and missing skills for each job.

---

## Pipeline Flow

```mermaid
flowchart LR
    A["1. Scrape 5 Portals<br/>(CSS / API + Gemini Fallback)"] --> B["2. Raw JSON Backup<br/>(SHA256 Deduplication)"]
    B --> C["3. dbt Star Schema<br/>(PostgreSQL 16 + pgvector)"]
    C --> D["4. AI Enrich<br/>(Role/Co. Tags + 768-dim Vectors)"]
    D --> E["5. FastAPI & Web UI<br/>(Job Search, Analytics, CV Match)"]
```

**Tech Stack:** Python 3.9+, Playwright, BeautifulSoup 4, dbt Core, PostgreSQL 16 + pgvector (Docker), Google Gemini Flash & Gemini Embedding 1 (free tier), FastAPI, and a static Vanilla JS/CSS documentation & demo site.

---

## Quickstart

**Prerequisites:** Python 3.9+, Docker & Docker Compose, Google Chrome, and a Google AI Studio API key.

```bash
# 1. Clone and install dependencies
git clone https://github.com/farhanrenardi/worka-jobmapper_and_scraper.git
cd worka-jobmapper_and_scraper
python3 -m venv venv && source venv/bin/activate
pip install -r backend/requirements.txt
playwright install
```

Create `.env` in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/jobmapper
RAW_DATA_DIR=./data/raw
DBT_PROJECT_DIR=./dbt_worka
HOST=0.0.0.0
PORT=8000
```

Start services and run a pipeline batch:

```bash
chmod +x start stop
./start
python backend/pipeline_runner.py --keywords "data engineer" "data scientist" --pages 1

# Stop services when done
./stop
```
