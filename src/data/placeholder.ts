import { Category, Course, Venue, EventData } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Project Management',
    description: 'Master project management methodologies and tools for successful project delivery.',
    slug: 'project-management',
    imageUrl: '/images/categories/project-management.jpg',
    courseCount: 12
  },
  {
    id: '2',
    name: 'Leadership & Management',
    description: 'Develop essential leadership skills and management techniques for modern workplaces.',
    slug: 'leadership-management',
    imageUrl: '/images/categories/leadership.jpg',
    courseCount: 8
  },
  {
    id: '3',
    name: 'Digital Marketing',
    description: 'Learn cutting-edge digital marketing strategies and tools to grow your business.',
    slug: 'digital-marketing',
    imageUrl: '/images/categories/digital-marketing.jpg',
    courseCount: 15
  },
  {
    id: '4',
    name: 'Data Analytics',
    description: 'Transform data into actionable insights with advanced analytics techniques.',
    slug: 'data-analytics',
    imageUrl: '/images/categories/data-analytics.jpg',
    courseCount: 10
  },
  {
    id: '5',
    name: 'Software Development',
    description: 'Build modern applications with the latest programming languages and frameworks.',
    slug: 'software-development',
    imageUrl: '/images/categories/software-dev.jpg',
    courseCount: 20
  },
  {
    id: '6',
    name: 'Business Analysis',
    description: 'Bridge the gap between business needs and technical solutions effectively.',
    slug: 'business-analysis',
    imageUrl: '/images/categories/business-analysis.jpg',
    courseCount: 7
  }
];

export const venues: Venue[] = [
  {
    id: '1',
    name: 'London Training Centre',
    city: 'London',
    country: 'United Kingdom',
    address: '123 Business District, London EC1A 1AA',
    timezone: 'Europe/London'
  },
  {
    id: '2',
    name: 'Manchester Learning Hub',
    city: 'Manchester',
    country: 'United Kingdom',
    address: '456 Innovation Quarter, Manchester M1 1AA',
    timezone: 'Europe/London'
  },
  {
    id: '3',
    name: 'Birmingham Corporate Centre',
    city: 'Birmingham',
    country: 'United Kingdom',
    address: '789 Business Park, Birmingham B1 1AA',
    timezone: 'Europe/London'
  },
  {
    id: '4',
    name: 'Online Virtual Classroom',
    city: 'Virtual',
    country: 'Online',
    timezone: 'Europe/London'
  }
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'Advanced Project Management with Agile',
    description: 'Master advanced project management techniques combining traditional methodologies with Agile frameworks. Perfect for experienced project managers looking to enhance their skills.',
    duration: 3,
    type: 'in-class',
    categoryId: '1',
    slug: 'advanced-project-management-agile',
    prerequisites: ['Basic project management experience', 'Understanding of Agile principles'],
    learningOutcomes: [
      'Implement hybrid project management approaches',
      'Lead Agile transformation initiatives',
      'Master advanced risk management techniques',
      'Optimize team performance and delivery'
    ],
    featured: true
  },
  {
    id: '2',
    title: 'Strategic Leadership in Digital Age',
    description: 'Develop leadership skills for the modern digital workplace. Learn to lead remote teams, drive digital transformation, and build resilient organizations.',
    duration: 2,
    type: 'hybrid',
    categoryId: '2',
    slug: 'strategic-leadership-digital-age',
    prerequisites: ['Management experience', 'Basic digital literacy'],
    learningOutcomes: [
      'Lead digital transformation initiatives',
      'Manage remote and hybrid teams effectively',
      'Build organizational resilience',
      'Develop strategic thinking capabilities'
    ],
    featured: true
  },
  {
    id: '3',
    title: 'Digital Marketing Mastery',
    description: 'Complete digital marketing course covering SEO, SEM, social media, content marketing, and analytics. Hands-on approach with real-world case studies.',
    duration: 4,
    type: 'online',
    categoryId: '3',
    slug: 'digital-marketing-mastery',
    prerequisites: ['Basic marketing knowledge', 'Computer literacy'],
    learningOutcomes: [
      'Create comprehensive digital marketing strategies',
      'Master Google Ads and Facebook advertising',
      'Implement SEO best practices',
      'Analyze and optimize marketing performance'
    ],
    featured: true
  },
  {
    id: '4',
    title: 'Data Science with Python',
    description: 'Learn data science fundamentals using Python. Cover data manipulation, visualization, machine learning, and statistical analysis for business insights.',
    duration: 5,
    type: 'in-class',
    categoryId: '4',
    slug: 'data-science-python',
    prerequisites: ['Basic programming knowledge', 'Statistics fundamentals'],
    learningOutcomes: [
      'Perform advanced data analysis with Python',
      'Build machine learning models',
      'Create compelling data visualizations',
      'Extract business insights from data'
    ],
    featured: false,
    content: `
      <h2>Introduction</h2>
      <p>Welcome to our comprehensive Data Science with Python course! This intensive 5-day program is designed to transform you from a beginner into a confident data scientist capable of extracting meaningful insights from complex datasets. You'll master the essential tools and techniques used by data scientists worldwide, including Python programming, statistical analysis, machine learning, and data visualization.</p>
      
      <p>Throughout this course, you'll work with real-world datasets and tackle practical business problems, ensuring that your learning experience directly translates to workplace success. Our expert instructors will guide you through hands-on exercises, group projects, and individual challenges that reinforce key concepts and build your confidence.</p>

      <h2>Course Outline</h2>
      
      <h3>Day 1: Python Foundations & Data Manipulation</h3>
      <p><strong>Morning Session (9:00 AM - 12:30 PM)</strong></p>
      <ul>
        <li>Python fundamentals review: variables, data types, control structures</li>
        <li>Setting up the data science environment (Anaconda, Jupyter Notebooks)</li>
        <li>Introduction to NumPy: arrays, mathematical operations, broadcasting</li>
        <li>Hands-on lab: Basic array manipulations and calculations</li>
      </ul>
      
      <p><strong>Afternoon Session (1:30 PM - 5:00 PM)</strong></p>
      <ul>
        <li>Introduction to Pandas: DataFrames and Series</li>
        <li>Data loading: CSV, Excel, JSON, and database connections</li>
        <li>Data cleaning: handling missing values, duplicates, and outliers</li>
        <li>Data transformation: filtering, grouping, and aggregation</li>
        <li>Project: Clean and analyze a messy customer dataset</li>
      </ul>

      <h3>Day 2: Exploratory Data Analysis & Statistical Foundations</h3>
      <p><strong>Morning Session (9:00 AM - 12:30 PM)</strong></p>
      <ul>
        <li>Descriptive statistics: mean, median, mode, standard deviation</li>
        <li>Data distribution analysis: histograms, box plots, density plots</li>
        <li>Correlation analysis and covariance</li>
        <li>Introduction to probability and hypothesis testing</li>
      </ul>
      
      <p><strong>Afternoon Session (1:30 PM - 5:00 PM)</strong></p>
      <ul>
        <li>Statistical tests: t-tests, chi-square, ANOVA</li>
        <li>Confidence intervals and p-values</li>
        <li>Introduction to Matplotlib and Seaborn for visualization</li>
        <li>Creating professional charts: scatter plots, bar charts, heatmaps</li>
        <li>Workshop: Comprehensive EDA on sales performance data</li>
      </ul>

      <h3>Day 3: Advanced Visualization & Data Storytelling</h3>
      <p><strong>Morning Session (9:00 AM - 12:30 PM)</strong></p>
      <ul>
        <li>Advanced Matplotlib techniques: customization and styling</li>
        <li>Seaborn for statistical visualizations</li>
        <li>Interactive visualizations with Plotly</li>
        <li>Dashboard creation fundamentals</li>
      </ul>
      
      <p><strong>Afternoon Session (1:30 PM - 5:00 PM)</strong></p>
      <ul>
        <li>Data storytelling principles and best practices</li>
        <li>Choosing the right visualization for your data</li>
        <li>Color theory and design principles for data visualization</li>
        <li>Creating compelling presentations from data insights</li>
        <li>Capstone project: Build an interactive dashboard</li>
      </ul>

      <h3>Day 4: Machine Learning Fundamentals</h3>
      <p><strong>Morning Session (9:00 AM - 12:30 PM)</strong></p>
      <ul>
        <li>Introduction to machine learning concepts and terminology</li>
        <li>Supervised vs unsupervised learning</li>
        <li>Data preprocessing for machine learning</li>
        <li>Feature engineering and selection techniques</li>
        <li>Train-test split and cross-validation</li>
      </ul>
      
      <p><strong>Afternoon Session (1:30 PM - 5:00 PM)</strong></p>
      <ul>
        <li>Linear regression: theory and implementation</li>
        <li>Logistic regression for classification problems</li>
        <li>Introduction to Scikit-learn library</li>
        <li>Model evaluation metrics: accuracy, precision, recall, F1-score</li>
        <li>Practical lab: Build your first predictive model</li>
      </ul>

      <h3>Day 5: Advanced Machine Learning & Project Deployment</h3>
      <p><strong>Morning Session (9:00 AM - 12:30 PM)</strong></p>
      <ul>
        <li>Decision trees and random forests</li>
        <li>Support vector machines and k-nearest neighbors</li>
        <li>Clustering techniques: K-means and hierarchical clustering</li>
        <li>Model selection and hyperparameter tuning</li>
        <li>Handling overfitting and underfitting</li>
      </ul>
      
      <p><strong>Afternoon Session (1:30 PM - 5:00 PM)</strong></p>
      <ul>
        <li>Introduction to deep learning with TensorFlow/Keras</li>
        <li>Time series analysis and forecasting</li>
        <li>Model deployment strategies</li>
        <li>Creating APIs for machine learning models</li>
        <li>Final project presentations and peer review</li>
        <li>Career guidance and next steps in data science</li>
      </ul>

      <h2>Conclusion</h2>
      <p>By the end of this intensive 5-day course, you will have gained practical experience with the entire data science workflow, from data collection and cleaning to advanced machine learning and model deployment. You'll leave with a portfolio of real-world projects that demonstrate your capabilities to potential employers or clients.</p>
      
      <p>Our comprehensive approach ensures that you not only learn the technical skills but also develop the business acumen to communicate insights effectively to stakeholders. You'll be equipped with the knowledge and confidence to tackle complex data challenges in any industry.</p>
      
      <p>Continue your learning journey with our advanced courses in specialized areas such as deep learning, natural language processing, or big data analytics. Your data science career starts here!</p>
    `
  },
  {
    id: '5',
    title: 'Full-Stack Web Development',
    description: 'Comprehensive web development course covering modern JavaScript, React, Node.js, and database management. Build production-ready applications.',
    duration: 6,
    type: 'hybrid',
    categoryId: '5',
    slug: 'full-stack-web-development',
    prerequisites: ['HTML/CSS knowledge', 'Basic programming concepts'],
    learningOutcomes: [
      'Build full-stack web applications',
      'Master modern JavaScript frameworks',
      'Implement secure backend APIs',
      'Deploy applications to production'
    ],
    featured: true
  },
  {
    id: '6',
    title: 'Business Analysis Fundamentals',
    description: 'Essential business analysis skills for bridging business and technology. Learn requirements gathering, process modeling, and stakeholder management.',
    duration: 3,
    type: 'in-class',
    categoryId: '6',
    slug: 'business-analysis-fundamentals',
    prerequisites: ['Business experience', 'Analytical thinking skills'],
    learningOutcomes: [
      'Gather and document requirements effectively',
      'Model business processes and systems',
      'Manage stakeholder relationships',
      'Facilitate business change initiatives'
    ],
    featured: false
  }
];

export const events: EventData[] = [
  {
    id: "event-001",
    courseName: "Project Management Essentials",
    courseOutline: "Learn the fundamentals of project planning, scheduling, and execution. Master project lifecycle management, risk assessment, and stakeholder communication.",
    eventCity: "Dubai",
    eventDates: ["2025-10-05", "2025-10-09"],
    eventPrice: "$2,500"
  },
  {
    id: "event-002",
    courseName: "Leadership & Team Development",
    courseOutline: "Practical leadership skills to inspire and manage high-performing teams. Develop emotional intelligence, conflict resolution, and strategic thinking abilities.",
    eventCity: "London",
    eventDates: ["2025-11-12", "2025-11-16"],
    eventPrice: "£2,200"
  },
  {
    id: "event-003",
    courseName: "Digital Marketing Strategy",
    courseOutline: "Comprehensive digital marketing course covering SEO, SEM, social media, content marketing, and analytics. Build effective marketing campaigns.",
    eventCity: "Paris",
    eventDates: ["2025-09-15", "2025-09-18"],
    eventPrice: "€1,950"
  },
  {
    id: "event-004",
    courseName: "Data Analytics with Python",
    courseOutline: "Master data science fundamentals using Python. Learn data manipulation, visualization, machine learning, and statistical analysis for business insights.",
    eventCity: "Istanbul",
    eventDates: ["2025-10-20", "2025-10-24"],
    eventPrice: "$2,800"
  },
  {
    id: "event-005",
    courseName: "Agile Project Management",
    courseOutline: "Advanced project management with Agile methodologies. Implement Scrum, Kanban, and hybrid approaches for modern project delivery.",
    eventCity: "London",
    eventDates: ["2025-09-28", "2025-10-01"],
    eventPrice: "£2,100"
  },
  {
    id: "event-006",
    courseName: "Full-Stack Web Development",
    courseOutline: "Build modern web applications with JavaScript, React, Node.js, and databases. From frontend design to backend APIs and deployment.",
    eventCity: "Manchester",
    eventDates: ["2025-11-05", "2025-11-15"],
    eventPrice: "£3,200"
  },
  {
    id: "event-007",
    courseName: "Business Analysis Fundamentals",
    courseOutline: "Essential business analysis skills for bridging business and technology. Requirements gathering, process modeling, and stakeholder management.",
    eventCity: "Dubai",
    eventDates: ["2025-10-12", "2025-10-15"],
    eventPrice: "$2,300"
  },
  {
    id: "event-008",
    courseName: "Cloud Computing with AWS",
    courseOutline: "Comprehensive AWS training covering cloud architecture, security, deployment, and cost optimization. Prepare for AWS certification.",
    eventCity: "Virtual",
    eventDates: ["2025-09-22", "2025-09-26"],
    eventPrice: "$2,100"
  },
  {
    id: "event-009",
    courseName: "Strategic Leadership Excellence",
    courseOutline: "Executive leadership program focusing on strategic thinking, organizational transformation, and leading in the digital age.",
    eventCity: "Paris",
    eventDates: ["2025-11-25", "2025-11-29"],
    eventPrice: "€3,500"
  },
  {
    id: "event-010",
    courseName: "Advanced Excel & Data Visualization",
    courseOutline: "Master advanced Excel features, Power BI, and data visualization techniques. Create compelling dashboards and automated reports.",
    eventCity: "Istanbul",
    eventDates: ["2025-09-10", "2025-09-12"],
    eventPrice: "$1,400"
  },
  {
    id: "event-011",
    courseName: "Cybersecurity Fundamentals",
    courseOutline: "Essential cybersecurity concepts, threat assessment, risk management, and security frameworks. Build a strong security foundation.",
    eventCity: "London",
    eventDates: ["2025-10-28", "2025-11-01"],
    eventPrice: "£2,600"
  },
  {
    id: "event-012",
    courseName: "Machine Learning for Business",
    courseOutline: "Practical machine learning applications for business professionals. Understand AI concepts, model selection, and implementation strategies.",
    eventCity: "Virtual",
    eventDates: ["2025-11-18", "2025-11-22"],
    eventPrice: "$2,900"
  }
];

export const featuredCategories = categories.slice(0, 4);
export const featuredCourses = courses.filter(course => course.featured);
