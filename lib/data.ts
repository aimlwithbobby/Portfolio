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
    screenshots: ["/projects/local-rag-1.png", "/projects/local-rag-2.png"],
  },
  {
    title: "ACITS Autonomous Civic Intelligence Treasury System",
    slug: "portfolio-website",
    description:
      "ACITS is a Solana-based decentralized application enabling AI-verified civic issue reporting, automated on-chain rewards, and autonomous treasury management for sustainable public infrastructure systems worldwide.",
    longDescription:
      "ACITS is an AI-powered decentralized platform built on Solana that enables users to report civic issues, verifies them using machine learning, and distributes rewards via on-chain transactions. It features an autonomous treasury agent that manages funds through rule-based logic, ensuring transparency, automation, and sustainability.",
    stack: [
  "Next.js",
  "React.js",
  "Tailwind CSS",
  "Solana",
  "Wallet Adapter",
  "Hugging Face",
  "PyTorch"
],
    github: "https://github.com/aimlwithbobbybalyan/ACITS-Autonomous-Civic-Intelligence-Treasury-System-with-Decentralized-AI-Agents",
    demo: "#",
    stars: 4,
    category: ["AI","ML"],
    screenshots: ["/projects/portfolio-1.png", "/projects/portfolio-2.png"],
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
    screenshots: ["/projects/gesture-1.png", "/projects/gesture-2.png"],
  },

];