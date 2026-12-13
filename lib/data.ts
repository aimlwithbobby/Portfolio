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
  description: string;
  longDescription?: string;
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
  screenshots?: string[];
};

export const projects: Project[] = [
  {
    title: "End-to-End Sales Forecasting & Demand Intelligence System",
    slug: "SalesForecasting",
    description:
      "A complete machine learning and time series forecasting project developed as part of a Data Science Internship. It predicts future sales, detects anomalies, segments products by demand patterns, and provides an interactive Streamlit dashboard.",
    longDescription:
      "A sales forecasting and demand intelligence system that helps users understand historical sales patterns and estimate future demand.",
    details: [
      {
        heading: "Project overview",
        body:
          "This project brings sales forecasting, anomaly detection, product segmentation, and interactive reporting together in one workflow.",
      },
      {
        heading: "What it does",
        bullets: [
          "Forecasts future sales using time series methods.",
          "Highlights unusual changes in sales activity.",
          "Groups products according to their demand patterns.",
          "Presents results in an interactive Streamlit dashboard.",
        ],
      },
      {
        heading: "Tools used",
        bullets: ["Python", "Machine Learning", "Time Series Forecasting", "Streamlit"],
      },
    ],
    stack: ["Data Analytics", "Machine Learning"],
    github: "https://github.com/aimlwithbobby/SFDIS",
    stars: 1,
    category: ["AI", "Data Science", "ML"],
    image: "/SFDIS/dashbord.png",
  },
  {
    title: "Local RAG System",
    slug: "local-rag",
    description:
      "An offline document question-answering system using BM25, vector embeddings, ChromaDB, and Ollama.",
    longDescription:
      "A private Retrieval-Augmented Generation system for document understanding and question answering. It combines keyword and vector search with locally run language models.",
    details: [
      {
        heading: "The problem",
        body:
          "Documents can contain sensitive information that users may not want to send to an external AI service. This project explores document question answering that can run locally.",
      },
      {
        heading: "How it works",
        body:
          "The system processes documents, retrieves relevant passages for a question, and provides those passages to a locally running language model to generate an answer.",
        bullets: [
          "BM25 and vector search find relevant document sections.",
          "ChromaDB stores and searches document embeddings.",
          "Ollama runs the language model locally.",
        ],
      },
      {
        heading: "Supported workflows",
        bullets: [
          "Ask questions about documents.",
          "Use a mix of keyword and semantic retrieval.",
          "Run inference locally for private, low-latency use.",
        ],
      },
      {
        heading: "Tools used",
        bullets: ["Python", "BM25", "ChromaDB", "Ollama"],
      },
    ],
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
      "A real-time pothole detection system using YOLOv8, trained on annotated data to run inference on images, videos, and live streams.",
    longDescription:
      "A computer vision project that detects potholes in images and video using a YOLOv8 model, with a web interface for trying the model.",
    details: [
      {
        heading: "Project overview",
        body:
          "The system applies object detection to identify potholes in visual input. It is designed to work with uploaded images, video, and live streams.",
      },
      {
        heading: "How it works",
        bullets: [
          "A YOLOv8 model detects potholes in input frames.",
          "Annotated data is used to train the detection model.",
          "A web interface provides a way to submit input and view results.",
        ],
      },
      {
        heading: "Tools used",
        bullets: ["Python", "YOLOv8", "Computer Vision"],
      },
    ],
    stack: ["YOLOv8", "Computer Vision"],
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
    description:
      "An analytics project using customer, subscription, and support data to identify churn patterns and business insights.",
    longDescription:
      "A multi-dimensional churn analysis that combines subscription tenure, plan type, and support signals to identify at-risk customer groups and retention opportunities.",
    details: [
      {
        heading: "Project overview",
        body:
          "This project analyzes customer churn across three relational tables and uses more than 20 key performance indicators to examine customer behavior.",
      },
      {
        heading: "Analysis",
        bullets: [
          "Combined subscription, customer, and support data.",
          "Created composite churn scores and grouped customers into risk tiers.",
          "Compared lifetime value between churned and retained customers.",
        ],
      },
      {
        heading: "Business recommendation",
        body:
          "The analysis suggested prioritizing retention for Premium annual-plan customers over acquiring Basic monthly customers, based on the lifetime value patterns found in the data.",
      },
      {
        heading: "Tools used",
        bullets: ["Python", "SQL", "Data Analytics"],
      },
    ],
    stack: ["Data Analytics"],
    github: "https://github.com/aimlwithbobby/Customer-Churn-Analysis",
    stars: 1,
    image: "/churn/chart1.png",
    category: ["AI", "Data Science"],
  },
  {
    title: "BargainAI — Second-Hand Gadget Value Analyser",
    slug: "bargain-ai",
    description:
      "An AI-powered used-gadget analyser that checks image condition, compares market prices, scores deals, and suggests negotiation scripts.",
    longDescription:
      "BargainAI helps buyers assess second-hand phones, laptops, and other gadgets. It analyzes uploaded photos, looks up market prices, and compares the asking price with estimated value and condition.",
    details: [
      {
        heading: "The problem",
        body:
          "It can be difficult to judge a used gadget’s condition and asking price quickly, especially when comparing listings across marketplaces.",
      },
      {
        heading: "How it works",
        bullets: [
          "Users upload photos and enter the seller’s asking price.",
          "Groq Llama 4 Scout analyzes images for visible damage and condition.",
          "SerpAPI gathers market prices from sources such as OLX, Amazon, Flipkart, and Cashify.",
          "A scoring algorithm compares the asking price with estimated market value and condition.",
        ],
      },
      {
        heading: "Negotiation support",
        body:
          "The app generates negotiation scripts in Polite, Aggressive, and Smart styles to help buyers decide how to approach a seller.",
      },
      {
        heading: "Tools used",
        bullets: [
          "Flask",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Groq",
          "SerpAPI",
        ],
      },
    ],
    stack: ["Market Analysis"],
    github: "https://github.com/aimlwithbobby/BargainAi-project",
    demo: "https://bargain-ai-project.vercel.app/",
    stars: 6,
    image: "/bargainai/ss1.png",
    category: ["AI", "ML"],
    screenshots: ["/bargainai/ss1.png", "/bargainai/ss2.png"],
  },
];