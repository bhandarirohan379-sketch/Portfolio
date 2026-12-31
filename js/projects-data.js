/* ==========================================================================
   PROJECTS DATA — Easy-to-Expand Portfolio Registry
   --------------------------------------------------------------------------
   HOW TO ADD A NEW PROJECT:
   1. Copy the template object below and paste it inside the PROJECTS array.
   2. Set `category` to one of:
      "Machine Learning" | "Data Science" | "Web & APIs"
   3. Set `featured: true` for a wide flagship card (recommended for 1-2 items).
   4. Or use the "+ Add Project" button on the site to preview & export JSON.

   TEMPLATE:
   {
     id: "unique-project-slug",
     title: "Your Project Title",
     category: "Machine Learning",
     description: "Concise 1-2 sentence overview of the problem and solution.",
     highlights: [
       "Key technical highlight or pipeline step",
       "Evaluation or deployment outcome"
     ],
     techStack: ["Python", "Scikit-Learn", "Pandas"],
     metrics: [
       { label: "Metric", value: "Value" }
     ],
     githubUrl: "https://github.com/your-username/your-repo",
     liveDemoUrl: "",
     featured: false
   }
   ========================================================================== */

window.PROJECTS = [
  {
    id: "student-salary-prediction-system",
    title: "Student Salary Prediction System",
    category: "Machine Learning",
    description:
      "End-to-end machine learning regression pipeline that predicts graduate starting salaries from academic performance, technical skills, internship experience, and specialization.",
    highlights: [
      "Engineered features from academic scores, skill indices, and internship history with automated preprocessing pipelines.",
      "Benchmarked Linear Regression, Ridge, Random Forest, and Gradient Boosting using cross-validated R² and RMSE.",
      "Structured an interactive prediction workflow that takes student profile inputs and outputs real-time salary estimates."
    ],
    techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Regression"],
    metrics: [
      { label: "Task", value: "Regression" },
      { label: "Validation", value: "5-Fold CV" },
      { label: "Models Compared", value: "4+ Algos" }
    ],
    // EDIT: replace with your actual repository and demo URLs
    githubUrl: "https://github.com/your-username/student-salary-prediction",
    liveDemoUrl: "",
    featured: true
  },
  {
    id: "home-tuition-booking-system",
    title: "Home Tuition Booking System",
    category: "Web & APIs",
    description:
      "A home tuition booking application for connecting learners with tutors and managing tuition booking workflows.",
    highlights: [],
    techStack: [],
    metrics: [],
    githubUrl: "https://github.com/bhandarirohan379-sketch/tuition-booking-system-",
    liveDemoUrl: "",
    featured: true
  }
];
