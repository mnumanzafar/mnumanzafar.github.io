/* Personal Portfolio Configuration for Muhammad Noman Zafar */

// To change portfolio colors globally go to the _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

// Summary And Greeting Section

const illustration = {
  animated: true
};

const greeting = {
  username: "Noman Zafar",
  title: "Hi all, I'm Muhammad Noman Zafar",
  subTitle: emoji(
    "AI/ML Engineer & Computer Science graduate 🚀 building NLP, RAG, and Data Analytics systems with Python, Hugging Face, ChromaDB, and LightGBM — backed by hands-on Software QA & API testing experience."
  ),
  resumeLink: "Noman_Zafar_AI_ML_Engineer_CV.pdf", // Enables the Resume download button
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/mnumanzafar",
  linkedin: "https://www.linkedin.com/in/m-noman-zafar-321209260/",
  gmail: "mnumanzafar832@gmail.com",
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "AI/ML ENGINEER, DATA ANALYTICS & SOFTWARE QA SPECIALIST BASED IN LAHORE",
  skills: [
    emoji(
      "⚡ Build ML, NLP & RAG pipelines using scikit-learn, LightGBM, SHAP, Hugging Face Transformers, BM25, dense embeddings, and ChromaDB"
    ),
    emoji(
      "⚡ Design Data Analytics & ETL workflows with Python, pandas, SQL, PostgreSQL, dbt, Power BI, Prometheus, and Grafana"
    ),
    emoji(
      "⚡ Ensure software quality through manual, functional, regression, and API testing with Postman, Jira, Selenium/Playwright, and Agile SDLC/STLC"
    )
  ],

  /* Font Awesome 5.15.4 icons */
  softwareSkills: [
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "ML & NLP",
      fontAwesomeClassname: "fas fa-brain"
    },
    {
      skillName: "SQL & PostgreSQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Data & BI",
      fontAwesomeClassname: "fas fa-chart-bar"
    },
    {
      skillName: "FastAPI / APIs",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Firebase / Supabase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "QA & Testing",
      fontAwesomeClassname: "fas fa-vial"
    },
    {
      skillName: "Jira",
      fontAwesomeClassname: "fab fa-jira"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "GitHub",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "COMSATS University Islamabad, Sahiwal Campus",
      logo: require("./assets/images/comsatsLogo.png"),
      subHeader: "Bachelor of Science in Computer Science (CGPA: 3.11 / 4.0)",
      duration: "Fall 2022 - July 2026",
      desc: "Completed BS in Computer Science with strong focus on Artificial Intelligence, Machine Learning, Data Science, Database Systems, and Software Engineering.",
      descBullets: [
        "Core coursework: Artificial Intelligence, Machine Learning, Introduction to Data Science, Data Structures & Algorithms, Database Systems",
        "Final Year Project: Event Sphere — QA Lead and Developer (Flutter, Firebase, Supabase PostgreSQL)",
        "Captain of COMSATS Sports Club Football Team (Runner-Up, Student Week SP26 & Fall 2022)"
      ]
    },
    {
      schoolName: "NetSol Pakistan (NIAI / NAVTTC)",
      logo: require("./assets/images/netsolLogo.png"),
      subHeader: "AI/ML Engineering Training Program",
      duration: "2026 (In Progress)",
      desc: "Intensive industry-led training in Artificial Intelligence and Machine Learning at NetSol IT Village, Lahore.",
      descBullets: [
        "Hands-on focus on supervised/unsupervised ML, NLP, transformer fine-tuning, and RAG architectures"
      ]
    },
    {
      schoolName: "TEVTA / Punjab Board of Technical Education, Lahore",
      logo: require("./assets/images/tevtaLogo.png"),
      subHeader: "Certificate in Computer Applications (Grade: A+, 87/100)",
      duration: "March 2021 - August 2021",
      desc: "Completed 800-hour practical training programme in Computer Applications.",
      descBullets: [
        "Awarded A+ Grade by Punjab Board of Technical Education, Lahore"
      ]
    }
  ]
};

// Top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "AI / ML, NLP & RAG",
      progressPercentage: "85%"
    },
    {
      Stack: "Data Analytics, SQL & BI",
      progressPercentage: "85%"
    },
    {
      Stack: "Software QA & API Testing",
      progressPercentage: "90%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "AI/ML Trainee",
      company: "NetSol Technologies Pakistan",
      companylogo: require("./assets/images/netsolLogo.png"),
      date: "3 Months",
      desc: "Completed a 3-month intensive AI/ML training program covering Classical ML, Deep Learning, NLP/Transformers, Generative AI (LLMs & RAG), and MLOps deployment.",
      descBullets: [
        "Core Focus: Python, EDA, scikit-learn (Month 1); Deep Learning with PyTorch/TensorFlow & Hugging Face Transformers (Month 2); LLMs, RAG, vector DBs, FastAPI, Docker & AWS (Month 3)",
        "LLM & RAG Chatbot: Built a document Q&A prototype using LLMs, LangChain/LlamaIndex, and vector embeddings",
        "Transformer NLP Pipeline: Fine-tuned pre-trained models (BERT/RoBERTa) for text classification and entity extraction",
        "Predictive Neural Network & MLOps: Trained deep learning/XGBoost models for FinTech tasks and deployed via FastAPI + Docker"
      ]
    },
    {
      role: "QA Intern",
      company: "Subrays",
      companylogo: require("./assets/images/subraysLogo.png"),
      date: "6-Month Internship",
      desc: "Performed manual, functional, regression, and API testing across three live client projects in an Agile environment.",
      descBullets: [
        "Tested three live client projects manually and through APIs, tracking defects in Jira through to verified fixes",
        "Built Postman regression collections of ~100 requests per run, cutting repeat manual API checks"
      ]
    },
    {
      role: "QA Lead and Developer",
      company: "Event Sphere (FYP)",
      companylogo: require("./assets/images/eventsphereLogo.png"),
      date: "Final Year Project (2025 - 2026)",
      desc: "Led quality assurance and backend/app reliability for Event Sphere using Flutter, Firebase, Supabase (PostgreSQL), Postman, and Jira.",
      descBullets: [
        "Designed and ran 30+ test cases across five modules, tested APIs in Postman, and validated PostgreSQL data integrity",
        "Met performance targets: registration in 1.4s, QR scan in 2.1s, and 500 concurrent users with zero crashes",
        "Identified edge cases (low-light QR failures, duplicate check-ins, race conditions) and fixed them with Firestore atomic transactions"
      ]
    }
  ]
};

// Open Source Section (requires REACT_APP_GITHUB_TOKEN in .env at build time)
const openSource = {
  showGithubProfile: "true",
  display: false
};

// Projects Section

const bigProjects = {
  title: "Projects",
  subtitle: "AI/ML, NLP, RAG & DATA ANALYTICS PROJECTS I HAVE BUILT",
  projects: [
    {
      image: require("./assets/images/seoGeoLogo.png"),
      projectName: "AI-Augmented SEO & GEO Audit Platform",
      projectDesc:
        "In Development (Team of 3, Project Lead) — Python, FastAPI, React, ChromaDB, LightGBM, SHAP, BM25. Local web app auditing webpage visibility to AI answer engines (ChatGPT, Perplexity) and search using hybrid retrieval (BM25 + dense + RRF) and explainable LightGBM + SHAP scoring.",
      footerLink: [
        {
          name: "View GitHub",
          url: "https://github.com/mnumanzafar?tab=repositories"
        }
      ]
    },
    {
      image: require("./assets/images/distilbartLogo.png"),
      projectName: "Text Summarization: DistilBART Fine-Tuning",
      projectDesc:
        "Python, Hugging Face Transformers, PyTorch — Fine-tuned distilbart-cnn-12-6 on a custom dataset and evaluated generated summaries against ROUGE benchmarks.",
      footerLink: [
        {
          name: "View GitHub",
          url: "https://github.com/mnumanzafar?tab=repositories"
        }
      ]
    },
    {
      image: require("./assets/images/carlaLogo.png"),
      projectName: "Self-Driving Car Controller (CARLA Simulator)",
      projectDesc:
        "Python, NumPy, CARLA (University of Toronto Coursera) — Built a vehicle controller following a racetrack waypoint path using PID speed control with anti-windup, brake/throttle switching, and lookahead steering PID.",
      footerLink: [
        {
          name: "View Repo",
          url: "https://github.com/mnumanzafar/CarlaFinalProject"
        }
      ]
    },
    {
      image: require("./assets/images/nyc311Logo.png"),
      projectName: "NYC 311 Root Cause Analysis Platform",
      projectDesc:
        "Python, dbt, PostgreSQL, React, MCP Server, Prometheus, Grafana — Built an analytics platform to uncover root causes behind complaint volume and resolution times with dbt models, data quality checks, and 90+ automated tests.",
      footerLink: [
        {
          name: "View Repo",
          url: "https://github.com/mnumanzafar/NYC-311-Root-Cause-Analysis-"
        }
      ]
    },
    {
      image: require("./assets/images/olistLogo.png"),
      projectName: "Business Performance & Olist E-Commerce Dashboard",
      projectDesc:
        "Python, pandas, SQL, Power BI — Cleaned and joined multi-table relational e-commerce datasets in SQL and pandas, and built an interactive Power BI dashboard with actionable recommendations on delivery delays and review scores.",
      footerLink: [
        {
          name: "View Repo",
          url: "https://github.com/mnumanzafar/Business-Performance-Dashboard-with-Actionable-Recommendations"
        }
      ]
    },
    {
      image: require("./assets/images/eventsphereLogo.png"),
      projectName: "Event Sphere (Final Year Project)",
      projectDesc:
        "Flutter, Firebase, Supabase (PostgreSQL), Postman, Jira — Event management mobile platform tested across 30+ test cases, supporting 500 concurrent users with 1.4s registration, 2.1s QR check-in, and Firestore atomic transactions.",
      footerLink: [
        {
          name: "View Repo",
          url: "https://github.com/mnumanzafar/event-sphere"
        }
      ]
    },
    {
      image: require("./assets/images/newsAiLogo.png"),
      projectName: "Autonomous News Research & Aggregation System",
      projectDesc:
        "AI-powered autonomous news research, aggregation, and analysis system built to collect, synthesize, and analyze news workflows.",
      footerLink: [
        {
          name: "View Repo",
          url: "https://github.com/mnumanzafar/Autonomous-News-Research-Aggregation-system-with-AI-powered-analysis"
        }
      ]
    },
    {
      image: require("./assets/images/mastraAiLogo.png"),
      projectName: "Mastra AI",
      projectDesc:
        "AI engineering project exploring Mastra AI agent workflows and integrations.",
      footerLink: [
        {
          name: "View Repo",
          url: "https://github.com/mnumanzafar/MastraAi"
        }
      ]
    },
    {
      image: require("./assets/images/bugSlayersLogo.png"),
      projectName: "The Bug Slayers",
      projectDesc:
        "Software QA and testing project repository showcasing defect tracking and quality assurance workflows.",
      footerLink: [
        {
          name: "View Repo",
          url: "https://github.com/mnumanzafar/The-Bug-Slayers"
        }
      ]
    },
    {
      image: require("./assets/images/kbAnalyzerLogo.png"),
      projectName: "KB Analyzer: AI-Readiness Scoring",
      projectDesc:
        "In Development — Python, ChromaDB, Streamlit, embeddings, RAG. Crawls knowledge bases, chunks articles, scores them 0-100 for AI readiness, detects duplicate/conflicting/stale pages, and suggests fixes grounded in top-scoring articles.",
      footerLink: [
        {
          name: "View GitHub",
          url: "https://github.com/mnumanzafar?tab=repositories"
        }
      ]
    }
  ],
  display: true
};

// Achievement & Certification Section

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Verified Certifications, Technical Training, and Leadership Highlights",

  achievementsCards: [
    {
      title: "CS207: Fundamentals of Machine Learning",
      subtitle:
        "Saylor University (Oct 2026) — Completed 19-hour accredited course with 98.00% grade. ID: 8629496639MZ.",
      image: require("./assets/images/saylorLogo.png"),
      imageAlt: "Saylor University Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "/certificates/saylor-cs207-ml.pdf"
        }
      ]
    },
    {
      title: "CS250: Python for Data Science",
      subtitle:
        "Saylor University (Oct 2026) — Completed 67-hour accredited course with 95.14% grade. ID: 1573235563MZ.",
      image: require("./assets/images/saylorLogo.png"),
      imageAlt: "Saylor University Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "/certificates/saylor-cs250-python.pdf"
        }
      ]
    },
    {
      title: "BUS250: Business Intelligence & Analytics",
      subtitle:
        "Saylor University (Oct 2026) — Completed 46-hour accredited course with 90.00% grade. ID: 5075132599MZ.",
      image: require("./assets/images/saylorLogo.png"),
      imageAlt: "Saylor University Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "/certificates/saylor-bus250-bi.pdf"
        }
      ]
    },
    {
      title: "AI Fluency (OpenLearn)",
      subtitle:
        "The Open University (Oct 2026) — Completed core AI, Generative AI, and Responsible AI training.",
      image: require("./assets/images/openlearnLogo.png"),
      imageAlt: "OpenLearn Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "/certificates/openlearn-ai-fluency.pdf"
        }
      ]
    },
    {
      title: "Flutter Masterclass - App Development",
      subtitle:
        "Udemy (Mar 2025) — Complete Guide to Mobile App Development with Flutter & Dart.",
      image: require("./assets/images/udemyLogo.png"),
      imageAlt: "Udemy Logo",
      footerLink: [
        {
          name: "Verify Online",
          url: "https://ude.my/UC-1e8794a9-95fb-45af-9548-916a4fbada78"
        },
        {
          name: "View Certificate",
          url: "/certificates/udemy-flutter.jpg"
        }
      ]
    },
    {
      title: "WordPress & SEO Project Certificates",
      subtitle:
        "Coursera (Jul 2024) — Completed 'Increase SEO Traffic with WordPress' and 'Build a Full Website using WordPress'.",
      image: require("./assets/images/courseraLogo.png"),
      imageAlt: "Coursera Logo",
      footerLink: [
        {
          name: "Verify SEO Cert",
          url: "https://coursera.org/verify/W4HTABUGJVLV"
        },
        {
          name: "Verify WordPress Cert",
          url: "https://coursera.org/verify/QCL6BCERNRQG"
        }
      ]
    },
    {
      title: "TEVTA Computer Applications (A+)",
      subtitle:
        "Punjab Board of Technical Education, Lahore (Oct 2021) — 800-hour practical training with 87/100 marks (A+ Grade).",
      image: require("./assets/images/tevtaLogo.png"),
      imageAlt: "TEVTA Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "/certificates/tevta-computer-apps.pdf"
        }
      ]
    },
    {
      title: "Football Team Captain & Runner-Up",
      subtitle:
        "COMSATS Sports Club (Fall 2022 & SP26) — Led the university football team as Captain to Runner-Up finish in Student Week.",
      image: require("./assets/images/sportsLogo.png"),
      imageAlt: "COMSATS Sports Logo",
      footerLink: [
        {
          name: "Captain Cert (SP26)",
          url: "/certificates/comsats-football-captain.pdf"
        },
        {
          name: "Runner-Up (2022)",
          url: "/certificates/comsats-football-2022.pdf"
        }
      ]
    }
  ],
  display: true
};

// Blogs Section (hidden until articles are added)

const blogSection = {
  title: "Blogs",
  subtitle:
    "Sharing insights on AI/ML, NLP, Data Analytics, and Software Quality.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks Section (hidden until talks are added)

const talkSection = {
  title: "TALKS",
  subtitle: emoji("SHARING KNOWLEDGE WITH THE TECH COMMUNITY"),
  talks: [],
  display: false
};

// Podcast Section (hidden until podcasts are added)

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "DISCUSSING AI/ML AND TECHNOLOGY",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Looking for AI/ML Engineer, Data Analytics, or QA opportunities. My inbox is open for all.",
  number: "+92 305-4666139",
  email_address: "mnumanzafar832@gmail.com"
};

// Twitter Section (hidden)

const twitterDetails = {
  userName: "",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
