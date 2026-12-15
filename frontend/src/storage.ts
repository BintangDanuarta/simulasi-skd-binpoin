export function getMateriDone(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem('materiDone') || '{}');
  } catch {
    return {};
  }
}

export function setMateriDone(id: string, val: boolean): Record<string, number> {
  const data = getMateriDone();
  if (val) data[id] = 1;
  else delete data[id];
  localStorage.setItem('materiDone', JSON.stringify(data));
  return data;
}

export function getKuisDone(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem('kuisDone') || '{}');
  } catch {
    return {};
  }
}

export function setKuisDone(id: string, val: boolean): Record<string, number> {
  const data = getKuisDone();
  if (val) data[id] = 1;
  else delete data[id];
  localStorage.setItem('kuisDone', JSON.stringify(data));
  return data;
}

export function getThemePref(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem('fluentTheme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

export function setThemePref(mode: 'light' | 'dark'): void {
  try {
    localStorage.setItem('fluentTheme', mode);
  } catch {
    // ignore
  }
}
