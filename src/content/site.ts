/** All facts shown on the site live here. Edit this file to update the portfolio. */

export type SceneId =
  | "name" | "orbit" | "gate" | "house" | "road" | "person"
  | "hand" | "photo" | "stack" | "cap" | "hello";

/** bg: page colour, fg: text, a: particles, b: accent particles, glow: light behind them. One family: deep tones, warm creams, coral accent. */
export type Theme = { bg: string; fg: string; a: string; b: string; glow: string };

export const themes = {
  night: { bg: "#0A1440", fg: "#FFF1DC", a: "#FFE9C9", b: "#FF5A36", glow: "#2A3FA8" },
  orbit: { bg: "#0A1440", fg: "#FFF1DC", a: "#8FA6FF", b: "#FF5A36", glow: "#2A3FA8" },
  wine: { bg: "#3D0615", fg: "#FFE6DB", a: "#FFD0BC", b: "#FF3524", glow: "#8E1730" },
  green: { bg: "#004A40", fg: "#E2FFF1", a: "#A9F5D2", b: "#FF8A5C", glow: "#0B7D66" },
  petrol: { bg: "#0B3445", fg: "#FFF1DC", a: "#8CC7D6", b: "#FFC04D", glow: "#1C6C80" },
  ivory: { bg: "#F7ECDD", fg: "#101A45", a: "#101A45", b: "#E03A1C", glow: "#FFCBAA" },
  plum: { bg: "#35123F", fg: "#FFE9E2", a: "#F2A7B5", b: "#FFD08A", glow: "#83308C" },
  peach: { bg: "#F6D3BC", fg: "#3D0615", a: "#5A1024", b: "#E03A1C", glow: "#FFA27C" },
  cobalt: { bg: "#17378F", fg: "#FFF1DC", a: "#A9C0FF", b: "#FF8A66", glow: "#2F58D0" },
  cream: { bg: "#FFF1DC", fg: "#101A45", a: "#101A45", b: "#FF5A36", glow: "#FFCB94" },
  // The last chapter returns to the colours of the first one.
  end: { bg: "#0A1440", fg: "#FFF1DC", a: "#FF5A36", b: "#FFD9A8", glow: "#3B3AA6" },
} satisfies Record<string, Theme>;
export type ThemeId = keyof typeof themes;

export const profile = {
  name: "Ashik Tomy",
  // Change this one line after connecting a custom domain.
  url: "https://ashiktomy.vercel.app",
  now: "Software Development Intern at HealthEdge and final-year computer science student in Bengaluru.",
  line: "I build backend systems, computer vision and security tools for AI.",
  email: "ashiktomy155@gmail.com",
  phone: "+91 80755 86098",
  phoneHref: "tel:+918075586098",
  github: "https://github.com/ashikk155",
  linkedin: "https://linkedin.com/in/ashik-tomy",
  resume: "/resume.pdf",
};

export const experience = [
  {
    company: "HealthEdge",
    role: "Software Development Intern, Bengaluru",
    dates: "June 2026 to June 2027",
    current: true,
    text: "I work on a healthcare claims platform used by major US health insurers. I build shared frameworks and backend features in Java and Spring Boot, version the database schema with Liquibase, and test changes in Docker and virtual machines.",
    tools: "Java, Spring Boot, Liquibase, Docker, Jenkins, Jira, SQL",
  },
  {
    company: "Genrobotics",
    role: "Software Development Intern, Kerala",
    dates: "April to May 2026",
    current: false,
    text: "I built and maintained responsive web applications for the company’s internal ERP system, and designed the MySQL features behind them.",
    tools: "JavaScript, HTML, CSS, MySQL",
  },
  {
    company: "Soften",
    role: "Web Developer Intern, Soften Technologies, Kochi",
    dates: "April to May 2025",
    current: false,
    text: "I built WeCare, a service booking platform with separate dashboards for customers, providers and admins, and added Razorpay payments.",
    tools: "Django, Python, MySQL, Razorpay",
  },
];

export type Project = {
  id: string;
  nav: string;
  title: string;
  year?: string;
  scene: SceneId;
  theme: ThemeId;
  text: string[];
  tools: string;
  href?: string;
  image?: { src: string; width: number; height: number; alt: string; caption: string };
};

export const projects: Project[] = [
  {
    id: "apds",
    nav: "Prompt detector",
    title: "Bad prompts bounce off",
    year: "2025",
    scene: "gate",
    theme: "wine",
    text: [
      "My Adversarial Prompt Detection System checks every prompt before it reaches a language model, and turns away injections, jailbreaks and multi-turn attacks.",
    ],
    tools: "Python, PyTorch, DeBERTa, FAISS, Scikit-learn",
    href: "/projects/apds",
    image: {
      src: "/projects/apds/prompt-blocked.png", width: 1901, height: 780,
      alt: "The detector’s interface. The classifier rates a prompt 0.999 unsafe, the similarity memory says allow, and the final decision is blocked.",
      caption: "A real run. The memory said allow, the classifier said 0.999 unsafe, and the prompt was blocked.",
    },
  },
  {
    id: "wecare",
    nav: "WeCare",
    title: "Care, booked from home",
    year: "2025",
    scene: "house",
    theme: "green",
    text: [
      "WeCare is a service booking platform with separate dashboards for customers, providers and admins. Customers book a service and pay online.",
    ],
    tools: "Django, Python, MySQL, Razorpay",
    href: "/projects/wecare",
    image: {
      src: "/projects/wecare/user.png", width: 1865, height: 869,
      alt: "The WeCare customer home page with a menu of home, pet, vehicle and personal care services.",
      caption: "The customer home page.",
    },
  },
  {
    id: "traffic",
    nav: "Traffic research",
    title: "Reading traffic to cut fumes",
    year: "2026",
    scene: "road",
    theme: "petrol",
    text: [
      "My research tracks vehicles in traffic video, estimates what they emit with a Vehicle Specific Power model, and forecasts it to time the signals better.",
    ],
    tools: "YOLOv8, DeepSort, LSTM, Python",
  },
  {
    id: "fall",
    nav: "Fall detection",
    title: "It notices when someone falls",
    year: "2025",
    scene: "person",
    theme: "ivory",
    text: [
      "A camera system for old age homes. It reads posture in real time and emails an alert when a person goes down.",
    ],
    tools: "Python, OpenCV, YOLOv10, NumPy, SMTP",
  },
  {
    id: "gesture",
    nav: "Gesture games",
    title: "Games you play by hand",
    year: "2024",
    scene: "hand",
    theme: "plum",
    text: ["A set of games with no controller. The webcam tracks your hand and turns gestures into moves."],
    tools: "Python, OpenCV, MediaPipe",
  },
  {
    id: "serene",
    nav: "Serene Homes",
    title: "A place to keep memories",
    year: "2024",
    scene: "photo",
    theme: "peach",
    text: ["Serene Homes gives each resident of a care home a digital space for their memories, with photos kept in secure cloud storage."],
    tools: "React, Node.js, MongoDB, Cloudinary",
  },
];

export const skills = [
  { group: "Languages", items: "Java, Python, C, SQL, JavaScript, HTML, CSS" },
  { group: "Backend", items: "Spring Boot, Hibernate, Django, Node.js" },
  { group: "AI and machine learning", items: "PyTorch, Scikit-learn, Transformers, YOLOv10, OpenCV, FAISS, MediaPipe, RAG, CNN, RNN" },
  { group: "Databases and servers", items: "MySQL, MongoDB, Tomcat, WebLogic" },
  { group: "Tools and security", items: "Docker, Linux, Jenkins, Jira, GitHub, SoapUI, Burp Suite, Wireshark, Nmap" },
];

export const education = [
  { title: "CHRIST University, Bengaluru", text: "B.Tech in Computer Science (AI and ML) with Honors in Cyber Security. CGPA 8 out of 10.", dates: "2023 to 2027" },
  { title: "St. Mary’s H.S.S, Kuravilangad", text: "Class XII 96%, Class X 99%.", dates: "2021 to 2023" },
];
export const leadership = [
  { title: "Logistics Head, ACC", text: "Led the logistics team for the association’s events at CHRIST University.", dates: "2025 to 2026" },
  { title: "Documentation Head, National YESummit", text: "Ran documentation for the event organised by YouthAid Foundation.", dates: "2025" },
];
export const certifications = [
  "AWS Academy Cloud Foundations, Amazon Web Services",
  "Networking Basics, Cisco Networking Academy",
  "Networking Devices, Infosys Springboard",
  "Fundamentals of Operating Systems, Scaler Topics",
  "Programming for Data Analytics, L&T EduTech",
  "ClickUp Expert Certification, ClickUp",
];
