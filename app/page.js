import DownloadButton from "../components/DownloadButton";
import WebGLBackdrop from "../components/WebGLBackdrop";

const skillGroups = [
  {
    title: "AI & ML",
    items: [
      "LLM Workflows (OpenAI, Anthropic)",
      "RAG",
      "Agentic Workflows",
      "MCP Servers",
      "Prompt Engineering",
    ],
  },
  {
    title: "Cloud & Web",
    items: ["Google Cloud Platform (GCP)", "AWS", "Vercel", "Next.js", "Node.js"],
  },
  {
    title: "Platforms",
    items: ["Salesforce (Certified AI Associate, Administrator)", "Zapier", "Vector Databases"],
  },
  {
    title: "Languages",
    items: ["Python", "JavaScript", "English (Native/Bilingual)", "Spanish (Full Professional)"],
  },
  {
    title: "Certifications",
    items: ["Salesforce Certified AI Associate", "Salesforce Certified Administrator (SCA)"],
  },
];

const experience = [
  {
    company: "Assent",
    role: "AI Solutions Architect",
    dates: "Feb 2025 - Present",
    bullets: [
      "Designed and deployed secure, auditable GenAI architectures for a regulated compliance platform using live RAG and custom MCP servers.",
      "Key Achievement: Saved the company over 20,000 man-hours (approx. $1M value) in under a year by replacing repetitive tasks with Agentic Workflows and GenAI automations.",
      "Driven AI adoption within the organization from 47% to 97% through the creation of robust internal tools and training.",
      "Established governance and documentation to allow admins to deploy AI prototypes to production safely.",
    ],
  },
  {
    company: "Sesh | Ai Solutions",
    role: "AI Solutions Architect",
    dates: "Nov 2021 - Present",
    bullets: [
      "Production Scale: Designed the architecture for over 120 GenAI applications and built 90+ chatbots currently in production across 30+ clients.",
      "Specialize in Small Language Model (SLM) logic and prompt engineering to balance performance with cost and speed.",
      'Lead a community of 100+ developers and enthusiasts, teaching practical AI implementation and "vibe coding" patterns.',
      "Delivered webinars and talks for organizations like Latinas in Tech and Somos Latinos in Tech Ottawa.",
    ],
  },
  {
    company: "Online Business Systems",
    role: "Salesforce Consultant",
    dates: "Jun 2024 - Nov 2024",
    bullets: [
      "Implemented Salesforce Agentforce and Copilot experiences, defining actions and prompts that integrate AI seamlessly into user workflows.",
      "Bridge the gap between business requirements and technical AI configurations to ensure maintainability.",
    ],
  },
  {
    company: "Globalization Partners",
    role: "Salesforce Manager",
    dates: "Nov 2018 - Nov 2023",
    bullets: [
      "Pioneered the internal GenAI development stream, deploying the company's first internal chatbot (GIA) and AI-assisted Jira workflows.",
      "Managed a complex Salesforce environment with 1,000+ licenses while integrating early AI-driven tooling for operations.",
    ],
  },
];

export default function Home() {
  return (
    <main className="page">
      <WebGLBackdrop />
      <div className="sheet">
        <header className="hero">
          <div className="hero-main">
            <p className="role">AI Solutions Architect | Salesforce Developer</p>
            <h1 className="name">Alejandro De La Mora</h1>
            <p className="summary">
              AI Solutions Architect with deep expertise in prototyping and productionizing AI
              features. I have designed the architecture for over 120 GenAI applications and
              shipped 90+ chatbots to productive stages. My work focuses on building cost-effective,
              high-performance workflows using LLMs, RAG, and Agentic systems on stacks including
              GCP, AWS, and Vercel. I specialize in turning experimental AI into reliable business
              tools, evidenced by saving a recent client over $1M (20,000+ man-hours) in one year.
            </p>
          </div>
          <aside className="contact-card">
            <div className="contact-list">
              <a href="mailto:alex@seshwithfriends.org">alex@seshwithfriends.org</a>
              <a href="tel:+14372433693">+1 437 243 3693</a>
              <a href="https://www.linkedin.com/in/amorac/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://www.eloruga.com/about/index.html" target="_blank" rel="noreferrer">
                Portfolio
              </a>
              <a href="https://github.com/Oruga420" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <DownloadButton />
          </aside>
        </header>

        <section className="section">
          <h2 className="section-title">Areas of Expertise</h2>
          <div className="skills">
            {skillGroups.map((group) => (
              <div key={group.title} className="skill-group">
                <span className="skill-title">{group.title}</span>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Work Experience</h2>
          <div className="experience">
            {experience.map((role) => (
              <article key={`${role.company}-${role.role}`} className="role-card">
                <div className="role-header">
                  <div>
                    <h3 className="role-title">{role.role}</h3>
                    <p className="role-company">{role.company}</p>
                  </div>
                  <span className="role-dates">{role.dates}</span>
                </div>
                <ul className="role-bullets">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Education</h2>
          <div className="education">
            <div className="education-card">
              <h3 className="education-title">Ingenieria en Sistemas (Systems Engineering)</h3>
              <p className="education-school">Universidad Marista de MAcrida</p>
              <span className="education-dates">2004 - 2007</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
