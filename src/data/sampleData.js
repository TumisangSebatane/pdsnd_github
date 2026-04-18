export const initialResumeData = {
  personalInfo: {
    fullName: "John Doe",
    professionalTitle: "Software Engineer",
    email: "john.doe@example.com",
    phone: "+1 234 567 890",
    address: "123 Main St",
    city: "San Francisco",
    country: "USA",
    linkedinUrl: "https://linkedin.com/in/johndoe",
    portfolioUrl: "https://johndoe.dev",
    profileImage: null
  },
  summary: "Results-driven Software Engineer with 5+ years of experience in building scalable web applications. Expert in React, Node.js, and cloud technologies. Proven track record of improving system performance and delivering high-quality code.",
  experience: [
    {
      id: "1",
      companyName: "Tech Corp",
      jobTitle: "Senior Software Engineer",
      location: "San Francisco, CA",
      startDate: "2020-01",
      endDate: "",
      currentRole: true,
      responsibilities: "Leading the development of a high-traffic e-commerce platform using React and Microservices architecture.",
      achievements: "Reduced page load time by 40% and improved conversion rates by 15%."
    }
  ],
  education: [
    {
      id: "1",
      institution: "State University",
      qualification: "Bachelor of Science",
      fieldOfStudy: "Computer Science",
      startYear: "2012",
      endYear: "2016",
      gpa: "3.8/4.0"
    }
  ],
  skills: [
    { id: "1", name: "React", type: "Technical" },
    { id: "2", name: "Node.js", type: "Technical" },
    { id: "3", name: "TypeScript", type: "Technical" },
    { id: "4", name: "Communication", type: "Soft" }
  ],
  certifications: [
    { id: "1", name: "AWS Certified Solutions Architect", organization: "Amazon Web Services", date: "2022-05" }
  ],
  languages: [
    { id: "1", language: "English", proficiency: "Native" },
    { id: "2", language: "Spanish", proficiency: "Intermediate" }
  ],
  projects: [
    { id: "1", name: "Open Source Contributor", description: "Regularly contribute to major frontend libraries.", technologies: "JavaScript, React", link: "github.com/johndoe" }
  ],
  awards: [],
  references: [],
  selectedTemplate: "modern",
  accentColor: "#3b82f6", // Default Blue
  sectionsVisibility: {
    summary: true,
    experience: true,
    education: true,
    skills: true,
    certifications: true,
    languages: true,
    projects: true,
    awards: false,
    references: false
  }
};
