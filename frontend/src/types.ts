export type Kat = 'TWK' | 'TIU' | 'TKP' | 'CAMPUR';

export interface Soal {
  id: number;
  kat: Kat;
  sub: string;
  teks: string;
  pilihan: string[];
  kunci: number;
  skor_pilihan?: number[] | null;
  pembahasan?: string | null;
  sumber?: string;
  svg?: string | null;
  opsi_svg?: string[] | null;
}

export interface SoalUjian {
  no: number;
  kat: Kat;
  sub: string;
  teks: string;
  pilihan: string[];
  svg?: string | null;
  opsi_svg?: string[] | null;
}

export interface UjianInfo {
  id: string;
  mode: string;
  mulai: number;
  deadline: number;
  selesai: boolean;
  soal: SoalUjian[];
  jawaban: Record<string, number>;
  ragu: number[];
}

export interface HasilBagian {
  kat: Kat;
  jumlah: number;
  benar: number;
  skor: number;
  passing: number;
  lulus: boolean;
}

export interface HasilDetail {
  no: number;
  kat: Kat;
  sub: string;
  teks: string;
  pilihan: string[];
  kunci: number;
  jawaban: number | null;
  benar: boolean;
  skor: number;
  skor_pilihan?: number[] | null;
  pembahasan?: string | null;
  svg?: string | null;
  opsi_svg?: string[] | null;
}

export interface HasilUjian {
  waktu: string;
  mode: string;
  durasi_pakai: number;
  skor_total: number;
  lulus: boolean;
  bagian: HasilBagian[];
  detail: HasilDetail[];
}

export interface VideoRef {
  id: string;
  judul: string;
  topik: string;
}

export interface Materi {
  id: string;
  kat: Kat;
  modul: string;
  sub: string;
  judul: string;
  ringkas: string;
  html: string;
  video: VideoRef[];
}

export interface MateriMeta {
  id: string;
  kat: Kat;
  judul: string;
  modul: string;
  ringkas: string;
}

export interface MetaResponse {
  total: number;
  per_kat: Record<string, number>;
  subs: Record<string, [string, number][]>;
  materi: MateriMeta[];
}

export interface VideoResponse {
  TWK?: VideoRef[];
  TIU?: VideoRef[];
  TKP?: VideoRef[];
}

export interface BankResponse {
  total: number;
  offset: number;
  soal: Soal[];
}

export interface AktifResponse {
  ada: boolean;
  sesi?: UjianInfo;
}

export interface LatihanStartResponse {
  kat: string;
  diminta: number;
  jumlah: number;
  total_tersedia: number;
  soal: Soal[];
}

export interface AuthUser {
  id: string;
  role: 'guest' | 'google';
  name: string;
  email?: string | null;
  avatar?: string | null;
}

export interface AuthMeResponse {
  authenticated: boolean;
  user: AuthUser | null;
  google_client_id: string | null;
}

export type ViewName = 'home' | 'materi' | 'latihan' | 'riwayat' | 'ujian' | 'hasil';
