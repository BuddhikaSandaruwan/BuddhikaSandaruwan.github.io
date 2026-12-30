// Everything on the site comes from this file. Edit it, save, refresh.
// Empty values ("") are hidden on the live site. When you open the page from
// your own computer they show as dashed "add this" boxes instead.
const SITE = {
  name: "Buddhika Sandaruwan",
  roles: ["Senior Software Engineer", "Web and Mobile Apps", "Cloud and Microservices", "Banking and Payments", "ERP Systems", "AI-Driven Development", "IoT Development", "Technical Leadership"],
  // *words* get the accent colour
  headline: "I build software that *businesses run on*.",
  intro: "Web, mobile, cloud, AI and IoT, from the first idea to a live product.",
  facts: [
    ["7+ years", "building software"],
    ["5 industries", "banking, telecoms, retail, restaurants and manufacturing"],
    ["5 countries", "Sri Lanka, the UK, Nigeria, the Maldives and Seychelles"],
    ["MSc", "Computer Software Engineering, University of Westminster"],
  ],
  about: [
    "I'm a senior software engineer in Colombo. I work across the whole product: understanding what a business needs, designing the system, building it, and leading the team that delivers it.",
    "I've built payment gateways, ERP systems, online shops, mobile apps and connected machines. I also use AI tools such as Claude, ChatGPT and GitHub Copilot for coding, code review and automation.",
  ],
  location: "Colombo, Sri Lanka",
  email: "buddhikasandaruwanph@gmail.com",
  github: "https://github.com/BuddhikaSandaruwan",
  linkedin: "https://www.linkedin.com/in/buddhika-sandaruwan/",
  cv: "",                  // put cv.pdf in this folder, then write "cv.pdf"

  experience: [
    {
      role: "Senior Software Engineering Consultant", company: "Dialog Finance PLC", dates: "Sep 2026 – now",
      summary: "Java development and technical project leadership.",
      points: [
        ["Technical leadership", "Lead technical project work, from planning and design decisions through to delivery.", true],
        ["AI-driven development", "Use AI-assisted coding and code review as part of everyday Java development.", true],
      ],
      projects: [
        { name: "Secure access", text: "Secure sign-in and role-based access for internal users.", tech: [] },
        { name: "Operations tools", text: "React tools that help operations teams in their daily work.", tech: [] },
        { name: "Lending services", text: "Java services for lending products, including scheduled processing.", tech: [] },
        { name: "Partner integrations", text: "Secure API integrations with financial partners.", tech: [] },
      ],
      tech: [],
    },
    {
      role: "Senior Software Engineer", company: "PayMedia", dates: "Jun 2025 – Sep 2026",
      summary: "Led design and development of internet payment gateways for several Tier-1 banks.",
      // a point ending in true is highlighted
      points: [
        ["Technical leadership", "Led gateway projects from requirements and system design to delivery. Guided architecture decisions, reviewed code and mentored engineers.", true],
        ["AI-driven development", "Used Claude, ChatGPT and GitHub Copilot for coding and code review, and automated workflows with AI agents and n8n.", true],
        ["Wema Bank, Nigeria", "Delivered the core banking integration that processes payment gateway transactions."],
        ["Bank of Ceylon overseas", "Contributed to core banking integrations and the BOC Flex digital banking app for the Maldives and Seychelles."],
        ["Mastercard", "Built the integration for gateways serving Commercial Bank, Nations Trust Bank and Seylan Bank."],
        ["Local payment methods", "Connected Cybersource, iPay, FriMi and JustPay recurring payments through LankaPay."],
        ["Settlement", "Automated settlement processing, cutting manual reconciliation work."],
      ],
      projects: [
        { name: "PayPlus", link: "https://payplus.lk/", text: "Internet payment gateway and payment switch used by several Tier-1 banks. I worked on it across both of my PayMedia roles, moving from development into design and technical leadership.", tech: ["Java", "Spring Boot", "Payment switch"] },
        { name: "PixelPay", text: "Internet payment gateway for Wema Bank in Nigeria. I delivered the core banking integration that processes its transactions.", tech: ["Java", "Spring Boot", "AWS"] },
        { name: "BOC Flex overseas", dates: "2025 – 2026", text: "Digital banking platform for Bank of Ceylon in several regions, including the Maldives and Seychelles. It has a Flutter mobile app and a Next.js web portal for user management, transactions, real-time notifications and administration. I worked on the secure REST APIs and microservices, which run in containers so the platform can scale and stay available.", tech: ["Java", "Spring Boot", "Oracle", "Docker", "Kubernetes"] },
        { name: "Digi Ceylon", dates: "2025 – 2026", link: "https://digiceylon.lk/", text: "Online bill payment for providers such as Dialog, Mobitel, SLT, CEB, LECO and insurance companies. I designed and developed the platform and connected it to the PayPlus gateway, so payments are processed securely in real time.", tech: ["Java", "Spring Boot", "Next.js"] },
      ],
      tech: ["Java", "Spring Boot", "AWS", "Oracle", "Docker", "Kubernetes", "AI agents", "n8n"],
    },
    {
      role: "Software Engineer", company: "PayMedia", dates: "Apr 2024 – Jun 2025",
      summary: "Core payment gateway services and payment switch solutions.",
      points: [
        ["Card networks", "Integrated Mastercard, Visa and NIBSS Interswitch APIs for payments across several banks."],
        ["Bank of Ceylon", "Designed and developed a corporate payment platform."],
        ["Reliability", "Improved error handling and validation to reduce failed transactions."],
        ["Team", "Led code reviews and mentored engineers."],
      ],
      projects: [
        { name: "PayPlus", dates: "2024 – 2025", link: "https://payplus.lk/", text: "Internet payment gateway for cards, JustPay, LankaQR, payment links and recurring payments. I delivered gateway and payment switch work for several Tier-1 banks, handling high transaction volumes and staying available through faults.", tech: ["Java", "Spring Boot", "Payment switch"] },
        { name: "PixelPay", dates: "2024 – 2025", text: "Internet payment gateway integrated with Wema Bank in Nigeria. I developed and maintained it, connecting online payments to the bank for secure transaction processing that can scale.", tech: ["Java", "Spring Boot", "AWS"] },
      ],
      tech: ["Java", "Spring Boot", "Next.js"],
    },
    {
      role: "Software Engineer", company: "Order Chimps", dates: "Jun 2023 – Feb 2024",
      summary: "Remote role with a UK company, in a team of five.",
      points: [],
      projects: [
        { name: "Order Chimps POS", dates: "2023 – 2024", text: "Point of sale system for e-commerce. I improved checkout speed and stock accuracy, and worked on transactions that update in real time.", tech: ["Angular", "React", "MySQL"] },
        { name: "Restaurant platform", dates: "2023 – 2024", text: "Ordering platform for restaurants that handles orders for multiple vendors. I built front-end and back-end features across several modules.", tech: ["React", "Next.js", "MySQL"] },
      ],
      tech: ["Angular", "React", "Next.js", "MySQL"],
    },
    {
      role: "Software Engineer", company: "Virtusa", dates: "Oct 2021 – Jun 2023",
      summary: "Enterprise applications for clients including British Telecommunications.",
      points: [["Back end", "Built services with Java, Spring Boot, Node.js and AWS Lambda."], ["Front end", "Developed reusable React components."]],
      projects: [
        { name: "British Telecommunications", dates: "2022 – 2023", text: "Enterprise applications for the UK telecoms company, built as microservices and deployed serverless. I worked on the Java and Node.js back end and the React front end, with an Oracle database.", tech: ["Java", "Spring Boot", "Node.js", "React", "Oracle", "AWS"] },
      ],
      tech: ["Java", "Spring Boot", "Node.js", "React", "AWS Lambda"],
    },
    {
      role: "Associate Software Engineer", company: "ZinCaT Technology", dates: "Jun 2019 – Sep 2021",
      summary: "REST APIs and back ends for ERP and IoT systems.",
      points: [["Back end", "Developed REST APIs and Spring Boot services for ERP and IoT platforms."], ["Releases", "Ran CI/CD pipelines and Linux servers, reducing deployment issues."]],
      projects: [
        { name: "H2bis ERP", dates: "2019 – 2020", link: "https://h2bis.com/en", text: "ERP system for a company's daily operations, built as microservices. I delivered modules for HR, inventory, asset management and accounting.", tech: ["React", "Node.js", "Microservices"] },
        { name: "Outlet Delivery System", dates: "2020 – 2021", text: "Buying and selling platform with delivery built in. It covers order tracking, assigning deliveries and following their status.", tech: ["React", "Node.js"] },
        { name: "Tobacco counting machine", dates: "2019", text: "IoT vending and counting system for Ceylon Tobacco Company. Arduino hardware sends counts to a REST API, so staff can watch them in real time and manage the machines from one admin panel.", tech: ["IoT", "Arduino", "REST API", "PHP"] },
      ],
      tech: ["Spring Boot", "Node.js", "React", "IoT", "Linux"],
    },
    {
      role: "Intern", company: "Developers - In", dates: "Jan 2019 – Jun 2019",
      summary: "Responsive web applications and reusable interface components.",
      points: [],
      projects: [
        { name: "Responsive web applications", dates: "2019", text: "Web applications that adapt to any screen size. I built reusable interface components, made the design more consistent, and worked in an Agile team using Git.", tech: ["Angular", "TypeScript", "HTML", "CSS"] },
      ],
      tech: ["Angular", "TypeScript"],
    },
  ],

  // Skills that share a "where" light up together in the reactor. Logos are in icons.js.
  skills: [
    { id: "ai", name: "AI agents", tag: "AI-driven development", color: "#e08bff", use: "Coding, code review and workflow automation", with: ["Claude", "ChatGPT", "GitHub Copilot", "n8n"], where: [] },
    { id: "spring", name: "Spring Boot", tag: "Microservices", color: "#7ddb55", use: "Secure REST APIs and microservices", with: ["Spring Security", "Spring Data JPA", "Eureka"], where: ["Fintech services", "PayPlus", "BOC Flex", "PixelPay", "Digi Ceylon"] },
    { id: "java", name: "Java", tag: "Backend · JVM", color: "#ff9f45", use: "Payment gateways, banking integrations and fintech services", with: ["Spring Boot", "Hibernate", "Gradle"], where: ["Fintech services", "PayPlus", "BOC Flex", "PixelPay", "Digi Ceylon", "British Telecommunications"] },
    { id: "kafka", name: "Kafka", tag: "Event streaming", color: "#d7dfe8", use: "Passing events between services", with: ["Spring Boot"], where: [] },
    { id: "react", name: "React", tag: "Web front end", color: "#61dafb", use: "Internal tools, ERP screens and reusable components", with: ["Redux", "MUI", "Vite"], where: ["Fintech services", "Order Chimps POS", "British Telecommunications", "H2bis ERP"] },
    { id: "nextjs", name: "Next.js", tag: "Web front end", color: "#f1f5fa", use: "Billing sites and customer portals", with: ["React", "TypeScript"], where: ["Digi Ceylon", "Order Chimps POS"] },
    { id: "angular", name: "Angular", tag: "Web front end", color: "#ff5c7a", use: "Point of sale and web applications", with: ["TypeScript", "Angular Material"], where: ["Order Chimps POS", "Giving Center"] },
    { id: "node", name: "Node.js", tag: "Backend", color: "#74c365", use: "Microservices and serverless back ends", with: ["Express", "AWS Lambda"], where: ["H2bis ERP", "British Telecommunications", "Giving Center"] },
    { id: "flutter", name: "Flutter", tag: "Mobile", color: "#5ab8ff", use: "One codebase for iPhone and Android", with: ["Dart", "Apple Shortcuts"], where: ["CashX"] },
    { id: "swift", name: "Swift", tag: "Mac apps", color: "#ff7a59", use: "Native Mac apps, signed and notarized", with: ["SwiftUI", "GitHub Actions"], where: ["SafeClean", "CashX"] },
    { id: "iot", name: "IoT", tag: "Connected devices", color: "#3fd8c0", use: "Linking hardware to back-end services and admin panels", with: ["Arduino", "REST APIs"], where: ["Tobacco counting machine"] },
    { id: "postgres", name: "PostgreSQL", tag: "Database", color: "#7aa8ff", use: "Service data and local-first storage", with: ["JPA", "libpq"], where: ["Fintech services", "CashX"] },
    { id: "mysql", name: "MySQL", tag: "Database", color: "#5fb4c9", use: "Orders, stock and restaurant data", with: ["Hibernate"], where: ["Order Chimps POS"] },
    { id: "oracle", name: "Oracle", tag: "Database", color: "#ff6b5e", use: "Banking and telecoms data", with: ["SQL", "Hibernate"], where: ["BOC Flex", "British Telecommunications"] },
    { id: "docker", name: "Docker", tag: "Containers", color: "#3aa7ff", use: "Packaging services and front ends", with: ["Nginx", "GitHub Actions"], where: ["Fintech services", "BOC Flex"] },
    { id: "k8s", name: "Kubernetes", tag: "Orchestration", color: "#6f93ff", use: "Scaling and high availability for banking services", with: ["Docker"], where: ["BOC Flex"] },
    { id: "aws", name: "AWS", tag: "Cloud", color: "#ffb52e", use: "Running payment services and serverless functions", with: ["AWS Lambda"], where: ["PixelPay", "British Telecommunications"] },
    { id: "oauth2", name: "OAuth2", tag: "Security", color: "#a68bff", use: "Sign-in, roles and permissions", with: ["Spring Security"], where: ["Fintech services"] },
  ],

  // big: true gives a project a highlighted border
  projects: [
    { name: "PayPlus", big: true, at: "PayMedia", art: "payplus", text: "Sri Lankan payment gateway for cards, JustPay, LankaQR and payment links, serving several Tier-1 banks.", tech: ["Java", "Spring Boot", "Payment switch"], link: "https://payplus.lk/", linkText: "visit_site()" },
    { name: "H2bis ERP", big: true, at: "ZinCaT Technology", art: "erp", text: "ERP system with HR, inventory, asset and accounting modules, built as microservices.", tech: ["React", "Node.js", "Microservices"], link: "https://h2bis.com/en", linkText: "visit_site()" },
    { name: "SafeClean", at: "Personal, open source", art: "shield", text: "Free Mac storage cleaner that explains every item before removing it. Notarized by Apple.", tech: ["Swift", "GitHub Actions", "MIT licence"], link: "https://buddhikasandaruwan.github.io/safeclean/", code: "https://github.com/BuddhikaSandaruwan/SafeClean" },
    { name: "Tobacco counting machine", at: "ZinCaT Technology, IoT", art: "counter", text: "IoT vending and counting system for Ceylon Tobacco Company, with live counts and one admin panel.", tech: ["IoT", "Arduino", "REST API", "PHP"], link: "" },
    { name: "BOC Flex overseas", at: "PayMedia", art: "regions", text: "Digital banking platform running in several regions, including the Maldives and Seychelles.", tech: ["Java", "Spring Boot", "Oracle", "Kubernetes"], link: "" },
    { name: "PixelPay", at: "PayMedia", art: "gateway", text: "Internet payment gateway integrated with Wema Bank's core system in Nigeria.", tech: ["Java", "Spring Boot", "AWS"], link: "" },
    { name: "Digi Ceylon", at: "PayMedia", art: "bills", text: "Pay electricity, mobile, internet and insurance bills in one place, through PayPlus.", tech: ["Java", "Spring Boot", "Next.js"], link: "https://digiceylon.lk/", linkText: "visit_site()" },
    { name: "Sinhala cyberbullying detection", at: "University of Westminster", art: "blur", text: "MSc research that finds and blurs abusive Sinhala text, with about 82% accuracy on test data.", tech: ["NLP", "TF-IDF", "SVM", "Ontology"], link: "" },
  ],
  moreProjects: [
    ["Dialog ERP", "HR, stock, asset and accounting modules"],
    ["Giving Center", "Website builder with donations, using Angular, Node.js and MongoDB"],
    ["CashX", "Expense tracker from bank texts: a Flutter phone app and a native Mac app"],
    ["FaceSense", "Age and expression detection that runs in the browser"],
  ],

  education: [
    ["MSc, Computer Software Engineering", "University of Westminster", "2022 – 2026"],
    ["BSc, Computer Science", "University of Bolton, Second Class Honours, First Division", "2020 – 2021"],
    ["Foundation degree", "University of Colombo", "2020"],
    ["Graduate Diploma in Software Engineering", "Institute of Software Engineering (IJSE)", "2017 – 2019"],
    ["Advanced Business Solution Developer", "Institute of Software Engineering (IJSE)", "2017"],
    ["Advanced Level, Biological Sciences", "Richmond College", "2002 – 2016"],
  ],
  certificates: [
    ["AWS Business Professional", "Amazon Web Services", "2021"],
    ["AWS Cloud Economics", "Amazon Web Services", "2021"],
    ["React + Redux", "Sololearn", "2021"],
  ],
};
