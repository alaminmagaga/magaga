---
title: "Physics-Informed Probabilistic Rainfall Forecasting for Climate Adaptation in Northern Nigeria"
summary: "Scaling validated physics-informed hybrid AI rainfall models into calibrated, interpretable, probabilistic forecasts that support early warning, agricultural planning and water allocation in data-scarce semi-arid Northern Nigeria."
categories:
- "Climate"
- "Machine Learning"
labels:
- "Climate Informatics"
- "Probabilistic Forecasting"
- "Physics-Informed AI"
tags:
- "Hybrid models"
- "Calibration"
- "Early warning"
status: "Research proposal · scaling phase"
statusKind: "ongoing"
order: 7
visual: "climate"
cover: "../../assets/research/storm-clouds-zaria-kaduna.jpg"
coverAlt: "A large cumulonimbus storm cloud building over Zaria, Kaduna State, in Northern Nigeria, with sunlight breaking through the cloud base above a rooftop"
coverCredit: "“Developing storm clouds over Zaria, Kaduna State”, Asah baby, CC BY-SA 4.0, via Wikimedia Commons"
studyArea: "Semi-arid Northern Nigeria and the wider Sahel"
abstract: "This project scales an existing, validated rainfall forecasting project into an interpretable, probabilistic, decision-facing forecasting system for climate adaptation planning in data-scarce semi-arid regions of Northern Nigeria. Earlier work developed physics-informed hybrid AI models for deterministic daily rainfall prediction that outperformed AI-only and physics-only approaches. Because deterministic forecasts alone are insufficient for high-stakes climate decisions, this phase delivers calibrated probabilistic rainfall-risk forecasts, transparent forecast rationales and decision-relevant products for early warning, agricultural planning and water allocation — focusing on calibration, interpretability and downstream decision infrastructure rather than general AI capability."
motivation: "In semi-arid Northern Nigeria rainfall is highly variable and increasingly erratic, ground observations are sparse and uneven, and small forecast errors can have large downstream impacts. Many operational decisions still rely on deterministic forecasts, heuristic rules or poorly calibrated model outputs. Even when AI improves accuracy, decision-makers often cannot say how uncertain a forecast is, how likely a critical threshold is to be exceeded, or which physical factors are driving the risk — raising the danger of false alarms, missed events and lost trust."
dataset: "Open multi-source climate datasets — ERA5, CHIRPS and GPM-IMERG — evaluated across multiple locations in Northern Nigeria and the Sahel to test robustness beyond a single site."
methodology: "The existing hybrid pipeline combines physical climate drivers (such as moisture and convergence proxies), temporal persistence and seasonality features, and data-efficient machine learning. It is extended to probabilistic output through ensemble methods, quantile regression and post-hoc calibration, producing prediction intervals, probability-of-exceedance metrics (for example, the chance of rain above a set threshold) and event risks for dry spells and heavy rainfall. A rationale layer explains which physical drivers shaped each forecast and attributes uncertainty to data, model and physical variability. Forecasts are evaluated with proper scoring rules (Brier score and CRPS) for calibration, reliability and sharpness against AI-only and climatology baselines, with temporal and cross-location validation to guard against overfitting."
keyFindings:
- "Builds on prior work — Comparative Analysis of AI-Based, Physics-Based, and Hybrid Models for Rainfall Prediction in Semi-Arid Northern Nigeria — where hybrid models improved deterministic performance (RMSE, R², KGE) over AI-only and physics-only baselines and were more robust under sparse data."
- "Objective 1: scale deterministic hybrid models into probabilistic forecasters."
- "Objective 2: improve forecast calibration and uncertainty communication."
- "Objective 3: give interpretable forecast rationales grounded in physical drivers, written for non-technical stakeholders."
- "Objective 4: turn forecasts into decision products — trigger-based early-warning indicators, wet-season planning summaries and risk thresholds aligned with agricultural and water decisions."
- "Planned outputs: open-source probabilistic hybrid models, a recommender system for drought and extreme-weather events, a technical evaluation report, and a lightweight API and dashboard prototype."
venue: "Nest Africa AI Innovation Lab, Kaduna"
---
