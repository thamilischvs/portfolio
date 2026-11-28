import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

type FilterId = 'todos' | ProjectItem['category'];

interface ProjectShowcaseProps {
  baseUrl?: string;
}

const FILTER_TABS: { id: FilterId; label: string }[] = [
  { id: 'todos', label: `Todos (${PROJECTS.length})` },
  { id: 'sistemas', label: 'Sistemas' },
  { id: 'games', label: 'React & TS' },
  { id: 'web', label: 'Web' },
];

export default function ProjectShowcase({ baseUrl = '/' }: ProjectShowcaseProps) {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const [filter, setFilter] = useState<FilterId>('todos');

  const visibleProjects =
    filter === 'todos' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <>
      <div className="section-header">
        <div>
          <div className="section-kicker">Portfólio</div>
          <h2 className="section-title">
            Projetos <em>selecionados</em>
          </h2>
        </div>

        <div className="filter-bar no-print" role="tablist" aria-label="Filtrar projetos">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`filter-tab ${filter === tab.id ? 'is-active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <article key={project.id} className="plate plate--marked project-card">
            <div>
              <div className="project-meta-row">
                <div className="project-index-group">
                  <span className="project-index">{project.index}</span>
                  <span className="project-category">{project.categoryLabel}</span>
                </div>
                <span className="project-date">{project.date}</span>
              </div>

              <h3 className="project-title">
                <a
                  href={`${normalizedBase}projetos/${project.slug}/`}
                  className="project-title-link"
                >
                  {project.title}
                </a>
              </h3>
              <p className="project-subtitle">{project.stackSummary}</p>
              <p className="project-desc">{project.description}</p>

              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="tag-list">
                {project.tech.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-actions no-print">
              <a
                href={`${normalizedBase}projetos/${project.slug}/`}
                className="btn btn-primary"
              >
                Estudo de caso <ArrowRight size={14} />
              </a>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Código <ArrowUpRight size={14} />
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Site <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
