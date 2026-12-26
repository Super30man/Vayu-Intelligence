Vayu Intelligence
An open-source web platform for tracking and forecasting air quality across India—built to show real data gaps, quality-control flags, and likely forecast ranges instead of hiding offline sensors behind smooth heatmaps.
Why Vayu Intelligence?
Most consumer AQI apps average sparse government monitors into a single city score, hide sensor downtime, and ship black-box predictions with no error bars. Vayu Intelligence is built for regular people who want a straight answer to two questions:
1. What is the air like near me?
2. Can I actually trust this number?
Core Features (v1)
1. All-India Station Map ("Honest Atlas")
￼ Displays real OpenAQ v3 monitoring stations across India (⁠iso=IN⁠) as individual pins—no fake neighborhood heatmaps.
￼ Colored by PM2.5 and PM10 levels when data is fresh.
￼ Visibly greyed out or flagged when a station is stale, offline, or missing data.
2. Data Quality Checks (QC)
￼ Focuses strictly on PM2.5 and PM10 for v1.
￼ Automatically flags negative values, flatlined sensors, unit mismatches, and impossible spikes before displaying readings.
3. Next 24-Hour Hourly Forecast
￼ Provides hourly predictions with a shaded likely range (⁠p10⁠–⁠p90⁠) instead of a single misleading exact number.
￼ Visually separates Past (Measured) from Next 24h (Forecast).
￼ Benchmarked transparently against persistence and seasonal-naive baselines.
4. Unusual Spike Alerts & Weather Context
￼ Detects statistical jumps (rolling z-score) paired with local Open-Meteo weather data (wind speed, humidity, temperature).
￼ Provides plain-English context without claiming unprovable causation.
5. CSV Downloads
￼ Allows exporting cleaned station history and QC flags as CSV for any station.
Planned Tech Stack
Layer
Technologies
Data & Backend
Python, FastAPI, PostgreSQL + PostGIS, Pandas, NumPy
Machine Learning
Scikit-learn, XGBoost (walk-forward validation)
Web App
Next.js, TypeScript, Tailwind CSS, MapLibre GL, Recharts
External APIs
OpenAQ v3 (air quality), Open-Meteo (weather covariates)

Roadmap
￼ [ ] Stage 1: Nationwide OpenAQ v3 station and data-integrity audit (⁠scripts/probe_openaq.py⁠ → ⁠docs/data_audit.md⁠)
￼ [ ] Stage 2: PostgreSQL + PostGIS schema and idempotent ingestion pipeline with automated QC flags
￼ [ ] Stage 3: Walk-forward 24h forecasting baselines, XGBoost quantile model, and anomaly detector
￼ [ ] Stage 4: FastAPI backend with strict Pydantic contracts and CSV exports
￼ [ ] Stage 5: Responsive web app with interactive station map and forecast bands
￼ [ ] Stage 6: Live deployment, benchmark table, and documentation
Out of Scope for v1
To keep v1 focused and shippable, the following are intentionally left out for now:
￼ Native mobile apps (responsive web app first)
￼ Additional gases (⁠NO2⁠, ⁠SO2⁠, ⁠CO⁠, ⁠O3⁠) and satellite fusion
￼ Neighborhood-level spatial interpolation
￼ Automated PDF research reports
Data Limitations & Principles
￼ No fabrication: Never invent or interpolate neighborhood-level measurements where no ground monitor exists.
￼ Clear labeling: Always distinguish observed measurements, QC-flagged readings, and model forecasts.
￼ Baseline accountability: Always benchmark ML forecasts against simple statistical baselines before claiming improvement.
License
Released under the MIT License — see ⁠LICENSE⁠ for details.
