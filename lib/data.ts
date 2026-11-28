// Single source of truth for all portfolio content (sourced from the resume).
export const profile = {
  name: "Velmurugan R",
  role: "Frontend Developer | React.js | Next.js",
  email: "velmurugandeveloper1211@gmail.com",
  phone: "+91 9361797872",
  location: "Nagapattinam, Tamil Nadu, India",
  portfolio: "dev-ravan.github.io",
  resume: "/Velmurugan_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/velmurugan-r/",
  github: "https://github.com/dev-ravan",
};

export const nav = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" }, { id: "skills", label: "Skills" }, { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const heroTech = ["React.js", "Next.js", "TypeScript", "Flutter"];

export const about = [
  "I'm a Software Developer with 4+ years of experience in application development, primarily focused on React.js and Next.js frontend development.",
  "I have experience developing healthcare products from the ground up, collaborating with doctors, clinicians, technicians, and IT teams to understand real-world requirements.",
  "Beyond coding, I contribute to solution architecture, wireframing, Figma-based UI design, and frontend team leadership.",
  "My earlier experience includes Flutter development for mobile, desktop, and IoT applications.",
];

export const highlights = [
  { icon: "briefcase", label: "4+ Years of Experience" },
  { icon: "code", label: "React.js & Next.js Development" },
  { icon: "heart", label: "Healthcare Technology" },
  { icon: "users", label: "Frontend Team Leadership" },
  { icon: "pen", label: "UI/UX & Figma Design" },
];

export const experience = [
  { role: "Software Developer", company: "Asthra MedTech Private Limited", period: "January 2025 – Present", location: "Coimbatore",
    groups: [
      { title: "TRUS – Tele-Robotic Ultrasound System", points: [
        "Develop and maintain the TRUS web application using Next.js, React.js, TypeScript/JavaScript, and Tailwind CSS.",
        "Build responsive interfaces and reusable components.",
        "Integrate REST APIs and WebSocket communication.",
        "Collaborate with doctors, clinicians, technicians, and IT stakeholders.",
        "Contribute to solution architecture, wireframes, Figma UI designs, and frontend team leadership."] },
      { title: "Asthra Report GenAI – AI Medical Report Generation Platform", points: [
        "Develop an AI-assisted medical reporting platform using Next.js and Node.js.",
        "Integrate OHIF Viewer for DICOM medical image viewing.",
        "Implement AI-assisted report generation and report editor functionality.",
        "Develop report review and publishing workflows."] },
    ] },
  { role: "Software Developer", company: "Atre Health Tech Private Limited", period: "June 2023 – January 2025", location: "Coimbatore",
    groups: [{ points: [
      "Developed cross-platform hospital appointment management software using Flutter and Dart.",
      "Built an IoT application for controlling robot-assisted ultrasound devices.",
      "Implemented WebSocket-based real-time communication for device control and monitoring."] }] },
  { role: "Flutter Developer", company: "Meark Enterprise Private Limited", period: "August 2022 – May 2023", location: "Coimbatore",
    groups: [{ points: [
      "Developed EdArk, an educational management application.",
      "Developed Truck O Truck for truck operations and turnaround time management.",
      "Created reusable Flutter UI components and application workflows."] }] },
];

export const projects = [
  { name: "TRUS – Tele-Robotic Ultrasound System", category: "Healthcare Technology", icon: "stethoscope",
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "REST API", "WebSocket"],
    description: "A web application supporting tele-assisted ultrasound workflows and real-time communication with robotic ultrasound systems." },
  { name: "Asthra Report GenAI", category: "AI Healthcare Platform", icon: "brain",
    tech: ["Next.js", "Node.js", "OHIF Viewer", "DICOM"],
    description: "An AI-assisted medical reporting platform with DICOM image viewing, report editing, and radiology workflow functionality." },
  { name: "Hospital Appointment Management Software", category: "Healthcare Application", icon: "monitor",
    tech: ["Flutter", "Dart"], description: "Cross-platform appointment management software for Windows and macOS." },
  { name: "IoT Robot Control Application", category: "IoT / Healthcare", icon: "cpu",
    tech: ["Flutter", "Dart", "WebSocket"], description: "An application for controlling and monitoring robot-assisted ultrasound devices using real-time communication." },
  { name: "EdArk", category: "Education Technology", icon: "grad",
    tech: ["Flutter", "Dart"], description: "Educational management application for universities and colleges." },
  { name: "Truck O Truck", category: "Logistics / Mobile Application", icon: "truck",
    tech: ["Flutter", "Dart"], description: "Mobile application for managing and monitoring truck operations and turnaround time." },
];

export const skills = [
  { title: "Frontend", icon: "code", items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3"] },
  { title: "Backend & Integration", icon: "server", items: ["Node.js", "REST APIs", "WebSocket"] },
  { title: "Healthcare & Imaging", icon: "heart", items: ["OHIF Viewer", "DICOM Image Viewing"] },
  { title: "Mobile & Desktop", icon: "phone", items: ["Flutter", "Dart"] },
  { title: "Tools & Design", icon: "pen", items: ["Git", "GitHub", "Figma", "Canva"] },
];

export const education = [
  { degree: "Master of Computer Applications (MCA)", school: "Madurai Kamaraj University – Distance Education Center", period: "2024 – 2026 | Pursuing" },
  { degree: "Bachelor of Computer Applications (BCA)", school: "MIET Arts & Science College, Trichy", period: "2019 – 2022" },
];
