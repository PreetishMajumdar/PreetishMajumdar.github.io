import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  GitBranch,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Play,
  Printer,
  RotateCcw,
  Sliders,
  Sparkles,
  StepForward,
  Terminal,
  X,
} from 'lucide-react';

/* ============================================================================
   1. VERIFIED DATA LAYER (Single Source of Truth: Portfolio Website Brief)
   ============================================================================ */

const PROFILE = {
  name: 'Preetish Majumdar',
  preferredName: 'Preetish',
  role: 'Data Scientist & Analyst',
  location: 'Manchester, United Kingdom',
  email: 'preetishmajumdar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/preetishmajumdar/',
  github: 'https://github.com/PreetishMajumdar',
  tagline: 'Finding signal in complexity.',
  availability:
    'Based in Manchester and open to data, ML and AI roles across the UK, including Greater Manchester, London, hybrid and remote roles.',
};

const METHODOLOGY_STAGES = [
  {
    index: '01',
    title: 'UNDERSTAND',
    summary:
      'Investigate the problem, understand the data and identify what actually needs solving.',
    detail:
      'Audit source schemas, reconcile fragmented records, define operational KPIs, and challenge assumptions before writing model code.',
  },
  {
    index: '02',
    title: 'BUILD',
    summary:
      'Develop the necessary pipelines, models, systems and interfaces.',
    detail:
      'Engineer modular Python/SQL pipelines, predictive models, retrieval architectures, REST APIs, and decision-ready BI dashboards.',
  },
  {
    index: '03',
    title: 'EVALUATE',
    summary:
      'Test assumptions, measure performance, investigate failure cases and distinguish signal from noise.',
    detail:
      'Run controlled experiments, ablation studies, and source-truth validation so architectural choices rest on evidence rather than intuition.',
  },
  {
    index: '04',
    title: 'COMMUNICATE',
    summary:
      'Translate technical results into clear findings and actionable decisions.',
    detail:
      'Present concise, honest narratives to clinical leads, academic supervisors, and non-technical stakeholders to drive concrete interventions.',
  },
];

const PROJECTS = [
  {
    id: 'financial-causal-kg',
    number: '01',
    shortTitle: 'Financial Causal Knowledge Graph',
    title: 'Automating Financial Causal Knowledge Extraction from Policy Reports',
    subtitle:
      'Turning unstructured financial policy documents into structured causal intelligence.',
    year: '2026',
    context: 'Industry Collaboration with Pangura AI',
    category: 'NLP / Knowledge Graphs',
    tags: ['Python', 'FinBERT', 'NLP', 'PyTorch', 'Gemini API', 'NetworkX'],
    github:
      'https://github.com/PreetishMajumdar/Financial-Causal-Knowledge-Graphs-NLP-Pipeline',
    summary:
      'End-to-end NLP pipeline combining regex heuristics, fine-tuned FinBERT, and Gemini API to extract validated Cause → Effect → Polarity triples from financial policy reports and surface systemic drivers via NetworkX PageRank.',
    sections: {
      overview:
        'Developed in industry collaboration with Pangura AI, this system automates the extraction of structured causal relationships from large, unstructured financial policy documents. Rather than treating policy text as flat passages, the pipeline identifies causal statements, structures them into directional Cause → Effect → Polarity triples, validates outputs against source documents, and constructs a navigable Financial Causal Knowledge Graph.',
      problem:
        'Central bank reports, regulatory briefings, and macroeconomic policy documents contain dense causal reasoning buried inside long-form prose. Analysts who need to trace how a policy lever propagates through credit markets, inflation, or liquidity face slow manual review, inconsistent terminology across sections, and high risk of missing second-order systemic links.',
      whyItMatters:
        'In financial analysis and risk monitoring, understanding directional causality matters more than keyword co-occurrence. A structured causal graph enables analysts to trace downstream propagation paths, identify recurring macroeconomic drivers, and audit every extracted claim back to its originating sentence in the source document.',
      approach:
        'Instead of relying on a single monolithic LLM prompt over raw documents, the architecture decomposes extraction into specialised stages: lightweight regex heuristics to filter candidate passages, a fine-tuned FinBERT classifier for domain-aware causal sentence detection, and the Gemini API for structured triple generation (Cause, Effect, Polarity). Outputs are then validated against source text before semantic matching and entity resolution merge synonymous concepts into a unified NetworkX graph.',
      implementation: [
        'Document ingestion and sentence segmentation tailored to formal financial policy prose.',
        'Hybrid filtering combining regex causal heuristics with a fine-tuned FinBERT model in PyTorch to isolate high-signal causal sentences.',
        'Structured extraction via Gemini API producing explicit Cause, Effect, and Polarity (+ / -) representations.',
        'Rigorous validation checks verifying extracted triples against the original source document text to catch hallucinated or inverted relations.',
        'Entity resolution and semantic matching over sentence embeddings to consolidate phrasing variants into canonical graph nodes.',
        'NetworkX graph construction and PageRank centrality analysis to surface systemic financial drivers across the corpus.',
      ],
      evaluation:
        'Model outputs were validated rigorously against source documents throughout development. Progress, extraction quality, and architectural trade-offs were presented to both industry supervisors at Pangura AI and academic supervisors against agreed project milestones.',
      findings:
        'Combining domain-specific sentence detection (FinBERT + regex heuristics) with structured LLM extraction reduced noise entering the graph construction stage. Applying semantic matching, entity resolution, and PageRank centrality on sentence embeddings effectively highlighted central systemic financial drivers that would be difficult to spot from isolated document excerpts.',
      limitations:
        'Financial policy language frequently contains hedged, conditional, or multi-hop causal statements whose polarity depends on macroeconomic context. Future improvements include temporal scoping of causal edges, confidence calibration across multi-sentence discourse, and human-in-the-loop adjudication interfaces for ambiguous policy claims.',
    },
  },
  {
    id: 'thompson-sampling-mcts',
    number: '02',
    shortTitle: 'Thompson Sampling in Monte Carlo Tree Search',
    title: 'Thompson Sampling in Monte Carlo Tree Search',
    subtitle: 'Investigating Bayesian decision-making under uncertainty.',
    year: '2026',
    context: 'MSc Dissertation — University of Manchester (Distinction)',
    category: 'Bayesian Methods / RL',
    tags: [
      'Python',
      'Monte Carlo Tree Search',
      'Reinforcement Learning',
      'Bayesian Methods',
    ],
    github:
      'https://github.com/PreetishMajumdar/Thompson-Sampling-in-Monte-Carlo-Tree-Search',
    summary:
      'MSc dissertation benchmarking Bayesian Thompson Sampling against standard UCT as a node-selection policy in Monte Carlo Tree Search across 2,300 controlled games of Connect Four and Hex.',
    sections: {
      overview:
        'Completed as my MSc Data Science dissertation at the University of Manchester (awarded Distinction), this investigation evaluates Thompson Sampling as a Bayesian alternative to Upper Confidence Bound for Trees (UCT) inside Monte Carlo Tree Search (MCTS). The work centres on controlled empirical benchmarking across Connect Four and Hex over 2,300 games.',
      problem:
        'Standard MCTS relies heavily on UCT, a deterministic upper-confidence-bound heuristic whose exploration behaviour depends on tuning an explicit exploration constant (c). While UCT is well-established, its deterministic optimism can behave sub-optimally under varying search budgets, asymmetric branching structures, or uncertain reward estimates.',
      whyItMatters:
        'Tree search under uncertainty sits at the core of sequential decision-making, game-playing agents, and planning systems. Understanding when Bayesian posterior sampling outperforms deterministic confidence bounds—and when it does not—provides practical guidance for designing robust decision policies under finite compute budgets.',
      approach:
        'The study replaces the deterministic UCT selection step inside MCTS with Bayesian Thompson Sampling, maintaining posterior belief distributions over child node values and selecting actions by drawing stochastic samples from those posteriors. Both policies are evaluated head-to-head within an identical MCTS engine to isolate the effect of the selection policy itself.',
      implementation: [
        'Clean, modular Python MCTS framework supporting pluggable node-selection policies (UCT and Thompson Sampling) while holding expansion, rollout, and backpropagation constant.',
        'Full game-environment implementations for Connect Four and Hex to test behaviour across distinct tactical and strategic state spaces.',
        'Controlled experimental harness automating 2,300 head-to-head games with reproducible seeds and structured logging.',
        'Comparative analysis framework examining how each policy behaves across different game dynamics and search regimes.',
      ],
      evaluation:
        'Controlled experiments were designed and executed across 2,300 games spanning Connect Four and Hex. By isolating the node-selection policy and controlling game environments and search conditions, the evaluation focused on interpreting the specific conditions under which Thompson Sampling or UCT performs better rather than making blanket claims.',
      findings:
        'The controlled 2,300-game study demonstrated that performance between Thompson Sampling and UCT is context-dependent rather than universally dominated by a single policy. Bayesian sampling naturally calibrates exploration to posterior uncertainty, while UCT provides structured deterministic exploration whose effectiveness depends closely on the domain and tuning regime.',
      limitations:
        'Tabular posterior updates in tree search face non-stationarity as deeper subtrees evolve during search. Potential extensions include discounted or sliding-window posteriors, conjugate priors tailored to continuous rollout values, and scaling comparisons to larger branching factors with neural value priors.',
    },
  },
  {
    id: 'south-asian-rag',
    number: '03',
    shortTitle: 'South Asian Culinary Encyclopedia (RAG)',
    title: 'South Asian Culinary Encyclopedia',
    subtitle:
      'Exploring the engineering and evaluation of domain-specific retrieval-augmented generation.',
    year: '2026',
    context: 'NLP & GenAI Research System',
    category: 'GenAI / RAG Evaluation',
    tags: [
      'Python',
      'FAISS',
      'Qwen2.5',
      'NLP',
      'RAG',
      'LLMs',
      'Cross-Encoder Reranking',
    ],
    github:
      'https://github.com/PreetishMajumdar/RAG-Model---South-Asian-Cuisine',
    summary:
      'Domain-specific RAG system built with FAISS vector search, cross-encoder reranking, and Qwen2.5, paired with a rigorous ablation study showing prompt engineering outperformed increased retrieval complexity.',
    sections: {
      overview:
        'This project investigates how to engineer and rigorously evaluate a domain-specific Retrieval-Augmented Generation (RAG) system over large scraped datasets covering South Asian cuisine. Built with FAISS vector similarity search, cross-encoder reranking, and Qwen2.5, the project places evaluation and ablation testing at the centre of system design.',
      problem:
        'General-purpose LLMs frequently conflate regional South Asian culinary techniques, spice blends, and ingredient terminology. At the same time, many RAG implementations add complex retrieval layers—multi-stage rerankers, elaborate chunking schemes—without measuring whether that added complexity actually improves answer quality.',
      whyItMatters:
        'Shipping LLM systems based on intuition ("vibes") leads to brittle, over-engineered pipelines that are harder to maintain and slower to serve. Systematic ablation studies reveal which components genuinely move semantic and composite evaluation metrics and where engineering effort delivers the highest return.',
      approach:
        'I built a modular RAG pipeline capable of swapping chunking strategies, retrieval depth, cross-encoder reranking, and prompt templates independently. Using FAISS for dense vector similarity search, a cross-encoder for query-document reranking, and Qwen2.5 for grounded generation, I ran a structured ablation study across chunking, retrieval, and prompting configurations.',
      implementation: [
        'Ingestion and cleaning of large scraped domain datasets covering South Asian culinary traditions, techniques, and ingredients.',
        'Configurable chunking pipeline enabling controlled comparisons across text segmentation strategies.',
        'Dense embedding indexing and fast nearest-neighbour retrieval using FAISS.',
        'Second-stage cross-encoder reranking to re-score candidate chunks against the user query.',
        'Grounded context construction and response generation with Qwen2.5.',
        'Structured ablation harness measuring semantic and composite evaluation metrics across pipeline variants.',
      ],
      evaluation:
        'A rigorous ablation study was conducted across three primary axes: chunking strategies, retrieval complexity (including FAISS vector search and cross-encoder reranking), and prompting strategies. Every configuration was assessed on semantic and composite evaluation metrics rather than subjective spot-checks.',
      findings:
        'Key verified finding: Prompt engineering outperformed increased retrieval complexity on semantic and composite evaluation metrics. Well-structured, domain-grounded prompts that explicitly constrained how Qwen2.5 synthesized retrieved context delivered stronger gains than adding heavier retrieval machinery alone.',
      limitations:
        'Scraped web corpora inevitably contain noisy formatting and uneven regional coverage. Future work could incorporate curated canonical culinary references, citation-level faithfulness checks, and latency-cost Pareto analysis across smaller open-weight models.',
    },
  },
  {
    id: 'career-compass',
    number: '04',
    shortTitle: 'Career Compass',
    title: 'Career Compass — Predictive Analytics and Personalised Job Recommendation Engine',
    subtitle:
      'Turning predictive models into a usable career guidance product.',
    year: '2025',
    context: 'Full-Stack ML Product & 2 Peer-Reviewed Publications',
    category: 'ML Systems / Product',
    tags: [
      'Python',
      'Flask',
      'Java',
      'Android',
      'Machine Learning',
      'Gemini API',
    ],
    github: 'https://github.com/PreetishMajumdar/CareerCompassApplication',
    summary:
      'End-to-end career guidance application combining Logistic Regression, KNN, heuristic match scoring, a neural network for university admission forecasting, a Flask REST API, an Android client, and Gemini API.',
    sections: {
      overview:
        'Career Compass is an independently built, end-to-end predictive analytics and personalised job recommendation application. It bridges machine learning modelling with a usable mobile product—combining a Python Flask RESTful API backend, a Java Android client, predictive ML models, and Gemini API guidance—and resulted in two peer-reviewed publications.',
      problem:
        'University students and early-career candidates often navigate placement preparation, role selection, and postgraduate admissions with fragmented advice and little structured feedback on how their profile aligns with target outcomes.',
      whyItMatters:
        'A predictive model sitting in a notebook helps no one. Turning placement prediction, admission forecasting, and role matching into a cohesive mobile application demonstrates the full lifecycle from feature engineering and model training to API design and user-facing product delivery.',
      approach:
        'The system separates concerns across a Java Android client and a Python Flask REST API backend. On the backend, placement prediction combines Logistic Regression, K-Nearest Neighbours (KNN), and heuristic match scoring; university admission forecasting uses a neural network model; and the Gemini API augments structured predictions with personalised career development guidance.',
      implementation: [
        'Python Flask RESTful API serving prediction and recommendation endpoints with clean request/response contracts.',
        'Placement prediction pipeline combining Logistic Regression, KNN, and heuristic match scoring.',
        'Neural network model trained for university admission forecasting.',
        'Gemini API integration providing contextual, personalised career development recommendations.',
        'Native Java Android client allowing users to input profile attributes, view placement insights, and explore matched roles.',
      ],
      evaluation:
        'The methodology, architecture, and predictive components were documented and peer-reviewed across two academic venues: ICOFE 2024 (SSRN) and ICAMC 2025 (IJSRET).',
      findings:
        'Combining interpretable classical models (Logistic Regression and KNN) with domain-aware heuristic match scoring and neural network admission forecasting enabled a practical, responsive recommendation workflow suitable for mobile consumption via a lightweight Flask API.',
      limitations:
        'Real-world job markets shift rapidly, meaning static training datasets require periodic retraining and feedback loops from actual placement outcomes. Future iterations would add online user feedback logging, calibrated probability explanations, and containerised API deployment.',
    },
  },
];

const EXPERIENCE = [
  {
    role: 'Learning and Curriculum Analyst',
    organisation: 'Code Ninjas',
    location: 'Manchester, United Kingdom',
    period: 'March 2026 – Present',
    tag: 'CURRENT ROLE',
    focus: 'Operational Analytics, Experimentation & Workflow Automation',
    highlights: [
      'Built a student analytics feedback loop across 100+ learners, tracking performance metrics and KPIs to identify curriculum bottlenecks.',
      'Ran A/B tests on teaching strategies to measure what improved learner outcomes.',
      'Used cohort analysis to identify at-risk learners early.',
      'Provided targeted support that helped 20+ learners complete projects and advance to the next level.',
      'Built Microsoft Copilot Studio agents that automated team workflows.',
      'Built Power BI dashboards for learner and curriculum reporting.',
    ],
    evidenceTags: [
      'KPI Definitions',
      'A/B Testing',
      'Cohort Analysis',
      'Power BI',
      'Copilot Studio',
      'Stakeholder Reporting',
    ],
  },
  {
    role: 'Data Science Intern',
    organisation:
      'NKP Salve Institute of Medical Sciences and Lata Mangeshkar Hospital',
    location: 'Nagpur, India',
    period: 'May 2023 – July 2023',
    tag: 'CLINICAL ANALYTICS',
    focus: 'Clinical Data Reconciliation, ETL Pipelines & Executive BI',
    highlights: [
      'Extracted and analysed 1,500+ fragmented patient admission records from the Hospital Management Information System (HMIS).',
      'Reconciled records against source systems and identified resource utilisation trends and seasonal bottlenecks for operational planning.',
      'Built automated Python and SQL pipelines to cleanse and validate incomplete clinical datasets from multiple sources, running automated validation checks to improve data accuracy.',
      'Used Power Automate workflows to streamline operational data processes.',
      'Designed and deployed Power BI dashboards and presented findings directly to senior clinical leads.',
    ],
    evidenceTags: [
      'Python & SQL ETL',
      'Data Reconciliation',
      'Validation Checks',
      'Power BI',
      'Power Automate',
      'Clinical Stakeholders',
    ],
  },
];

const LEADERSHIP = [
  {
    role: 'Student Representative',
    organisation: 'University of Manchester',
    period: 'October 2025 – Present',
    description:
      'Elected communication channel between students and academic staff; gathered feedback from 150+ students and presented consolidated themes to drive programme improvements.',
  },
  {
    role: 'Committee Member, Quality Assurance',
    organisation: 'Aaruush, SRM University',
    period: 'September 2023 – May 2024',
    description:
      'Conducted SWOT analyses and quality evaluation reports on large-scale technical events, identifying process gaps and documenting recommendations for senior leadership.',
  },
];

const PUBLICATIONS = [
  {
    id: 'pub-2025',
    year: '2025',
    venue: 'ICAMC 2025 · IJSRET',
    title:
      'Career Compass: AI-Driven Placement Prediction and Personalized Career Development',
    description:
      'Presents the end-to-end AI-driven placement prediction, neural network university admission forecasting, and personalised career development architecture.',
    url: 'https://ijsret.com/2025/07/26/career-compass-ai-driven-placement-prediction-and-personalized-career-development/',
    linkLabel: 'View Publication (IJSRET)',
  },
  {
    id: 'pub-2024',
    year: '2024',
    venue: 'ICOFE 2024 · SSRN',
    title:
      'Career Compass: Predictive Analytics and Personalized Job Recommendation System',
    description:
      'Details the predictive analytics and personalised job recommendation system combining Logistic Regression, KNN, and heuristic match scoring.',
    url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5086025',
    linkLabel: 'View Publication (SSRN)',
  },
];

const EDUCATION = [
  {
    institution: 'University of Manchester',
    location: 'Manchester, United Kingdom',
    degree: 'MSc Data Science (Computer Science Data Informatics)',
    grade: 'Distinction',
    period: 'September 2025 – September 2026 (Graduated December 2026)',
    note: 'Dissertation: Thompson Sampling in Monte Carlo Tree Search. Elected Student Representative (150+ students).',
  },
  {
    institution: 'SRM Institute of Science and Technology',
    location: 'Kattankulathur, Chennai, India',
    degree: 'BTech in Computer Science and Engineering',
    grade: 'CGPA 8.72',
    period: 'July 2021 – May 2025',
    note: 'Committee Member, Quality Assurance, Aaruush (Sep 2023 – May 2024).',
  },
];

const CERTIFICATIONS = [
  {
    title: 'MSc Data Science with Distinction',
    issuer: 'University of Manchester',
    type: 'Honour',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'Stanford University (Coursera)',
    type: 'Certification',
  },
  {
    title: 'AWS ML Foundations',
    issuer: 'AWS Academy (2023)',
    type: 'Certification',
  },
  {
    title: 'INSPIRE Scholarship for Higher Education',
    issuer: 'Nationally Competitive Academic Excellence Award',
    type: 'Award',
  },
  {
    title: 'Class 12 Academic Distinction — 96%',
    issuer: 'Top 1% Nationally in India',
    type: 'Honour',
  },
];

const SKILLS_CORE = [
  {
    id: 'analytics',
    category: 'Data Analytics & Engineering',
    items: [
      'Advanced SQL (joins, aggregations, schema design)',
      'Python (pandas, NumPy, scikit-learn)',
      'Power BI Dashboards & Reporting',
      'ETL & Data Pipelines (cleansing, validation, reconciliation)',
      'KPI Tracking & Cohort Analysis',
      'A/B Testing & Trend/Anomaly Analysis',
      'Excel (VLOOKUP, Pivot Tables, Macros)',
      'Power Automate Workflows',
      'Relational & Vector Databases',
    ],
  },
  {
    id: 'ml',
    category: 'Machine Learning & Statistics',
    items: [
      'PyTorch, TensorFlow & scikit-learn',
      'Regression, Tree Models, Logistic Regression, KNN',
      'Neural Networks',
      'Bayesian Methods & Optimisation',
      'Thompson Sampling & Monte Carlo Tree Search',
      'Reinforcement Learning Concepts',
      'Model Evaluation, Ablation Studies & Controlled Experiments',
      'Statistics, Probability & Signal vs Noise Evaluation',
    ],
  },
  {
    id: 'genai',
    category: 'GenAI, LLMs & RAG',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'FAISS Vector Search & Embeddings',
      'Cross-Encoder Reranking',
      'Prompt Engineering & Few-Shot Design',
      'LLM Tool-Calling & Multi-Stage Pipelines',
      'Gemini API & Qwen2.5',
      'FinBERT & NLP Document Extraction',
      'LangGraph Concepts',
      'Microsoft Copilot Studio Agents',
      'Claude & Claude Code (agentic coding with critical review)',
    ],
  },
  {
    id: 'swe',
    category: 'Software Engineering',
    items: [
      'Production-Minded Python (async/await, type hinting, modular design)',
      'RESTful APIs with Flask',
      'Java & Android Development',
      'JavaScript & TypeScript Web Interfaces',
      'Git (branching, PR review habits)',
      'Unit Testing & Technical Documentation',
      'Linux & Command Line',
    ],
  },
];

const SKILLS_WORKING = [
  'Snowflake',
  'Databricks',
  'dbt',
  'AWS Glue',
  'SSIS',
  'Sigma',
  'AWS',
  'Go',
  'Postgres',
  'Docker',
  'Kubernetes',
];

/* ============================================================================
   2. ILLUSTRATIVE DEMO DATA (Explicitly Badged in UI)
   ============================================================================ */

const KG_DEMO_NODES = [
  {
    id: 'policy_rate',
    label: 'Central Bank Policy Rate',
    short: 'Policy Rate',
    x: 110,
    y: 165,
    centrality: 'Primary Systemic Driver (High PageRank)',
    aliases: ['benchmark rate', 'base interest rate', 'monetary policy rate'],
    desc: 'Primary monetary instrument adjusted by central banks to steer inflation expectations and credit conditions.',
  },
  {
    id: 'bond_yields',
    label: 'Sovereign Bond Yields',
    short: 'Bond Yields',
    x: 270,
    y: 75,
    centrality: 'High Transmission Hub',
    aliases: ['gilt yields', 'treasury yields', 'government debt yields'],
    desc: 'Market-priced sovereign borrowing rates that reprice rapidly following policy rate guidance.',
  },
  {
    id: 'borrowing_costs',
    label: 'Commercial Borrowing Costs',
    short: 'Borrowing Costs',
    x: 280,
    y: 250,
    centrality: 'Core Credit Channel',
    aliases: ['corporate lending rates', 'mortgage rates', 'funding costs'],
    desc: 'Cost of credit faced by households and non-financial corporates across banking channels.',
  },
  {
    id: 'credit_expansion',
    label: 'Credit Expansion',
    short: 'Credit Growth',
    x: 455,
    y: 255,
    centrality: 'Intermediate Propagator',
    aliases: ['lending growth', 'private credit supply', 'loan origination'],
    desc: 'Aggregate pace of new lending extended into the real economy.',
  },
  {
    id: 'bank_liquidity',
    label: 'Bank Liquidity Buffers',
    short: 'Bank Liquidity',
    x: 450,
    y: 90,
    centrality: 'Stability Anchor',
    aliases: ['HQLA reserves', 'liquidity coverage', 'banking reserves'],
    desc: 'High-quality liquid assets held by institutions to absorb funding stress and repricing shocks.',
  },
  {
    id: 'fx_volatility',
    label: 'FX Volatility',
    short: 'FX Volatility',
    x: 265,
    y: 165,
    centrality: 'External Channel',
    aliases: ['exchange rate swings', 'currency volatility'],
    desc: 'Currency fluctuations driven by interest-rate differentials and cross-border capital flows.',
  },
  {
    id: 'consumption',
    label: 'Household Consumption',
    short: 'Consumption',
    x: 625,
    y: 240,
    centrality: 'Real-Economy Outcome',
    aliases: ['consumer spending', 'aggregate household demand'],
    desc: 'Real household expenditure sensitive to debt-service burdens and credit availability.',
  },
  {
    id: 'inflation',
    label: 'Headline Inflation',
    short: 'Inflation',
    x: 635,
    y: 115,
    centrality: 'Target Macro Variable',
    aliases: ['CPI inflation', 'consumer price pressure'],
    desc: 'Aggregate consumer price growth targeted by monetary policy mandates.',
  },
  {
    id: 'fiscal_deficit',
    label: 'Fiscal Deficit',
    short: 'Fiscal Deficit',
    x: 110,
    y: 65,
    centrality: 'Exogenous Policy Input',
    aliases: ['public borrowing requirement', 'budget deficit'],
    desc: 'Gap between government expenditure and revenue requiring sovereign debt issuance.',
  },
];

const KG_DEMO_EDGES = [
  {
    from: 'policy_rate',
    to: 'bond_yields',
    polarity: '+',
    mechanism: 'Higher policy rates lift short- and medium-term sovereign yields.',
  },
  {
    from: 'policy_rate',
    to: 'borrowing_costs',
    polarity: '+',
    mechanism: 'Benchmark rate hikes pass through into commercial and mortgage lending rates.',
  },
  {
    from: 'policy_rate',
    to: 'fx_volatility',
    polarity: '+',
    mechanism: 'Unexpected rate differentials amplify short-term exchange rate repricing.',
  },
  {
    from: 'fiscal_deficit',
    to: 'bond_yields',
    polarity: '+',
    mechanism: 'Elevated sovereign issuance increases term premia on government bonds.',
  },
  {
    from: 'bond_yields',
    to: 'bank_liquidity',
    polarity: '-',
    mechanism: 'Rapid yield spikes create mark-to-market pressure on fixed-income liquidity holdings.',
  },
  {
    from: 'borrowing_costs',
    to: 'credit_expansion',
    polarity: '-',
    mechanism: 'Tighter financing conditions dampen corporate and household loan demand.',
  },
  {
    from: 'bank_liquidity',
    to: 'credit_expansion',
    polarity: '+',
    mechanism: 'Stronger liquidity buffers support resilient credit intermediation.',
  },
  {
    from: 'credit_expansion',
    to: 'consumption',
    polarity: '+',
    mechanism: 'Broader credit availability supports durable goods and household spending.',
  },
  {
    from: 'consumption',
    to: 'inflation',
    polarity: '+',
    mechanism: 'Sustained aggregate demand places upward pressure on consumer prices.',
  },
  {
    from: 'fx_volatility',
    to: 'inflation',
    polarity: '+',
    mechanism: 'Currency depreciation raises imported energy and tradable goods costs.',
  },
];

const RAG_DEMO_QUERIES = [
  {
    id: 'tadka',
    label: 'Tempering (Tadka) Spice Chemistry',
    query:
      'How does tempering (tadka / chhonk) differ between North Indian ghee-based dishes and South Indian mustard-curry leaf preparations?',
    chunks: [
      {
        id: 'C-104',
        title: 'Fat-Soluble Aromatics in Tempering',
        source: 'Regional Techniques Compendium',
        faissRank: 1,
        faissScore: 0.84,
        rerankRank: 2,
        rerankScore: 0.91,
        text: 'Tempering extracts fat-soluble volatile compounds from whole spices by briefly blooming them in hot fat. Temperature control prevents burning delicate aromatics such as cumin and hing.',
      },
      {
        id: 'C-219',
        title: 'General Spice Storage & Roasting',
        source: 'Pantry Reference Notes',
        faissRank: 2,
        faissScore: 0.81,
        rerankRank: 5,
        rerankScore: 0.42,
        text: 'Whole spices retain essential oils longer than pre-ground powders. Dry-roasting before grinding is common for garam masala blends across multiple Indian households.',
      },
      {
        id: 'C-088',
        title: 'North vs South Indian Tadka Mediums & Order',
        source: 'Comparative Regional Cuisine',
        faissRank: 3,
        faissScore: 0.79,
        rerankRank: 1,
        rerankScore: 0.96,
        text: 'North Indian tadka frequently uses clarified butter (ghee) with cumin seeds, dried red chillies, garlic, and Kashmiri chilli powder added at the finish of dals. South Indian thalippu typically uses sesame or coconut oil, starting with black mustard seeds popped until they crackle, followed by urad dal, chana dal, and fresh curry leaves.',
      },
      {
        id: 'C-312',
        title: 'Mustard Oil Pungency in Eastern Cooking',
        source: 'Bengali & Eastern Foundations',
        faissRank: 4,
        faissScore: 0.76,
        rerankRank: 3,
        rerankScore: 0.78,
        text: 'In Bengali phoron, panch phoron (five-spice blend) is tempered in mustard oil heated to smoking point to mellow allyl isothiocyanate sharpness.',
      },
      {
        id: 'C-401',
        title: 'Lentil Soaking Times',
        source: 'Legume Preparation Guide',
        faissRank: 5,
        faissScore: 0.71,
        rerankRank: 4,
        rerankScore: 0.49,
        text: 'Split red lentils cook rapidly without soaking, whereas whole black urad dal benefits from overnight soaking prior to slow simmering.',
      },
    ],
    basicResponse:
      'Tempering uses hot oil or ghee to cook spices. North Indian cooking often uses ghee and cumin, while South Indian cooking uses mustard seeds and curry leaves.',
    structuredResponse:
      'Tempering (tadka / thalippu) extracts fat-soluble aromatics into heated fat, but regional executions diverge in both fat medium and spice sequencing: (1) North Indian tadka commonly uses ghee with cumin, garlic, and dried chillies—often poured over finished dals; (2) South Indian thalippu typically uses coconut or sesame oil, popping black mustard seeds first before adding urad/chana dal and fresh curry leaves for nutty crunch and herbal aroma.',
  },
  {
    id: 'biryani',
    label: 'Dum Pukht vs Kacchi Biryani',
    query:
      'What distinguishes Kacchi (raw) Hyderabadi biryani from Pakki (cooked) Lucknowi biryani during the dum steaming stage?',
    chunks: [
      {
        id: 'B-014',
        title: 'Basmati Rice Parboiling Ratios',
        source: 'Rice & Grain Mechanics',
        faissRank: 1,
        faissScore: 0.85,
        rerankRank: 3,
        rerankScore: 0.74,
        text: 'Aged long-grain basmati rice is soaked and parboiled in salted water with whole aromatics until roughly 70% cooked so grains finish steaming without turning mushy.',
      },
      {
        id: 'B-102',
        title: 'Saffron Milk Infusion',
        source: 'Aromatic Garnishes',
        faissRank: 2,
        faissScore: 0.82,
        rerankRank: 5,
        rerankScore: 0.39,
        text: 'Warm milk steeped with saffron strands and kewra water is drizzled over the top rice layer before sealing the vessel.',
      },
      {
        id: 'B-051',
        title: 'Sealing the Handi with Dough',
        source: 'Slow-Cooking Vessels',
        faissRank: 3,
        faissScore: 0.80,
        rerankRank: 2,
        rerankScore: 0.88,
        text: 'In dum cooking, a heavy-bottomed handi is sealed with wheat dough (atta) to trap steam, allowing gentle convective heat to cook layered ingredients simultaneously.',
      },
      {
        id: 'B-009',
        title: 'Kacchi vs Pakki Layering Methods',
        source: 'Biryani Taxonomy',
        faissRank: 4,
        faissScore: 0.77,
        rerankRank: 1,
        rerankScore: 0.97,
        text: 'In Hyderabadi Kacchi biryani, raw meat marinated with yogurt and tenderisers is layered directly beneath parboiled rice and cooked together under dum seal. In Lucknowi (Awadhi) Pakki biryani, the meat yakhni and rice are cooked separately first, then layered and finished gently on dum to meld delicate floral aromatics.',
      },
      {
        id: 'B-207',
        title: 'Raita Accompaniments',
        source: 'Side Dishes',
        faissRank: 5,
        faissScore: 0.69,
        rerankRank: 4,
        rerankScore: 0.41,
        text: 'Cooling yogurt raita with roasted cumin and onion balances rich layered rice dishes.',
      },
    ],
    basicResponse:
      'Kacchi biryani uses raw meat and Pakki biryani uses cooked meat. Both are sealed and steamed with rice.',
    structuredResponse:
      'The core distinction lies in the state of the protein entering the sealed dum handi: Hyderabadi Kacchi biryani layers raw, yogurt-marinated meat directly under parboiled basmati rice so meat juices steam upward into the grain during dum; Lucknowi Pakki biryani cooks the meat (yakhni) and rice separately beforehand, using the sealed dum stage primarily to harmonise delicate aromatics.',
  },
  {
    id: 'fermentation',
    label: 'Dosa & Idli Batter Fermentation',
    query:
      'Why do idli and dosa batters use different rice-to-urad-dal ratios and grinding textures prior to fermentation?',
    chunks: [
      {
        id: 'F-033',
        title: 'Ambient Temperature in Wild Fermentation',
        source: 'Fermentation Science',
        faissRank: 1,
        faissScore: 0.83,
        rerankRank: 2,
        rerankScore: 0.86,
        text: 'Lactic acid bacteria (such as Leuconostoc mesenteroides) and wild yeasts thrive between 26°C and 32°C, producing CO2 that aerates the batter overnight.',
      },
      {
        id: 'F-091',
        title: 'Cast-Iron Tawa Seasoning',
        source: 'Cookware Maintenance',
        faissRank: 2,
        faissScore: 0.78,
        rerankRank: 5,
        rerankScore: 0.35,
        text: 'Seasoning a cast-iron griddle with oil and sliced onion prevents thin crepes from sticking during high-heat cooking.',
      },
      {
        id: 'F-012',
        title: 'Structural Ratios for Idli vs Dosa',
        source: 'South Indian Batter Engineering',
        faissRank: 3,
        faissScore: 0.76,
        rerankRank: 1,
        rerankScore: 0.95,
        text: 'Idli batter typically uses parboiled rice ground slightly coarse (rava-like) paired with a higher proportion of whipped urad dal mucilage to trap steam into soft, spongy cakes. Dosa batter uses a finer, smoother grind with a higher rice ratio and optional fenugreek seeds to promote crisp Maillard browning on a flat griddle.',
      },
      {
        id: 'F-044',
        title: 'Role of Fenugreek Seeds (Methi)',
        source: 'Functional Ingredients',
        faissRank: 4,
        faissScore: 0.74,
        rerankRank: 3,
        rerankScore: 0.81,
        text: 'Soaked fenugreek seeds aid fermentation kinetics and contribute golden colour and crispness to thin dosas.',
      },
      {
        id: 'F-120',
        title: 'Coconut Chutney Variations',
        source: 'Condiments',
        faissRank: 5,
        faissScore: 0.68,
        rerankRank: 4,
        rerankScore: 0.38,
        text: 'Fresh grated coconut ground with roasted chana dal and green chilli is commonly served alongside steamed idlis.',
      },
    ],
    basicResponse:
      'Idli batter is coarser for steaming and dosa batter is smoother for spreading thinly on a pan.',
    structuredResponse:
      'Ratio and grind texture directly control gas retention versus surface crisping: Idli batter pairs slightly coarse parboiled rice with a richer urad dal fraction whose mucilage traps fermentation CO2 for a spongy steamed crumb. Dosa batter uses a finer grind, higher rice ratio, and often fenugreek seeds to spread thinly and achieve crisp Maillard browning.',
  },
];

/* ============================================================================
   3. MATHEMATICAL SIMULATION ENGINE (Genuine Beta Sampling & Exact UCT)
   ============================================================================ */

function sampleStandardNormal() {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

// Marsaglia & Tsang method for Gamma(shape, 1)
function sampleGamma(shape) {
  if (shape < 1) {
    return sampleGamma(shape + 1) * Math.pow(Math.random(), 1 / shape);
  }
  const d = shape - 1 / 3;
  const c = 1 / Math.sqrt(9 * d);
  while (true) {
    let x = sampleStandardNormal();
    let v = 1 + c * x;
    if (v <= 0) continue;
    v = v * v * v;
    const u = Math.random();
    if (u < 1 - 0.0331 * x * x * x * x) return d * v;
    if (Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v;
  }
}

function sampleBeta(alpha, beta) {
  const x = sampleGamma(alpha);
  const y = sampleGamma(beta);
  return x / (x + y);
}

const BANDIT_PRESETS = {
  clear: {
    label: 'Clear Winner',
    probs: [0.25, 0.42, 0.74, 0.35],
    names: ['Node A', 'Node B', 'Node C', 'Node D'],
  },
  close: {
    label: 'Close Contenders',
    probs: [0.48, 0.54, 0.59, 0.44],
    names: ['Node A', 'Node B', 'Node C', 'Node D'],
  },
  uncertain: {
    label: 'High Uncertainty',
    probs: [0.32, 0.38, 0.41, 0.36],
    names: ['Node A', 'Node B', 'Node C', 'Node D'],
  },
};

function runBanditSimulation({ probs, budget, cParam }) {
  const k = probs.length;

  // Thompson Sampling state (Beta(1, 1) uniform priors)
  const tsAlpha = Array(k).fill(1);
  const tsBeta = Array(k).fill(1);
  const tsPulls = Array(k).fill(0);
  const tsRewards = Array(k).fill(0);
  let tsTotal = 0;

  // UCT state
  const uctPulls = Array(k).fill(0);
  const uctRewards = Array(k).fill(0);
  let uctTotal = 0;

  const curve = [];

  for (let t = 1; t <= budget; t++) {
    // --- Thompson Sampling step ---
    let bestTS = 0;
    let bestSample = -1;
    for (let i = 0; i < k; i++) {
      const s = sampleBeta(tsAlpha[i], tsBeta[i]);
      if (s > bestSample) {
        bestSample = s;
        bestTS = i;
      }
    }
    const rTS = Math.random() < probs[bestTS] ? 1 : 0;
    tsPulls[bestTS] += 1;
    tsRewards[bestTS] += rTS;
    tsTotal += rTS;
    if (rTS === 1) tsAlpha[bestTS] += 1;
    else tsBeta[bestTS] += 1;

    // --- UCT step ---
    let bestUCT = 0;
    let bestScore = -Infinity;
    for (let i = 0; i < k; i++) {
      if (uctPulls[i] === 0) {
        bestUCT = i;
        break;
      }
      const mean = uctRewards[i] / uctPulls[i];
      const bonus = cParam * Math.sqrt(Math.log(t) / uctPulls[i]);
      const score = mean + bonus;
      if (score > bestScore) {
        bestScore = score;
        bestUCT = i;
      }
    }
    const rUCT = Math.random() < probs[bestUCT] ? 1 : 0;
    uctPulls[bestUCT] += 1;
    uctRewards[bestUCT] += rUCT;
    uctTotal += rUCT;

    if (t === 1 || t % Math.max(1, Math.floor(budget / 40)) === 0 || t === budget) {
      curve.push({
        step: t,
        tsAvg: tsTotal / t,
        uctAvg: uctTotal / t,
      });
    }
  }

  return {
    tsPulls,
    tsRewards,
    tsAlpha,
    tsBeta,
    tsFinalAvg: tsTotal / budget,
    uctPulls,
    uctRewards,
    uctFinalAvg: uctTotal / budget,
    curve,
  };
}

/* ============================================================================
   4. REUSABLE EDITORIAL UI PRIMITIVES
   ============================================================================ */

function SectionHeader({ index, label, title, subtitle }) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs tracking-widest text-[#D88A52]">
          {index}
        </span>
        <span className="h-px w-8 bg-[#303235]" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#92969B]">
          {label}
        </span>
      </div>
      <h2 className="font-heading text-3xl sm:text-4xl md:text-[2.6rem] font-semibold tracking-tight text-[#F1F0EB] leading-[1.12] max-w-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-[#92969B] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function DemoNotice({ label, text }) {
  return (
    <div className="border border-[#303235] bg-[#181A1C] px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-6">
      <span className="font-mono text-[11px] uppercase tracking-widest text-[#D88A52] shrink-0 flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-[#D88A52] inline-block" />
        {label}
      </span>
      <span className="text-xs text-[#92969B] leading-relaxed">{text}</span>
    </div>
  );
}

function DisclosureDrawer({ title, badge, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-[#303235] bg-[#181A1C]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#1E2023] transition-colors"
      >
        <div className="flex items-center gap-3">
          {badge && (
            <span className="font-mono text-[11px] text-[#D88A52] uppercase tracking-wider">
              {badge}
            </span>
          )}
          <span className="font-heading text-sm sm:text-base font-medium text-[#F1F0EB]">
            {title}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#92969B] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#D88A52]' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-[#303235] text-sm text-[#92969B] leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   5. HERO ATMOSPHERIC SIGNAL CANVAS (Restrained Network Constellation)
   ============================================================================ */

function HeroSignalCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId;
    let width = 0;
    let height = 0;
    const mouse = { x: -999, y: -999 };

    const nodes = Array.from({ length: 34 }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      signal: idx % 7 === 0,
      r: idx % 7 === 0 ? 2.6 : 1.5,
    }));

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle mathematical coordinate grid
      ctx.strokeStyle = 'rgba(48, 50, 53, 0.35)';
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update positions
      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.04 || n.x > 0.96) n.vx *= -1;
          if (n.y < 0.04 || n.y > 0.96) n.vy *= -1;
        }
      }

      const pts = nodes.map((n) => ({
        ...n,
        px: n.x * width,
        py: n.y * height,
      }));

      // Edges
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].px - pts[j].px;
          const dy = pts[i].py - pts[j].py;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.32;
            const isSignal = pts[i].signal || pts[j].signal;
            ctx.strokeStyle = isSignal
              ? `rgba(216, 138, 82, ${alpha * 1.15})`
              : `rgba(146, 150, 155, ${alpha})`;
            ctx.lineWidth = isSignal ? 1 : 0.75;
            ctx.beginPath();
            ctx.moveTo(pts[i].px, pts[i].py);
            ctx.lineTo(pts[j].px, pts[j].py);
            ctx.stroke();
          }
        }
      }

      // Nodes & subtle cursor highlight
      for (const p of pts) {
        const md = Math.hypot(p.px - mouse.x, p.py - mouse.y);
        const near = md < 95;
        ctx.beginPath();
        ctx.arc(p.px, p.py, near ? p.r + 1.4 : p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          p.signal || near ? '#D88A52' : 'rgba(241, 240, 235, 0.55)';
        ctx.fill();

        if (p.signal) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.r + 5, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(216, 138, 82, 0.25)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="relative w-full h-64 sm:h-80 lg:h-[420px] border border-[#303235] bg-[#141618] overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest text-[#92969B] pointer-events-none">
        SIGNAL TOPOLOGY // 34 NODES
      </div>
      <div className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-widest text-[#D88A52] pointer-events-none">
        MANCHESTER · 53.48°N 2.24°W
      </div>
    </div>
  );
}

/* ============================================================================
   6. DISTINCT HOMEPAGE PROJECT VISUAL PREVIEWS (4 Unique Bespoke SVGs)
   ============================================================================ */

function ProjectPreviewVisual({ projectId }) {
  if (projectId === 'financial-causal-kg') {
    return (
      <div className="w-full h-48 bg-[#141618] border border-[#303235] p-4 flex flex-col justify-between">
        <div className="flex justify-between font-mono text-[10px] text-[#92969B] uppercase tracking-wider">
          <span>CAUSAL GRAPH SCHEMATIC</span>
          <span className="text-[#D88A52]">CAUSE → EFFECT (±)</span>
        </div>
        <svg viewBox="0 0 320 120" className="w-full h-32">
          <defs>
            <marker
              id="mini-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#D88A52" />
            </marker>
          </defs>
          <line x1="55" y1="60" x2="145" y2="28" stroke="#D88A52" strokeWidth="1.2" markerEnd="url(#mini-arrow)" />
          <line x1="55" y1="60" x2="145" y2="92" stroke="#92969B" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="165" y1="28" x2="255" y2="55" stroke="#D88A52" strokeWidth="1.2" markerEnd="url(#mini-arrow)" />
          <line x1="165" y1="92" x2="255" y2="65" stroke="#92969B" strokeWidth="1" />
          <circle cx="50" cy="60" r="14" fill="#181A1C" stroke="#D88A52" strokeWidth="1.5" />
          <text x="50" y="63" textAnchor="middle" fill="#F1F0EB" fontSize="8" fontFamily="JetBrains Mono">RATE</text>
          <circle cx="158" cy="28" r="13" fill="#181A1C" stroke="#F1F0EB" strokeWidth="1" />
          <text x="158" y="31" textAnchor="middle" fill="#F1F0EB" fontSize="7" fontFamily="JetBrains Mono">YIELD</text>
          <circle cx="158" cy="92" r="13" fill="#181A1C" stroke="#92969B" strokeWidth="1" />
          <text x="158" y="95" textAnchor="middle" fill="#92969B" fontSize="7" fontFamily="JetBrains Mono">CREDIT</text>
          <circle cx="268" cy="60" r="14" fill="#181A1C" stroke="#D88A52" strokeWidth="1.2" />
          <text x="268" y="63" textAnchor="middle" fill="#F1F0EB" fontSize="7.5" fontFamily="JetBrains Mono">CPI</text>
          <text x="102" y="36" fill="#D88A52" fontSize="9" fontFamily="JetBrains Mono">+</text>
          <text x="102" y="88" fill="#92969B" fontSize="9" fontFamily="JetBrains Mono">−</text>
        </svg>
      </div>
    );
  }

  if (projectId === 'thompson-sampling-mcts') {
    return (
      <div className="w-full h-48 bg-[#141618] border border-[#303235] p-4 flex flex-col justify-between">
        <div className="flex justify-between font-mono text-[10px] text-[#92969B] uppercase tracking-wider">
          <span>POSTERIOR VS UCT BOUNDS</span>
          <span className="text-[#D88A52]">2,300 GAMES</span>
        </div>
        <svg viewBox="0 0 320 120" className="w-full h-32">
          <line x1="20" y1="102" x2="300" y2="102" stroke="#303235" strokeWidth="1" />
          <line x1="20" y1="15" x2="20" y2="102" stroke="#303235" strokeWidth="1" />
          {/* Beta posterior bell 1 */}
          <path
            d="M 35 102 Q 95 98, 125 48 Q 155 98, 215 102"
            fill="rgba(146,150,155,0.12)"
            stroke="#92969B"
            strokeWidth="1.2"
          />
          {/* Beta posterior bell 2 (Thompson) */}
          <path
            d="M 120 102 Q 190 98, 222 26 Q 254 98, 295 102"
            fill="rgba(216,138,82,0.16)"
            stroke="#D88A52"
            strokeWidth="1.5"
          />
          <line x1="222" y1="26" x2="222" y2="102" stroke="#D88A52" strokeWidth="1" strokeDasharray="3 2" />
          <text x="228" y="34" fill="#D88A52" fontSize="8" fontFamily="JetBrains Mono">θ ~ Beta(α,β)</text>
          <text x="58" y="42" fill="#92969B" fontSize="8" fontFamily="JetBrains Mono">UCT Bound</text>
        </svg>
      </div>
    );
  }

  if (projectId === 'south-asian-rag') {
    return (
      <div className="w-full h-48 bg-[#141618] border border-[#303235] p-4 flex flex-col justify-between">
        <div className="flex justify-between font-mono text-[10px] text-[#92969B] uppercase tracking-wider">
          <span>RAG PIPELINE & ABLATION</span>
          <span className="text-[#D88A52]">FAISS → RERANK → QWEN2.5</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          <div className="border border-[#303235] bg-[#181A1C] p-2.5">
            <div className="font-mono text-[9px] text-[#92969B]">01 RETRIEVE</div>
            <div className="font-mono text-xs text-[#F1F0EB] mt-1">FAISS Top-K</div>
            <div className="h-1 w-full bg-[#303235] mt-2">
              <div className="h-1 w-2/3 bg-[#92969B]" />
            </div>
          </div>
          <div className="border border-[#303235] bg-[#181A1C] p-2.5">
            <div className="font-mono text-[9px] text-[#92969B]">02 RERANK</div>
            <div className="font-mono text-xs text-[#F1F0EB] mt-1">Cross-Enc</div>
            <div className="h-1 w-full bg-[#303235] mt-2">
              <div className="h-1 w-4/5 bg-[#D88A52]" />
            </div>
          </div>
          <div className="border border-[#D88A52]/60 bg-[#181A1C] p-2.5">
            <div className="font-mono text-[9px] text-[#D88A52]">03 PROMPT</div>
            <div className="font-mono text-xs text-[#F1F0EB] mt-1">Qwen2.5</div>
            <div className="h-1 w-full bg-[#303235] mt-2">
              <div className="h-1 w-full bg-[#D88A52]" />
            </div>
          </div>
        </div>
        <div className="font-mono text-[10px] text-[#92969B] truncate">
          Finding: Prompt engineering outperformed added retrieval complexity.
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-48 bg-[#141618] border border-[#303235] p-4 flex flex-col justify-between">
      <div className="flex justify-between font-mono text-[10px] text-[#92969B] uppercase tracking-wider">
        <span>END-TO-END ARCHITECTURE</span>
        <span className="text-[#D88A52]">2 PUBLICATIONS</span>
      </div>
      <div className="flex items-center justify-between gap-2 my-auto">
        <div className="border border-[#303235] bg-[#181A1C] px-3 py-2.5 flex-1 text-center">
          <div className="font-mono text-[9px] text-[#92969B]">CLIENT</div>
          <div className="font-mono text-xs text-[#F1F0EB] mt-0.5">Android</div>
        </div>
        <span className="font-mono text-xs text-[#D88A52]">↔</span>
        <div className="border border-[#D88A52]/60 bg-[#181A1C] px-3 py-2.5 flex-1 text-center">
          <div className="font-mono text-[9px] text-[#D88A52]">API</div>
          <div className="font-mono text-xs text-[#F1F0EB] mt-0.5">Flask REST</div>
        </div>
        <span className="font-mono text-xs text-[#D88A52]">↔</span>
        <div className="border border-[#303235] bg-[#181A1C] px-3 py-2.5 flex-1 text-center">
          <div className="font-mono text-[9px] text-[#92969B]">MODELS</div>
          <div className="font-mono text-xs text-[#F1F0EB] mt-0.5">ML + NN</div>
        </div>
      </div>
      <div className="font-mono text-[10px] text-[#92969B]">
        Logistic Regression · KNN · Heuristic Scoring · Neural Network · Gemini API
      </div>
    </div>
  );
}

/* ============================================================================
   7. INTERACTIVE CASE STUDY COMPONENTS (PROJECTS 01–04)
   ============================================================================ */

function FinancialKGExplorer() {
  const [selectedId, setSelectedId] = useState('policy_rate');
  const [polarityFilter, setPolarityFilter] = useState('ALL');
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      step: '01',
      name: 'Policy Ingestion',
      desc: 'Parse unstructured financial policy reports into clean sentence-level segments while retaining document provenance.',
    },
    {
      step: '02',
      name: 'Regex Heuristics',
      desc: 'Apply domain-informed lexical patterns to filter candidate causal statements and reduce downstream inference noise.',
    },
    {
      step: '03',
      name: 'FinBERT Detection',
      desc: 'Fine-tuned FinBERT classifier in PyTorch identifies true financial causal sentences with domain-specific semantic awareness.',
    },
    {
      step: '04',
      name: 'Gemini Extraction',
      desc: 'Gemini API structures detected sentences into explicit Cause → Effect → Polarity (+ / -) triples.',
    },
    {
      step: '05',
      name: 'Source Validation',
      desc: 'Rigorous validation against source documents to verify faithfulness and reject hallucinated or inverted causal links.',
    },
    {
      step: '06',
      name: 'Entity Resolution & PageRank',
      desc: 'Semantic matching merges phrasing variants into canonical nodes; NetworkX PageRank centrality surfaces systemic drivers.',
    },
  ];

  const selectedNode =
    KG_DEMO_NODES.find((n) => n.id === selectedId) || KG_DEMO_NODES[0];

  const filteredEdges = KG_DEMO_EDGES.filter(
    (e) => polarityFilter === 'ALL' || e.polarity === polarityFilter
  );

  const incoming = filteredEdges.filter((e) => e.to === selectedId);
  const outgoing = filteredEdges.filter((e) => e.from === selectedId);

  return (
    <div className="space-y-8">
      <DemoNotice
        label="ILLUSTRATIVE DEMONSTRATION DATA"
        text="Representative financial policy concepts illustrating the Cause → Effect → Polarity structure and entity resolution. Not the full Pangura AI project dataset."
      />

      {/* Interactive Graph + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#303235] bg-[#141618]">
        <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#303235]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#92969B]">
              Interactive Causal Graph — Click any node to inspect
            </span>
            <div className="flex items-center gap-1 font-mono text-[11px]">
              {['ALL', '+', '-'].map((pol) => (
                <button
                  key={pol}
                  type="button"
                  onClick={() => setPolarityFilter(pol)}
                  className={`px-2.5 py-1 border transition-colors ${
                    polarityFilter === pol
                      ? 'border-[#D88A52] text-[#D88A52] bg-[#1E2023]'
                      : 'border-[#303235] text-[#92969B] hover:text-[#F1F0EB]'
                  }`}
                >
                  {pol === 'ALL'
                    ? 'All Edges'
                    : pol === '+'
                    ? '+ Positive'
                    : '− Negative'}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 740 320" className="w-full min-w-[540px] h-auto">
              <defs>
                <marker
                  id="kg-arrow-pos"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#D88A52" />
                </marker>
                <marker
                  id="kg-arrow-neg"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#92969B" />
                </marker>
              </defs>

              {filteredEdges.map((edge, i) => {
                const src = KG_DEMO_NODES.find((n) => n.id === edge.from);
                const dst = KG_DEMO_NODES.find((n) => n.id === edge.to);
                if (!src || !dst) return null;
                const isConnected =
                  edge.from === selectedId || edge.to === selectedId;
                const dx = dst.x - src.x;
                const dy = dst.y - src.y;
                const len = Math.hypot(dx, dy);
                const pad = 34;
                const x1 = src.x + (dx / len) * pad;
                const y1 = src.y + (dy / len) * pad;
                const x2 = dst.x - (dx / len) * pad;
                const y2 = dst.y - (dy / len) * pad;
                const mx = (x1 + x2) / 2;
                const my = (y1 + y2) / 2;

                return (
                  <g key={i} opacity={isConnected ? 1 : 0.28}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={edge.polarity === '+' ? '#D88A52' : '#92969B'}
                      strokeWidth={isConnected ? 1.8 : 1}
                      strokeDasharray={edge.polarity === '-' ? '4 3' : undefined}
                      markerEnd={
                        edge.polarity === '+'
                          ? 'url(#kg-arrow-pos)'
                          : 'url(#kg-arrow-neg)'
                      }
                    />
                    <rect
                      x={mx - 9}
                      y={my - 9}
                      width="18"
                      height="18"
                      fill="#101112"
                      stroke={edge.polarity === '+' ? '#D88A52' : '#303235'}
                    />
                    <text
                      x={mx}
                      y={my + 3.5}
                      textAnchor="middle"
                      fill={edge.polarity === '+' ? '#D88A52' : '#F1F0EB'}
                      fontSize="11"
                      fontFamily="JetBrains Mono"
                    >
                      {edge.polarity === '+' ? '+' : '−'}
                    </text>
                  </g>
                );
              })}

              {KG_DEMO_NODES.map((node) => {
                const active = node.id === selectedId;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={node.x - 56}
                      y={node.y - 18}
                      width="112"
                      height="36"
                      fill={active ? '#1E2023' : '#181A1C'}
                      stroke={active ? '#D88A52' : '#303235'}
                      strokeWidth={active ? 1.8 : 1}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill={active ? '#F1F0EB' : '#92969B'}
                      fontSize="10"
                      fontFamily="JetBrains Mono"
                    >
                      {node.short}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Side Inspector Panel */}
        <div className="lg:col-span-4 p-5 bg-[#181A1C] flex flex-col justify-between space-y-5">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#D88A52] mb-1">
              SELECTED ENTITY
            </div>
            <h4 className="font-heading text-lg font-semibold text-[#F1F0EB]">
              {selectedNode.label}
            </h4>
            <p className="text-xs text-[#92969B] mt-2 leading-relaxed">
              {selectedNode.desc}
            </p>

            <div className="mt-4 pt-4 border-t border-[#303235]">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B]">
                CONCEPTUAL PAGERANK ROLE
              </div>
              <div className="font-mono text-xs text-[#F1F0EB] mt-1">
                {selectedNode.centrality}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#303235]">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B] mb-2">
                ENTITY RESOLUTION CLUSTER (MERGED ALIASES)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.aliases.map((a) => (
                  <span
                    key={a}
                    className="font-mono text-[10px] px-2 py-0.5 border border-[#303235] bg-[#101112] text-[#92969B]"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#303235] space-y-2.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B]">
                DIRECTED TRIPLES ({incoming.length} IN / {outgoing.length} OUT)
              </div>
              {outgoing.map((e, i) => {
                const target = KG_DEMO_NODES.find((n) => n.id === e.to);
                return (
                  <div
                    key={`out-${i}`}
                    className="text-xs border-l-2 border-[#D88A52] pl-2.5 py-0.5"
                  >
                    <div className="font-mono text-[11px] text-[#F1F0EB]">
                      {selectedNode.short} → {target?.short}{' '}
                      <span className="text-[#D88A52]">({e.polarity})</span>
                    </div>
                    <div className="text-[#92969B] text-[11px] mt-0.5">
                      {e.mechanism}
                    </div>
                  </div>
                );
              })}
              {incoming.map((e, i) => {
                const source = KG_DEMO_NODES.find((n) => n.id === e.from);
                return (
                  <div
                    key={`in-${i}`}
                    className="text-xs border-l-2 border-[#303235] pl-2.5 py-0.5"
                  >
                    <div className="font-mono text-[11px] text-[#F1F0EB]">
                      {source?.short} → {selectedNode.short}{' '}
                      <span className="text-[#92969B]">({e.polarity})</span>
                    </div>
                    <div className="text-[#92969B] text-[11px] mt-0.5">
                      {e.mechanism}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Clickable 6-Stage Document Processing Pipeline */}
      <div className="border border-[#303235] bg-[#181A1C] p-5">
        <div className="font-mono text-xs uppercase tracking-wider text-[#92969B] mb-4">
          Document-Processing Pipeline — Select a stage to inspect
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {stages.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={`p-3 text-left border transition-colors ${
                activeStage === idx
                  ? 'border-[#D88A52] bg-[#1E2023]'
                  : 'border-[#303235] bg-[#101112] hover:border-[#92969B]'
              }`}
            >
              <div className="font-mono text-[10px] text-[#D88A52]">{s.step}</div>
              <div className="font-heading text-xs font-medium text-[#F1F0EB] mt-1">
                {s.name}
              </div>
            </button>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-[#303235] text-sm text-[#92969B]">
          <span className="font-mono text-xs text-[#F1F0EB] mr-2">
            [{stages[activeStage].step} / {stages[activeStage].name}]
          </span>
          {stages[activeStage].desc}
        </div>
      </div>
    </div>
  );
}

function ThompsonSamplingDashboard({ onOpenLab }) {
  const [mctsStep, setMctsStep] = useState(0);
  const [simResult, setSimResult] = useState(() =>
    runBanditSimulation({
      probs: BANDIT_PRESETS.close.probs,
      budget: 150,
      cParam: 1.41,
    })
  );

  const mctsSteps = [
    {
      name: '01 / SELECTION',
      desc: 'Traverse from root to a leaf node using a selection policy (UCT deterministic confidence bound vs. Thompson Sampling posterior draw).',
    },
    {
      name: '02 / EXPANSION',
      desc: 'Add one or more unexplored child states to the search tree when a non-terminal leaf node is reached.',
    },
    {
      name: '03 / SIMULATION',
      desc: 'Execute a rollout from the newly expanded state until a terminal game outcome (Connect Four or Hex) is observed.',
    },
    {
      name: '04 / BACKPROPAGATION',
      desc: 'Propagate the rollout reward back up the visited path, updating visit counts and value estimates (or Beta posterior parameters).',
    },
  ];

  const rerun = () => {
    setSimResult(
      runBanditSimulation({
        probs: BANDIT_PRESETS.close.probs,
        budget: 150,
        cParam: 1.41,
      })
    );
  };

  return (
    <div className="space-y-8">
      <DemoNotice
        label="CONCEPTUAL SIMULATION — NOT RAW DISSERTATION METRICS"
        text="Educational in-browser illustration of MCTS mechanics and UCT vs. Thompson Sampling dynamics. Original MSc dissertation evaluated 2,300 controlled games of Connect Four and Hex."
      />

      {/* MCTS 4-Step Cycle */}
      <div className="border border-[#303235] bg-[#181A1C] p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-xs uppercase tracking-wider text-[#92969B]">
            MCTS Search Cycle Explorer
          </span>
          <button
            type="button"
            onClick={() => setMctsStep((s) => (s + 1) % 4)}
            className="font-mono text-[11px] text-[#D88A52] hover:underline flex items-center gap-1"
          >
            <StepForward className="w-3.5 h-3.5" /> Next Phase
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
          {mctsSteps.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setMctsStep(idx)}
              className={`p-3 text-left border transition-colors ${
                mctsStep === idx
                  ? 'border-[#D88A52] bg-[#1E2023]'
                  : 'border-[#303235] bg-[#101112]'
              }`}
            >
              <div className="font-mono text-[11px] text-[#D88A52]">
                {st.name}
              </div>
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#92969B] leading-relaxed">
          {mctsSteps[mctsStep].desc}
        </p>
      </div>

      {/* Side-by-Side Policy Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-[#303235] bg-[#181A1C] p-5">
          <div className="font-mono text-[11px] text-[#92969B] uppercase tracking-wider">
            BASELINE POLICY
          </div>
          <h4 className="font-heading text-lg font-semibold text-[#F1F0EB] mt-1">
            Upper Confidence Bound for Trees (UCT)
          </h4>
          <div className="my-3 p-3 bg-[#101112] border border-[#303235] font-mono text-xs text-[#F1F0EB]">
            a* = argmax_i [ X̄_i + c · √(ln N / n_i) ]
          </div>
          <p className="text-xs text-[#92969B] leading-relaxed">
            Deterministic optimism in the face of uncertainty. Balances empirical
            win rate X̄_i with an exploration bonus scaled by hyperparameter c.
          </p>
        </div>

        <div className="border border-[#D88A52]/60 bg-[#181A1C] p-5">
          <div className="font-mono text-[11px] text-[#D88A52] uppercase tracking-wider">
            BAYESIAN POLICY
          </div>
          <h4 className="font-heading text-lg font-semibold text-[#F1F0EB] mt-1">
            Thompson Sampling
          </h4>
          <div className="my-3 p-3 bg-[#101112] border border-[#303235] font-mono text-xs text-[#D88A52]">
            θ_i ~ Posterior(α_i, β_i) ; a* = argmax_i θ_i
          </div>
          <p className="text-xs text-[#92969B] leading-relaxed">
            Probability matching via posterior sampling. Actions with wide
            uncertainty naturally receive exploratory draws without requiring a
            fixed confidence constant.
          </p>
        </div>
      </div>

      {/* Miniature Interactive Run */}
      <div className="border border-[#303235] bg-[#141618] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#F1F0EB]">
              Conceptual 150-Trial Exploration vs. Exploitation Trace
            </div>
            <div className="font-mono text-[11px] text-[#92969B]">
              Illustrative 4-node decision tree (Close Contenders preset)
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={rerun}
              className="px-3 py-1.5 border border-[#303235] bg-[#181A1C] hover:border-[#D88A52] font-mono text-xs text-[#F1F0EB] flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#D88A52]" /> Re-sample
            </button>
            <button
              type="button"
              onClick={onOpenLab}
              className="px-3 py-1.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-medium flex items-center gap-1.5 hover:opacity-90"
            >
              Open Full Experiment Lab <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <MiniRewardCurve curve={simResult.curve} />
      </div>
    </div>
  );
}

function MiniRewardCurve({ curve }) {
  const width = 640;
  const height = 160;
  const padL = 36;
  const padR = 16;
  const padT = 16;
  const padB = 26;
  const maxStep = curve[curve.length - 1]?.step || 1;

  const toX = (s) => padL + (s / maxStep) * (width - padL - padR);
  const toY = (v) => padT + (1 - Math.min(1, Math.max(0, v))) * (height - padT - padB);

  const tsPath = curve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.step)} ${toY(pt.tsAvg)}`)
    .join(' ');
  const uctPath = curve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.step)} ${toY(pt.uctAvg)}`)
    .join(' ');

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[460px] h-auto">
        {[0.25, 0.5, 0.75].map((tick) => (
          <g key={tick}>
            <line
              x1={padL}
              y1={toY(tick)}
              x2={width - padR}
              y2={toY(tick)}
              stroke="#303235"
              strokeDasharray="3 3"
            />
            <text
              x={padL - 6}
              y={toY(tick) + 3}
              textAnchor="end"
              fill="#92969B"
              fontSize="9"
              fontFamily="JetBrains Mono"
            >
              {tick.toFixed(2)}
            </text>
          </g>
        ))}
        <path d={uctPath} fill="none" stroke="#92969B" strokeWidth="1.6" />
        <path d={tsPath} fill="none" stroke="#D88A52" strokeWidth="2" />
        <text x={padL} y={height - 6} fill="#92969B" fontSize="9" fontFamily="JetBrains Mono">
          Step 1
        </text>
        <text
          x={width - padR}
          y={height - 6}
          textAnchor="end"
          fill="#92969B"
          fontSize="9"
          fontFamily="JetBrains Mono"
        >
          Step {maxStep}
        </text>
      </svg>
      <div className="flex items-center gap-6 mt-2 font-mono text-[11px]">
        <span className="flex items-center gap-2 text-[#D88A52]">
          <span className="w-4 h-0.5 bg-[#D88A52] inline-block" /> Thompson Sampling (Avg Reward)
        </span>
        <span className="flex items-center gap-2 text-[#92969B]">
          <span className="w-4 h-0.5 bg-[#92969B] inline-block" /> UCT (Avg Reward)
        </span>
      </div>
    </div>
  );
}

function RAGPipelineExplorer() {
  const [selectedQueryId, setSelectedQueryId] = useState(RAG_DEMO_QUERIES[0].id);
  const [rerankEnabled, setRerankEnabled] = useState(true);
  const [activeStage, setActiveStage] = useState(3);

  const pipelineStages = [
    { label: '01 USER QUERY', detail: 'Domain-specific culinary question enters the pipeline.' },
    { label: '02 DOCUMENT RETRIEVAL', detail: 'Query is embedded into dense vector space.' },
    { label: '03 FAISS VECTOR SEARCH', detail: 'Fast approximate nearest-neighbour retrieval returns Top-K candidate chunks.' },
    { label: '04 CROSS-ENCODER RERANKING', detail: 'Jointly encodes (query, chunk) pairs to re-score true semantic relevance.' },
    { label: '05 CONTEXT CONSTRUCTION', detail: 'Top-ranked chunks are assembled into a structured, grounded prompt template.' },
    { label: '06 QWEN2.5 RESPONSE', detail: 'Qwen2.5 generates a domain-grounded answer constrained to retrieved evidence.' },
  ];

  const current =
    RAG_DEMO_QUERIES.find((q) => q.id === selectedQueryId) || RAG_DEMO_QUERIES[0];

  const orderedChunks = useMemo(() => {
    return [...current.chunks].sort((a, b) =>
      rerankEnabled ? a.rerankRank - b.rerankRank : a.faissRank - b.faissRank
    );
  }, [current, rerankEnabled]);

  return (
    <div className="space-y-8">
      {/* Prominent Verified Ablation Finding */}
      <div className="border-l-2 border-[#D88A52] bg-[#181A1C] border-y border-r border-y-[#303235] border-r-[#303235] p-6">
        <div className="font-mono text-[11px] uppercase tracking-widest text-[#D88A52] mb-2">
          KEY VERIFIED ABLATION FINDING
        </div>
        <p className="font-heading text-xl sm:text-2xl font-medium text-[#F1F0EB] leading-snug">
          “Prompt engineering outperformed increased retrieval complexity on
          semantic and composite evaluation metrics.”
        </p>
        <p className="text-sm text-[#92969B] mt-3 leading-relaxed">
          Evaluated systematically across chunking strategies, retrieval
          complexity (FAISS + cross-encoder reranking), and prompting designs—demonstrating
          why empirical evaluation matters more than adding architectural layers
          on intuition.
        </p>
      </div>

      {/* Clickable 6-Stage Pipeline */}
      <div className="border border-[#303235] bg-[#181A1C] p-5">
        <div className="font-mono text-xs uppercase tracking-wider text-[#92969B] mb-4">
          6-Stage RAG Pipeline Architecture
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {pipelineStages.map((st, i) => (
            <button
              key={st.label}
              type="button"
              onClick={() => setActiveStage(i)}
              className={`p-3 text-left border transition-colors ${
                activeStage === i
                  ? 'border-[#D88A52] bg-[#1E2023]'
                  : 'border-[#303235] bg-[#101112]'
              }`}
            >
              <div className="font-mono text-[10px] text-[#D88A52]">
                {st.label}
              </div>
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#92969B]">
          {pipelineStages[activeStage].detail}
        </p>
      </div>

      {/* Self-Contained Interactive Playground */}
      <DemoNotice
        label="SELF-CONTAINED FRONTEND DEMONSTRATION"
        text="Uses curated illustrative South Asian culinary passages to demonstrate FAISS retrieval vs. Cross-Encoder reranking. No live LLM backend is running."
      />

      <div className="border border-[#303235] bg-[#141618] p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {RAG_DEMO_QUERIES.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setSelectedQueryId(q.id)}
                className={`px-3 py-1.5 font-mono text-xs border transition-colors ${
                  selectedQueryId === q.id
                    ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                    : 'border-[#303235] bg-[#181A1C] text-[#92969B] hover:text-[#F1F0EB]'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRerankEnabled((r) => !r)}
            className={`px-3 py-1.5 font-mono text-xs border transition-colors ${
              rerankEnabled
                ? 'border-[#D88A52] bg-[#D88A52] text-[#101112] font-medium'
                : 'border-[#303235] bg-[#181A1C] text-[#F1F0EB]'
            }`}
          >
            Cross-Encoder Reranking: {rerankEnabled ? 'ON' : 'OFF (FAISS Only)'}
          </button>
        </div>

        <div className="p-3.5 bg-[#101112] border border-[#303235]">
          <div className="font-mono text-[10px] text-[#92969B] uppercase">
            ACTIVE QUERY
          </div>
          <div className="text-sm text-[#F1F0EB] mt-1">{current.query}</div>
        </div>

        <div className="space-y-2">
          {orderedChunks.map((chunk, idx) => {
            const delta = chunk.faissRank - chunk.rerankRank;
            return (
              <div
                key={chunk.id}
                className={`p-3.5 border transition-colors ${
                  idx < 2
                    ? 'border-[#D88A52]/60 bg-[#181A1C]'
                    : 'border-[#303235] bg-[#101112]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#D88A52]">
                      #{idx + 1}
                    </span>
                    <span className="font-mono text-[11px] text-[#92969B]">
                      {chunk.id}
                    </span>
                    <span className="text-sm font-medium text-[#F1F0EB]">
                      {chunk.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    {rerankEnabled && delta !== 0 && (
                      <span
                        className={
                          delta > 0 ? 'text-[#D88A52]' : 'text-[#92969B]'
                        }
                      >
                        {delta > 0 ? `↑ +${delta}` : `↓ ${delta}`}
                      </span>
                    )}
                    <span className="text-[#92969B]">
                      {rerankEnabled
                        ? `Rerank: ${chunk.rerankScore.toFixed(2)}`
                        : `FAISS: ${chunk.faissScore.toFixed(2)}`}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#92969B] leading-relaxed">
                  {chunk.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="p-4 border border-[#303235] bg-[#181A1C]">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#D88A52] mb-1.5">
            ILLUSTRATIVE GROUNDED SYNTHESIS (TOP-2 CONTEXT)
          </div>
          <p className="text-sm text-[#F1F0EB] leading-relaxed">
            {current.structuredResponse}
          </p>
        </div>
      </div>
    </div>
  );
}

function CareerCompassArchitecture() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [workflowStep, setWorkflowStep] = useState(0);

  const layers = [
    {
      code: 'LAYER 01',
      name: 'Java Android Client',
      stack: 'Java · Android',
      desc: 'Mobile interface capturing student/candidate academic and skill profiles, displaying placement predictions, admission forecasts, and personalised job recommendations.',
    },
    {
      code: 'LAYER 02',
      name: 'Flask RESTful API',
      stack: 'Python · Flask',
      desc: 'Stateless REST backend orchestrating request validation, feature preprocessing, model inference calls, and structured JSON responses to the Android client.',
    },
    {
      code: 'LAYER 03',
      name: 'Predictive ML Engine',
      stack: 'Logistic Regression · KNN · Heuristic Scoring · Neural Network',
      desc: 'Dual modelling core: Logistic Regression, KNN, and heuristic match scoring power placement prediction and role matching, while a neural network forecasts university admissions.',
    },
    {
      code: 'LAYER 04',
      name: 'Generative Guidance',
      stack: 'Gemini API',
      desc: 'Augments quantitative predictions with tailored career development guidance aligned to the candidate’s profile and target roles.',
    },
  ];

  const workflow = [
    'Candidate submits academic history, skills, and career preferences via the Android client.',
    'Flask REST API validates payload and transforms attributes into model-ready feature vectors.',
    'Placement pipeline evaluates readiness using Logistic Regression, KNN, and heuristic match scoring.',
    'Neural network model computes postgraduate university admission forecasts.',
    'Gemini API synthesises structured predictions into actionable career development guidance returned to the mobile app.',
  ];

  return (
    <div className="space-y-8">
      <DemoNotice
        label="ILLUSTRATIVE ARCHITECTURE & WORKFLOW WALKTHROUGH"
        text="Interactive architectural trace of the Career Compass system documented in ICOFE 2024 and ICAMC 2025."
      />

      {/* Clickable 4-Layer Architecture */}
      <div className="border border-[#303235] bg-[#181A1C] p-5">
        <div className="font-mono text-xs uppercase tracking-wider text-[#92969B] mb-4">
          System Architecture — Click a layer to inspect
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {layers.map((layer, idx) => (
            <button
              key={layer.code}
              type="button"
              onClick={() => setActiveLayer(idx)}
              className={`p-4 text-left border transition-colors ${
                activeLayer === idx
                  ? 'border-[#D88A52] bg-[#1E2023]'
                  : 'border-[#303235] bg-[#101112]'
              }`}
            >
              <div className="font-mono text-[10px] text-[#D88A52]">
                {layer.code}
              </div>
              <div className="font-heading text-sm font-semibold text-[#F1F0EB] mt-1">
                {layer.name}
              </div>
              <div className="font-mono text-[10px] text-[#92969B] mt-2">
                {layer.stack}
              </div>
            </button>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-[#303235] text-sm text-[#92969B] leading-relaxed">
          <span className="font-mono text-xs text-[#F1F0EB] mr-2">
            [{layers[activeLayer].name}]
          </span>
          {layers[activeLayer].desc}
        </div>
      </div>

      {/* Placement & Recommendation Workflow */}
      <div className="border border-[#303235] bg-[#141618] p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-xs uppercase tracking-wider text-[#92969B]">
            End-to-End Inference Trace
          </span>
          <button
            type="button"
            onClick={() => setWorkflowStep((s) => (s + 1) % workflow.length)}
            className="font-mono text-xs text-[#D88A52] hover:underline flex items-center gap-1"
          >
            <StepForward className="w-3.5 h-3.5" /> Step Forward
          </button>
        </div>
        <div className="space-y-2">
          {workflow.map((text, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setWorkflowStep(idx)}
              className={`w-full text-left px-4 py-3 border flex items-start gap-3 transition-colors ${
                workflowStep === idx
                  ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                  : 'border-[#303235] bg-[#181A1C] text-[#92969B]'
              }`}
            >
              <span className="font-mono text-xs text-[#D88A52] shrink-0">
                0{idx + 1}
              </span>
              <span className="text-sm">{text}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Peer-Reviewed Publications Callout */}
      <div className="border border-[#303235] bg-[#181A1C] p-5">
        <div className="font-mono text-[11px] uppercase tracking-widest text-[#D88A52] mb-3">
          ASSOCIATED PEER-REVIEWED PUBLICATIONS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PUBLICATIONS.map((pub) => (
            <a
              key={pub.id}
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border border-[#303235] bg-[#101112] hover:border-[#D88A52] transition-colors block"
            >
              <div className="font-mono text-[10px] text-[#92969B]">
                {pub.venue}
              </div>
              <div className="font-heading text-sm font-medium text-[#F1F0EB] mt-1">
                {pub.title}
              </div>
              <div className="font-mono text-xs text-[#D88A52] mt-3 inline-flex items-center gap-1">
                {pub.linkLabel} <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   8. THE EXPERIMENT LAB (MODULE A: BAYESIAN LAB & MODULE B: RAG EVAL LAB)
   ============================================================================ */

function BayesianDecisionLab() {
  const [policyMode, setPolicyMode] = useState('both'); // 'ts' | 'uct' | 'both'
  const [cParam, setCParam] = useState(1.41);
  const [budget, setBudget] = useState(200);
  const [presetKey, setPresetKey] = useState('close');
  const [sim, setSim] = useState(() =>
    runBanditSimulation({
      probs: BANDIT_PRESETS.close.probs,
      budget: 200,
      cParam: 1.41,
    })
  );

  const preset = BANDIT_PRESETS[presetKey];

  const handleRun = useCallback(() => {
    setSim(
      runBanditSimulation({
        probs: BANDIT_PRESETS[presetKey].probs,
        budget,
        cParam,
      })
    );
  }, [presetKey, budget, cParam]);

  const maxPulls = Math.max(1, ...sim.tsPulls, ...sim.uctPulls);

  return (
    <div className="space-y-6">
      <DemoNotice
        label="EDUCATIONAL SIMULATION"
        text="Real-time Beta-Bernoulli multi-armed bandit / tree-node simulation running in your browser via Marsaglia-Tsang Beta sampling and exact UCT. Distinct from the original 2,300-game Connect Four & Hex MSc dissertation data."
      />

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border border-[#303235] bg-[#181A1C] p-5">
        <div className="md:col-span-3 space-y-2">
          <label className="block font-mono text-[11px] uppercase tracking-wider text-[#92969B]">
            Policy View
          </label>
          <div className="flex flex-col gap-1.5">
            {[
              { id: 'both', label: 'Side-by-Side Comparison' },
              { id: 'ts', label: 'Thompson Sampling' },
              { id: 'uct', label: 'UCT Only' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPolicyMode(opt.id)}
                className={`px-3 py-1.5 text-left font-mono text-xs border transition-colors ${
                  policyMode === opt.id
                    ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                    : 'border-[#303235] bg-[#101112] text-[#92969B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 space-y-2">
          <label className="block font-mono text-[11px] uppercase tracking-wider text-[#92969B]">
            Reward Difficulty
          </label>
          <div className="flex flex-col gap-1.5">
            {Object.entries(BANDIT_PRESETS).map(([key, val]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPresetKey(key)}
                className={`px-3 py-1.5 text-left font-mono text-xs border transition-colors ${
                  presetKey === key
                    ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                    : 'border-[#303235] bg-[#101112] text-[#92969B]'
                }`}
              >
                {val.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 space-y-4">
          <div>
            <div className="flex justify-between font-mono text-xs mb-1.5">
              <span className="text-[#92969B]">UCT Exploration (c)</span>
              <span className="text-[#D88A52]">{cParam.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="2.5"
              step="0.05"
              value={cParam}
              onChange={(e) => setCParam(parseFloat(e.target.value))}
              className="w-full accent-[#D88A52]"
            />
          </div>
          <div>
            <div className="flex justify-between font-mono text-xs mb-1.5">
              <span className="text-[#92969B]">Simulation Budget</span>
              <span className="text-[#D88A52]">{budget} trials</span>
            </div>
            <input
              type="range"
              min="50"
              max="500"
              step="25"
              value={budget}
              onChange={(e) => setBudget(parseInt(e.target.value, 10))}
              className="w-full accent-[#D88A52]"
            />
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col justify-end gap-2">
          <button
            type="button"
            onClick={handleRun}
            className="w-full px-4 py-2.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 flex items-center justify-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" /> Run
          </button>
          <button
            type="button"
            onClick={() => {
              setCParam(1.41);
              setBudget(200);
              setPresetKey('close');
              setSim(
                runBanditSimulation({
                  probs: BANDIT_PRESETS.close.probs,
                  budget: 200,
                  cParam: 1.41,
                })
              );
            }}
            className="w-full px-4 py-2 border border-[#303235] bg-[#101112] text-[#92969B] hover:text-[#F1F0EB] font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Selection Distribution Bar Chart */}
        <div className="border border-[#303235] bg-[#141618] p-5">
          <div className="font-mono text-xs uppercase tracking-wider text-[#F1F0EB] mb-1">
            Selection Distribution by Candidate Node
          </div>
          <div className="font-mono text-[11px] text-[#92969B] mb-5">
            How each policy allocates {budget} trials across nodes
          </div>

          <div className="space-y-4">
            {preset.names.map((name, i) => (
              <div key={name} className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-[#F1F0EB]">
                    {name}{' '}
                    <span className="text-[#92969B]">
                      (true p = {preset.probs[i].toFixed(2)})
                    </span>
                  </span>
                  <span className="text-[#92969B]">
                    {policyMode !== 'uct' && `TS: ${sim.tsPulls[i]}`}
                    {policyMode === 'both' && ' · '}
                    {policyMode !== 'ts' && `UCT: ${sim.uctPulls[i]}`}
                  </span>
                </div>
                {policyMode !== 'uct' && (
                  <div className="h-2.5 bg-[#1E2023] w-full">
                    <div
                      className="h-2.5 bg-[#D88A52] transition-all duration-300"
                      style={{ width: `${(sim.tsPulls[i] / maxPulls) * 100}%` }}
                    />
                  </div>
                )}
                {policyMode !== 'ts' && (
                  <div className="h-2.5 bg-[#1E2023] w-full">
                    <div
                      className="h-2.5 bg-[#92969B] transition-all duration-300"
                      style={{ width: `${(sim.uctPulls[i] / maxPulls) * 100}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Cumulative Average Reward Curve */}
        <div className="border border-[#303235] bg-[#141618] p-5 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#F1F0EB] mb-1">
              Cumulative Average Reward Convergence
            </div>
            <div className="font-mono text-[11px] text-[#92969B] mb-4">
              Final Avg — TS: {sim.tsFinalAvg.toFixed(3)} · UCT:{' '}
              {sim.uctFinalAvg.toFixed(3)}
            </div>
          </div>
          <MiniRewardCurve curve={sim.curve} />
        </div>
      </div>

      {/* Posterior / UCB Readout Table */}
      <div className="border border-[#303235] bg-[#181A1C] overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-[#303235] text-[#92969B]">
              <th className="py-3 px-4">NODE</th>
              <th className="py-3 px-4">HIDDEN TRUE p</th>
              <th className="py-3 px-4">TS PULLS</th>
              <th className="py-3 px-4">TS POSTERIOR MEAN</th>
              <th className="py-3 px-4">UCT PULLS</th>
              <th className="py-3 px-4">UCT EMPIRICAL MEAN</th>
            </tr>
          </thead>
          <tbody>
            {preset.names.map((name, i) => {
              const tsMean = sim.tsAlpha[i] / (sim.tsAlpha[i] + sim.tsBeta[i]);
              const uctMean =
                sim.uctPulls[i] > 0 ? sim.uctRewards[i] / sim.uctPulls[i] : 0;
              return (
                <tr
                  key={name}
                  className="border-b border-[#303235]/60 last:border-b-0"
                >
                  <td className="py-3 px-4 text-[#F1F0EB]">{name}</td>
                  <td className="py-3 px-4 text-[#D88A52]">
                    {preset.probs[i].toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-[#F1F0EB]">{sim.tsPulls[i]}</td>
                  <td className="py-3 px-4 text-[#F1F0EB]">
                    {tsMean.toFixed(3)}
                  </td>
                  <td className="py-3 px-4 text-[#92969B]">{sim.uctPulls[i]}</td>
                  <td className="py-3 px-4 text-[#92969B]">
                    {uctMean.toFixed(3)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RAGEvaluationLab() {
  const [queryId, setQueryId] = useState(RAG_DEMO_QUERIES[0].id);
  const [chunkMode, setChunkMode] = useState('fine'); // 'fine' | 'coarse'
  const [rerankOn, setRerankOn] = useState(true);
  const [promptMode, setPromptMode] = useState('structured'); // 'basic' | 'structured'

  const item =
    RAG_DEMO_QUERIES.find((q) => q.id === queryId) || RAG_DEMO_QUERIES[0];

  const faissList = useMemo(
    () => [...item.chunks].sort((a, b) => a.faissRank - b.faissRank),
    [item]
  );
  const rerankedList = useMemo(
    () => [...item.chunks].sort((a, b) => a.rerankRank - b.rerankRank),
    [item]
  );

  const activeTop2 = (rerankOn ? rerankedList : faissList).slice(0, 2);

  return (
    <div className="space-y-6">
      <DemoNotice
        label="SELF-CONTAINED DEMONSTRATION"
        text="Uses curated illustrative South Asian culinary passages to demonstrate chunking, cross-encoder reranking shifts, and prompt sensitivity. No live LLM backend."
      />

      {/* Pipeline Controls */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 border border-[#303235] bg-[#181A1C] p-5">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B] mb-2">
            01 / Domain Query
          </div>
          <div className="space-y-1.5">
            {RAG_DEMO_QUERIES.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setQueryId(q.id)}
                className={`w-full text-left px-2.5 py-1.5 font-mono text-[11px] border ${
                  queryId === q.id
                    ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                    : 'border-[#303235] bg-[#101112] text-[#92969B]'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B] mb-2">
            02 / Chunking Granularity
          </div>
          <div className="space-y-1.5">
            {[
              { id: 'fine', label: 'Fine-Grained (~150 tok)' },
              { id: 'coarse', label: 'Coarse (~400 tok)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setChunkMode(opt.id)}
                className={`w-full text-left px-2.5 py-1.5 font-mono text-[11px] border ${
                  chunkMode === opt.id
                    ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                    : 'border-[#303235] bg-[#101112] text-[#92969B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B] mb-2">
            03 / Retrieval Stage
          </div>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => setRerankOn(false)}
              className={`w-full text-left px-2.5 py-1.5 font-mono text-[11px] border ${
                !rerankOn
                  ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                  : 'border-[#303235] bg-[#101112] text-[#92969B]'
              }`}
            >
              Bi-Encoder FAISS Only
            </button>
            <button
              type="button"
              onClick={() => setRerankOn(true)}
              className={`w-full text-left px-2.5 py-1.5 font-mono text-[11px] border ${
                rerankOn
                  ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                  : 'border-[#303235] bg-[#101112] text-[#92969B]'
              }`}
            >
              FAISS + Cross-Encoder
            </button>
          </div>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B] mb-2">
            04 / Prompt Strategy
          </div>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => setPromptMode('basic')}
              className={`w-full text-left px-2.5 py-1.5 font-mono text-[11px] border ${
                promptMode === 'basic'
                  ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                  : 'border-[#303235] bg-[#101112] text-[#92969B]'
              }`}
            >
              Basic Zero-Shot Prompt
            </button>
            <button
              type="button"
              onClick={() => setPromptMode('structured')}
              className={`w-full text-left px-2.5 py-1.5 font-mono text-[11px] border ${
                promptMode === 'structured'
                  ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                  : 'border-[#303235] bg-[#101112] text-[#92969B]'
              }`}
            >
              Structured Domain Prompt
            </button>
          </div>
        </div>
      </div>

      {/* Before vs After Reranking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-[#303235] bg-[#141618] p-5">
          <div className="font-mono text-xs uppercase tracking-wider text-[#92969B] mb-3">
            BEFORE: Bi-Encoder FAISS Order
          </div>
          <div className="space-y-2">
            {faissList.map((c) => (
              <div
                key={c.id}
                className="p-3 border border-[#303235] bg-[#181A1C] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="font-mono text-xs text-[#92969B] mr-2">
                    #{c.faissRank}
                  </span>
                  <span className="text-xs text-[#F1F0EB]">{c.title}</span>
                </div>
                <span className="font-mono text-[11px] text-[#92969B] shrink-0">
                  sim {c.faissScore.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#D88A52]/50 bg-[#141618] p-5">
          <div className="font-mono text-xs uppercase tracking-wider text-[#D88A52] mb-3">
            AFTER: Cross-Encoder Reranked Order
          </div>
          <div className="space-y-2">
            {rerankedList.map((c) => {
              const delta = c.faissRank - c.rerankRank;
              return (
                <div
                  key={c.id}
                  className="p-3 border border-[#303235] bg-[#181A1C] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-[#D88A52] mr-2">
                      #{c.rerankRank}
                    </span>
                    <span className="text-xs text-[#F1F0EB]">{c.title}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px] shrink-0">
                    {delta !== 0 && (
                      <span
                        className={
                          delta > 0 ? 'text-[#D88A52]' : 'text-[#92969B]'
                        }
                      >
                        {delta > 0 ? `↑ +${delta}` : `↓ ${delta}`}
                      </span>
                    )}
                    <span className="text-[#F1F0EB]">
                      rel {c.rerankScore.toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Assembled Prompt + Takeaway */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 border border-[#303235] bg-[#181A1C] p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#D88A52] mb-2">
            ASSEMBLED PROMPT PREVIEW ({chunkMode.toUpperCase()} CHUNKS ·{' '}
            {rerankOn ? 'RERANKED' : 'FAISS ONLY'})
          </div>
          <pre className="p-3.5 bg-[#101112] border border-[#303235] font-mono text-[11px] text-[#92969B] whitespace-pre-wrap leading-relaxed">
            {promptMode === 'structured'
              ? `SYSTEM: You are a South Asian culinary researcher. Ground your answer strictly in the retrieved context. Contrast regional techniques, fat mediums, and chemical mechanisms explicitly.\n\nCONTEXT:\n[1] ${activeTop2[0].title}: ${activeTop2[0].text}\n[2] ${activeTop2[1].title}: ${activeTop2[1].text}\n\nQUERY: ${item.query}`
              : `Answer the question using the text below.\n\n${activeTop2[0].text}\n\nQuestion: ${item.query}`}
          </pre>
          <div className="mt-4 pt-4 border-t border-[#303235]">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B] mb-1">
              ILLUSTRATIVE OUTPUT ({promptMode.toUpperCase()} PROMPT)
            </div>
            <p className="text-sm text-[#F1F0EB] leading-relaxed">
              {promptMode === 'structured'
                ? item.structuredResponse
                : item.basicResponse}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 border border-[#303235] bg-[#181A1C] p-5 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#D88A52] mb-2">
              ANALYTICAL TAKEAWAY
            </div>
            <h4 className="font-heading text-lg font-semibold text-[#F1F0EB] mb-3">
              Why retrieval complexity alone is not enough
            </h4>
            <p className="text-sm text-[#92969B] leading-relaxed">
              Even when a cross-encoder promotes the exact right passage from
              rank #4 to rank #1, an under-specified prompt can still cause a
              model to produce shallow or generic summaries.
            </p>
            <p className="text-sm text-[#92969B] leading-relaxed mt-3">
              In the South Asian Culinary Encyclopedia ablation study,{' '}
              <span className="text-[#F1F0EB]">
                prompt engineering outperformed increased retrieval complexity
                on semantic and composite evaluation metrics
              </span>
              —reinforcing that evaluation must test every layer of the stack.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   9. CV MODAL (Verified Brief Data — Print-to-PDF & Download HTML)
   ============================================================================ */

function CVModal({ open, onClose }) {
  if (!open) return null;

  const handleDownloadHTML = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Preetish Majumdar — CV</title>
<style>
  body { font-family: Inter, -apple-system, sans-serif; color: #111; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
  h1 { margin: 0; font-size: 26px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.12em; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-top: 24px; }
  .meta { color: #555; font-size: 13px; margin-top: 4px; }
  ul { padding-left: 18px; margin-top: 6px; }
  li { margin-bottom: 4px; font-size: 13.5px; }
  .row { display: flex; justify-content: space-between; font-weight: 600; margin-top: 12px; font-size: 14px; }
  .sub { color: #555; font-size: 13px; }
</style>
</head>
<body>
  <h1>Preetish Majumdar</h1>
  <div class="meta">Data Scientist & Analyst · Manchester, United Kingdom · preetishmajumdar@gmail.com · linkedin.com/in/preetishmajumdar · github.com/PreetishMajumdar</div>
  <h2>Summary</h2>
  <p style="font-size:13.5px;">Data Scientist and Analyst with an MSc in Data Science (Distinction, University of Manchester) and a BTech in Computer Science, turning messy data into decisions through Python and SQL pipelines, Power BI dashboards, applied machine learning, evaluated RAG systems, and Bayesian experimentation.</p>
  <h2>Experience</h2>
  ${EXPERIENCE.map(
    (e) =>
      `<div class="row"><span>${e.role} — ${e.organisation}</span><span>${e.period}</span></div><div class="sub">${e.location}</div><ul>${e.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`
  ).join('')}
  <h2>Education</h2>
  ${EDUCATION.map(
    (ed) =>
      `<div class="row"><span>${ed.institution} — ${ed.degree} (${ed.grade})</span><span>${ed.period}</span></div><div class="sub">${ed.note}</div>`
  ).join('')}
  <h2>Selected Projects</h2>
  <ul>${PROJECTS.map((p) => `<li><strong>${p.title} (${p.year}):</strong> ${p.summary}</li>`).join('')}</ul>
  <h2>Publications</h2>
  <ul>${PUBLICATIONS.map((p) => `<li>${p.title} — ${p.venue} (${p.url})</li>`).join('')}</ul>
  <h2>Core Skills</h2>
  <ul>${SKILLS_CORE.map((s) => `<li><strong>${s.category}:</strong> ${s.items.join(', ')}</li>`).join('')}</ul>
  <p style="font-size:12.5px;color:#555;"><strong>Working Knowledge / Familiarity:</strong> ${SKILLS_WORKING.join(', ')}</p>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Preetish_Majumdar_CV.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div className="bg-[#181A1C] border border-[#303235] w-full max-w-3xl max-h-[88vh] flex flex-col">
        <div className="px-5 py-4 border-b border-[#303235] flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#D88A52]">
              CURRICULUM VITAE PREVIEW
            </div>
            <div className="font-heading text-base font-semibold text-[#F1F0EB]">
              Preetish Majumdar — Data Scientist & Analyst
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadHTML}
              className="px-3 py-1.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-medium flex items-center gap-1.5 hover:opacity-90"
            >
              <Download className="w-3.5 h-3.5" /> Download HTML
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 border border-[#303235] text-[#F1F0EB] font-mono text-xs flex items-center gap-1.5 hover:border-[#D88A52]"
            >
              <Printer className="w-3.5 h-3.5" /> Print / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV Modal"
              className="p-1.5 text-[#92969B] hover:text-[#F1F0EB]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-sm text-[#92969B]">
          <div className="p-3 border border-[#303235] bg-[#101112] font-mono text-[11px] text-[#92969B]">
            Generated strictly from verified portfolio brief data. A static PDF
            file can be swapped into this download action at deployment.
          </div>

          <div>
            <h3 className="font-heading text-xl font-semibold text-[#F1F0EB]">
              {PROFILE.name}
            </h3>
            <p className="font-mono text-xs text-[#92969B] mt-1">
              {PROFILE.role} · {PROFILE.location} · {PROFILE.email}
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#D88A52] mb-2">
              EXPERIENCE
            </div>
            {EXPERIENCE.map((exp) => (
              <div key={exp.organisation} className="mb-4">
                <div className="flex flex-wrap justify-between text-[#F1F0EB] font-medium">
                  <span>
                    {exp.role} — {exp.organisation}
                  </span>
                  <span className="font-mono text-xs text-[#92969B]">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#D88A52] mb-2">
              EDUCATION
            </div>
            {EDUCATION.map((ed) => (
              <div key={ed.institution} className="mb-3">
                <div className="flex flex-wrap justify-between text-[#F1F0EB] font-medium">
                  <span>
                    {ed.institution} — {ed.degree} ({ed.grade})
                  </span>
                  <span className="font-mono text-xs text-[#92969B]">
                    {ed.period}
                  </span>
                </div>
                <p className="text-xs mt-0.5">{ed.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   10. CONTACT SECTION (Real mailto, Copy Email, Honest Mailto Composer)
   ============================================================================ */

function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState('Data Science / Analytics Role');
  const [note, setNote] = useState('');

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[The Evidence Lab] ${topic}`
  )}&body=${encodeURIComponent(note || 'Hi Preetish,\n\n')}`;

  return (
    <section id="contact" className="border-t border-[#303235] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="06"
          label="CONTACT"
          title="Have a problem worth investigating?"
          subtitle="I'm open to opportunities across data science, analytics, machine learning and AI engineering. If you're working on an interesting problem, I'd be happy to talk."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="border border-[#303235] bg-[#181A1C] p-5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#92969B]">
                DIRECT EMAIL
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-sm text-[#F1F0EB] hover:text-[#D88A52] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-2.5 py-1 border border-[#303235] bg-[#101112] font-mono text-[11px] text-[#92969B] hover:text-[#F1F0EB] hover:border-[#D88A52] flex items-center gap-1 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D88A52]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#303235] bg-[#181A1C] p-4 hover:border-[#D88A52] transition-colors flex items-center justify-between"
              >
                <span className="font-mono text-xs text-[#F1F0EB] flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-[#D88A52]" /> LinkedIn
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#92969B]" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#303235] bg-[#181A1C] p-4 hover:border-[#D88A52] transition-colors flex items-center justify-between"
              >
                <span className="font-mono text-xs text-[#F1F0EB] flex items-center gap-2">
                  <Github className="w-4 h-4 text-[#D88A52]" /> GitHub
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#92969B]" />
              </a>
            </div>

            <div className="border border-[#303235] bg-[#141618] p-5 space-y-2">
              <div className="font-mono text-xs text-[#F1F0EB] flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D88A52]" />{' '}
                {PROFILE.location}
              </div>
              <p className="text-xs text-[#92969B] leading-relaxed">
                {PROFILE.availability}
              </p>
            </div>
          </div>

          {/* Honest Mailto Brief Composer */}
          <div className="lg:col-span-7 border border-[#303235] bg-[#181A1C] p-6">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#D88A52] mb-1">
              MAILTO INQUIRY COMPOSER
            </div>
            <p className="text-xs text-[#92969B] mb-5">
              Draft a quick note below. Clicking the button opens your default
              email client with the message pre-filled (no form data is stored
              on a server).
            </p>

            <div className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#92969B] mb-1.5">
                  Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#101112] border border-[#303235] px-3 py-2.5 text-sm text-[#F1F0EB] focus:outline-none focus:border-[#D88A52]"
                >
                  <option>Data Science / Analytics Role</option>
                  <option>ML / AI Engineering Opportunity</option>
                  <option>Research or Project Discussion</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#92969B] mb-1.5">
                  Message Draft
                </label>
                <textarea
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share a brief overview of the role or problem..."
                  className="w-full bg-[#101112] border border-[#303235] px-3 py-2.5 text-sm text-[#F1F0EB] placeholder-[#92969B]/60 focus:outline-none focus:border-[#D88A52]"
                />
              </div>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90"
              >
                <Mail className="w-4 h-4" /> Open in Email Client
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   11. PAGE VIEWS
   ============================================================================ */

function HomeView({ navigate, onOpenCV }) {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="pt-14 pb-20 md:pt-20 md:pb-28 border-b border-[#303235]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#D88A52] mb-5">
              DATA SCIENCE / MACHINE LEARNING / ANALYTICS
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-[3.75rem] font-semibold tracking-tight text-[#F1F0EB] leading-[1.06]">
              I find signal in complexity.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#92969B] leading-relaxed max-w-xl">
              I build data science, machine learning and GenAI systems that turn
              messy information into meaningful decisions. From analytical
              pipelines and dashboards to evaluated RAG systems and Bayesian
              experimentation.
            </p>

            {/* Structured Metadata Strip */}
            <div className="mt-8 py-3.5 border-y border-[#303235] flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-[#F1F0EB]">
              <span>PREETISH MAJUMDAR</span>
              <span className="text-[#303235]">|</span>
              <span className="text-[#92969B]">DATA SCIENTIST & ANALYST</span>
              <span className="text-[#303235]">|</span>
              <span className="text-[#92969B]">MANCHESTER, UNITED KINGDOM</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('investigations')}
                className="px-6 py-3 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                Explore Investigations <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenCV}
                className="px-6 py-3 border border-[#303235] bg-[#181A1C] text-[#F1F0EB] font-mono text-xs uppercase tracking-widest hover:border-[#D88A52] transition-colors inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#D88A52]" /> Download CV
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroSignalCanvas />
          </div>
        </div>
      </section>

      {/* SELECTED INVESTIGATIONS (Editorial Asymmetric Layout) */}
      <section className="py-20 md:py-28 border-b border-[#303235]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="01"
            label="SELECTED INVESTIGATIONS"
            title="Selected investigations."
            subtitle="A selection of problems I've worked on across machine learning, analytics, NLP and intelligent systems."
          />

          <div className="space-y-8">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="border border-[#303235] bg-[#181A1C] hover:border-[#D88A52]/70 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs text-[#D88A52] tracking-widest">
                          INVESTIGATION {project.number} · {project.year}
                        </span>
                        <span className="font-mono text-[11px] text-[#92969B]">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="font-heading text-2xl sm:text-[1.65rem] font-semibold text-[#F1F0EB] leading-snug">
                        {project.shortTitle}
                      </h3>
                      <p className="mt-3 text-sm text-[#92969B] leading-relaxed">
                        {project.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-0.5 border border-[#303235] bg-[#101112] text-[#92969B]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#303235] flex items-center justify-between">
                      <span className="font-mono text-[11px] text-[#92969B]">
                        {project.context}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate(`case-study/${project.id}`)}
                        className="font-mono text-xs uppercase tracking-wider text-[#D88A52] hover:text-[#F1F0EB] inline-flex items-center gap-1.5 transition-colors"
                      >
                        Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 p-6 sm:p-8 bg-[#141618] border-t lg:border-t-0 ${
                      idx % 2 === 1
                        ? 'lg:order-1 lg:border-r'
                        : 'lg:border-l'
                    } border-[#303235] flex items-center`}
                  >
                    <ProjectPreviewVisual projectId={project.id} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY SECTION */}
      <section className="py-20 md:py-28 border-b border-[#303235]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="02"
            label="METHODOLOGY"
            title="The work doesn't end at the model."
            subtitle="I like problems where the data is messy, the decision matters and the evaluation has to be honest."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 border-t border-l border-[#303235]">
            {METHODOLOGY_STAGES.map((stage) => (
              <div
                key={stage.index}
                className="p-6 border-r border-b border-[#303235] bg-[#181A1C] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-xs text-[#D88A52] tracking-widest mb-3">
                    {stage.index} — {stage.title}
                  </div>
                  <p className="font-heading text-base font-medium text-[#F1F0EB] leading-snug">
                    {stage.summary}
                  </p>
                  <p className="mt-3 text-xs text-[#92969B] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIMENT LAB TEASER */}
      <section className="py-20 border-b border-[#303235] bg-[#141618]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#D88A52] mb-3">
              03 / THE EXPERIMENT LAB
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#F1F0EB]">
              Where assumptions are tested, not accepted.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#92969B] leading-relaxed">
              Explore two interactive analytical modules in the browser: a
              real-time Bayesian Decision Lab comparing Thompson Sampling
              against UCT, and a RAG Evaluation Lab demonstrating cross-encoder
              reranking and prompt sensitivity.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('experiment-lab')}
            className="px-6 py-3.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold uppercase tracking-widest hover:opacity-90 inline-flex items-center gap-2 shrink-0 self-start lg:self-center"
          >
            <FlaskConical className="w-4 h-4" /> Enter Experiment Lab
          </button>
        </div>
      </section>

      {/* FIELD EXPERIENCE PREVIEW */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#D88A52] mb-3">
                04 / FIELD EXPERIENCE
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#F1F0EB]">
                Experience in the field.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('experience')}
              className="font-mono text-xs uppercase tracking-wider text-[#D88A52] hover:text-[#F1F0EB] inline-flex items-center gap-1.5"
            >
              Full Experience Log <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.organisation}
                className="border border-[#303235] bg-[#181A1C] p-6"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] mb-2">
                  <span className="text-[#D88A52]">{exp.tag}</span>
                  <span className="text-[#92969B]">{exp.period}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#F1F0EB]">
                  {exp.role}
                </h3>
                <div className="text-sm text-[#92969B] mt-0.5">
                  {exp.organisation} · {exp.location}
                </div>
                <ul className="mt-4 space-y-2 text-xs text-[#92969B] leading-relaxed">
                  {exp.highlights.slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#D88A52] mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}

function InvestigationsIndexView({ navigate }) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
      <SectionHeader
        index="01"
        label="INVESTIGATIONS ARCHIVE"
        title="Investigative case studies."
        subtitle="Each project is documented as an analytical investigation—covering the problem, architecture, evaluation, verified findings, and honest limitations."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className="border border-[#303235] bg-[#181A1C] flex flex-col justify-between hover:border-[#D88A52]/70 transition-colors"
          >
            <div className="p-6">
              <div className="flex justify-between font-mono text-xs mb-3">
                <span className="text-[#D88A52]">
                  {project.number} / {project.year}
                </span>
                <span className="text-[#92969B]">{project.category}</span>
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#F1F0EB]">
                {project.title}
              </h3>
              <p className="mt-3 text-sm text-[#92969B] leading-relaxed">
                {project.summary}
              </p>
              <div className="mt-5">
                <ProjectPreviewVisual projectId={project.id} />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-[#303235] flex items-center justify-between">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#92969B] hover:text-[#F1F0EB] inline-flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" /> Repository
              </a>
              <button
                type="button"
                onClick={() => navigate(`case-study/${project.id}`)}
                className="font-mono text-xs uppercase tracking-wider text-[#D88A52] inline-flex items-center gap-1.5"
              >
                Open Case Study <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseStudyView({ projectId, navigate }) {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  const project = PROJECTS[index] || PROJECTS[0];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  const toc = [
    { id: 'overview', label: '01 / Overview' },
    { id: 'problem', label: '02 / The Problem' },
    { id: 'why', label: '03 / Why It Matters' },
    { id: 'approach', label: '04 / Technical Approach' },
    { id: 'interactive', label: '05 / System & Interactive Lab' },
    { id: 'implementation', label: '06 / Implementation Details' },
    { id: 'evaluation', label: '07 / Evaluation & Experiments' },
    { id: 'findings', label: '08 / Findings' },
    { id: 'limitations', label: '09 / Limitations' },
    { id: 'resources', label: '10 / Resources' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      <button
        type="button"
        onClick={() => navigate('investigations')}
        className="font-mono text-xs uppercase tracking-wider text-[#92969B] hover:text-[#D88A52] inline-flex items-center gap-1.5 mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Investigations
      </button>

      {/* Header */}
      <header className="pb-10 border-b border-[#303235]">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#D88A52] mb-4">
          <span>INVESTIGATION {project.number}</span>
          <span className="text-[#303235]">/</span>
          <span className="text-[#92969B]">{project.year}</span>
          <span className="text-[#303235]">/</span>
          <span className="text-[#92969B]">{project.context}</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F1F0EB] leading-tight max-w-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-[#92969B] max-w-3xl">
          {project.subtitle}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 border border-[#303235] bg-[#181A1C] text-[#F1F0EB]"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Body with Sticky TOC */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 border-l border-[#303235] pl-4 space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#92969B] mb-3">
              CASE STUDY INDEX
            </div>
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block font-mono text-xs text-[#92969B] hover:text-[#D88A52] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-12">
          <section id="overview">
            <div className="font-mono text-xs text-[#D88A52] mb-2">
              01 / PROJECT OVERVIEW
            </div>
            <p className="text-base text-[#F1F0EB]/90 leading-relaxed">
              {project.sections.overview}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section
              id="problem"
              className="border border-[#303235] bg-[#181A1C] p-6"
            >
              <div className="font-mono text-xs text-[#D88A52] mb-2">
                02 / THE PROBLEM
              </div>
              <p className="text-sm text-[#92969B] leading-relaxed">
                {project.sections.problem}
              </p>
            </section>
            <section
              id="why"
              className="border border-[#303235] bg-[#181A1C] p-6"
            >
              <div className="font-mono text-xs text-[#D88A52] mb-2">
                03 / WHY IT MATTERS
              </div>
              <p className="text-sm text-[#92969B] leading-relaxed">
                {project.sections.whyItMatters}
              </p>
            </section>
          </div>

          <section id="approach">
            <div className="font-mono text-xs text-[#D88A52] mb-2">
              04 / TECHNICAL APPROACH
            </div>
            <p className="text-sm sm:text-base text-[#92969B] leading-relaxed">
              {project.sections.approach}
            </p>
          </section>

          <section id="interactive">
            <div className="font-mono text-xs text-[#D88A52] mb-4">
              05 / SYSTEM ARCHITECTURE & INTERACTIVE EXPLORER
            </div>
            {project.id === 'financial-causal-kg' && <FinancialKGExplorer />}
            {project.id === 'thompson-sampling-mcts' && (
              <ThompsonSamplingDashboard
                onOpenLab={() => navigate('experiment-lab')}
              />
            )}
            {project.id === 'south-asian-rag' && <RAGPipelineExplorer />}
            {project.id === 'career-compass' && <CareerCompassArchitecture />}
          </section>

          <section id="implementation">
            <DisclosureDrawer
              badge="06 / IMPLEMENTATION"
              title="Implementation Details & Engineering Components"
              defaultOpen={true}
            >
              <ul className="space-y-2.5 mt-2">
                {project.sections.implementation.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#D88A52] mt-0.5">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </DisclosureDrawer>
          </section>

          <section id="evaluation">
            <div className="font-mono text-xs text-[#D88A52] mb-2">
              07 / EVALUATION & EXPERIMENTS
            </div>
            <p className="text-sm sm:text-base text-[#92969B] leading-relaxed">
              {project.sections.evaluation}
            </p>
          </section>

          <section
            id="findings"
            className="border-l-2 border-[#D88A52] bg-[#181A1C] p-6"
          >
            <div className="font-mono text-xs text-[#D88A52] mb-2">
              08 / FINDINGS
            </div>
            <p className="text-sm sm:text-base text-[#F1F0EB] leading-relaxed">
              {project.sections.findings}
            </p>
          </section>

          <section id="limitations">
            <div className="font-mono text-xs text-[#D88A52] mb-2">
              09 / LIMITATIONS & POTENTIAL IMPROVEMENTS
            </div>
            <p className="text-sm sm:text-base text-[#92969B] leading-relaxed">
              {project.sections.limitations}
            </p>
          </section>

          <section
            id="resources"
            className="border border-[#303235] bg-[#181A1C] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="font-mono text-xs text-[#D88A52] mb-1">
                10 / REPOSITORY & RESOURCES
              </div>
              <div className="text-sm text-[#F1F0EB]">
                Inspect the source code and documentation on GitHub.
              </div>
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 shrink-0"
            >
              <Github className="w-4 h-4" /> View on GitHub
            </a>
          </section>

          {/* Next Investigation */}
          <div className="pt-8 border-t border-[#303235] flex items-center justify-between">
            <span className="font-mono text-xs text-[#92969B]">
              NEXT INVESTIGATION
            </span>
            <button
              type="button"
              onClick={() => navigate(`case-study/${nextProject.id}`)}
              className="font-heading text-base sm:text-lg font-medium text-[#F1F0EB] hover:text-[#D88A52] inline-flex items-center gap-2 transition-colors"
            >
              {nextProject.number} — {nextProject.shortTitle}{' '}
              <ArrowRight className="w-4 h-4 text-[#D88A52]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExperimentLabView() {
  const [activeTab, setActiveTab] = useState('bayesian');

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
      <SectionHeader
        index="02"
        label="THE EXPERIMENT LAB"
        title="Where assumptions are tested, not accepted."
        subtitle="Interactive analytical sandboxes for exploring Bayesian decision-making under uncertainty and Retrieval-Augmented Generation evaluation."
      />

      <div className="flex flex-wrap gap-2 mb-8 border-b border-[#303235] pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('bayesian')}
          className={`px-4 py-2.5 font-mono text-xs uppercase tracking-wider border transition-colors ${
            activeTab === 'bayesian'
              ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
              : 'border-[#303235] bg-[#181A1C] text-[#92969B] hover:text-[#F1F0EB]'
          }`}
        >
          Module A · Bayesian Decision Lab (TS vs UCT)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('rag')}
          className={`px-4 py-2.5 font-mono text-xs uppercase tracking-wider border transition-colors ${
            activeTab === 'rag'
              ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
              : 'border-[#303235] bg-[#181A1C] text-[#92969B] hover:text-[#F1F0EB]'
          }`}
        >
          Module B · RAG Evaluation Lab
        </button>
      </div>

      {activeTab === 'bayesian' ? <BayesianDecisionLab /> : <RAGEvaluationLab />}
    </div>
  );
}

function ExperienceView() {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
      <SectionHeader
        index="03"
        label="FIELD EXPERIENCE"
        title="Experience in the field."
        subtitle="Applying data pipelines, experimentation, and BI reporting to real operational decisions."
      />

      <div className="space-y-8">
        {EXPERIENCE.map((exp) => (
          <div
            key={exp.organisation}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#303235] bg-[#181A1C]"
          >
            <div className="lg:col-span-4 p-6 border-b lg:border-b-0 lg:border-r border-[#303235] bg-[#141618]">
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#D88A52]">
                {exp.tag}
              </div>
              <div className="font-mono text-xs text-[#F1F0EB] mt-2">
                {exp.period}
              </div>
              <div className="text-xs text-[#92969B] mt-1">{exp.location}</div>
              <div className="mt-5 pt-4 border-t border-[#303235]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#92969B] mb-2">
                  OPERATIONAL FOCUS
                </div>
                <div className="text-xs text-[#F1F0EB]">{exp.focus}</div>
              </div>
            </div>

            <div className="lg:col-span-8 p-6 sm:p-8">
              <h3 className="font-heading text-2xl font-semibold text-[#F1F0EB]">
                {exp.role}
              </h3>
              <div className="text-sm text-[#92969B] mt-1">
                {exp.organisation}
              </div>

              <ul className="mt-6 space-y-3 text-sm text-[#92969B] leading-relaxed">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#D88A52] mt-1">
                      0{i + 1}
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#303235] flex flex-wrap gap-2">
                {exp.evidenceTags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2.5 py-0.5 border border-[#303235] bg-[#101112] text-[#92969B]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Leadership & Governance */}
      <div className="mt-16">
        <div className="font-mono text-xs uppercase tracking-widest text-[#D88A52] mb-6">
          LEADERSHIP & GOVERNANCE
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEADERSHIP.map((item) => (
            <div
              key={item.role}
              className="border border-[#303235] bg-[#181A1C] p-6"
            >
              <div className="font-mono text-xs text-[#92969B]">
                {item.period}
              </div>
              <h4 className="font-heading text-lg font-semibold text-[#F1F0EB] mt-1">
                {item.role}
              </h4>
              <div className="text-xs text-[#D88A52] mt-0.5">
                {item.organisation}
              </div>
              <p className="mt-3 text-sm text-[#92969B] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResearchView({ navigate }) {
  const interests = [
    'Bayesian Methods',
    'Machine Learning Evaluation',
    'Natural Language Processing',
    'Retrieval-Augmented Generation (RAG)',
    'Intelligent Systems',
  ];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
      <SectionHeader
        index="04"
        label="RESEARCH & PUBLICATIONS"
        title="Beyond implementation."
        subtitle="Peer-reviewed publications, MSc dissertation research, and ongoing areas of analytical inquiry."
      />

      <div className="space-y-6">
        {PUBLICATIONS.map((pub) => (
          <div
            key={pub.id}
            className="border border-[#303235] bg-[#181A1C] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="max-w-3xl">
              <div className="font-mono text-xs text-[#D88A52]">
                {pub.venue} · {pub.year}
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#F1F0EB] mt-2">
                {pub.title}
              </h3>
              <p className="mt-3 text-sm text-[#92969B] leading-relaxed">
                {pub.description}
              </p>
            </div>
            <a
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 border border-[#303235] bg-[#101112] hover:border-[#D88A52] font-mono text-xs text-[#F1F0EB] inline-flex items-center gap-2 shrink-0 self-start md:self-center"
            >
              {pub.linkLabel} <ExternalLink className="w-3.5 h-3.5 text-[#D88A52]" />
            </a>
          </div>
        ))}

        {/* MSc Dissertation */}
        <div className="border border-[#D88A52]/60 bg-[#181A1C] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono text-xs text-[#D88A52]">
              MSC DISSERTATION · UNIVERSITY OF MANCHESTER · DISTINCTION (2026)
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#F1F0EB] mt-2">
              Thompson Sampling in Monte Carlo Tree Search
            </h3>
            <p className="mt-3 text-sm text-[#92969B] leading-relaxed">
              Investigated Bayesian Thompson Sampling as a node-selection policy
              in MCTS, benchmarked against standard UCT across 2,300 controlled
              games of Connect Four and Hex.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('case-study/thompson-sampling-mcts')}
            className="px-4 py-2.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 shrink-0 self-start md:self-center"
          >
            Read Case Study <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Research Interests */}
      <div className="mt-14 border border-[#303235] bg-[#141618] p-6">
        <div className="font-mono text-xs uppercase tracking-widest text-[#92969B] mb-4">
          RESEARCH INTERESTS
        </div>
        <div className="flex flex-wrap gap-2.5">
          {interests.map((item) => (
            <span
              key={item}
              className="font-mono text-xs px-3 py-1.5 border border-[#303235] bg-[#181A1C] text-[#F1F0EB]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutView({ onOpenCV }) {
  const [skillFilter, setSkillFilter] = useState('all');

  const visibleGroups =
    skillFilter === 'all'
      ? SKILLS_CORE
      : SKILLS_CORE.filter((g) => g.id === skillFilter);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20 space-y-16">
      <div>
        <SectionHeader
          index="05"
          label="ABOUT"
          title="A little about the person behind the systems."
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4 text-base text-[#92969B] leading-relaxed">
            <p className="text-[#F1F0EB]">
              I am a data scientist who builds things end to end and explains
              them clearly. My work spans analytics and BI, machine learning,
              Bayesian experimentation, NLP, RAG and agentic AI.
            </p>
            <p>
              I care about evaluation, data quality and whether a system
              actually helps someone make a better decision.
            </p>
            <p>
              I completed my MSc in Data Science at the University of
              Manchester, graduating with Distinction, after studying Computer
              Science at SRM Institute of Science and Technology.
            </p>
            <p>
              My experience has taken me from analysing clinical operational
              data in a hospital to building learner analytics systems,
              developing recommendation engines and experimenting with
              intelligent retrieval systems.
            </p>
          </div>
          <div className="lg:col-span-4 border border-[#303235] bg-[#181A1C] p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="text-[#92969B]">BASE</div>
                <div className="text-[#F1F0EB] mt-0.5">{PROFILE.location}</div>
              </div>
              <div>
                <div className="text-[#92969B]">AVAILABILITY</div>
                <div className="text-[#F1F0EB] mt-0.5 leading-relaxed">
                  {PROFILE.availability}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenCV}
              className="w-full px-4 py-2.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" /> Preview / Download CV
            </button>
          </div>
        </div>
      </div>

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="font-mono text-xs uppercase tracking-widest text-[#D88A52]">
            EDUCATION
          </div>
          {EDUCATION.map((ed) => (
            <div
              key={ed.institution}
              className="border border-[#303235] bg-[#181A1C] p-5"
            >
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-heading text-lg font-semibold text-[#F1F0EB]">
                  {ed.institution}
                </h3>
                <span className="font-mono text-xs text-[#D88A52]">
                  {ed.grade}
                </span>
              </div>
              <div className="text-sm text-[#F1F0EB]/85 mt-1">{ed.degree}</div>
              <div className="font-mono text-[11px] text-[#92969B] mt-1">
                {ed.location} · {ed.period}
              </div>
              <p className="text-xs text-[#92969B] mt-3 leading-relaxed">
                {ed.note}
              </p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="font-mono text-xs uppercase tracking-widest text-[#D88A52]">
            CERTIFICATIONS & HONOURS
          </div>
          <div className="border border-[#303235] bg-[#181A1C] divide-y divide-[#303235]">
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} className="p-4 flex justify-between gap-3">
                <div>
                  <div className="text-sm font-medium text-[#F1F0EB]">
                    {c.title}
                  </div>
                  <div className="text-xs text-[#92969B] mt-0.5">
                    {c.issuer}
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase text-[#D88A52] shrink-0">
                  {c.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Skills Explorer */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#D88A52]">
              SKILLS EXPLORER — CORE PROJECT & PRODUCTION EXPERIENCE
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
            {[
              { id: 'all', label: 'All' },
              { id: 'analytics', label: 'Analytics' },
              { id: 'ml', label: 'ML & Stats' },
              { id: 'genai', label: 'GenAI & RAG' },
              { id: 'swe', label: 'Software Eng' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSkillFilter(f.id)}
                className={`px-3 py-1 border transition-colors ${
                  skillFilter === f.id
                    ? 'border-[#D88A52] bg-[#1E2023] text-[#F1F0EB]'
                    : 'border-[#303235] bg-[#181A1C] text-[#92969B]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="border border-[#303235] bg-[#181A1C] p-6"
            >
              <h4 className="font-heading text-base font-semibold text-[#F1F0EB] mb-4">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] px-2.5 py-1 border border-[#303235] bg-[#101112] text-[#F1F0EB]/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Strictly Separated Working Knowledge */}
        <div className="mt-6 border border-[#303235] bg-[#141618] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#92969B]">
              WORKING KNOWLEDGE & ACADEMIC FAMILIARITY
            </span>
            <span className="font-mono text-[10px] text-[#D88A52]">
              UNIVERSITY / WORKING FAMILIARITY — NOT PRODUCTION DEPLOYMENT
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SKILLS_WORKING.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1 border border-dashed border-[#303235] text-[#92969B]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   12. MAIN APPLICATION SHELL
   ============================================================================ */

export default function App() {
  const [route, setRoute] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  // Load Google Fonts dynamically for Space Grotesk, Inter, JetBrains Mono
  useEffect(() => {
    const id = 'evidence-lab-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const navigate = useCallback((nextRoute) => {
    setRoute(nextRoute);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToContact = () => {
    setMobileOpen(false);
    if (route !== 'home') {
      setRoute('home');
      setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'investigations', label: 'Investigations' },
    { id: 'experiment-lab', label: 'Experiment Lab' },
    { id: 'experience', label: 'Experience' },
    { id: 'research', label: 'Research' },
    { id: 'about', label: 'About' },
  ];

  const isNavActive = (id) =>
    route === id || (id === 'investigations' && route.startsWith('case-study/'));

  const renderView = () => {
    if (route.startsWith('case-study/')) {
      const projectId = route.replace('case-study/', '');
      return <CaseStudyView projectId={projectId} navigate={navigate} />;
    }
    switch (route) {
      case 'investigations':
        return <InvestigationsIndexView navigate={navigate} />;
      case 'experiment-lab':
        return <ExperimentLabView />;
      case 'experience':
        return <ExperienceView />;
      case 'research':
        return <ResearchView navigate={navigate} />;
      case 'about':
        return <AboutView onOpenCV={() => setCvOpen(true)} />;
      case 'home':
      default:
        return (
          <HomeView navigate={navigate} onOpenCV={() => setCvOpen(true)} />
        );
    }
  };

  return (
    <div
      className="min-h-screen bg-[#101112] text-[#F1F0EB] flex flex-col selection:bg-[#D88A52] selection:text-[#101112]"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <style>{`
        .font-heading { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      {/* Sticky Minimalist Navbar */}
      <header className="sticky top-0 z-40 bg-[#101112]/95 backdrop-blur-sm border-b border-[#303235]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-mono text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#F1F0EB] flex items-center gap-2.5 shrink-0"
          >
            <span className="w-2 h-2 bg-[#D88A52] inline-block" />
            THE EVIDENCE LAB
          </button>

          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`font-mono text-xs tracking-wider transition-colors ${
                  isNavActive(item.id)
                    ? 'text-[#D88A52]'
                    : 'text-[#92969B] hover:text-[#F1F0EB]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="px-3.5 py-1.5 border border-[#303235] bg-[#181A1C] font-mono text-xs text-[#F1F0EB] hover:border-[#D88A52] transition-colors"
            >
              Download CV
            </button>
            <button
              type="button"
              onClick={scrollToContact}
              className="px-3.5 py-1.5 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Contact
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 text-[#F1F0EB] border border-[#303235]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#303235] bg-[#141618] px-5 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`block w-full text-left py-2 font-mono text-xs uppercase tracking-wider ${
                  isNavActive(item.id) ? 'text-[#D88A52]' : 'text-[#F1F0EB]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 border-t border-[#303235] flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCvOpen(true);
                }}
                className="flex-1 py-2 border border-[#303235] bg-[#181A1C] font-mono text-xs text-[#F1F0EB]"
              >
                Download CV
              </button>
              <button
                type="button"
                onClick={scrollToContact}
                className="flex-1 py-2 bg-[#D88A52] text-[#101112] font-mono text-xs font-semibold"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main View */}
      <main className="flex-1">{renderView()}</main>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-[#303235] bg-[#101112] py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] text-[#F1F0EB]">
              THE EVIDENCE LAB
            </div>
            <div className="text-xs text-[#92969B] mt-1">
              Built with curiosity, tested with evidence.
            </div>
          </div>
          <div className="font-mono text-[11px] text-[#92969B]">
            Preetish Majumdar · Manchester, United Kingdom
          </div>
        </div>
      </footer>

      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}