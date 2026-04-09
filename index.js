const phases = [
  {
    id: 0, label: "Phase 1", title: "Beginner Foundation", duration: "Months 1–2",
    badge: { text: "Beginner", bg: "#E1F5EE", color: "#085041", dbg: "#04342C", dc: "#9FE1CB" },
    tlColor: "#5DCAA5",
    sub: "Build rock-solid fundamentals in math, Python, and data intuition before touching ML",
    sections: [
      { title: "Mathematics", type: "pills", pills: [
        { t: "Statistics & Probability", c: "math" }, { t: "Descriptive stats (mean, variance)", c: "math" },
        { t: "Probability distributions", c: "math" }, { t: "Linear Algebra basics", c: "math" },
        { t: "Calculus intuition (derivatives)", c: "math" }
      ]},
      { title: "Programming", type: "pills", pills: [
        { t: "Python fundamentals", c: "code" }, { t: "NumPy & Pandas", c: "tool" },
        { t: "Matplotlib & Seaborn", c: "tool" }, { t: "SQL basics (SELECT, JOIN)", c: "code" },
        { t: "Git & GitHub", c: "tool" }, { t: "Google Colab", c: "tool" }
      ]},
      { title: "Weekly Goals", type: "weeks", weeks: [
        { w: "Week 1–2", t: "Python syntax, data types, loops, functions, OOP basics" },
        { w: "Week 3–4", t: "NumPy arrays, Pandas DataFrames, data loading & cleaning" },
        { w: "Week 5–6", t: "Statistics fundamentals, probability, distributions (Khan Academy + StatQuest)" },
        { w: "Week 7–8", t: "SQL queries, Matplotlib/Seaborn visualizations, EDA practice" }
      ]},
      { title: "Beginner Projects", type: "pills", pills: [
        { t: "Titanic EDA on Kaggle", c: "project" }, { t: "COVID-19 data visualization", c: "project" },
        { t: "Sales data SQL analysis", c: "project" }, { t: "Python number guessing game", c: "project" }
      ]},
      { title: "Recommended Courses", type: "list", items: [
        "CS50P – Introduction to Python (free, Harvard)", "Khan Academy Statistics & Probability (free)",
        "Mode Analytics SQL Tutorial (free)", "StatQuest with Josh Starmer (YouTube)",
        "Kaggle micro-courses: Python, Pandas, Data Viz (free)"
      ]},
      { title: "Common Mistakes at This Stage", type: "pills", pills: [
        { t: "Skipping math fundamentals", c: "warn" }, { t: "Tutorial hell — not building projects", c: "warn" },
        { t: "Jumping to DL too early", c: "warn" }, { t: "Not using version control (Git)", c: "warn" }
      ]}
    ]
  },
  {
    id: 1, label: "Phase 2", title: "Intermediate ML", duration: "Months 3–5",
    badge: { text: "Intermediate", bg: "#FAEEDA", color: "#633806", dbg: "#412402", dc: "#FAC775" },
    tlColor: "#EF9F27",
    sub: "Master classical Machine Learning algorithms and build your first real predictive models",
    sections: [
      { title: "Core ML Algorithms", type: "pills", pills: [
        { t: "Linear & Logistic Regression", c: "math" }, { t: "Decision Trees & Random Forests", c: "math" },
        { t: "SVM & KNN", c: "math" }, { t: "Gradient Boosting (XGBoost, LightGBM)", c: "math" },
        { t: "Clustering (K-Means, DBSCAN)", c: "math" }, { t: "Dimensionality Reduction (PCA)", c: "math" }
      ]},
      { title: "Tools & Libraries", type: "pills", pills: [
        { t: "Scikit-learn", c: "tool" }, { t: "XGBoost / LightGBM", c: "tool" },
        { t: "Jupyter Notebook", c: "tool" }, { t: "Kaggle Notebooks", c: "tool" },
        { t: "Weights & Biases (experiment tracking)", c: "tool" }
      ]},
      { title: "Weekly Goals", type: "weeks", weeks: [
        { w: "Week 9–10", t: "Linear/Logistic Regression from scratch + Scikit-learn implementation" },
        { w: "Week 11–12", t: "Trees, Ensembles, model evaluation metrics (AUC, F1, RMSE)" },
        { w: "Week 13–14", t: "Feature engineering, cross-validation, hyperparameter tuning" },
        { w: "Week 15–18", t: "End-to-end ML pipeline: EDA → feature eng → model → evaluation" }
      ]},
      { title: "Intermediate Projects", type: "pills", pills: [
        { t: "House price prediction (regression)", c: "project" }, { t: "Customer churn classifier", c: "project" },
        { t: "Heart disease prediction", c: "project" }, { t: "Kaggle Titanic top 20%", c: "project" },
        { t: "Credit card fraud detection", c: "project" }
      ]},
      { title: "Kaggle Strategy", type: "list", items: [
        "Start with Getting Started competitions (Titanic, House Prices, Digit Recognizer)",
        "Read top kernels/notebooks — study how winners approach EDA & feature engineering",
        "Fork and modify existing notebooks; don't start from scratch initially",
        "Join community discussions and learn from leaderboard shake-ups",
        "Target: Top 25% on at least 2 competitions before Phase 3"
      ]},
      { title: "Recommended Courses", type: "list", items: [
        "Andrew Ng – ML Specialization on Coursera (gold standard)",
        "Hands-On ML with Scikit-Learn, Keras & TF (book by Aurélien Géron)",
        "Fast.ai Part 1 (practical, top-down approach)", "Kaggle ML micro-courses (free)"
      ]}
    ]
  },
  {
    id: 2, label: "Phase 3", title: "Deep Learning & AI", duration: "Months 6–8",
    badge: { text: "Advanced", bg: "#EEEDFE", color: "#26215C", dbg: "#26215C", dc: "#CECBF6" },
    tlColor: "#7F77DD",
    sub: "Dive into neural networks, NLP, Computer Vision, and Generative AI — the cutting edge",
    sections: [
      { title: "Deep Learning Core", type: "pills", pills: [
        { t: "Neural Networks & backprop", c: "math" }, { t: "CNNs (image recognition)", c: "math" },
        { t: "RNNs / LSTMs (sequences)", c: "math" }, { t: "Transformers & Attention", c: "math" },
        { t: "Transfer Learning & fine-tuning", c: "math" }
      ]},
      { title: "AI Domains", type: "pills", pills: [
        { t: "NLP: Tokenization, embeddings, BERT", c: "code" }, { t: "Computer Vision: YOLO, ResNet", c: "code" },
        { t: "Generative AI: GANs, VAEs, Diffusion", c: "code" }, { t: "LLMs: GPT, fine-tuning, RAG", c: "code" },
        { t: "Prompt Engineering", c: "code" }
      ]},
      { title: "Tools & Frameworks", type: "pills", pills: [
        { t: "PyTorch (primary)", c: "tool" }, { t: "TensorFlow / Keras", c: "tool" },
        { t: "HuggingFace Transformers", c: "tool" }, { t: "LangChain / LlamaIndex", c: "tool" },
        { t: "Weights & Biases", c: "tool" }, { t: "Roboflow (CV)", c: "tool" }
      ]},
      { title: "Weekly Goals", type: "weeks", weeks: [
        { w: "Week 19–22", t: "PyTorch basics, build & train feedforward + CNN from scratch" },
        { w: "Week 23–26", t: "HuggingFace NLP: sentiment analysis, text classification, fine-tune BERT" },
        { w: "Week 27–30", t: "Computer Vision: image classification with ResNet, object detection basics" },
        { w: "Week 31–34", t: "Generative AI: RAG pipeline, LLM API integration, simple chatbot" }
      ]},
      { title: "Advanced Projects", type: "pills", pills: [
        { t: "Fine-tune BERT for sentiment analysis", c: "project" }, { t: "Custom object detection (YOLO)", c: "project" },
        { t: "RAG-based Q&A chatbot", c: "project" }, { t: "Image generation with Stable Diffusion", c: "project" },
        { t: "Kaggle NLP competition (top 15%)", c: "project" }
      ]},
      { title: "Recommended Courses", type: "list", items: [
        "Deep Learning Specialization – Andrew Ng (Coursera)", "Fast.ai Part 2 (cutting-edge research)",
        "HuggingFace NLP Course (free, excellent)", "CS231n Stanford – Computer Vision (YouTube)",
        "LLM Bootcamp by Full Stack Deep Learning (free)"
      ]}
    ]
  },
  {
    id: 3, label: "Phase 4", title: "Industry & Deployment", duration: "Months 9–12",
    badge: { text: "Industry", bg: "#E6F1FB", color: "#0C447C", dbg: "#042C53", dc: "#B5D4F4" },
    tlColor: "#378ADD",
    sub: "Learn to ship models to production — APIs, cloud, MLOps, and landing your first role",
    sections: [
      { title: "Deployment Stack", type: "pills", pills: [
        { t: "FastAPI (REST APIs)", c: "tool" }, { t: "Flask (lightweight APIs)", c: "tool" },
        { t: "Docker & containerization", c: "tool" }, { t: "Streamlit / Gradio (demos)", c: "tool" },
        { t: "GitHub Actions (CI/CD)", c: "tool" }
      ]},
      { title: "Cloud Platforms", type: "pills", pills: [
        { t: "AWS (SageMaker, S3, EC2)", c: "tool" }, { t: "GCP (Vertex AI, BigQuery)", c: "tool" },
        { t: "Azure ML Studio", c: "tool" }, { t: "HuggingFace Spaces (free hosting)", c: "tool" },
        { t: "Railway / Render (free tier)", c: "tool" }
      ]},
      { title: "MLOps Essentials", type: "pills", pills: [
        { t: "MLflow (experiment tracking)", c: "code" }, { t: "DVC (data versioning)", c: "code" },
        { t: "Model monitoring & drift", c: "code" }, { t: "A/B testing for models", c: "code" },
        { t: "Data pipelines (Airflow basics)", c: "code" }
      ]},
      { title: "Weekly Goals", type: "weeks", weeks: [
        { w: "Week 35–38", t: "Build FastAPI app serving ML model; containerize with Docker; deploy to cloud" },
        { w: "Week 39–42", t: "End-to-end MLOps pipeline: MLflow + DVC + GitHub Actions CI/CD" },
        { w: "Week 43–46", t: "Capstone project: full pipeline from data → model → API → cloud deployment" },
        { w: "Week 47–52", t: "Portfolio polish, resume, LinkedIn, apply to internships/jobs, mock interviews" }
      ]},
      { title: "Capstone Projects (for resume)", type: "pills", pills: [
        { t: "Deployed ML API (FastAPI + Docker + AWS)", c: "project" },
        { t: "Real-time recommendation system", c: "project" },
        { t: "End-to-end LLM app with RAG", c: "project" },
        { t: "Computer vision SaaS (Streamlit + HuggingFace)", c: "project" }
      ]},
      { title: "Certifications", type: "list", items: [
        "AWS Certified ML – Specialty (most valued in industry)",
        "Google Professional ML Engineer (strong for GCP roles)",
        "TensorFlow Developer Certificate (Google)",
        "DeepLearning.AI specializations (Andrew Ng — widely recognized)",
        "Microsoft Azure AI-900 / DP-100 (good for enterprise roles)"
      ]},
      { title: "Resume & Portfolio Tips", type: "list", items: [
        "GitHub profile: pinned repos with clean READMEs, demo GIFs, and results",
        "Kaggle profile: show competition rank + medals (bronze = top 40%+)",
        "1-page resume: quantify impact ('Achieved 94% accuracy', 'Reduced inference time by 40%')",
        "Deploy at least 2 projects publicly (HuggingFace Spaces or Streamlit Cloud — free)",
        "Write 2–3 technical blog posts (Medium/Substack) — recruiters notice",
        "LinkedIn: add all certifications, tag skills, share your projects weekly",
        "Cold email data teams at startups — more responsive than big tech for freshers"
      ]}
    ]
  },
  {
    id: 4, label: "Outcomes", title: "Realistic Job Outcomes", duration: "After 6–12 months",
    badge: { text: "Career", bg: "#FAECE7", color: "#4A1B0C", dbg: "#4A1B0C", dc: "#F5C4B3" },
    tlColor: "#D85A30",
    sub: "If you follow this roadmap strictly — here's what you can realistically achieve",
    sections: [
      { title: "At 6 months (Phases 1–2 complete)", type: "roles" },
      { title: "At 9 months (Phase 3 complete)", type: "roles2" },
      { title: "At 12 months (All phases complete)", type: "roles3" },
      { title: "Salary Ranges (India / fresher)", type: "list", items: [
        "Data Analyst: ₹4–8 LPA (entry), ₹8–15 LPA (with 1 yr exp)",
        "ML Engineer (entry): ₹6–12 LPA, top companies ₹15–25 LPA",
        "Data Scientist (entry): ₹6–14 LPA",
        "AI Engineer / GenAI: ₹10–20 LPA fresher (hot market)",
        "Research Engineer (top-tier): ₹20–50 LPA (requires strong math + publications)"
      ]},
      { title: "Key Success Factors", type: "pills", pills: [
        { t: "Consistency over intensity", c: "code" }, { t: "Build in public (GitHub + LinkedIn)", c: "code" },
        { t: "Network actively — reach out to engineers", c: "code" }, { t: "Kaggle profile with medals", c: "project" },
        { t: "At least 2 deployed projects", c: "project" }, { t: "Understand ML theory, not just APIs", c: "math" }
      ]}
    ]
  }
];

const roles6 = [
  { title: "Data Analyst Intern", meta: "6–8 months in", bg: "#E1F5EE", bc: "#5DCAA5", tc: "#085041", dtc: "#9FE1CB", dbg: "#04342C", dbc: "#0F6E56" },
  { title: "Junior Data Scientist", meta: "Strong EDA + SQL + ML basics", bg: "#FAEEDA", bc: "#EF9F27", tc: "#633806", dtc: "#FAC775", dbg: "#412402", dbc: "#BA7517" }
];
const roles9 = [
  { title: "ML Engineer (Entry)", meta: "After DL + deployment skills", bg: "#EEEDFE", bc: "#AFA9EC", tc: "#3C3489", dtc: "#CECBF6", dbg: "#26215C", dbc: "#534AB7" },
  { title: "NLP / CV Engineer", meta: "With HuggingFace + PyTorch projects", bg: "#FAECE7", bc: "#F0997B", tc: "#712B13", dtc: "#F5C4B3", dbg: "#4A1B0C", dbc: "#993C1D" }
];
const roles12 = [
  { title: "AI Engineer", meta: "LLMs, RAG, deployed AI products", bg: "#E6F1FB", bc: "#85B7EB", tc: "#0C447C", dtc: "#B5D4F4", dbg: "#042C53", dbc: "#185FA5" },
  { title: "Data Scientist (Full)", meta: "Full pipeline, stakeholder comms, MLOps", bg: "#EAF3DE", bc: "#97C459", tc: "#27500A", dtc: "#C0DD97", dbg: "#173404", dbc: "#3B6D11" }
];

let current = 0;

function renderRoleCard(r) {
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  const bg = dark ? r.dbg : r.bg, bc = dark ? r.dbc : r.bc, tc = dark ? r.dtc : r.tc;
  return `<div class="role-card" style="background:${bg};border-color:${bc}">
    <div class="role-title" style="color:${tc}">${r.title}</div>
    <div class="role-meta" style="color:${tc};opacity:.7">${r.meta}</div>
  </div>`;
}

function renderSection(s) {
  if (s.type === 'pills') return `<div class="section"><div class="section-title">${s.title}</div><div class="pill-row">${s.pills.map(p=>`<span class="pill ${p.c}">${p.t}</span>`).join('')}</div></div>`;
  if (s.type === 'list') return `<div class="section"><div class="section-title">${s.title}</div><ul class="item-list">${s.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;
  if (s.type === 'weeks') return `<div class="section full-col"><div class="section-title">${s.title}</div><div class="week-grid">${s.weeks.map(w=>`<div class="week-card"><div class="week-label">${w.w}</div><div class="week-text">${w.t}</div></div>`).join('')}</div></div>`;
  if (s.type === 'roles') return `<div class="section full-col"><div class="section-title">${s.title}</div><div class="role-grid">${roles6.map(renderRoleCard).join('')}</div></div>`;
  if (s.type === 'roles2') return `<div class="section full-col"><div class="section-title">${s.title}</div><div class="role-grid">${roles9.map(renderRoleCard).join('')}</div></div>`;
  if (s.type === 'roles3') return `<div class="section full-col"><div class="section-title">${s.title}</div><div class="role-grid">${roles12.map(renderRoleCard).join('')}</div></div>`;
  return '';
}

function renderPhase(p) {
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  const bbg = dark ? p.badge.dbg : p.badge.bg, btc = dark ? p.badge.dc : p.badge.color;
  return `<div class="phase-header">
    <span class="phase-badge" style="background:${bbg};color:${btc}">${p.badge.text}</span>
    <div class="phase-meta">
      <div class="phase-title">${p.title}</div>
      <div class="phase-sub">${p.duration} · ${p.sub}</div>
    </div>
  </div>
  <div class="sections">${p.sections.map(renderSection).join('')}</div>`;
}

function go(idx) {
  current = idx;
  document.querySelectorAll('.phase-btn').forEach((b,i) => b.classList.toggle('active', i===idx));
  document.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i===idx));
  document.querySelectorAll('.phase-card').forEach((c,i) => c.classList.toggle('visible', i===idx));
  const prev = document.getElementById('prev-btn'), next = document.getElementById('next-btn');
  if (prev) prev.disabled = idx === 0;
  if (next) next.disabled = idx === phases.length - 1;
}

function init() {
  const tabs = document.getElementById('tabs'), dots = document.getElementById('dots'), content = document.getElementById('content');
  phases.forEach((p, i) => {
    const btn = document.createElement('button');
    btn.className = 'phase-btn'; btn.textContent = p.label; btn.onclick = () => go(i);
    tabs.appendChild(btn);
    const dot = document.createElement('div');
    dot.className = 'dot'; dot.style.background = p.tlColor; dot.onclick = () => go(i);
    dots.appendChild(dot);
    const card = document.createElement('div');
    card.className = 'phase-card'; card.innerHTML = renderPhase(p);
    content.appendChild(card);
  });
  content.innerHTML += `<div class="nav-footer"><button class="nav-btn" id="prev-btn" onclick="go(current-1)">← Previous</button><button class="nav-btn primary" id="next-btn" onclick="go(current+1)">Next →</button></div>`;
  go(0);
}
init();
