"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Github,
  Database,
  Brain,
  Code,
  Gamepad2,
  Box,
  ExternalLink,
  ArrowRight,
  TrendingUp,
  FileText,
} from "lucide-react";
import React from "react";

interface CaseStudy {
  problem: string;
  data: string;
  approach: string;
  result: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

interface ProjectData {
  id: string;
  title: string;
  period: string;
  category: string;
  status: string;
  description: string;
  technologies: string[];
  achievements: string[];
  links: { github?: string; demo?: string; paper?: string };
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  type: string;
  highlight?: string;
  highlightNote?: string;
  caseStudy?: CaseStudy;
  image?: string; // card header screenshot (other projects)
  imageAlt?: string;
  imagePosition?: string; // Tailwind object-position class, default object-top
}

// ── Case studies (top 3) ──
const caseStudies: ProjectData[] = [
  {
    id: "big-data-recommendation",
    title: "Big Data Analysis & Recommendation System (Yelp)",
    period: "Feb 2024 – Jun 2024",
    category: "Big Data, PySpark, ML",
    status: "Completed",
    description:
      "End-to-end big data pipeline analyzing Yelp data with personalized recommendations and interactive dashboards.",
    technologies: ["PySpark", "Python", "SQL", "Hadoop", "Apache Zeppelin", "Flask", "React", "Linux"],
    achievements: [
      "End-to-end big data pipeline using PySpark",
      "Personalized recommendation engine",
      "Interactive dashboards in Apache Zeppelin",
      "Review, business and friend recommendations with review sentiment",
    ],
    links: {
      github: "https://github.com/shakib2412/Yelp-Data-Visualization",
    },
    icon: Database,
    color: "from-blue-500 to-indigo-600",
    type: "Internship project · Suncaper",
    highlight: "6 dashboard areas",
    highlightNote: "business, ratings, reviews, check-ins, users, overview",
    caseStudy: {
      problem:
        "Which businesses, categories and times draw Yelp users, and what would a user like to visit next?",
      data: "The public Yelp dataset: businesses, reviews, ratings, check-ins and users.",
      approach:
        "Cleaned and queried the data with PySpark and SQL on Hadoop, built Apache Zeppelin dashboards for each analysis area, then added a web app with personalised recommendations and review sentiment.",
      result:
        "Dashboards for business, rating, review, check-in and user analysis, plus a working recommendation and sentiment web app. Built during my data engineering internship.",
      image: "/images/projects/yelp-zeppelin-dashboards.png",
      imageAlt: "Two Apache Zeppelin bar charts: Yelp reviews per year from 2005 to 2022, and businesses per state for the top 10 states",
      imageCaption: "Two of the Zeppelin dashboards: reviews per year and businesses per state",
    },
  },
  {
    id: "irdnet",
    title: "IRDNet: Time Series Forecasting (IEEE ICKG 2025)",
    period: "Sep 2024 – 2025",
    category: "Deep Learning, Time Series",
    status: "Published",
    description:
      "Research on a forecasting model that splits a time series by frequency and models each part separately.",
    technologies: ["Python", "PyTorch", "Time Series", "Benchmarking", "Linux"],
    achievements: [],
    links: {
      paper: "https://ieeexplore.ieee.org/document/11392068",
    },
    icon: TrendingUp,
    color: "from-sky-500 to-cyan-600",
    type: "Research · CIIS Lab, Sichuan University",
    highlight: "IEEE ICKG 2025",
    highlightNote: "pp. 203–207",
    caseStudy: {
      problem:
        "Complex forecasting models are slow and lose information in bottlenecks. Can a simpler backbone be both faster and more accurate?",
      data: "Six public time series benchmark datasets.",
      approach:
        "IRDNet decomposes a series in the frequency domain into a stationary part and a residual part and models each with its own network path. My part: preparing datasets, running the benchmark experiments and analysing the results.",
      result:
        "Published at IEEE ICKG 2025 (pp. 203–207). The paper reports better accuracy and speed than the deep learning and statistical baselines it was compared with.",
      image: "/images/projects/irdnet-overview.svg",
      imageAlt: "Diagram: time series input, frequency-domain decomposition, stationary and residual paths, combined forecast",
      imageCaption: "How IRDNet works, simplified",
    },
  },
  {
    id: "suicidal-ideation-detection",
    title: "Transformer-Based Suicidal Ideation Detection",
    period: "Nov 2024 – May 2025",
    category: "NLP, Deep Learning, BERT, Mental Health",
    status: "Completed",
    description:
      "BERT-based NLP system for detecting suicidal ideation on social media, trained on 232,074 Reddit comments; best of the 10 models compared.",
    technologies: ["Python", "PyTorch", "Hugging Face", "Scikit-learn", "Kaggle"],
    achievements: [
      "97.63% F1-score on suicidal ideation detection",
      "Best of 10 ML/DL/transformer models in a comparative analysis",
      "Advanced NLP: tokenization, attention mechanisms, fine-tuning",
      "Automated detection system for early mental health intervention",
    ],
    links: {
      github: "https://github.com/shakib2412/suicidal-ideation-detection-transformers",
    },
    icon: Brain,
    color: "from-purple-500 to-pink-600",
    type: "Bachelor Thesis",
    highlight: "97.63% F1-score",
    highlightNote: "best of 10 models",
    caseStudy: {
      problem:
        "Posts that show suicidal thoughts can be missed in large social media feeds. Can a model flag them reliably?",
      data: "232,074 labelled Reddit comments, cleaned and balanced before training.",
      approach:
        "Compared 10 models: 4 classic ML (e.g. logistic regression, SVM), 3 deep learning (CNN, LSTM, CNN-LSTM) and 3 transformer models, then fine-tuned BERT with Hugging Face and PyTorch.",
      result:
        "BERT came out best with a 97.63% F1-score and 98% recall. The thesis received the highest thesis score.",
      image: "/images/projects/thesis-model-f1-comparison.svg",
      imageAlt: "Dot plot of F1-scores: BERT 97.63%, RoBERTa hybrids 94%, other models between 90% and 93%",
      imageCaption: "F1-score of all 10 models, from the thesis results tables",
    },
  },
];

// ── Other projects ──
const otherProjects: ProjectData[] = [
  {
    id: "student-management-system",
    title: "Student Information Management System",
    period: "Mar 2024 – Jun 2024",
    category: "Database, Python, GUI",
    status: "Completed",
    description:
      "Desktop app for managing student records, built with Python, Tkinter and SQLite, with SQL queries for grade and course analysis.",
    technologies: ["Python", "SQLite", "SQL", "Tkinter"],
    achievements: [
      "SQLite database for students, courses, grades and books",
      "Tkinter GUI to create, update and delete records, enroll students and assign grades",
      "18 SQL analysis queries, e.g. average grade per course, top students by GPA, gender ratio by major",
    ],
    links: {
      github: "https://github.com/shakib2412/student-info-system",
    },
    image: "/images/projects/student-info-system-gui.png",
    imageAlt: "Student Information System window with the student form and a success message",
    icon: Code,
    color: "from-emerald-500 to-teal-600",
    type: "Academic Project",
  },
  {
    id: "soldier-of-fortune",
    title: "Soldier of Fortune: 2D Tactical Shooter",
    period: "Sep 2024 – Dec 2024",
    category: "Game Dev, Pygame",
    status: "Completed",
    description:
      "2D side-scrolling shooter in Pygame with three tile-based levels, enemy soldiers, grenades and pickups.",
    technologies: ["Python", "Pygame"],
    achievements: [
      "Three levels loaded from CSV tile maps, with parallax scrolling backgrounds",
      "Enemy AI that patrols, idles and opens fire when the player enters its line of sight",
      "Gravity, jumping and tile collision; gun with forward, up and diagonal aim; grenades with explosions",
    ],
    links: {
      github: "https://github.com/shakib2412/Soldier-of-Fortune-Game",
    },
    image: "/images/projects/soldier-of-fortune-gameplay.png",
    imageAlt: "Gameplay: the player jumps between two enemy soldiers while a grenade explodes",
    imagePosition: "object-center",
    icon: Gamepad2,
    color: "from-orange-500 to-red-600",
    type: "Game Development",
  },
  {
    id: "3d-puppet-animation",
    title: "Interactive 3D Puppet Animation System",
    period: "Sep 2023 – Nov 2023",
    category: "Computer Graphics, OpenGL, C++",
    status: "Completed",
    description:
      "Interactive 3D robot puppet in OpenGL with hierarchical joints, keyboard controls and a walking animation.",
    technologies: ["OpenGL", "C++", "GLUT", "3D Modeling"],
    achievements: [
      "Hierarchical robot model (torso, shoulders, arms, legs) built with OpenGL matrix stacks",
      "Keyboard control of each joint, plus a walking animation that can be switched on and off",
      "OpenGL lighting and materials, with a solid and a wireframe view",
    ],
    links: {
      github: "https://github.com/shakib2412/Interactive-Hierarchical-Modeling---OpenGL-Puppet",
    },
    image: "/images/projects/opengl-puppet-render.jpg",
    imageAlt: "Rendered 3D robot puppet standing in a corridor, built with OpenGL",
    icon: Box,
    color: "from-cyan-500 to-blue-600",
    type: "Computer Graphics",
  },
];

// --- Subcomponents ---

function CaseStudyCard({ project, index }: { project: ProjectData; index: number }) {
  const cs = project.caseStudy!;
  const rows: [string, string][] = [
    ["Problem", cs.problem],
    ["Data", cs.data],
    ["Approach", cs.approach],
    ["Result", cs.result],
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className={`flex flex-col lg:flex-row ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
        {/* Image */}
        <figure className="lg:w-5/12 bg-white border-b lg:border-b-0 lg:border-x border-border flex flex-col">
          <a
            href={cs.image}
            target="_blank"
            rel="noopener noreferrer"
            title="Open full size"
            className="relative block w-full h-56 sm:h-72 lg:h-auto lg:min-h-[300px] flex-1 cursor-zoom-in"
          >
            <Image
              src={cs.image}
              alt={cs.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-contain p-4"
            />
          </a>
          <figcaption className="px-4 pb-3 text-xs text-gray-500 text-center">
            {cs.imageCaption}
          </figcaption>
        </figure>

        {/* Text */}
        <div className="lg:w-7/12 p-6 lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
            {project.type} · {project.period}
          </p>
          <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-3 leading-tight">
            {project.title}
          </h3>

          {project.highlight && (
            <div className="mb-4 inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <span className="text-emerald-700 dark:text-emerald-400 text-sm font-bold whitespace-nowrap">
                {project.highlight}
              </span>
              {project.highlightNote && (
                <span className="text-emerald-700/80 dark:text-emerald-400/80 text-xs">
                  {project.highlightNote}
                </span>
              )}
            </div>
          )}

          <dl className="space-y-2.5 mb-5">
            {rows.map(([label, text]) => (
              <div key={label} className="grid grid-cols-[80px_1fr] gap-3 text-sm">
                <dt className="font-semibold text-foreground">{label}</dt>
                <dd className="text-muted-foreground leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4 group/link"
              >
                <Github className="h-4 w-4" />
                Code on GitHub
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
              </a>
            )}
            {project.links.paper && (
              <a
                href={project.links.paper}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4 group/link"
              >
                <FileText className="h-4 w-4" />
                Read the paper (IEEE Xplore)
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectData;
  index: number;
}) {
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group h-full"
    >
      <div className="h-full rounded-2xl border border-border overflow-hidden bg-card hover:shadow-lg hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 flex flex-col">
        {/* Header */}
        <div
          className={`relative h-40 ${
            project.image ? "bg-gray-100 dark:bg-gray-800" : `bg-gradient-to-br ${project.color}`
          } flex items-center justify-center overflow-hidden`}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className={`object-cover ${project.imagePosition ?? "object-top"} transition-transform duration-500 group-hover:scale-105`}
            />
          ) : (
            <Icon className="h-10 w-10 text-white/90" />
          )}
          <span className="absolute bottom-3 left-3 px-2.5 py-0.5 bg-black/50 backdrop-blur-sm rounded-full text-white text-[11px] font-semibold tracking-wide uppercase">
            {project.type}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 flex flex-col">
          <h3 className="text-base font-bold text-foreground mb-1 leading-snug">
            {project.title}
          </h3>
          <p className="text-xs text-muted-foreground mb-2">{project.period}</p>
          <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
            {project.description}
          </p>
          <ul className="space-y-1 mb-4 flex-1">
            {project.achievements.map((a) => (
              <li key={a} className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                {a}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4 group/link mt-auto"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowRight className="h-3 w-3 transition-transform group-hover/link:translate-x-1" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// --- Main Section ---

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 lg:py-32 bg-secondary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-lg text-foreground mb-3">Featured Projects</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Three projects in detail: a big data pipeline, a published forecasting model and my
            bachelor thesis. Smaller projects follow below.
          </p>
        </motion.div>

        {/* Case studies */}
        <div className="space-y-8 mb-16">
          {caseStudies.map((project, index) => (
            <CaseStudyCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Other projects */}
        <h3 className="text-xl font-bold text-foreground mb-6">Other projects</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <a
            href="https://github.com/shakib2412?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-full text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
          >
            <Github className="h-4 w-4" />
            More projects on GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
