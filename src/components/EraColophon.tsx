import { useEffect, useState } from 'react';
import { DEFAULT_ERA, type EraId } from '../data/portfolio';
import { getCurrentEra, getEraTheme, subscribeEra } from '../lib/era';

export default function EraColophon() {
  const [eraId, setEraId] = useState<EraId>(DEFAULT_ERA);

  useEffect(() => {
    setEraId(getCurrentEra());
    return subscribeEra(setEraId);
  }, []);

  const era = getEraTheme(eraId);

  return <span className="colophon-quote">“{era.colophon}”</span>;
}
