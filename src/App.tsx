import { useEffect, useState, useRef } from 'react';

/* ─── Types ─── */
interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

interface Project {
  name: string;
  description: string;
  url: string;
  homepage?: string;
  language: string;
  stars: number;
  updated: string;
  featured?: boolean;
}

/* ─── Constants ─── */
const GITHUB_USER = 'PasaloCarlos';
const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  'Node.js': '#68a063',
  React: '#61dafb',
};

const FEATURED_PROJECT: Project = {
  name: 'PasaloLeyendo',
  description: 'Biblioteca comunitaria digital para Puerto Rico. Catálogo de libros, préstamos, donantes, estadísticas de lectura, y más.',
  url: 'https://github.com/PasaloCarlos/PasaloLeyendo',
  homepage: 'https://pasaloleyendo.org',
  language: 'TypeScript',
  stars: 0,
  updated: new Date().toISOString(),
  featured: true,
};

const PROJECT_DESCRIPTIONS: Record<string, string> = {
  'wedding-seatting': 'Aplicación para organizar asientos de bodas y eventos.',
  'medalla-alfonso-lastra': 'Página web para la Medalla Alfonso Lastra.',
  '-ba-inventory': 'Sistema de inventario con TypeScript.',
  'apellidos-spn-pr': 'Explorador de apellidos españoles en Puerto Rico.',
  'InvitacionesAliyah': 'Invitaciones digitales personalizadas.',
};

const TECH_STACK = [
  'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB',
  'Tailwind CSS', 'Vite', 'Cloudinary', 'Netlify', 'Render',
];

/* ─── Hooks ─── */
function useOnScreen(ref: React.RefObject<HTMLElement | null>, threshold = 0.1) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

function FadeIn({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Components ─── */
function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 relative">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.06] pointer-events-none" style={{ background: 'var(--accent)', filter: 'blur(150px)' }} />

      <FadeIn className="text-center relative z-10 max-w-3xl">
        <p className="text-sm tracking-[0.3em] uppercase mb-6" style={{ color: 'var(--accent)' }}>
          Las Piedras, Puerto Rico
        </p>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-800 leading-[0.9] tracking-tight mb-8">
          Carlos
          <br />
          <span style={{ color: 'var(--accent)' }}>Figueroa</span>
        </h1>
        <p className="text-lg sm:text-xl max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Developer. Building tools for communities, events, and culture in Puerto Rico.
        </p>
      </FadeIn>

      <FadeIn delay={400} className="mt-12 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
          style={{ background: 'var(--accent)', color: 'var(--bg)' }}
        >
          Ver proyectos
        </a>
        <a
          href="https://github.com/PasaloCarlos"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 rounded-full text-sm font-semibold border transition-all duration-300 hover:scale-105"
          style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          GitHub
        </a>
      </FadeIn>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>Scroll</span>
        <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="border-y overflow-hidden py-4" style={{ borderColor: 'var(--border)' }}>
      <div className="animate-marquee flex whitespace-nowrap">
        {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
          <span key={i} className="mx-8 text-sm font-display font-600 tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
            {tech}
            <span className="ml-8" style={{ color: 'var(--accent)', opacity: 0.4 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const langColor = LANG_COLORS[project.language] || '#888';

  return (
    <FadeIn delay={index * 100}>
      <a
        href={project.homepage || project.url}
        target="_blank"
        rel="noreferrer"
        className={`card-hover block rounded-2xl p-6 sm:p-8 border h-full ${project.featured ? 'sm:col-span-2' : ''}`}
        style={{
          background: 'var(--bg-card)',
          borderColor: project.featured ? 'var(--accent)' : 'var(--border)',
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            {project.featured && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider" style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}>
                Featured
              </span>
            )}
            <div className="flex items-center gap-2">
              <span className="lang-dot" style={{ background: langColor }} />
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{project.language}</span>
            </div>
          </div>
          <svg className="w-4 h-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-700 mb-2" style={{ color: project.featured ? 'var(--accent)' : 'var(--text)' }}>
          {project.name}
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
          {project.description}
        </p>

        {project.homepage && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--green)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--green)' }} />
            {project.homepage.replace('https://', '')}
          </span>
        )}
      </a>
    </FadeIn>
  );
}

function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="px-6 py-24 sm:py-32 max-w-5xl mx-auto">
      <FadeIn>
        <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: 'var(--accent)' }}>Portfolio</p>
        <h2 className="font-display text-3xl sm:text-5xl font-800 tracking-tight mb-4">
          Proyectos
        </h2>
        <p className="text-base mb-12" style={{ color: 'var(--text-muted)' }}>
          Herramientas para comunidades, cultura y eventos.
        </p>
      </FadeIn>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="px-6 py-24 sm:py-32 text-center">
      <FadeIn className="max-w-xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: 'var(--accent)' }}>Contacto</p>
        <h2 className="font-display text-3xl sm:text-4xl font-800 tracking-tight mb-6">
          Conectemos
        </h2>
        <p className="mb-8" style={{ color: 'var(--text-muted)' }}>
          Siempre abierto a colaborar en proyectos que impacten comunidades.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="https://github.com/PasaloCarlos"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border transition-all duration-300 hover:scale-105"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
          <a
            href="https://www.instagram.com/pasaloleyendo/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border transition-all duration-300 hover:scale-105"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            Instagram
          </a>
        </div>
      </FadeIn>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t px-6 py-8 text-center" style={{ borderColor: 'var(--border)' }}>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        &copy; {new Date().getFullYear()} Carlos Figueroa — Las Piedras, PR
      </p>
    </footer>
  );
}

/* ─── App ─── */
export default function App() {
  const [projects, setProjects] = useState<Project[]>([FEATURED_PROJECT]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`)
      .then(r => r.json())
      .then((repos: Repo[]) => {
        const mapped: Project[] = repos
          .filter(r => !r.fork)
          .map(r => ({
            name: r.name,
            description: PROJECT_DESCRIPTIONS[r.name] || r.description || 'Proyecto en desarrollo.',
            url: r.html_url,
            homepage: r.homepage || undefined,
            language: r.language || 'Code',
            stars: r.stargazers_count,
            updated: r.updated_at,
          }));
        setProjects([FEATURED_PROJECT, ...mapped]);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Hero />
      <Marquee />
      {loading ? (
        <div className="py-32 text-center" style={{ color: 'var(--text-muted)' }}>
          <div className="inline-block w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: 'var(--border)', borderTopColor: 'var(--accent)' }} />
        </div>
      ) : (
        <Projects projects={projects} />
      )}
      <Contact />
      <Footer />
    </>
  );
}
