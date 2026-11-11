import { LucideIcon } from "lucide-react";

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

export const projects = [
   {
    title: "End-to-End Sales Forecasting & Demand Intelligence System",
    slug: "SalesForecasting",
    description: "A complete Machine Learning and Time Series Forecasting project developed as part of a Data Science Internship. This project predicts future sales, detects anomalies, segments products based on demand patterns, and provides an interactive dashboard using Streamlit.",
    longDescription:
      "A complete Machine Learning and Time Series Forecasting project developed as part of a Data Science Internship. This project predicts future sales, detects anomalies, segments products based on demand patterns, and provides an interactive dashboard using Streamlit.",
    stack: ["Data Analytics", "Machine Leaarning"],
    github: "https://github.com/aimlwithbobby/SFDIS",
    stars: 1,
    category: ["AI", "Data Science", "ML"],
    image: "/SFDIS/dashbord.png",
    
  },
  {
    title: "Local RAG System",
    slug: "local-rag",
    description: "Developed a fully offline RAG system for document understanding and question answering using BM25, vector embeddings, ChromaDB, and Ollama, optimized for private low-latency inference on CPU-only systems.",
    longDescription:
      "Built a fully offline Retrieval-Augmented Generation system for intelligent document understanding and question answering. The system combines BM25 and vector search with ChromaDB for high-relevance retrieval and integrates local LLMs through Ollama for private, low-latency inference. It is designed to work on CPU-only environments and supports practical document workflows with PDFs, Word files, CSVs, and reports.",
    stack: ["RAG", "BM25"],
    image: "/localrag/screenshot1.png",
    github: "https://github.com/aimlwithbobby/Local-RAG-system",
    demo: "https://www.linkedin.com/posts/bobby-balyan-9b1b1127a_ai-machinelearning-python-ugcPost-7438598306269720576--wOt?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEQnAVUBsFHEVQVbTN17wmZeCXSjlkAq4EQ",
    stars: 1,
    category: ["AI", "ML"],
    screenshots: [
  "/localrag/screenshot1.png",
  "/localrag/screenshot2.png",
  "/localrag/screenshot3.png",
],
  },
  {
    title: "Realtime Pothole-Detection",
    slug: "Realtime Pothole-Detection",
    description:
      "A real-time pothole detection system leveraging deep learning and YOLOv8 object detection, trained on annotated datasets, enabling automated inference on images, videos, and live streams via a scalable web interface",
    longDescription:
      "A real-time pothole detection system leveraging deep learning and YOLOv8 object detection, trained on annotated datasets, enabling automated inference on images, videos, and live streams via a scalable web interface",
    stack: ["yoloV8","Computer Vision"],
    github: "https://huggingface.co/spaces/bobbybalyanaiml/pothole-detection/tree/main",
    demo: "https://huggingface.co/spaces/bobbybalyanaiml/pothole-detection",
    stars: 3,
    image: "/pothole/pothole-result-preview.png",
    category: ["AI", "ML"],
    screenshots: [
  "/pothole/upload-result.png",
  "/pothole/pothole-result-preview.png",
],
  },
       {
    title: "Customer-Churn-Analysis & Intelligence",
    slug: "Churn-Analysis",
    description: "A data analytics project focused on analyzing customer churn and understanding why customers leave a service. It uses customer, subscription, and support data with **Python and SQL** to identify churn patterns and business insights.",
    longDescription:
      "eveloped a multi-dimensional churn risk scoring model by synthesising subscription tenure, plan type, and support escalation signals across three relational tables (20+ KPIs), segmented the customer base into risk tiers using composite churn scores, exposed a significant lifetime value gap between churned and retained cohorts, and recommended prioritising Premium annual-plan retention over Basic monthly acquisition to maximise long-term revenue yield.",
    stack: ["Data Analytics",],
    github: "https://github.com/aimlwithbobby/Customer-Churn-Analysis",
    stars: 1,
    image: "/churn/chart1.png",
    category: ["AI", "Data Science"],
  },
  
  
   {
    title: "BargainAI- second hand gadget value analyser ",
    slug: "bargain-ai",
    description: "AI-powered second-hand gadget analyser. Groq Llama 4 Scout vision API for per-image damage detection, SerpAPI for live market prices, normalized deal scoring algorithm, Flask REST API, React + TypeScript frontend.",
    longDescription:
      "BargainAI is an AI-powered second-hand gadget deal analyser built for the Indian market. Upload photos of any used phone, laptop, or gadget, enter the seller's asking price, and get a full analysis in 30 seconds. The system uses Groq Llama 4 Scout for per-image vision analysis, detecting damage location and condition across multiple photos. SerpAPI fetches live market prices from OLX, Amazon, Flipkart, and Cashify in real time. A normalized deal scoring algorithm compares asking price against fair market value, condition score, and damage severity to produce a 0-100 score. The app also generates three negotiation scripts in Polite, Aggressive, and Smart styles so the buyer knows exactly what to say to the seller. Built with Flask, React, TypeScript, Tailwind CSS, and deployed on Railway and Vercel.",
    stack: ["Market Analysis"],
    github: "https://github.com/aimlwithbobby/BargainAi-project",
    demo: "https://bargain-ai-project.vercel.app/",
    stars: 6,
    image: "/bargainai/ss1.png",
    category: ["AI", "ML"],
    screenshots: [
  "/bargainai/ss1.png",
  "/bargainai/ss2.png",
],
  },
 

];