import type { LucideIcon } from "lucide-react";

export type Note = {
  title: string;
  description: string;
  icon: LucideIcon;
  tag?: string;
  slug?: string;
};

export const notes: Note[] = [];

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

export const skillGroups: SkillGroup[] = [];

export type Project = {
  title: string;
  slug: string;
  screenshots?: string[];
  longDescription?: string;
  description: string;
  details?: {
    heading: string;
    body?: string;
    bullets?: string[];
  }[];
  stack: string[];
  github?: string;
  demo?: string;
  stars?: number;
  category: string[];
  image: string;
};

export const projects: Project[] = [
  {
  title: "EV Charging Infrastructure Demand Analysis",
  slug: "ev-charging-demand-analysis",
  description:
    "An end-to-end analytics project that identifies EV charging coverage gaps, ranks European cities for infrastructure investment, and explores adoption and demand trends using city-level data, MySQL, and an interactive Streamlit dashboard.",
  stack: ["Python", "Streamlit", "Pandas", "Scikit-learn", "MySQL", "Plotly"],
  github:
    "https://github.com/aimlwithbobby/EV-Charging-Infrastructure-Demand-Analysis",
  image: "/ev/Trends-Analysis.png",
  category: ["Data Science", "ML"],
},
  {
  title: "Collazon — Student Campus Marketplace",
  slug: "collazon",
  description:
    "A student-first marketplace built for CT Group’s Shahpur Campus. Collazon helps students buy, sell, rent, exchange, or give away campus essentials through searchable listings, verified accounts, and administrator moderation. Students can save favourites, message listing owners, report listings, and submit rental requests with date and availability checks. Built with Next.js, React, and Supabase, including PostgreSQL, Row Level Security, storage, and realtime messaging.",
  stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
  demo: "https://collazon.tech/",
  image: "/collazon-logo.png",
  category: ["Full Stack", "Web Development"],
},
{
  title: "Fake Job Detection & Hiring Market Analysis",
  slug: "fake-job-detection",
  description:
    "An end-to-end machine learning and SQL analytics platform that scores job postings for fraud risk and explores hiring trends. It combines TF-IDF, a trained classifier, SHAP insights, and MySQL-powered dashboard analytics.",
  stack: [
    "Python",
    "Streamlit",
    "Scikit-learn",
    "TF-IDF",
    "SMOTE",
    "SHAP",
    "MySQL",
    "Pandas",
    "Plotly",
  ],
  github:
    "https://github.com/aimlwithbobby/Hiring-Market-And-Fake-Job-Detection-Analysis",
  demo:
    "https://Hiring-Market-And-Fake-Job-Detection-Analysis-2026.streamlit.app/",
  image: "/EDA-Dashboards.png",
  category: ["AI", "Machine Learning", "Data Science"],
},

  {
    title: "Local RAG System",
    slug: "local-rag",
    description:
      "An offline document question-answering system using BM25, vector embeddings, ChromaDB, and Ollama.",
    stack: ["RAG", "BM25"],
    github: "https://github.com/aimlwithbobby/Local-RAG-system",
    demo: "https://www.linkedin.com/posts/bobby-balyan-9b1b1127a_ai-machinelearning-python-ugcPost-7438598306269720576--wOt?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEQnAVUBsFHEVQVbTN17wmZeCXSjlkAq4EQ",
    stars: 1,
    category: ["AI", "ML"],
    image: "/localrag/screenshot1.png",
  },
  {
    title: "Realtime Pothole-Detection",
    slug: "realtime-pothole-detection",
    description:
      "A YOLOv8 pothole detection system for image, video, and live-stream inference through a web interface.",
    stack: ["YOLOv8", "Computer Vision"],
    github:
      "https://huggingface.co/spaces/bobbybalyanaiml/pothole-detection/tree/main",
    demo: "https://huggingface.co/spaces/bobbybalyanaiml/pothole-detection",
    stars: 3,
    image: "/pothole/pothole-result-preview.png",
    category: ["AI", "ML"],
  },
  {
    title: "Customer-Churn-Analysis & Intelligence",
    slug: "churn-analysis",
    description:
      "An analytics project that examines customer, subscription, and support data to identify churn patterns and retention opportunities.",
    stack: ["Data Analytics"],
    github: "https://github.com/aimlwithbobby/Customer-Churn-Analysis",
    stars: 1,
    image: "/churn/chart1.png",
    category: ["AI", "Data Science"],
  },
];
