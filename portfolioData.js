/**
 * Shashank Joshi - Portfolio Configuration Data
 * 
 * This file contains all personal information, skills, education, projects, and contact info.
 * Modifying the arrays and objects here will automatically update the website UI dynamically.
 */

const portfolioData = {
  personalInfo: {
    name: "Shashank Joshi",
    location: "Lucknow, Uttar Pradesh, India",
    currentStatus: "B.Tech Computer Science Student",
    institution: "IIIT Vadodara (Gandhinagar Campus)",
    institutionShort: "IIIT Vadodara",
    avatarPlaceholder: "SJ", // Initials for the slick premium avatar
    resumeUrl: "#", // Add resume document link here in the future
    bio: "I started programming because I was curious about what senior students were building in college. As I explored programming, my curiosity gradually turned into genuine interest. I enjoy solving problems, learning new technologies, and building modern web applications. I believe difficult topics are opportunities to grow. Whenever I struggle with a concept, I break it into smaller parts, revisit the fundamentals, and continue practicing until I understand it. Every challenge I overcome increases my confidence and motivates me to keep learning. I believe consistency and hard work are more important than natural talent. Even if someone learns faster than I do, I trust that disciplined practice and continuous improvement will help me reach my goals.",
    careerGoal: "To become a skilled Full-Stack Software Developer capable of building modern, interactive, scalable, and user-friendly web applications while continuously improving my problem-solving skills."
  },
  
  navigation: {
    links: [
      { label: "About", id: "about" },
      { label: "Learning", id: "learning" },
      { label: "Projects", id: "projects" },
      { label: "Contact", id: "contact" }
    ]
  },
  
  education: {
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    period: "2025–2029",
    currentState: "Second Year, Third Semester",
    college: "Indian Institute of Information Technology Vadodara (Gandhinagar Campus)",
    academics: {
      semesters: [
        { label: "Semester 1", sgpa: 7.87 },
        { label: "Semester 2", sgpa: 9.28 }
      ],
      averageSgpa: 8.60,
      schooling: [
        { level: "Class XII", score: "92%" },
        { level: "Class X", score: "98.2%" }
      ]
    }
  },
  
  skillsRoadmap: {
    interests: [
      "Full-Stack Development",
      "Frontend Development",
      "Backend Development",
      "Data Structures and Algorithms",
      "Competitive Programming"
    ],
    categories: [
      {
        title: "Programming Languages",
        skills: [
          { name: "C", status: "current" },
          { name: "C++", status: "current" },
          { name: "Java", status: "current" },
          { name: "Python", status: "current" },
          { name: "JavaScript", status: "current" }
        ]
      },
      {
        title: "Frontend Skills",
        skills: [
          { name: "HTML", status: "current" },
          { name: "CSS", status: "current" },
          { name: "JavaScript", status: "current" }
        ]
      },
      {
        title: "Backend Skills",
        skills: [
          { name: "Node.js", status: "future" },
          { name: "Express.js", status: "future" },
          { name: "REST APIs", status: "future" },
          { name: "Authentication", status: "future" }
        ]
      },
      {
        title: "Database Management",
        skills: [
          { name: "MySQL", status: "future" },
          { name: "MongoDB", status: "future" },
          { name: "PostgreSQL", status: "future" }
        ]
      },
      {
        title: "Developer Tools",
        skills: [
          { name: "Git", status: "current" },
          { name: "Visual Studio Code", status: "current" },
          { name: "GitHub", status: "learning" }
        ]
      },
      {
        title: "Computer Science Core",
        skills: [
          { name: "Data Structures & Algorithms", status: "learning" },
          { name: "Object-Oriented Programming", status: "learning" },
          { name: "DBMS", status: "future" },
          { name: "Operating Systems", status: "future" },
          { name: "Computer Networks", status: "future" },
          { name: "System Design", status: "future" }
        ]
      }
    ]
  },
  
  competitiveProgramming: {
    description: "Focusing on consistency, logic building, and continuous improvement.",
    stats: [
      { platform: "LeetCode", info: "Solved 240+ problems. Regular contest participant.", link: "https://leetcode.com/u/shashank10102005/", actionText: "View Profile" },
      { platform: "Codeforces", info: "Regular contest participant.", link: null, actionText: "Profile coming soon" },
      { platform: "CodeChef", info: "Regular contest participant.", link: null, actionText: "Profile coming soon" }
    ]
  },
  
  certifications: {
    roadmapMessage: "Certifications roadmap loading... New milestones will appear here soon"
  },
  
  projects: {
    active: [
      {
        id: "portfolio",
        title: "Premium Personal Portfolio Website",
        description: "My first major web development project. Engineered with an editable, configuration-driven frontend architecture to showcase continuous learning and technical milestones.",
        tags: ["React", "Tailwind CSS", "GSAP Animations", "Single Page"],
        status: "active",
        links: {
          live: "#",
          github: null // GitHub integration coming soon
        }
      }
    ],
    future: [
      { id: "weather", title: "Weather App", status: "planned" },
      { id: "expense", title: "Expense Tracker", status: "planned" },
      { id: "dashboard", title: "Full Stack Dashboard", status: "planned" },
      { id: "ai-project", title: "AI Project", status: "planned" },
      { id: "chat", title: "Chat Application", status: "planned" },
      { id: "ecommerce", title: "E-Commerce Website", status: "planned" },
      { id: "dsa-visualizer", title: "DSA Visualizer", status: "planned" }
    ]
  },
  
  opportunities: {
    openTo: [
      "Software Development Internships",
      "Frontend Development Internships",
      "Full-Stack Development Internships",
      "Open Source Contributions",
      "Technical Collaborations",
      "Freelance Opportunities",
      "Hackathons",
      "Student Projects"
    ],
    traits: [
      "Consistency",
      "Discipline",
      "Hard work",
      "Curiosity",
      "Continuous learning",
      "Problem solving"
    ]
  },
  
  contact: {
    email: "joshishashank640@gmail.com",
    phone: "+91 6390856260",
    linkedin: "https://www.linkedin.com/in/shashank-joshi-862401381",
    leetcode: "https://leetcode.com/u/shashank10102005/",
    githubPlaceholder: "GitHub integration coming soon"
  }
};

// Support browser script tags (global variable) and commonjs exports
if (typeof exports !== 'undefined') {
  module.exports = { portfolioData };
} else if (typeof window !== 'undefined') {
  window.portfolioData = portfolioData;
}
