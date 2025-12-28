import { PersonalInfo, Project, Publication, Experience, DeepDive } from "../types";

// Personal Information
export const personalInfo: PersonalInfo = {
  name: "Utkarsh Anand",
  tagline: "",
  bio: "Bio.",
  links: {
    github: "https://github.com/u3anand",
    twitter: "https://twitter.com/au3anand",
    linkedin: "https://linkedin.com/in/utkarsh-anand-574658196/",
    email: "utkarsh0072001@gmail.com",
  },
};

// Projects Data
export const projects: Project[] = [
  {
    id: "post-training-nn-calibration",
    title: "Post-training Neural Network Calibration",
    description: "Evaluating ResNet18 and ResNet34 on CIFAR-100 using various post-training calibration methods. Results show that vector/matrix scaling with L2 regularization can outperform temperature scaling.",
    tags: ["Machine Learning", "PyTorch", "Computer Vision", "ResNet"],
    github: "https://github.com/u3anand/Post-training-NN-calibration",
  },
  {
    id: "hap-experiments",
    title: "[FORK] HAP: SPMD DNN Training on Heterogeneous GPU Clusters",
    description: "Experiments against HAP - a system for distributed DNN training with automated program synthesis. Built with Rust and PyTorch for heterogeneous GPU clusters.",
    tags: ["Distributed Systems", "Rust", "PyTorch", "GPU Computing"],
    github: "https://github.com/u3anand/hap-experiments",
  },
  {
    id: "groler",
    title: "[FORK] Groler",
    description: "Fork of the Groler project - optimizing LLM training on heterogeneous GPU clusters.",
    tags: ["Distributed Systems", "LLM Training", "FSDP"],
    github: "https://github.com/u3anand/groler",
  },
];

// Publications Data
export const publications: Publication[] = [
  {
    id: "zorse",
    title: "Zorse: Optimizing LLM Training Efficiency on Heterogeneous GPU Clusters",
    authors: ["Runsheng (Benson) Guo", "Utkarsh Anand", "Khuzaima Daudjee", "Rathijit Sen"],
    venue: "Arxiv Preprint",
    year: 2025,
    type: "preprint",
    abstract: "Large language models (LLMs) require vast amounts of GPU compute to train, but limited availability and high costs of GPUs make homogeneous clusters impractical for many organizations. Instead, assembling heterogeneous clusters by pooling together GPUs of different generations allow them to achieve higher aggregate compute and make use of all available GPUs. However, training on heterogeneous clusters presents several challenges, including load balancing across GPUs, optimizing memory usage to accommodate varying memory capacities, and ensuring communication-efficient training over diverse network interconnects potentially spanning multiple datacenters. In this paper, we make the case that efficient training on heterogeneous clusters requires (1) the integration of pipeline parallelism and data parallelism in a manner that is both communication- and memory-efficient, and (2) a more adaptable configuration of pipeline and data parallelism, which includes the capability to flexibly partition GPUs into asymmetric pipeline parallel stages and to incorporate heterogeneous GPUs within the same data parallelism group. We propose Zorse, the first system to unify all these capabilities while incorporating a planner that automatically configures training strategies for a given workload. Our evaluation shows that Zorse significantly outperforms state-of-the-art systems in heterogeneous training scenarios.",
    // pdf: "/publications/zorse.pdf",
    // arxiv: "https://arxiv.org/abs/...",
    image: "/publications/zorse/zorse.png",
  },
  {
    id: "cephalo",
    title: "Cephalo: Harnessing Heterogeneous GPU Clusters for Training Transformer Models",
    authors: ["Runsheng (Benson) Guo", "Utkarsh Anand", "Arthur Chen", "Khuzaima Daudjee"],
    venue: "International Conference on Supercomputing (ICS)",
    year: 2025,
    type: "conference",
    abstract: "Training transformer models requires substantial GPU compute and memory resources. While training systems are typically designed for homogeneous GPU clusters, sufficiently large homogeneous clusters are difficult to acquire for most organizations due to cost and GPU scarcity. Hence, it is increasingly common to assemble heterogeneous clusters with a mix of higher and lower-end GPUs featuring differing compute power and memory capacity. Existing methods attempt to distribute the workload across heterogeneous GPUs based on compute capacity but often underutilize compute due to memory constraints. We present Cephalo, a system that holistically balances both compute and memory usage by decoupling compute distribution from training state assignment. Cephalo uses an optimizer to efficiently distribute the compute workload and storage of training state to account for GPU heterogeneity in the cluster. Additionally, it separates memory from compute requirements through an optimized gradient accumulation strategy. Compared to state-of-the-art methods, Cephalo achieves 1.2×–10.8× higher training throughput while supporting larger models and batch sizes.",
    // pdf: "/publications/cephalo.pdf",
    image: "/publications/cephalo/cephalo.png",
  },
];

// Experience Data
export const experiences: Experience[] = [
  {
    id: "boosted-se",
    title: "Software Engineer",
    company: "Boosted.ai",
    startDate: "2024-07",
    description: [
      "Platform and Infrastructure development",
      "Portfolio Analytics & Optimization",
      "Agent Engineering",
    ],
    tags: ["Platform Engineering", "Infrastructure", "Portfolio Analytics", "AI Agents"],
  },
  {
    id: "ssc",
    title: "Software Engineer",
    company: "SS&C",
    startDate: "2023-09",
    endDate: "2023-12",
    description: [
      "Inference and Retrieval Augmented Generation with Llama2/Mistral",
    ],
    tags: ["LLMs", "RAG", "Llama2", "Mistral", "AI/ML"],
  },
  {
    id: "boosted-quant",
    title: "Quantitative Developer",
    company: "Boosted.ai",
    startDate: "2023-05",
    endDate: "2023-08",
    description: [
      "Factor and Sector based portfolio analytics for trade suggestions",
    ],
    tags: ["Quantitative Finance", "Portfolio Analytics", "Trading"],
  },
  {
    id: "boosted-fullstack",
    title: "Full-Stack Developer",
    company: "Boosted.ai",
    startDate: "2022-09",
    endDate: "2022-12",
    description: [
      "Financial Data Visualization and Backend Efficiency",
    ],
    tags: ["Full-Stack", "Data Visualization", "Backend", "Finance"],
  },
  {
    id: "deliverect-1",
    title: "Backend Developer",
    company: "Deliverect",
    startDate: "2022-01",
    endDate: "2022-04",
    description: [
      "API Integrations and Middleware Optimization",
    ],
    tags: ["Backend", "API", "Middleware"],
  },
  {
    id: "deliverect-2",
    title: "Backend Developer",
    company: "Deliverect",
    startDate: "2021-04",
    endDate: "2021-08",
    description: [
      "API Integrations and Middleware Optimization",
    ],
    tags: ["Backend", "API", "Middleware"],
  },
];

// Deep Dives Data
export const deepDives: DeepDive[] = [
  // Add your deep dives here
];

