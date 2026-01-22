// src/data/jobData.ts

export interface Job {
  id: number;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  type: "Full-Time" | "Part-Time" | "Contract";
  salary: string;
  posted: string;
  expiryDate: string;
  experienceLevel: "Entry Level" | "Mid Level" | "Senior Level" | "Executive";
  description: string;
  category: string;
  skillsRequired: string[];
  requirements?: string[];
  responsibilities?: string[];
  benefits?: string[];
}

export const jobPostings: Job[] = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Tech Innovations Inc",
    companyLogo:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop",
    location: "Dallas, TX",
    type: "Full-Time",
    salary: "$120k - $150k",
    posted: "2 days ago",
    expiryDate: "Feb 28, 2026",
    experienceLevel: "Senior Level",
    description:
      "We are seeking an experienced Senior Software Engineer to join our dynamic team and help build cutting-edge solutions.",
    category: "IT & Technical",
    skillsRequired: ["React", "Node.js", "TypeScript", "AWS", "Docker", "Git"],
    requirements: [
      "5+ years of software development experience",
      "Strong proficiency in React, Node.js, and TypeScript",
      "Experience with cloud platforms (AWS/Azure)",
      "Excellent problem-solving skills",
    ],
    responsibilities: [
      "Design and develop scalable web applications",
      "Lead technical discussions and code reviews",
      "Mentor junior developers",
      "Collaborate with cross-functional teams",
    ],
    benefits: [
      "Competitive salary and equity",
      "Health, dental, and vision insurance",
      "401(k) matching",
      "Flexible work arrangements",
    ],
  },
  {
    id: 2,
    title: "Marketing Manager",
    company: "Global Solutions Corp",
    companyLogo:
      "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop",
    location: "Houston, TX",
    type: "Full-Time",
    salary: "$80k - $100k",
    posted: "5 days ago",
    expiryDate: "Mar 15, 2026",
    experienceLevel: "Senior Level",
    description:
      "Looking for a creative Marketing Manager to lead our marketing initiatives and drive brand growth.",
    category: "Sales & Marketing",
    skillsRequired: [
      "Digital Marketing",
      "SEO",
      "Google Analytics",
      "Content Strategy",
      "Social Media",
    ],
    requirements: [
      "7+ years of marketing experience",
      "Proven track record in digital marketing",
      "Strong analytical and leadership skills",
      "Experience with marketing automation tools",
    ],
    responsibilities: [
      "Develop and execute marketing strategies",
      "Manage marketing budget and ROI",
      "Lead marketing team and campaigns",
      "Analyze market trends and competitor activities",
    ],
    benefits: [
      "Competitive compensation package",
      "Professional development opportunities",
      "Remote work options",
      "Generous PTO policy",
    ],
  },
  {
    id: 3,
    title: "Registered Nurse",
    company: "Healthcare Plus",
    companyLogo:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=100&h=100&fit=crop",
    location: "Phoenix, AZ",
    type: "Full-Time",
    salary: "$65k - $85k",
    posted: "1 week ago",
    expiryDate: "Feb 20, 2026",
    experienceLevel: "Mid Level",
    description:
      "Join our healthcare team as a Registered Nurse in a state-of-the-art facility dedicated to patient care excellence.",
    category: "Medical & Clinical",
    skillsRequired: [
      "Patient Care",
      "IV Therapy",
      "EMR Systems",
      "BLS",
      "ACLS",
    ],
    requirements: [
      "Valid RN license in Arizona",
      "BSN degree preferred",
      "2+ years of clinical experience",
      "BLS and ACLS certification",
    ],
    responsibilities: [
      "Provide direct patient care",
      "Administer medications and treatments",
      "Collaborate with healthcare team",
      "Maintain accurate patient records",
    ],
    benefits: [
      "Competitive hourly rate",
      "Comprehensive health benefits",
      "Tuition reimbursement",
      "Flexible scheduling",
    ],
  },
  {
    id: 4,
    title: "Financial Analyst",
    company: "Finance Solutions LLC",
    companyLogo:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=100&h=100&fit=crop",
    location: "Atlanta, GA",
    type: "Contract",
    salary: "$70k - $90k",
    posted: "3 days ago",
    expiryDate: "Mar 10, 2026",
    experienceLevel: "Mid Level",
    description:
      "Seeking a detail-oriented Financial Analyst for a 6-month contract with potential for extension.",
    category: "Finance & Financial",
    skillsRequired: [
      "Excel",
      "Financial Modeling",
      "SQL",
      "Power BI",
      "Financial Analysis",
    ],
    requirements: [
      "Bachelor's degree in Finance or Accounting",
      "3+ years of financial analysis experience",
      "Advanced Excel and financial modeling skills",
      "CFA or CPA preferred",
    ],
    responsibilities: [
      "Conduct financial analysis and reporting",
      "Prepare budgets and forecasts",
      "Analyze financial data and trends",
      "Present findings to management",
    ],
    benefits: [
      "Competitive contract rate",
      "Flexible work schedule",
      "Professional growth opportunities",
      "Potential for permanent position",
    ],
  },
  {
    id: 5,
    title: "Customer Service Representative",
    company: "Service First Inc",
    companyLogo:
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
    location: "Remote",
    type: "Part-Time",
    salary: "$35k - $45k",
    posted: "1 day ago",
    expiryDate: "Feb 25, 2026",
    experienceLevel: "Entry Level",
    description:
      "Work from home as a Customer Service Representative for a leading company committed to customer satisfaction.",
    category: "Customer Service",
    skillsRequired: [
      "Communication",
      "Problem Solving",
      "CRM Software",
      "Typing",
      "Patience",
    ],
    requirements: [
      "High school diploma or equivalent",
      "1+ years of customer service experience",
      "Excellent communication skills",
      "Reliable internet connection",
    ],
    responsibilities: [
      "Handle customer inquiries via phone and email",
      "Resolve customer issues efficiently",
      "Maintain customer records",
      "Meet performance metrics",
    ],
    benefits: [
      "Work from home flexibility",
      "Paid training",
      "Employee discounts",
      "Career advancement opportunities",
    ],
  },
  {
    id: 6,
    title: "HR Coordinator",
    company: "People Solutions",
    companyLogo:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=100&h=100&fit=crop",
    location: "Fort Worth, TX",
    type: "Full-Time",
    salary: "$50k - $65k",
    posted: "4 days ago",
    expiryDate: "Mar 5, 2026",
    experienceLevel: "Mid Level",
    description:
      "Growing company seeks an organized HR Coordinator to support our HR team and employee relations.",
    category: "Human Resources",
    skillsRequired: [
      "HRIS",
      "Recruitment",
      "Employee Relations",
      "MS Office",
      "Communication",
    ],
    requirements: [
      "Bachelor's degree in HR or related field",
      "2+ years of HR experience",
      "Knowledge of HR laws and regulations",
      "Strong organizational skills",
    ],
    responsibilities: [
      "Coordinate recruitment processes",
      "Maintain employee records",
      "Assist with onboarding and training",
      "Support HR programs and initiatives",
    ],
    benefits: [
      "Competitive salary",
      "Health and wellness benefits",
      "Professional development",
      "Collaborative work environment",
    ],
  },
  {
    id: 7,
    title: "Senior Accountant",
    company: "Accounting Pro Services",
    companyLogo:
      "https://images.unsplash.com/photo-1554224311-beee32bd2021?w=100&h=100&fit=crop",
    location: "Dallas, TX",
    type: "Full-Time",
    salary: "$75k - $95k",
    posted: "1 week ago",
    expiryDate: "Feb 28, 2026",
    experienceLevel: "Senior Level",
    description:
      "Seeking an experienced Senior Accountant to manage financial reporting and ensure compliance with accounting standards.",
    category: "Accounting",
    skillsRequired: [
      "GAAP",
      "QuickBooks",
      "SAP",
      "Financial Reporting",
      "Tax Compliance",
    ],
    requirements: [
      "CPA certification required",
      "5+ years of accounting experience",
      "Strong knowledge of GAAP",
      "Experience with QuickBooks and SAP",
    ],
    responsibilities: [
      "Prepare monthly financial statements",
      "Manage general ledger and reconciliations",
      "Coordinate annual audits",
      "Ensure compliance with tax regulations",
    ],
    benefits: [
      "Competitive salary",
      "CPA exam reimbursement",
      "401(k) with company match",
      "Professional development budget",
    ],
  },
  {
    id: 8,
    title: "Executive Assistant",
    company: "Corporate Management Group",
    companyLogo:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop",
    location: "Phoenix, AZ",
    type: "Full-Time",
    salary: "$55k - $70k",
    posted: "3 days ago",
    expiryDate: "Mar 1, 2026",
    experienceLevel: "Mid Level",
    description:
      "Highly organized Executive Assistant needed to support C-level executives in a fast-paced corporate environment.",
    category: "Administrative & Office",
    skillsRequired: [
      "MS Office",
      "Calendar Management",
      "Travel Coordination",
      "Communication",
      "Organization",
    ],
    requirements: [
      "5+ years as an Executive Assistant",
      "Advanced Microsoft Office skills",
      "Excellent written and verbal communication",
      "Ability to handle confidential information",
    ],
    responsibilities: [
      "Manage executive calendars and schedules",
      "Coordinate travel arrangements",
      "Prepare presentations and reports",
      "Handle correspondence and communications",
    ],
    benefits: [
      "Competitive salary",
      "Health and dental insurance",
      "Paid time off",
      "Professional growth opportunities",
    ],
  },
  {
    id: 9,
    title: "Mechanical Engineer",
    company: "Advanced Manufacturing Co",
    companyLogo:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=100&h=100&fit=crop",
    location: "Houston, TX",
    type: "Full-Time",
    salary: "$85k - $110k",
    posted: "2 days ago",
    expiryDate: "Mar 12, 2026",
    experienceLevel: "Mid Level",
    description:
      "Join our engineering team to design and develop innovative mechanical systems for industrial applications.",
    category: "Engineering",
    skillsRequired: [
      "SolidWorks",
      "AutoCAD",
      "FEA",
      "Manufacturing",
      "Project Management",
    ],
    requirements: [
      "Bachelor's degree in Mechanical Engineering",
      "3+ years of design experience",
      "Proficiency in CAD software (SolidWorks, AutoCAD)",
      "PE license preferred",
    ],
    responsibilities: [
      "Design mechanical components and systems",
      "Conduct feasibility studies and analysis",
      "Collaborate with cross-functional teams",
      "Ensure designs meet safety and quality standards",
    ],
    benefits: [
      "Competitive salary and bonuses",
      "Comprehensive health benefits",
      "PE license sponsorship",
      "Relocation assistance",
    ],
  },
  // Add these to your jobData.ts after the existing jobs

  {
    id: 10,
    title: "Customer Service Manager",
    company: "Support Solutions Inc",
    companyLogo:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=100&h=100&fit=crop",
    location: "Remote",
    type: "Full-Time",
    salary: "$55k - $70k",
    posted: "3 days ago",
    expiryDate: "Mar 5, 2026",
    experienceLevel: "Mid Level",
    description:
      "Lead our customer service team and ensure exceptional customer experiences across all channels.",
    category: "Customer Service",
    skillsRequired: [
      "Team Leadership",
      "Customer Service",
      "Zendesk",
      "Analytics",
      "Training",
    ],
    requirements: [
      "3+ years of customer service management experience",
      "Proven leadership and team building skills",
      "Experience with customer service software",
      "Strong analytical and problem-solving abilities",
    ],
    responsibilities: [
      "Manage customer service team of 10+ representatives",
      "Develop and implement service strategies",
      "Monitor team performance and KPIs",
      "Handle escalated customer issues",
    ],
    benefits: [
      "Remote work flexibility",
      "Competitive salary with bonuses",
      "Health benefits package",
      "Professional development budget",
    ],
  },
  {
    id: 11,
    title: "Junior Software Developer",
    company: "CodeCraft Studios",
    companyLogo:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop",
    location: "Dallas, TX",
    type: "Full-Time",
    salary: "$70k - $90k",
    posted: "1 day ago",
    expiryDate: "Mar 8, 2026",
    experienceLevel: "Entry Level",
    description:
      "Join our growing development team and build innovative web applications using modern technologies.",
    category: "IT & Technical",
    skillsRequired: ["JavaScript", "React", "HTML/CSS", "Git", "REST APIs"],
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "1-2 years of web development experience",
      "Knowledge of React and JavaScript",
      "Strong problem-solving skills",
    ],
    responsibilities: [
      "Develop and maintain web applications",
      "Write clean, maintainable code",
      "Participate in code reviews",
      "Collaborate with senior developers",
    ],
    benefits: [
      "Mentorship program",
      "Health insurance",
      "Learning and development budget",
      "Flexible hours",
    ],
  },
  {
    id: 12,
    title: "Customer Support Specialist",
    company: "TechHelp Pro",
    companyLogo:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=100&h=100&fit=crop",
    location: "Remote",
    type: "Full-Time",
    salary: "$40k - $55k",
    posted: "2 days ago",
    expiryDate: "Mar 3, 2026",
    experienceLevel: "Entry Level",
    description:
      "Provide technical support to customers and help resolve their issues with our software products.",
    category: "Customer Service",
    skillsRequired: [
      "Technical Support",
      "Communication",
      "Troubleshooting",
      "Salesforce",
      "Documentation",
    ],
    requirements: [
      "Associate degree or equivalent experience",
      "1+ years in customer support role",
      "Basic technical knowledge",
      "Excellent written and verbal communication",
    ],
    responsibilities: [
      "Respond to customer support tickets",
      "Troubleshoot technical issues",
      "Create documentation and knowledge base articles",
      "Escalate complex issues appropriately",
    ],
    benefits: [
      "Work from home",
      "Comprehensive training",
      "Career growth opportunities",
      "Wellness benefits",
    ],
  },
];

export const jobCategories = [
  "All",
  "IT & Technical",
  "Sales & Marketing",
  "Medical & Clinical",
  "Finance & Financial",
  "Customer Service",
  "Human Resources",
  "Administrative & Office",
  "Engineering",
  "Accounting",
];
