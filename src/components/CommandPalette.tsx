import { useEffect, useState } from 'react';
import { ERAS, PROFILE, PROJECTS, type EraId } from '../data/portfolio';
import { setCurrentEra } from '../lib/era';
import { OPEN_CMD_EVENT } from './EraSwitcher';

interface CommandPaletteProps {
  baseUrl?: string;
}

export default function CommandPalette({ baseUrl = '/' }: CommandPaletteProps) {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const onOpenCommand = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_CMD_EVENT, onOpenCommand);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_CMD_EVENT, onOpenCommand);
    };
  }, []);

  if (!open) return null;

  const selectEra = (eraId: EraId) => {
    setCurrentEra(eraId);
    setOpen(false);
  };

  const navigateTo = (hash: string) => {
    setOpen(false);
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `${normalizedBase}${hash}`;
    }
  };

  return (
    <div
      className="modal-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Índice rápido do observatório"
      onClick={() => setOpen(false)}
    >
      <div className="modal-command" onClick={(event) => event.stopPropagation()}>
        <div className="cmd-header">
          <span>Observatório · Navegação Rápida</span>
          <button type="button" onClick={() => setOpen(false)}>
            ESC
          </button>
        </div>

        <div className="cmd-body">
          <div className="cmd-group-label">Atmosferas / Eras</div>
          {ERAS.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => selectEra(era.id)}
              className="cmd-item"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <span
                  className="era-swatch"
                  style={{
                    background: `linear-gradient(135deg, ${era.swatch[0]}, ${era.swatch[1]})`,
                  }}
                />
                <span>
                  <strong>
                    {era.roman}. {era.name}
                  </strong>{' '}
                  — {era.celestialLabel}
                </span>
              </span>
              <span className="cmd-item-meta">Ativar</span>
            </button>
          ))}

          <div className="cmd-group-label">Seções</div>
          {[
            { hash: '#projetos', label: 'Projetos Selecionados' },
            { hash: '#trajetoria', label: 'Experiência & Formação' },
            { hash: '#competencias', label: 'Stack Técnica' },
            { hash: '#contato', label: 'Contato' },
          ].map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => navigateTo(item.hash)}
              className="cmd-item"
            >
              <span>{item.label}</span>
              <span className="cmd-item-meta">Ir</span>
            </button>
          ))}

          <div className="cmd-group-label">Estudos de Caso</div>
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={`${normalizedBase}projetos/${project.slug}/`}
              onClick={() => setOpen(false)}
              className="cmd-item"
            >
              <span>
                {project.index} · {project.title}
              </span>
              <span className="cmd-item-meta">Caso →</span>
            </a>
          ))}

          <div className="cmd-group-label">Contato</div>
          <a href={`mailto:${PROFILE.email}`} className="cmd-item">
            <span>E-mail ({PROFILE.email})</span>
            <span className="cmd-item-meta">Mail</span>
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="cmd-item"
          >
            <span>GitHub ({PROFILE.githubHandle})</span>
            <span className="cmd-item-meta">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
