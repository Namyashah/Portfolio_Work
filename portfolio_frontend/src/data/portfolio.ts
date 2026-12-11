/**
 * ALL portfolio content lives here. Edit this file to update the site.
 * Empty strings hide the related UI (e.g. no email → no email link).
 */
export const profile = {
  name: "Namya Shah",
  roleLine: "AI/ML ENGINEER | DATA SCIENTIST",
  tagline: "Exploring Intelligence. Engineering Possibilities.",
  heroDescription: "Building intelligent systems through Machine Learning, Deep Learning, Computer Vision and NLP.",
  description:
    "I build intelligent systems using Machine Learning, Deep Learning, Computer Vision and Natural Language Processing. My focus is on transforming data into meaningful insights and developing practical AI-driven solutions.",
  positioning: ["AI/ML Engineer", "Data Scientist", "Deep Learning & NLP Developer", "Python Developer"],
  email: "namyashah0508@gmail.com", // TODO: e.g. "namya@example.com"
  github: "https://github.com/Namyashah",
  linkedin: "https://www.linkedin.com/in/namya-shah-225031351/", // TODO: e.g. "https://www.linkedin.com/in/<handle>"
  // resumeUrl: "./resume/Namya_Shah_Resume.pdf", // file: portfolio_frontend/public/resume/
};

export const about = [
  "I am passionate about Artificial Intelligence, Machine Learning and Data Science. My journey involves exploring how intelligent algorithms can solve real-world problems, from predictive modeling and computer vision to natural language processing.",
  "I enjoy experimenting with different approaches, developing end-to-end projects and continuously expanding my technical knowledge.",
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Programming", items: ["Python", "SQL", "C++"] },
  { category: "Data Analysis", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Excel", "Power BI", "Statistics", "Exploratory Data Analysis"] },
  { category: "Machine Learning", items: ["Scikit-learn", "Logistic Regression", "Decision Trees", "Random Forest", "Support Vector Machines", "K-Nearest Neighbors", "Naive Bayes", "XGBoost", "LightGBM", "CatBoost", "Feature Engineering", "Model Evaluation", "Data Preprocessing"] },
  { category: "Deep Learning & Computer Vision", items: ["TensorFlow", "Keras", "PyTorch", "Artificial Neural Networks", "Convolutional Neural Networks", "YOLO", "OpenCV", "Image Processing", "Data Augmentation"] },
  { category: "Natural Language Processing", items: ["NLTK", "spaCy", "Gensim", "Bag of Words", "TF-IDF", "Word2Vec", "N-grams", "Text Classification", "Sentiment Analysis", "Transformers", "Neural Machine Translation"] },
  { category: "Tools & Technologies", items: ["Jupyter Notebook", "VS Code", "Streamlit", "Git", "GitHub", "Anaconda", "Selenium", "BeautifulSoup"] },
];

export type Project = {
  slug: string;
  title: string;
  area: string;
  summary: string;
  highlights: string[];
  highlightsLabel: string;
  extra?: { label: string; items: string[] };
  note?: string;
  tags: string[];
  links: { label: string; href: string }[];
  image?: string; // real screenshot only, e.g. "./images/sentiment.png" in public/images
};

export const projects: Project[] = [
  {
    slug: "sentiment-analysis",
    title: "Sentiment Analysis App",
    area: "NLP",
    summary:
      "An NLP-based customer review analysis application involving text preprocessing, feature extraction and sentiment classification experiments.",
    highlightsLabel: "Implemented",
    highlights: ["Text preprocessing", "POS tagging", "Bag of Words", "TF-IDF", "Word2Vec experiments", "Rule-based sentiment classification", "Streamlit interface"],
    note:
      "Bag of Words, TF-IDF and Word2Vec were explored as feature-extraction and machine-learning experiments. The final app classifies sentiment with a rule-based approach, not a trained ML classifier.",
    tags: ["Python", "NLTK", "TF-IDF", "Word2Vec", "Streamlit"],
    links: [{ label: "GitHub", href: "https://github.com/Namyashah/Sentiment_Analysis_App_NLP" }],
  },
  {
    slug: "object-detection-pose",
    title: "Object Detection and Pose Estimation",
    area: "Computer Vision",
    summary: "A computer vision project exploring object detection and human pose estimation using YOLO and OpenCV.",
    highlightsLabel: "Features",
    highlights: ["Real-time object detection", "Human pose estimation", "Webcam/video processing"],
    tags: ["Python", "YOLO", "OpenCV", "Deep Learning"],
    links: [{ label: "GitHub", href: "https://github.com/Namyashah/Object_Face_Detection_Model_DeepLearning" }],
  },
  {
    slug: "english-hindi-translation",
    title: "English-to-Hindi Translation",
    area: "Neural Machine Translation",
    summary: "A neural machine translation project exploring Transformer-based models for translating English text into Hindi.",
    highlightsLabel: "Focus",
    highlights: ["Transformer-based sequence-to-sequence modelling", "English → Hindi translation"],
    tags: ["Python", "Deep Learning", "Transformers", "NLP"],
    links: [{ label: "Project files", href: "https://drive.google.com/drive/folders/1GQ9JEcjs-SkBmqr_2CMoTuUTMsrM9tXq" }],
  },
  {
    slug: "animal-image-classification",
    title: "Animal Image Classification",
    area: "Deep Learning",
    summary: "A CNN-based image classification project that identifies animals from images.",
    highlightsLabel: "Approach",
    highlights: ["Convolutional Neural Network classifier", "Image preprocessing"],
    extra: { label: "Classes", items: ["Bear", "Elephant", "Horse", "Lion", "Panda", "Tiger"] },
    tags: ["Python", "TensorFlow", "Keras", "CNN", "Image Processing"],
    links: [{ label: "GitHub", href: "https://github.com/Namyashah/Animal_Images_Classifier_DeepLearning" }],
  },
];

/** Timeline. Set placeholder:false once real details are filled in. Never invent details. */
export const experience: { title: string; org: string; period: string; details: string[]; placeholder: boolean }[] = [
  { title: "Internship", org: "Organization name", period: "Dates", details: [], placeholder: true },
  { title: "Junior Data Analyst", org: "Organization name", period: "Dates", details: [], placeholder: true },
  { title: "Finance / Investment Banking Intern", org: "Organization name", period: "Dates", details: [], placeholder: true },
  { title: "Education", org: "Institution and degree", period: "Dates", details: [], placeholder: true },
  { title: "Certifications", org: "Certification and issuer", period: "Year", details: [], placeholder: true },
];

export const exploring: { title: string; items: string[] }[] = [
  { title: "Generative AI", items: ["Large Language Models", "Prompt Engineering", "Retrieval-Augmented Generation", "Vector Databases", "Fine-tuning"] },
  { title: "Reinforcement Learning", items: ["Q-Learning", "Deep Q-Networks", "Policy Optimization"] },
  { title: "Quantitative Finance", items: ["Financial Mathematics", "Algorithmic Trading", "Quantitative Research", "Time-Series Analysis"] },
  { title: "Data Structures and Algorithms", items: ["C++", "Problem Solving", "Core Data Structures"] },
];
