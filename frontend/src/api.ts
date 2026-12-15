import type {
  AktifResponse,
  AuthMeResponse,
  AuthUser,
  BankResponse,
  HasilUjian,
  LatihanStartResponse,
  Materi,
  MetaResponse,
  UjianInfo,
  VideoResponse,
} from './types';

const API_BASE =
  typeof window !== 'undefined' && window.location.pathname.startsWith('/app') ? '/app' : '';

async function request<T>(url: string, opt: RequestInit = {}): Promise<T> {
  const fullUrl = url.startsWith('/') ? `${API_BASE}${url}` : url;
  const res = await fetch(fullUrl, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    ...opt,
  });
  if (!res.ok) {
    let msg = 'Terjadi kesalahan pada server lokal.';
    try {
      const data = await res.json();
      if (data && typeof data.error === 'string') msg = data.error;
    } catch {
      // keep fallback message
    }
    throw new Error(msg);
  }
  return res.json() as Promise<T>;
}

function post<T>(url: string, body?: unknown): Promise<T> {
  return request<T>(url, {
    method: 'POST',
    body: JSON.stringify(body ?? {}),
  });
}

export const api = {
  getAuthMe: () => request<AuthMeResponse>('/api/auth/me'),
  loginGuest: (name?: string) => post<{ user: AuthUser }>('/api/auth/guest', { name }),
  loginGoogle: (credential: string) => post<{ user: AuthUser }>('/api/auth/google', { credential }),
  logout: () => post<{ ok: boolean }>('/api/auth/logout'),
  getMeta: () => request<MetaResponse>('/api/meta'),
  getMateri: () => request<Materi[]>('/api/materi'),
  getMateriById: (id: string) => request<Materi>(`/api/materi/${encodeURIComponent(id)}`),
  getVideo: () => request<VideoResponse>('/api/video'),
  getBank: (params: { kat: string; sub?: string; limit?: number; offset?: number; seed?: number }) => {
    const q = new URLSearchParams();
    q.set('kat', params.kat);
    if (params.sub) q.set('sub', params.sub);
    if (params.limit != null) q.set('limit', String(params.limit));
    if (params.offset != null) q.set('offset', String(params.offset));
    if (params.seed != null) q.set('seed', String(params.seed));
    return request<BankResponse>(`/api/bank?${q.toString()}`);
  },
  getRiwayat: () => request<HasilUjian[]>('/api/riwayat'),
  startLatihan: (kat: string, sub: string[], jumlah: number) =>
    post<LatihanStartResponse>('/api/latihan/start', { kat, sub, jumlah }),
  getUjianAktif: () => request<AktifResponse>('/api/ujian/aktif'),
  startUjian: (mode: string, jumlah?: number) => {
    const q = new URLSearchParams({ mode });
    if (jumlah != null) q.set('jumlah', String(jumlah));
    return post<{ sesi: UjianInfo }>(`/api/ujian/start?${q.toString()}`);
  },
  jawabUjian: (id: string, no: number, pilihan: number | null) =>
    post<{ ok: boolean }>(`/api/ujian/${encodeURIComponent(id)}/jawab`, { no, pilihan }),
  raguUjian: (id: string, no: number, ragu: boolean) =>
    post<{ ok: boolean }>(`/api/ujian/${encodeURIComponent(id)}/ragu`, { no, ragu }),
  kumpulUjian: (id: string) =>
    post<HasilUjian>(`/api/ujian/${encodeURIComponent(id)}/kumpul`),
  batalkanUjian: (id: string) =>
    post<{ ok: boolean }>(`/api/ujian/${encodeURIComponent(id)}/batalkan`),
};

export function fmtWaktu(totalSeconds: number): string {
  if (totalSeconds <= 0) return '00:00';
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
