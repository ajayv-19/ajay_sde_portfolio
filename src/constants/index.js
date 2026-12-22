import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactJS,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  reactnative,
  python,
  nyu,
  firebeats,
  comviva,
  cognizant,
  airobot,
  docconsult,
  threejs,
  whatsappUI,
  strokedetection,
  aquilasvm,
  robotpaper,
  ckd,
  automatedImage,
  youtubeSummarization,
  rainPrediction,
  gadgetEase,
  workoutBuddyImage,
  aws,
  azure,
  javaTech,
  restapi,
  langchain,
  lld,
  campusmeshLogo,
  amazonLogo,
  pwcLogo,
  certAws,
  certPython,
  certMachineLearning,
  certAzureFundamentals,
  certPowerBI,
  certAzureDataScientist,
  certPL400,
  certSolutionArchitect,
  certJava,
  expenseTracker,
  cancerProject,
  flightProject,
} from "../assets";

const CERTIFICATES_DRIVE_FOLDER = "https://drive.google.com/drive/folders/1-Jvfb8c76gi73qbyc3Fq5TI-T0iq_uL_";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "tech",
    title: "Tech Stacks",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "publications",
    title: "Publications",
  },
  {
    id: "certificates",
    title: "Certificates",
  },
  {
    id: "contact",
    title: "Hire Me",
  },
];

const services = [
  {
    title: "Full stack Development",
    icon: backend,
  },
  {
    title: "Mobile Application (iOS and Android)",
    icon: web,
  },
  {
    title: "Cloud and Devops",
    icon: docker,
  },
  {
    title: "AI and ML",
    icon: creator,
  },
];

const technologies = [
  { name: "Java", icon: javaTech },
  { name: "Python", icon: python },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "React", icon: reactJS },
  { name: "React Native", icon: reactnative },
  { name: "Redux Toolkit", icon: redux },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node.js", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "REST APIs", icon: restapi },
  { name: "AWS", icon: aws },
  { name: "Azure", icon: azure },
  { name: "LangChain", icon: langchain },
  { name: "System Design / LLD", icon: lld },
  { name: "Three.js", icon: threejs },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
  { name: "Docker", icon: docker },
];

const experiences = [
  {
    title: "Software Development Engineer II (Apex Systems)",
    company_name: "Amazon",
    icon: amazonLogo,
    iconBg: "#383E56",
    date: "Oct 2026 – Present",
    points: [
      "Engineered multi-criteria filtering and pagination in a React frontend, using memoized selectors and caching to cut round-trips to API Gateway/Lambda endpoints, reducing latency from 4s to under 50ms.",
      "Built a Python merge/replace data-ingestion pipeline for user-skill and task-mapping records, cascading dependent-table deletes on replace and locking per-user records to batch concurrent writes safely.",
      "Designed a Java rules-engine-based rotation system assigning personnel across nested plan structures (departments, tasks, stations, areas) by matching skills, availability, shift, and ergonomics, cutting scheduling time under 1 minute.",
      "Orchestrated cached, rate-limited polling of Lambda-backed plan services every 30 seconds with request timeouts for fulfillment-center TV boards, later replaced with an event-driven frontend push for instant updates.",
      "Defined a Bedrock action-group schema routing requests from Synapse, Amazon’s agentic assistant, through API Gateway to a Lambda executor exposing backend data and CloudWatch monitoring, cutting support tickets 30%.",
    ],
  },
  {
    title: "AI Full Stack Engineer",
    company_name: "Grey Parrot IT Solution",
    icon: airobot,
    iconBg: "#E6DEDD",
    date: "Aug 2026 – Sep 2026",
    points: [
      "Launched an AI customer-reply bot in Python, LangGraph, and OpenAI APIs, automating first replies across email and chat for a site-services company with 140+ US locations and 75K+ customers.",
      "Grounded replies with RAG over service content and FAQ context, reaching 88% retrieval recall@5 on a validation set, and called the client’s live availability API for location-specific questions.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Campus Mesh",
    icon: campusmeshLogo,
    iconBg: "#E6DEDD",
    date: "Jan 2026 – May 2026",
    points: [
      "Built scalable event-driven serverless microservices using Node.js, AWS Lambda, DynamoDB, and AWS Chime, powering real-time messaging, study groups, and video collaboration for 25K+ students.",
      "Spearheaded CampusIQ, an agentic AI assistant using Python, AWS Bedrock, RAG, and FAISS vector search, cutting average query-resolution time under 3 minutes.",
      "Standardized cloud deployments using AWS Serverless Framework, SSM Parameter Store, KMS, and CI/CD pipelines, cutting setup effort 90%.",
      "Contributed to a collaborative-filtering recommendation engine using user interaction signals (course views, clicks, and engagement data), increasing platform engagement 28% and user retention 50%.",
    ],
  },
  {
    title: "Software Development Engineer Intern",
    company_name: "Amazon",
    icon: amazonLogo,
    iconBg: "#383E56",
    date: "May 2025 – Aug 2025",
    points: [
      "Delivered a production RAG pipeline on AWS Bedrock with OpenSearch and LlamaIndex, implementing hybrid search with embeddings, semantic retrieval, and chunking, cutting investigation time 50%.",
      "Engineered an MCP server workflow using LangGraph to orchestrate retrieval, context assembly, and guardrail checks with structured outputs across internal data systems.",
      "Created dynamic Amazon Athena and CloudWatch queries for incident management within the agentic flow, enabling automated log correlation and root-cause analysis across AWS services.",
      "Engineered a Lambda backend in Java using the Coral framework and CBOR serialization with DynamoDB to automate fulfillment workflows, reducing execution time 35%.",
      "Secured an existing internal operations console lacking AuthN/AuthZ by integrating OAuth, Midway SSO, and RBAC into its React/Lambda backend, extending its test suite for the new auth flow.",
      "Modified the console’s AWS CDK infrastructure to provision the new auth flow across dev, staging, and production.",
    ],
  },
  {
    title: "Software Developer",
    company_name: "New York University (Novel AI Technologies, Inc.)",
    icon: nyu,
    iconBg: "#E6DEDD",
    date: "Aug 2024 – May 2026",
    points: [
      "Built an NSF-funded ($100K) health-monitoring platform serving telemetry via a Node.js GraphQL API to a React Native client, paired with food-image classification via OpenAI APIs, reaching 92%+ accuracy on 10K+ images.",
      "Engineered continuous Python ETL pipelines with concurrency control and locking to load 250K+ validated records into PostgreSQL, driving AWS QuickSight health-analytics dashboards.",
      "Developed a multi-tenant insurance analytics platform using Docker, AWS EC2, and PostgreSQL, enforcing tenant isolation via Row-Level Security and Stripe API billing, generating $50K+ across 6 enterprise clients.",
      "Built a RAG-based document-search chatbot using LangChain, OpenAI APIs, and vector search for insurance-analyst policy lookups.",
    ],
    links: [
      { text: "MyBeats Health", url: "https://mybeatshealth.com/home" },
      { text: "Broker Portal", url: "https://broker.mybeatshealth.com/" },
    ],
  },
  {
    title: "Senior Software Engineer",
    company_name: "PricewaterhouseCoopers (PwC)",
    icon: pwcLogo,
    iconBg: "#383E56",
    date: "Aug 2021 – Aug 2024",
    points: [
      "Designed an event-driven backend using Java and Spring Boot for a B2B financial-transactions platform, exposing RESTful APIs externally and raising throughput from 200 TPS to 320 TPS.",
      "Decoupled transaction processing between internal services via Kafka pub/sub, containerized with Docker and orchestrated zero-downtime rolling deployments on Kubernetes.",
      "Built a C#/.NET backend for a Microsoft client, deploying an OCR pipeline using Azure Document Intelligence and PostgreSQL to automate structured data extraction, cutting manual processing time 75%.",
      "Enhanced enterprise data ingestion workflows using multithreaded Python ETL pipelines and batched SQL queries, reducing processing time from 5 hours to 1 hour.",
      "Promoted from Associate to Senior Associate (Jun 2023); led Agile delivery for a 4-engineer team using Azure DevOps, conducting architecture discussions and API design reviews.",
    ],
    links: [
      { text: "Employment Verification Letter", url: CERTIFICATES_DRIVE_FOLDER },
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Advanced Expense Tracker (Java)",
    description:
      "Desktop expense tracker built with Java and JavaFX. Log and organize daily expenses, manage shared/group spending, and split costs cleanly between people, all with clear visual summaries powered by JFreeChart. Clean client–server separation and a modern UI for actionable insights into day-to-day spending.",
    tags: [
      { name: "java", color: "blue-text-gradient" },
      { name: "javafx", color: "green-text-gradient" },
      { name: "sqlite", color: "pink-text-gradient" },
      { name: "jfreechart", color: "orange-text-gradient" },
    ],
    image: expenseTracker,
    source_code_link: "https://github.com/ajayv-19/advavanced_expense_tracker_java",
    isFigma: false,
  },
  {
    name: "ALIVE: Cancer Prevention Training",
    description:
      "Mobile training app (Android & iOS) for firefighter cancer awareness, published on Google Play and the App Store. Combines interactive digital resources, quizzes, and multimedia scenarios to teach how to recognize and reduce occupational cancer risks.",
    tags: [
      { name: "android", color: "blue-text-gradient" },
      { name: "ios", color: "green-text-gradient" },
      { name: "mobile", color: "pink-text-gradient" },
      { name: "training", color: "orange-text-gradient" },
    ],
    image: cancerProject,
    source_code_link: "https://github.com/ajayv-19/alive-cancer",
    publication_link: "https://play.google.com/store/apps/details?id=com.nyu.alive.cancer",
    isFigma: false,
  },
  {
    name: "Flight Delay Prediction (Big Data)",
    description:
      "Big data pipeline to predict US flight delays using 2024 BTS data. Uses Hadoop HDFS for distributed storage, PySpark and Spark SQL for cleaning and feature engineering, and MLlib models to classify delay severity with rich visualizations in Seaborn, Matplotlib, and Plotly.",
    tags: [
      { name: "pyspark", color: "blue-text-gradient" },
      { name: "hadoop", color: "green-text-gradient" },
      { name: "spark-sql", color: "pink-text-gradient" },
      { name: "mllib", color: "orange-text-gradient" },
    ],
    image: flightProject,
    source_code_link: "https://github.com/ajayvenkatesh19/flight-delay-2024",
    isFigma: false,
  },
  {
    name: "Quick Consult: Doctor Appointment App",
    description:
      "Developed a React Native doctor appointment app with Expo, providing seamless booking and consultation experiences for both iOS and Android users. Integrated Firebase authentication for secure sign-ins, Strapi for backend management, and Google Cloud Vision API for OCR-based prescription analysis.",
    tags: [
      { name: "react-native", color: "blue-text-gradient" },
      { name: "firebase", color: "green-text-gradient" },
      { name: "google-cloud-vision", color: "pink-text-gradient" },
    ],
    image: docconsult,
    source_code_link: "https://github.com/ajayv-19/doctor_management/tree/main",
    isFigma: false,
  },
  {
    name: "WhatsApp UI Enhancement Prototype",
    description:
      "Designed a Figma prototype to enhance WhatsApp’s UI and introduce new features including multi-account switching, scheduled messaging, and expanded group video calls. Addressed major usability constraints by implementing seamless transitions and improved user experience flows.",
    tags: [
      { name: "figma", color: "blue-text-gradient" },
      { name: "ux/ui", color: "green-text-gradient" },
      { name: "prototyping", color: "pink-text-gradient" },
    ],
    image: whatsappUI,
    source_code_link:
      "https://www.figma.com/design/g90Vaf1IFOkSh4vgNYDW7L/24?node-id=0-1&t=kWQmU9GZTPlLuGqk-1",
    isFigma: true,
  },
];

export const publications = [
  {
    title:
      "Supervised Machine Learning System Based Stroke Detection Using Deep Learning Techniques",
    journal: "IEEE ICDCECE",
    link: "https://ieeexplore.ieee.org/document/9792818",
    image: strokedetection,
  },
  {
    title: "An Aquila-optimized SVM classifier for Diabetes prediction",
    journal: "IEEE AIDE",
    link: "https://ieeexplore.ieee.org/document/10060334",
    image: aquilasvm,
  },
  {
    title:
      "AI-Enhanced Personal Care Robot Assistant for Hospital Medication Delivery",
    journal: "IEEE 5th INCET 2024",
    link: "https://ieeexplore.ieee.org/document/10592899",
    image: robotpaper,
  },
  {
    title:
      "Predictive Analysis in Nephrology: Evaluating Machine Learning Models for Chronic Kidney Disease Prediction",
    journal: "IJRASET",
    link: "https://www.ijraset.com/best-journal/predictive-analysis-in-nephrology-evaluating-machine-learning-models-for-chronic-kidney-disease-prediction",
    image: ckd,
  },
  {
    title:
      "Automated Image Labelling Using Active Learning and Transfer Learning Techniques",
    journal: "IJARESM",
    link: "https://www.ijaresm.com/uploaded_files/document_file/Madhuvanthi_S,,,ZB0d.pdf",
    image: automatedImage,
  },
];

export const certificates = [
  { title: "AWS Certified Cloud Practitioner", link: "https://drive.google.com/file/d/1a3exoiS79RS3q8vSJHT-PpkczSPg54EZ/view", image: certAws },
  { title: "Microsoft Certified: Azure Data Scientist Associate", link: "https://drive.google.com/file/d/1IDtiC9HSlFDAWIEs3UvDjSLfHvI_8iSu/view", image: certAzureDataScientist },
  { title: "Microsoft Certified: Azure Data Fundamentals", link: "https://drive.google.com/file/d/1VBJjfRMsIm8BckoUtLUV7ZbY88Jju2qT/view", image: certAzureFundamentals },
  { title: "NPTEL (IIT): Programming in Java", link: "https://drive.google.com/file/d/13Md8DvOfFVlsNgUzlB2U4A-y-eVglcbM/view", image: certJava },
  { title: "NPTEL (IIT): Programming, Data Structures and Algorithms Using Python", link: "https://drive.google.com/file/d/1RDLhYHN73sEGvajt0HxQuAKzSLmdNvRz/view", image: certPython },
  { title: "Stanford Online / Coursera: Machine Learning", link: "https://drive.google.com/file/d/1At3BLkqJ9vuhPPUCcrNAw9yNH5li7XdQ/view", image: certMachineLearning },
  { title: "Microsoft Certified: Power Platform Solution Architect Expert", link: "https://drive.google.com/file/d/1FCrObY9o2Jr3vfk_EttcIbOYrUey55NU/view", image: certSolutionArchitect },
  { title: "Microsoft Certified: Power BI Data Analyst Associate", link: "https://drive.google.com/file/d/1XaffZ7Grnmp8K8dwTcZymsE-HYHMuM-U/view", image: certPowerBI },
  { title: "Microsoft Certified: Power Platform Developer Associate", link: "https://drive.google.com/file/d/1m-RZVaeo78cn2RUUctiKuqbV9F7i1tTx/view", image: certPL400 },
];

export default projects;

export { services, technologies, experiences, testimonials, projects };
