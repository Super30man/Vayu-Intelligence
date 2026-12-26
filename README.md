# Vayu Intelligence

**Audit-grade air quality analytics and forecasting for India.**

Instead of hiding offline monitors behind smooth heatmaps or black-box scores, Vayu surfaces real data gaps, quality-control (QC) flags, and uncertainty-bounded predictions so anyone can check the air quality *and* know whether to trust the reading.

> **Status:** Early development — **Stage 1** (Webpage shell & interactive map with mock data)

---

## Why Vayu?

Most consumer AQI apps average sparse government monitors into a single city score, obscure sensor downtime, and ship forecasts with no error bars. **Vayu Intelligence** takes the opposite approach:

- **Honest data integrity:** Explicitly shows station uptime, stale/offline monitors, and QC flags instead of inventing neighborhood-level readings.
- **Plain-English trust badges:** Built for regular people first—every station card answers *"Last updated X min ago · Y% uptime this week."*
- **Accountable forecasting:** Next **24-hour hourly forecasts** with a **likely range (`p10`–`p90`)**, benchmarked under the hood against simple statistical baselines.

---

## v1 Feature Spec

- **All-India Station Map ("Honest Atlas"):** Every OpenAQ v3 station across India (`iso=IN`) plotted as a real pin—colored by **PM2.5 / PM10** when fresh, visibly greyed out when stale or offline.
- **Core Pollutants:** Focused strictly on **PM2.5** and **PM10** for v1, with automated QC checks (negative values, flatlined sensors, unit mismatches, extreme spikes).
- **24-Hour Hourly Forecast:** Starting with a contrast set (e.g., **Delhi** vs. **Bhubaneswar / Cuttack**), clearly separating **Past (Measured)** from **Next 24h (Forecast)**.
- **Spike Alerts + Weather Context:** Flags unusual statistical jumps (rolling z-score) paired with local weather from **Open-Meteo** (wind speed, humidity, temperature)—never claiming unprovable causation.
- **CSV Downloads:** Export cleaned station history and QC flags directly as CSV.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Data & Backend** | Python, FastAPI, PostgreSQL + PostGIS, Pandas, NumPy |
| **Machine Learning** | Scikit-learn, XGBoost (walk-forward validation) |
| **Web App** | Next.js, TypeScript, Tailwind CSS, MapLibre GL, Recharts |
| **External APIs** | OpenAQ v3 (air quality), Open-Meteo (weather covariates) |

---

## Roadmap

- [ ] **Stage 1:** Webpage shell ("Honest Atlas") — Next.js + MapLibre GL station map + Recharts forecast chart using clearly labeled mock data
- [ ] **Stage 2:** Nationwide OpenAQ v3 station & data-integrity audit (`scripts/probe_openaq.py` → `docs/data_audit.md`)
- [ ] **Stage 3:** PostgreSQL + PostGIS schema & idempotent ingestion pipeline with automated QC flags
- [ ] **Stage 4:** Walk-forward forecasting baselines + XGBoost quantile model (`p10`/`p50`/`p90`) + anomaly detector
- [ ] **Stage 5:** FastAPI backend with strict Pydantic contracts & CSV exports connected to the web app
- [ ] **Stage 6:** Live deployment, benchmarks, and public `v1.0.0` release

---

## Data Principles & Limitations

- **No fake precision:** Never interpolate or invent neighborhood-level readings where no ground monitor exists.
- **Clear separation:** Always distinguish **observed measurements**, **QC-flagged readings**, and **model forecasts** (and label mock data clearly during UI prototyping).
- **Baseline-first ML:** Always compare ML models against simple persistence and seasonal-naive baselines before claiming improvement.

---

## License

MIT — see [LICENSE](LICENSE) for details.