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
    title: "Local RAG System",
    slug: "local-rag",
    description: "Developed a fully offline RAG system for document understanding and question answering using BM25, vector embeddings, ChromaDB, and Ollama, optimized for private low-latency inference on CPU-only systems.",
    longDescription:
      "Built a fully offline Retrieval-Augmented Generation system for intelligent document understanding and question answering. The system combines BM25 and vector search with ChromaDB for high-relevance retrieval and integrates local LLMs through Ollama for private, low-latency inference. It is designed to work on CPU-only environments and supports practical document workflows with PDFs, Word files, CSVs, and reports.",
    stack: ["Python", "FastAPI", "Ollama", "ChromaDB", "RAG", "BM25", "React"],
    github: "https://github.com/aimlwithbobbybalyan/Local-RAG-system",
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
    slug: "gesture-recognition-app",
    description:
      "A real-time pothole detection system leveraging deep learning and YOLOv8 object detection, trained on annotated datasets, enabling automated inference on images, videos, and live streams via a scalable web interface",
    longDescription:
      "A real-time pothole detection system leveraging deep learning and YOLOv8 object detection, trained on annotated datasets, enabling automated inference on images, videos, and live streams via a scalable web interface",
    stack: ["YOLOv8","OpenCV", "PyTorch" ,"Gradio","Google Colab (GPU)","Hugging Face Spaces","Python"],
    github: "https://huggingface.co/spaces/bobbybalyanaiml/pothole-detection/tree/main",
    demo: "https://huggingface.co/spaces/bobbybalyanaiml/pothole-detection",
    stars: 3,
    category: ["AI", "ML"],
    screenshots: [
  "/pothole/upload-result.png",
  "/pothole/pothole-result-preview.png",
],
  },

];