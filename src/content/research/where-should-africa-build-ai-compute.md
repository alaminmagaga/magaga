---
title: "Where Should Africa Build AI Compute? An Evidence-First Framework for Shared Infrastructure Investment"
summary: "A reproducible screening framework across 54 African countries that separates research demand, latent need, verified compute supply and energy–connectivity feasibility — and shows why Africa should pursue differentiated pathways rather than pick one host from a ranking."
categories:
- "AI Infrastructure"
labels:
- "AI Infrastructure"
- "Decision Framework"
- "Policy"
tags:
- "AI compute"
- "Facility location"
- "Open data"
status: "Conference presentation"
statusKind: "presented"
order: 6
year: 2026
visual: "compute"
cover: "../../assets/research/africa-ai-compute-build-2026.jpg"
coverAlt: "Audience at the BUILD 2026 conference in front of the Build and AI Collective Nigeria backdrop on Africa's shared compute and AI infrastructure"
coverCredit: "the BUILD 2026 Conference session on shared AI infrastructure, Abuja"
studyArea: "54 African countries; 12 candidate cities across all 5 AU regions"
abstract: "Africa's growing AI ambitions raise an allocation question: where should scarce public and shared compute investment be investigated first? This paper develops an evidence-first framework that separates observed publication-linked demand, latent population-scale need, verified operational supply, energy and connectivity feasibility, evidence quality and regional service value. It finds meaningful research demand alongside sharp geographic concentration, divergent readiness and need profiles, and major disclosure gaps in accelerator capacity and power. None of the twelve investigated cities passes both hard power and connectivity evidence gates on current public evidence. The central conclusion is that Africa should not choose a single host from a composite rank, but pursue differentiated pathways: due diligence where evidence is strong, enabling infrastructure where energy or connectivity is weak, ecosystem development where demand is emerging, and targeted evidence collection where disclosure is insufficient."
motivation: "Saying Africa needs more compute does not answer where shared infrastructure should go, how it should be governed, or which constraints come first. A site that looks attractive on a population map may lack reliable power or international connectivity; a busy interconnection market may have no verified accelerators; a strong publication record may understate the needs of large, poorly connected populations; and announcements can create the appearance of supply before anything is operational. Policy indices often collapse these dimensions into one score whose apparent precision depends on arbitrary choices."
dataset: "A 54-country African frame joined by ISO-3 code to World Bank indicators (population, Internet use, fixed broadband, electricity use and losses), OpenAlex AI publications for 2021–2025 with fractional country attribution (2,098.9 work equivalents across 43 countries and 205 institutions), PeeringDB interconnection context, a manually reviewed public compute-facility register (11 records in 6 countries), and a 98-observation city-level evidence table for 12 candidate cities."
methodology: "Indicators are converted to percentile scores and grouped into separate components, with coverage tracked so that missing evidence is never treated as zero. Energy and connectivity are combined with a geometric mean so that strength in one cannot hide weakness in the other. Countries are classified into five next-step pathways, and robustness is tested with 27 deterministic scenarios and 1,000 seeded Monte Carlo weight draws. City candidates must pass non-proxy power and connectivity gates, and facility-location models are run in a strict mode (requiring verified capacity) and an exploratory, uncapacitated mode that shows efficiency–equity trade-offs."
keyFindings:
- "Observed AI research is concentrated: Morocco, Egypt and South Africa produce 50.5% of fractional output, rising to 79.1% with Tunisia, Algeria and Nigeria."
- "The baseline classification places 10 countries in immediate investigation, 9 in enable-infrastructure-first, 10 in ecosystem development and 2 as established compute hubs; the largest group, 23 countries, is data insufficient."
- "Algeria, Egypt and Nigeria stay in the investigation group in more than 99% of tested scenarios, but rank intervals overlap — the evidence supports groups, not an exact league table."
- "The public facility register holds 11 records (8 operational, 2 announced, 1 unverified); accelerator quantity is missing for 8 and power for all 11."
- "None of the 12 candidate cities passes both city-level power and connectivity evidence gates; 94 of 98 city observations are national proxies."
- "Every strict location scenario is infeasible because comparable usable capacity is unknown — a warning that public evidence cannot yet support a siting decision."
- "Africa should pursue differentiated pathways under a continentally governed, federated access model rather than award compute to the top of a ranking."
numbers:
- value: "54"
  label: "African countries screened"
- value: "23"
  label: "countries with insufficient evidence to compare"
- value: "0 of 12"
  label: "candidate cities passing both power and connectivity evidence gates"
- value: "11"
  label: "publicly documented compute facilities in the reviewed register"
links:
  paper: "https://drive.google.com/file/d/1u9m8ygoeRW0I2fByEtIx_ZCzvP8wNbQ3/view?usp=sharing"
presentations:
- event: "BUILD 2026 Conference, Abuja — Where Should Africa Build AI Compute?"
  date: "21–22 October 2026"
---
