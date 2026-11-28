import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolio';

type SkillFilter = 'todos' | SkillItem['category'];

interface SkillsMatrixProps {
  baseUrl?: string;
}

const SKILL_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'todos', label: 'Todas' },
  { id: 'python', label: 'Python' },
  { id: 'web', label: 'Web' },
  { id: 'sistemas', label: 'Sistemas' },
];

export default function SkillsMatrix({ baseUrl = '/' }: SkillsMatrixProps) {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const [activeTab, setActiveTab] = useState<SkillFilter>('todos');

  const visibleSkills =
    activeTab === 'todos' ? SKILLS : SKILLS.filter((skill) => skill.category === activeTab);

  const resolveHref = (href: string) => {
    if (href.startsWith('#') || href.startsWith('http')) return href;
    return `${normalizedBase}${href}`;
  };

  return (
    <>
      <div className="section-header">
        <div>
          <div className="section-kicker">Competências</div>
          <h2 className="section-title">
            Stack <em>técnica</em>
          </h2>
        </div>

        <div className="filter-bar no-print" role="tablist" aria-label="Filtrar competências">
          {SKILL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`filter-tab ${activeTab === tab.id ? 'is-active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="skills-grid">
        {visibleSkills.map((skill) => (
          <div key={skill.name} className="skill-cell">
            <div>
              <div className="skill-head">
                <h3 className="skill-name">{skill.name}</h3>
                <span className="skill-evidence">{skill.focus}</span>
              </div>
              <p className="skill-desc">{skill.description}</p>
            </div>

            <div className="skill-proof-row">
              <div className="skill-proof-links">
                <span className="skill-proof-label">Aplicado em</span>
                {skill.appliedIn.map((proof) => (
                  <a
                    key={`${skill.name}-${proof.label}`}
                    href={resolveHref(proof.href)}
                    className="skill-proof-link"
                  >
                    <span>{proof.label}</span>
                    <ArrowUpRight size={11} />
                  </a>
                ))}
              </div>
              <span className="skill-cat-tag">{skill.categoryLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
