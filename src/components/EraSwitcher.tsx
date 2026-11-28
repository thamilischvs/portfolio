import { useEffect, useState } from 'react';
import { DEFAULT_ERA, ERAS, type EraId } from '../data/portfolio';
import { getCurrentEra, setCurrentEra, subscribeEra } from '../lib/era';

export const OPEN_CMD_EVENT = 'portfolio:open-command';

export default function EraSwitcher() {
  const [activeEra, setActiveEra] = useState<EraId>(DEFAULT_ERA);

  useEffect(() => {
    setActiveEra(getCurrentEra());
    return subscribeEra(setActiveEra);
  }, []);

  const handleSelect = (eraId: EraId) => {
    setCurrentEra(eraId);
  };

  const openCommand = () => {
    window.dispatchEvent(new CustomEvent(OPEN_CMD_EVENT));
  };

  return (
    <div className="header-controls">
      <div className="era-switcher" role="group" aria-label="Selecionar Era visual">
        {ERAS.map((era) => {
          const isActive = activeEra === era.id;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => handleSelect(era.id)}
              className={`era-btn ${isActive ? 'is-active' : ''}`}
              aria-pressed={isActive}
              title={`${era.roman}. ${era.name} — ${era.celestialLabel}`}
            >
              <span
                className="era-swatch"
                style={{
                  background: `linear-gradient(135deg, ${era.swatch[0]}, ${era.swatch[1]})`,
                }}
              />
              <span className="era-roman">{era.roman}.</span>
              <span>{era.name}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={openCommand}
        className="cmd-trigger"
        title="Abrir menu rápido (Ctrl+K)"
      >
        <span className="cmd-label">Índice</span>
        <kbd className="kbd-chip">Ctrl K</kbd>
      </button>
    </div>
  );
}
