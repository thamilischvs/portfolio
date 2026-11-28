import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Maximize2,
  Monitor,
  Play,
  RotateCw,
  Smartphone,
  X,
} from 'lucide-react';

interface CasePreviewProps {
  title: string;
  index: string;
  liveUrl: string;
  repoUrl: string;
  liveDomain: string;
  previewBg: string;
  stackSummary: string;
}

type ViewportMode = 'desktop' | 'mobile';

export default function CasePreview({
  title,
  index,
  liveUrl,
  repoUrl,
  liveDomain,
  previewBg,
  stackSummary,
}: CasePreviewProps) {
  const [loaded, setLoaded] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [reloadCount, setReloadCount] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen]);

  const handleActivate = () => {
    setLoaded(true);
    setIframeReady(false);
  };

  const handleReload = () => {
    setIframeReady(false);
    setReloadCount((prev) => prev + 1);
  };

  return (
    <>
      <div className="plate preview-stage" style={{ marginTop: 0 }}>
        <div className="preview-stage-head">
          <div>
            <div className="section-kicker" style={{ marginBottom: '0.25rem' }}>
              Aplicação publicada
            </div>
            <h2 className="preview-stage-title">Preview interativo</h2>
          </div>

          <div className="preview-toolbar">
            <div className="filter-bar" role="group" aria-label="Alternar visualização">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`filter-tab viewport-btn ${viewport === 'desktop' ? 'is-active' : ''}`}
                aria-pressed={viewport === 'desktop'}
              >
                <Monitor size={13} />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`filter-tab viewport-btn ${viewport === 'mobile' ? 'is-active' : ''}`}
                aria-pressed={viewport === 'mobile'}
              >
                <Smartphone size={13} />
                <span>Mobile</span>
              </button>
            </div>

            {loaded && (
              <button
                type="button"
                onClick={handleReload}
                className="btn btn-ghost"
                style={{ padding: '0.46rem 0.75rem', fontSize: '0.68rem' }}
                title="Recarregar preview"
              >
                <RotateCw size={13} />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setLoaded(true);
                setFullscreen(true);
              }}
              className="btn btn-outline"
              style={{ padding: '0.46rem 0.85rem', fontSize: '0.68rem' }}
            >
              <Maximize2 size={13} />
              <span>Tela cheia</span>
            </button>
          </div>
        </div>

        <div className="browser-frame">
          <div className="browser-bar">
            <span className="browser-url">
              <span>●</span>
              <span>{liveDomain}</span>
              <span className="viewport-badge">
                {viewport === 'desktop' ? 'Desktop · 100%' : 'Mobile · 390px'}
              </span>
            </span>

            <div className="browser-actions">
              <a href={repoUrl} target="_blank" rel="noreferrer">
                Repositório ↗
              </a>
              <a href={liveUrl} target="_blank" rel="noreferrer">
                Nova aba ↗
              </a>
            </div>
          </div>

          {!loaded ? (
            <div className="preview-curtain">
              <div className="preview-curtain-inner">
                <div className="fact-label">Carregamento sob demanda · {stackSummary}</div>
                <h3 className="preview-curtain-title">{title}</h3>
                <p className="preview-curtain-copy">
                  O preview interativo só é carregado quando você ativar, mantendo a navegação leve
                  e imediata.
                </p>

                <div className="preview-curtain-actions">
                  <button type="button" onClick={handleActivate} className="btn btn-primary">
                    <Play size={14} />
                    <span>Carregar preview ao vivo</span>
                  </button>
                  <a href={liveUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                    Abrir em nova aba <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`browser-viewport-wrap ${
                viewport === 'mobile' ? 'is-mobile-mode' : ''
              }`}
            >
              <div
                className={`browser-viewport ${viewport === 'mobile' ? 'is-mobile' : ''}`}
                style={{ backgroundColor: previewBg }}
              >
                {!iframeReady && (
                  <div className="iframe-loading-overlay">
                    <span>Carregando {liveDomain}...</span>
                  </div>
                )}
                <iframe
                  key={`${liveUrl}-${reloadCount}`}
                  src={liveUrl}
                  title={`${title} — Preview ${viewport}`}
                  onLoad={() => setIframeReady(true)}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {fullscreen && (
        <div
          className="modal-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview em tela cheia de ${title}`}
          onClick={() => setFullscreen(false)}
        >
          <div className="modal-preview" onClick={(event) => event.stopPropagation()}>
            <div className="browser-bar">
              <span className="browser-url">
                <span>{index}</span>
                <span>/</span>
                <span>{title}</span>
              </span>

              <div className="browser-actions">
                <a href={repoUrl} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={liveUrl} target="_blank" rel="noreferrer">
                  Nova aba ↗
                </a>
                <button
                  type="button"
                  onClick={() => setFullscreen(false)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <X size={14} />
                  <span>Fechar</span>
                </button>
              </div>
            </div>

            <div style={{ flex: 1, backgroundColor: previewBg }}>
              <iframe
                src={liveUrl}
                title={`${title} — Tela cheia`}
                style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
