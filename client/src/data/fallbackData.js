// Content taken verbatim from Naman Garg's résumé.
export const projects = [
  {
    title: 'ShopSense',
    category: 'MERN · E-Commerce · ML',
    tagline: 'AI-Powered E-Commerce & Smart Billing Platform — scalable MERN platform with Stripe checkout, personalised recommendations, and intelligent sales analytics.',
    highlights: [
      'Built a full-stack e-commerce platform with Stripe payment integration, product management, shopping carts, order tracking, and secure checkout workflows.',
      'Implemented a machine-learning recommendation engine using product similarity and user purchase history for personalised suggestions.',
      'Developed sales forecasting and purchase analytics to surface buying trends through an interactive dashboard.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Stripe API', 'Python', 'Scikit-learn'],
    metrics: [
      { value: 'Full-stack', label: 'cart → checkout → tracking' },
      { value: 'ML', label: 'recommendations + forecasting' },
    ],
    visual: 'shop',
    order: 1,
  },
  {
    title: 'PayFlow',
    category: 'Payments · Security · ML',
    tagline: 'Intelligent Payment & Fraud Detection Platform — full-stack payment infrastructure with Stripe integration and ML-powered transaction risk scoring.',
    highlights: [
      'Engineered a payment platform integrating Stripe Checkout and webhooks to process payments, track transaction statuses, and handle refunds.',
      'Developed an ML-based fraud risk-scoring model over transaction features to flag suspicious patterns for risk-based review.',
      'Implemented idempotent payment workflows, webhook signature verification, and transaction logging to prevent duplicate processing.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Stripe API', 'Python', 'Scikit-learn'],
    metrics: [
      { value: 'Idempotent', label: 'payment workflows' },
      { value: 'Signed', label: 'webhook verification' },
    ],
    visual: 'pay',
    order: 2,
  },
  {
    title: 'MANIT Chat',
    category: 'GenAI · RAG · FastAPI',
    tagline: 'Hybrid RAG Academic Assistant — retrieval-augmented generation pipeline with multi-tier LLM fallback routing.',
    highlights: [
      'Engineered a hybrid RAG pipeline fusing ChromaDB (BAAI/bge-large) and BM25 indexing, slashing API token consumption by 70% through strict top-k context optimisation.',
      'Architected a resilient multi-tier LLM engine with automated fallback routing across Groq and Gemini APIs to survive rate limits and timeouts.',
      'Deployed a FastAPI backend on Hugging Face Spaces with an async background task queue for persistent CSV logging — response latency under 1 second.',
    ],
    tech: ['Python', 'LangChain', 'ChromaDB', 'FastAPI', 'BM25', 'Groq', 'Gemini'],
    metrics: [
      { value: '−70%', label: 'token consumption' },
      { value: '<1s', label: 'response latency' },
      { value: 'Multi-tier', label: 'LLM failover' },
    ],
    visual: 'chat',
    order: 3,
  },
];

export const skills = [
  { category: 'dev', title: 'Languages', icon: '⌨️', items: ['C', 'C++', 'SQL', 'JavaScript', 'Python'] },
  { category: 'dev', title: 'Frameworks & Libraries', icon: '🧩', items: ['React.js', 'Node.js', 'Express.js', 'FastAPI', 'LangChain', 'Scikit-learn'] },
  { category: 'ml', title: 'Data & Visualisation', icon: '📈', items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'] },
  { category: 'ml', title: 'ML Algorithms', icon: '🤖', items: ['Regression', 'Classification', 'SVM', 'Decision Tree', 'Random Forest', 'AdaBoost', 'XGBoost', 'Clustering'] },
  { category: 'core', title: 'Computer Science', icon: '🎓', items: ['Data Structures & Algorithms', 'OOP', 'DBMS'] },
  { category: 'tools', title: 'Tools & Platforms', icon: '🛠️', items: ['VS Code', 'Git', 'GitHub', 'Figma', 'Stripe API', 'ChromaDB', 'Hugging Face Spaces', 'MongoDB'] },
];
