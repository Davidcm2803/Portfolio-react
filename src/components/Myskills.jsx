import { useState } from "react";
import { Code2, Database, Wrench, Cloud, Brain, ShieldAlert } from "lucide-react";
import { useDarkTheme } from "@/hooks/useDarkTheme";

export const MySkill = () => {
  const [selected, setSelected] = useState("all");
  const isDark = useDarkTheme();

  const techStack = {
    frontend: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Vite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Motion", logo: "https://cdn.simpleicons.org/framer/0055FF" },
      { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
      { name: "Dart", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
      { name: "Angular", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg" },
      { name: "HTML5 & CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" }
    ],
    backend: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Flask", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg", invertDark: true },
      { name: "C#", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
      { name: ".NET", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg" },
      { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
      { name: "SQL Server", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg" },
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
      { name: "REST APIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" }
    ],
    cloud: [
      {
        name: "AWS",
        logo: isDark
          ? "https://api.iconify.design/skill-icons/aws-dark.svg"
          : "https://api.iconify.design/skill-icons/aws-light.svg"
      },
      { name: "Terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "MongoDB Atlas", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "Vercel", logo: "https://cdn.simpleicons.org/vercel/000000", invertDark: true },
      { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes/326CE5" }
    ],
    ai: [
      { name: "RAG Pipelines", logo: "https://cdn.simpleicons.org/langchain/10B981" },
      { name: "LLM APIs & Gemini", logo: "https://cdn.simpleicons.org/googlegemini/4285F4" },
      { name: "Qdrant & Weaviate", logo: "https://cdn.simpleicons.org/qdrant/DC244C" },
      { name: "On-Device LLMs", logo: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
      { name: "OCR & Automation", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "Voice AI (STT/TTS)", logo: "https://cdn.simpleicons.org/anthropic/D97757" }
    ],
    security: [
      { name: "SAST (Semgrep/Bandit)", logo: "https://cdn.simpleicons.org/owasp/0EA5E9" },
      { name: "Web App Firewalls", logo: "https://cdn.simpleicons.org/cloudflare/F38020" },
      { name: "Kali Linux", logo: "https://cdn.simpleicons.org/kalilinux/367BF0" },
      { name: "Network & MITM", logo: "https://cdn.simpleicons.org/wireshark/1679A7" },
      { name: "JWT & Hardening", logo: "https://cdn.simpleicons.org/jsonwebtokens/FB015B" },
      { name: "Ethical Hacking", logo: "https://cdn.simpleicons.org/hackthebox/9FEF00" }
    ],
    tools: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", invertDark: true },
      { name: "GitHub Actions", logo: "https://cdn.simpleicons.org/githubactions/2088FF" },
      { name: "Pytest", logo: "https://cdn.simpleicons.org/pytest/0A9EDC" },
      { name: "Godot Engine", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/godot/godot-original.svg" },
      { name: "WebAssembly", logo: "https://cdn.simpleicons.org/webassembly/654FF0" },
      { name: "Stripe", logo: "https://cdn.simpleicons.org/stripe/635BFF" },
      { name: "Jest", logo: "https://cdn.simpleicons.org/jest/C21325" },
      { name: "JUnit5", logo: "https://cdn.simpleicons.org/junit5/25A162" },
      { name: "Cypress", logo: "https://cdn.simpleicons.org/cypress/69D3A7" },
      { name: "Selenium", logo: "https://cdn.simpleicons.org/selenium/43B02A" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" }
    ]
  };

  const categories = [
    { key: "frontend", label: "Frontend", icon: Code2 },
    { key: "backend", label: "Backend", icon: Database },
    { key: "cloud", label: "Cloud & DevOps", icon: Cloud },
    { key: "ai", label: "AI & Data", icon: Brain },
    { key: "security", label: "Security", icon: ShieldAlert },
    { key: "tools", label: "Tools", icon: Wrench }
  ];

  const TechCard = ({ title, technologies, icon: Icon }) => (
    <div className="group relative bg-card/88 backdrop-blur-md rounded-2xl p-6 overflow-hidden transition-all duration-500 hover:scale-105 shadow-lg hover:shadow-2xl border border-border">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-foreground">{title}</h3>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-background/85 hover:bg-primary/5 border border-border transition-all duration-300 hover:-translate-y-1"
              style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.06}s both` }}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center p-1">
                <img
                  src={tech.logo}
                  alt={tech.name}
                  loading="lazy"
                  className={`w-full h-full object-contain ${tech.invertDark ? "dark:invert" : ""}`}
                />
              </div>
              <span className="text-xs md:text-sm font-medium text-foreground text-center">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Skills</span>
          </h2>
        </div>

        <div className="flex justify-center mb-12 px-2">
          <div className="flex flex-wrap justify-center gap-2 bg-card/88 backdrop-blur-md rounded-2xl p-2 border border-border max-w-full">
            {[{ key: "all", label: "All" }, ...categories.map(({ key, label }) => ({ key, label }))].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelected(tab.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  selected === tab.key
                    ? "bg-primary text-white shadow"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {selected === "all" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {categories.map(({ key, label, icon }) => (
              <TechCard key={key} title={label} technologies={techStack[key]} icon={icon} />
            ))}
          </div>
        )}

        {selected !== "all" && (
          <div className="flex justify-center">
            <div className="w-full md:w-1/2">
              {categories
                .filter((c) => c.key === selected)
                .map(({ key, label, icon }) => (
                  <TechCard key={key} title={label} technologies={techStack[key]} icon={icon} />
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
