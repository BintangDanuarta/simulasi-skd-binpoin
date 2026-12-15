//! Simulasi SKD CPNS — aplikasi web latihan CPNS berbasis Rust (axum).
//! Bank soal: data/questions.json | Materi: data/materi.json | Riwayat: data/riwayat.json

use axum::{
    extract::{Path, State},
    http::{HeaderMap, HeaderValue, StatusCode, header},
    response::{Html, IntoResponse, Response},
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet};
use std::fs;
use std::net::TcpListener as StdTcpListener;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use std::time::{SystemTime, UNIX_EPOCH};
use tower_http::services::ServeDir;

// ---------------------------------------------------------------------------
// Model data
// ---------------------------------------------------------------------------

#[derive(Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize, Debug)]
#[serde(rename_all = "UPPERCASE")]
pub enum Kat {
    Twk,
    Tiu,
    Tkp,
    Campur,
}

impl Kat {
    fn as_str(&self) -> &'static str {
        match self {
            Kat::Twk => "TWK",
            Kat::Tiu => "TIU",
            Kat::Tkp => "TKP",
            Kat::Campur => "CAMPUR",
        }
    }
    fn from_str(s: &str) -> Option<Kat> {
        match s.to_uppercase().as_str() {
            "TWK" => Some(Kat::Twk),
            "TIU" => Some(Kat::Tiu),
            "TKP" => Some(Kat::Tkp),
            "CAMPUR" => Some(Kat::Campur),
            _ => None,
        }
    }
}

#[derive(Clone, Serialize, Deserialize)]
pub struct Soal {
    pub id: u32,
    pub kat: Kat,
    pub sub: String,
    pub teks: String,
    pub pilihan: Vec<String>,
    pub kunci: u8, // indeks pilihan benar (0=A)
    #[serde(default)]
    pub skor_pilihan: Option<Vec<u8>>, // skor TKP per opsi (1-5)
    #[serde(default)]
    pub pembahasan: Option<String>,
    #[serde(default)]
    pub sumber: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub svg: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub opsi_svg: Option<Vec<String>>,
}

/// Soal yang dikirim ke klien saat ujian (tanpa kunci).
#[derive(Clone, Serialize)]
pub struct SoalUjian {
    pub no: usize,
    pub kat: Kat,
    pub sub: String,
    pub teks: String,
    pub pilihan: Vec<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub svg: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub opsi_svg: Option<Vec<String>>,
}

#[derive(Clone, Serialize, Deserialize)]
pub struct VideoRef {
    pub id: String,
    #[serde(default)]
    pub judul: String,
    #[serde(default)]
    pub topik: String,
}

#[derive(Clone, Serialize, Deserialize)]
pub struct Materi {
    pub id: String,
    pub kat: Kat,
    #[serde(default)]
    pub modul: String,
    #[serde(default)]
    pub sub: String,
    pub judul: String,
    #[serde(default)]
    pub ringkas: String,
    pub html: String,
    #[serde(default)]
    pub video: Vec<VideoRef>,
}

// ---------------------------------------------------------------------------
// Sesi ujian
// ---------------------------------------------------------------------------

#[derive(Clone, Serialize)]
pub struct UjianInfo {
    pub id: String,
    pub mode: String,
    pub mulai: u64,   // epoch detik
    pub deadline: u64, // epoch detik
    pub selesai: bool,
    pub soal: Vec<SoalUjian>,
    pub jawaban: HashMap<usize, u8>,
    pub ragu: HashSet<usize>,
}

pub struct UjianSession {
    pub id: String,
    pub mode: String,
    pub mulai: u64,
    pub deadline: u64,
    pub selesai: bool,
    pub soal: Vec<Soal>,
    pub jawaban: HashMap<usize, u8>,
    pub ragu: HashSet<usize>,
    pub hasil: Option<HasilUjian>,
}

#[derive(Clone, Serialize, Deserialize)]
pub struct HasilBagian {
    pub kat: Kat,
    pub jumlah: usize,
    pub benar: usize,
    pub skor: u32,
    pub passing: u32,
    pub lulus: bool,
}

#[derive(Clone, Serialize, Deserialize)]
pub struct HasilDetail {
    pub no: usize,
    pub kat: Kat,
    pub sub: String,
    pub teks: String,
    pub pilihan: Vec<String>,
    pub kunci: u8,
    pub jawaban: Option<u8>,
    pub benar: bool,
    pub skor: u32,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub skor_pilihan: Option<Vec<u8>>,
    pub pembahasan: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub svg: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub opsi_svg: Option<Vec<String>>,
}

#[derive(Clone, Serialize, Deserialize)]
pub struct HasilUjian {
    pub waktu: String,
    pub mode: String,
    pub durasi_pakai: u64,
    pub skor_total: u32,
    pub lulus: bool,
    pub bagian: Vec<HasilBagian>,
    pub detail: Vec<HasilDetail>,
}

#[derive(Clone, Serialize, Deserialize, Debug)]
pub struct AuthUser {
    pub id: String,
    pub role: String, // "guest" | "google"
    pub name: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub email: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub avatar: Option<String>,
}

#[derive(Clone, Default)]
pub struct AppState {
    pub soal: Vec<Soal>,
    pub materi: Vec<Materi>,
    pub video: serde_json::Value,
    pub ujian: Arc<Mutex<HashMap<String, UjianSession>>>,
    pub riwayat_path: PathBuf,
    pub riwayat: Arc<Mutex<Vec<HasilUjian>>>,
    pub sessions_path: PathBuf,
    pub sessions: Arc<Mutex<HashMap<String, AuthUser>>>,
    pub google_client_id: Option<String>,
}

// ---------------------------------------------------------------------------
// Utilitas
// ---------------------------------------------------------------------------

fn now() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_secs()
}

/// PRNG sederhana xorshift + Fisher-Yates untuk mengacak pilihan soal.
fn shuffle<T>(mut v: Vec<T>, mut seed: u64) -> Vec<T> {
    let mut rng = || {
        seed ^= seed << 13;
        seed ^= seed >> 7;
        seed ^= seed << 17;
        seed
    };
    let n = v.len();
    for i in (1..n).rev() {
        let j = (rng() as usize) % (i + 1);
        v.swap(i, j);
    }
    v
}

fn today_iso() -> String {
    let secs = now();
    let days = secs / 86400;
    let h = (secs % 86400) / 3600;
    let m = (secs % 3600) / 60;
    let s = secs % 60;
    let (y, mo, da) = civil_from_days(days as i64);
    format!("{y:04}-{mo:02}-{da:02} {h:02}:{m:02}:{s:02}")
}

fn civil_from_days(z: i64) -> (i64, u32, u32) {
    let z = z + 719_468;
    let era = if z >= 0 { z } else { z - 146_096 } / 146_097;
    let doe = z - era * 146_097;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146_096) / 365;
    let y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = (doy - (153 * mp + 2) / 5 + 1) as u32;
    let m = if mp < 10 { mp + 3 } else { mp - 9 } as u32;
    (if m <= 2 { y + 1 } else { y }, m, d)
}

// ---------------------------------------------------------------------------
// Penilaian
// ---------------------------------------------------------------------------

const PASS_TWK: u32 = 65;
const PASS_TIU: u32 = 80;
const PASS_TKP: u32 = 166;

fn skor_soal(s: &Soal, jawaban: Option<u8>) -> u32 {
    match (s.kat, jawaban) {
        (_, None) => 0,
        (Kat::Tkp, Some(j)) => {
            if let Some(sk) = &s.skor_pilihan {
                *sk.get(j as usize).unwrap_or(&1) as u32
            } else if j == s.kunci {
                5
            } else {
                1
            }
        }
        (_, Some(j)) => {
            if j == s.kunci {
                5
            } else {
                0
            }
        }
    }
}

fn nilai_ujian(sesi: &UjianSession) -> HasilUjian {
    let mut per_kat: HashMap<Kat, (usize, usize, u32)> = HashMap::new();
    let mut detail = Vec::new();
    for (i, s) in sesi.soal.iter().enumerate() {
        let no = i + 1;
        let jw = sesi.jawaban.get(&no).copied();
        let sk = skor_soal(s, jw);
        let betul = jw == Some(s.kunci);
        let e = per_kat.entry(s.kat).or_insert((0, 0, 0));
        e.0 += 1;
        if betul {
            e.1 += 1;
        }
        e.2 += sk;
        detail.push(HasilDetail {
            no,
            kat: s.kat,
            sub: s.sub.clone(),
            teks: s.teks.clone(),
            pilihan: s.pilihan.clone(),
            kunci: s.kunci,
            jawaban: jw,
            benar: betul,
            skor: sk,
            skor_pilihan: s.skor_pilihan.clone(),
            pembahasan: s.pembahasan.clone(),
            svg: s.svg.clone(),
            opsi_svg: s.opsi_svg.clone(),
        });
    }
    let bagian: Vec<HasilBagian> = vec![Kat::Twk, Kat::Tiu, Kat::Tkp, Kat::Campur]
        .iter()
        .filter_map(|k| {
            per_kat.get(k).map(|&(n, b, sk)| {
                let (std_pass, std_n) = match k {
                    Kat::Twk => (PASS_TWK, 30usize),
                    Kat::Tiu => (PASS_TIU, 35usize),
                    Kat::Tkp => (PASS_TKP, 45usize),
                    Kat::Campur => (0, 1usize),
                };
                let pass = if std_pass == 0 || n == std_n {
                    std_pass
                } else {
                    ((std_pass as f64 * n as f64) / std_n as f64).round() as u32
                };
                HasilBagian {
                    kat: *k,
                    jumlah: n,
                    benar: b,
                    skor: sk,
                    passing: pass,
                    lulus: sk >= pass,
                }
            })
        })
        .collect();
    let bagian_berambang: Vec<&HasilBagian> = bagian.iter().filter(|b| b.kat != Kat::Campur).collect();
    let lulus = !bagian_berambang.is_empty() && bagian_berambang.iter().all(|b| b.lulus);
    let skor_total = bagian.iter().map(|b| b.skor).sum();
    HasilUjian {
        waktu: today_iso(),
        mode: sesi.mode.clone(),
        durasi_pakai: sesi.deadline.saturating_sub(sesi.mulai),
        skor_total,
        lulus,
        bagian,
        detail,
    }
}

// ---------------------------------------------------------------------------
// Handler API
// ---------------------------------------------------------------------------

async fn api_meta(State(st): State<AppState>) -> Json<serde_json::Value> {
    let mut per_kat: HashMap<&'static str, usize> = HashMap::new();
    let mut per_sub: HashMap<(Kat, String), usize> = HashMap::new();
    for s in &st.soal {
        *per_kat.entry(s.kat.as_str()).or_insert(0) += 1;
        *per_sub.entry((s.kat, s.sub.clone())).or_insert(0) += 1;
    }
    let mut subs: HashMap<&'static str, Vec<(String, usize)>> = HashMap::new();
    for ((k, sub), n) in per_sub {
        subs.entry(k.as_str()).or_default().push((sub, n));
    }
    for v in subs.values_mut() {
        v.sort_by(|a, b| b.1.cmp(&a.1));
    }
    Json(serde_json::json!({
        "total": st.soal.len(),
        "per_kat": per_kat,
        "subs": subs,
        "materi": st.materi.iter().map(|m| serde_json::json!({"id": m.id, "kat": m.kat.as_str(), "judul": m.judul, "modul": m.modul, "ringkas": m.ringkas})).collect::<Vec<_>>(),
    }))
}

async fn api_materi(State(st): State<AppState>) -> Json<Vec<Materi>> {
    Json(st.materi.clone())
}

async fn api_materi_satu(
    State(st): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<Materi>, StatusCode> {
    st.materi
        .iter()
        .find(|m| m.id == id)
        .cloned()
        .map(Json)
        .ok_or(StatusCode::NOT_FOUND)
}

async fn api_video(State(st): State<AppState>) -> Json<serde_json::Value> {
    Json(st.video.clone())
}

#[derive(Deserialize)]
struct BankQuery {
    kat: Option<String>,
    sub: Option<String>,
    offset: Option<usize>,
    limit: Option<usize>,
    seed: Option<u64>,
}

async fn api_bank(
    State(st): State<AppState>,
    axum::extract::Query(q): axum::extract::Query<BankQuery>,
) -> Json<serde_json::Value> {
    let kat = q.kat.as_deref().and_then(Kat::from_str);
    let sub = q.sub.clone();
    let mut list: Vec<&Soal> = st
        .soal
        .iter()
        .filter(|s| kat.map_or(true, |k| s.kat == k))
        .filter(|s| sub.as_ref().map_or(true, |x| &s.sub == x))
        .collect();
    list.sort_by_key(|s| s.id);
    if let Some(seed) = q.seed {
        let s = if seed == 0 { 0x9E37_79B9_7F4A_7C15 } else { seed };
        list = shuffle(list, s);
    }
    let offset = q.offset.unwrap_or(0);
    let limit = q.limit.unwrap_or(20).min(200);
    let total = list.len();
    let page: Vec<serde_json::Value> = list
        .into_iter()
        .skip(offset)
        .take(limit)
        .map(|s| {
            serde_json::json!({
                "id": s.id, "kat": s.kat.as_str(), "sub": s.sub,
                "teks": s.teks, "pilihan": s.pilihan,
                "kunci": s.kunci, "pembahasan": s.pembahasan,
                "skor_pilihan": s.skor_pilihan, "sumber": s.sumber,
                "svg": s.svg, "opsi_svg": s.opsi_svg,
            })
        })
        .collect();
    Json(serde_json::json!({"total": total, "offset": offset, "soal": page}))
}

fn pilih_soal_latihan(
    bank: &[Soal],
    kat: Kat,
    sub: &[String],
    jumlah: usize,
    seed: u64,
) -> Vec<Soal> {
    let subs: HashSet<&str> = sub.iter().map(String::as_str).collect();
    let mut questions: Vec<Soal> = bank
        .iter()
        .filter(|question| question.kat == kat && subs.contains(question.sub.as_str()))
        .cloned()
        .collect();
    questions = shuffle(questions, seed);
    questions.truncate(jumlah);
    questions
}

#[derive(Deserialize)]
struct LatihanStartBody {
    kat: String,
    sub: Vec<String>,
    jumlah: usize,
}

async fn api_latihan_start(
    State(st): State<AppState>,
    Json(body): Json<LatihanStartBody>,
) -> Result<Json<serde_json::Value>, (StatusCode, Json<serde_json::Value>)> {
    let Some(kat) = Kat::from_str(&body.kat) else {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({"error": "Pilih kategori TWK, TIU, atau TKP."})),
        ));
    };
    if kat == Kat::Campur {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({"error": "Latihan mandiri tersedia untuk TWK, TIU, dan TKP."})),
        ));
    }
    if body.jumlah == 0 || body.jumlah > 100 {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({"error": "Jumlah soal harus antara 1 dan 100."})),
        ));
    }
    let selected_subs: HashSet<&str> = body.sub.iter().map(String::as_str).collect();
    if selected_subs.is_empty() {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({"error": "Pilih setidaknya satu sub-materi."})),
        ));
    }

    let available_count = st
        .soal
        .iter()
        .filter(|question| question.kat == kat && selected_subs.contains(question.sub.as_str()))
        .count();
    if available_count == 0 {
        return Err((
            StatusCode::UNPROCESSABLE_ENTITY,
            Json(serde_json::json!({"error": "Tidak ada soal untuk pilihan materi tersebut."})),
        ));
    }

    let question_count = body.jumlah.min(available_count);
    let seed = now()
        .wrapping_mul(0x9E37_79B9_7F4A_7C15)
        .wrapping_add(available_count as u64);
    let questions: Vec<serde_json::Value> =
        pilih_soal_latihan(&st.soal, kat, &body.sub, question_count, seed)
            .into_iter()
            .map(|question| {
                serde_json::json!({
                    "id": question.id,
                    "kat": question.kat.as_str(),
                    "sub": question.sub,
                    "teks": question.teks,
                    "pilihan": question.pilihan,
                    "kunci": question.kunci,
                    "pembahasan": question.pembahasan,
                    "skor_pilihan": question.skor_pilihan,
                    "svg": question.svg,
                    "opsi_svg": question.opsi_svg,
                })
            })
            .collect();

    Ok(Json(serde_json::json!({
        "kat": kat.as_str(),
        "diminta": body.jumlah,
        "jumlah": question_count,
        "total_tersedia": available_count,
        "soal": questions,
    })))
}

#[derive(Deserialize)]
struct StartQuery {
    mode: Option<String>,
    jumlah: Option<usize>,
}

const DURASI_SKD: u64 = 100 * 60; // 100 menit
const DURASI_PAKET: u64 = 30 * 60;

async fn api_ujian_start(
    State(st): State<AppState>,
    axum::extract::Query(q): axum::extract::Query<StartQuery>,
) -> Response {
    let mode = q.mode.unwrap_or_else(|| "SKD".into());
    let now_ts = now();
    // hapus sesi lama (selesai/kedaluwarsa > 24 jam)
    {
        let mut map = st.ujian.lock().unwrap();
        map.retain(|_, s| !s.selesai || now_ts.saturating_sub(s.deadline) < 86400);
        // hanya satu sesi aktif per pengguna (server tunggal)
        if let Some(aktif) = map.values().find(|s| !s.selesai && now_ts < s.deadline) {
            let info = to_info(aktif);
            return (
                StatusCode::CONFLICT,
                Json(serde_json::json!({"error": "ada_sesi_aktif", "sesi": info})),
            )
                .into_response();
        }
    }

    let (dikategori, durasi) = match mode.to_uppercase().as_str() {
        "TWK" => (vec![Kat::Twk], DURASI_PAKET),
        "TIU" => (vec![Kat::Tiu], DURASI_PAKET),
        "TKP" => (vec![Kat::Tkp], DURASI_PAKET),
        "CAMPUR" => (vec![Kat::Campur], DURASI_PAKET),
        _ => (vec![Kat::Twk, Kat::Tiu, Kat::Tkp], DURASI_SKD), // SKD penuh
    };

    let mut pilihan: Vec<Soal> = st
        .soal
        .iter()
        .filter(|s| dikategori.contains(&s.kat))
        .cloned()
        .collect();

    if pilihan.is_empty() {
        return (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({"error": "bank kosong"})),
        )
            .into_response();
    }

    let seed = now_ts ^ (now_ts << 21) ^ 0x9E37_79B9_7F4A_7C15;
    let mut terpilih: Vec<Soal> = Vec::new();
    if dikategori.len() == 3 {
        // Sampling berimbang per sub-materi resmi KepmenPAN-RB 674/2026
        let mut by: HashMap<Kat, Vec<Soal>> = HashMap::new();
        for s in pilihan {
            by.entry(s.kat).or_default().push(s);
        }
        for (k, ambil) in [(Kat::Twk, 30usize), (Kat::Tiu, 35), (Kat::Tkp, 45)] {
            let v = by.remove(&k).unwrap_or_default();
            let mut by_sub: HashMap<String, Vec<Soal>> = HashMap::new();
            for item in v {
                by_sub.entry(item.sub.clone()).or_default().push(item);
            }
            let mut sub_keys: Vec<String> = by_sub.keys().cloned().collect();
            sub_keys.sort();
            for (si, sk) in sub_keys.iter().enumerate() {
                if let Some(bucket) = by_sub.get_mut(sk) {
                    let sh = shuffle(
                        std::mem::take(bucket),
                        seed.wrapping_add((k as u64 + 1) * 1_000_003 + si as u64 * 97),
                    );
                    *bucket = sh;
                }
            }
            let mut picked: Vec<Soal> = Vec::new();
            let mut round = 0usize;
            while picked.len() < ambil {
                let mut added = false;
                for sk in &sub_keys {
                    if picked.len() >= ambil {
                        break;
                    }
                    if let Some(bucket) = by_sub.get(sk) {
                        if round < bucket.len() {
                            picked.push(bucket[round].clone());
                            added = true;
                        }
                    }
                }
                if !added {
                    break;
                }
                round += 1;
            }
            picked = shuffle(picked, seed.wrapping_add((k as u64 + 7) * 2654435761));
            terpilih.extend(picked);
        }
    } else {
        pilihan = shuffle(pilihan, seed);
        let n = q.jumlah.unwrap_or(25).min(pilihan.len());
        pilihan.truncate(n);
        terpilih = pilihan;
    }
    let id = format!("U{}", now_ts % 1_000_000);
    let sesi = UjianSession {
        id: id.clone(),
        mode: mode.to_uppercase(),
        mulai: now_ts,
        deadline: now_ts + durasi,
        selesai: false,
        soal: terpilih,
        jawaban: HashMap::new(),
        ragu: HashSet::new(),
        hasil: None,
    };
    let info = to_info(&sesi);
    st.ujian.lock().unwrap().insert(id, sesi);
    Json(serde_json::json!({"sesi": info})).into_response()
}

fn to_info(s: &UjianSession) -> UjianInfo {
    UjianInfo {
        id: s.id.clone(),
        mode: s.mode.clone(),
        mulai: s.mulai,
        deadline: s.deadline,
        selesai: s.selesai,
        soal: s
            .soal
            .iter()
            .enumerate()
            .map(|(i, x)| SoalUjian {
                no: i + 1,
                kat: x.kat,
                sub: x.sub.clone(),
                teks: x.teks.clone(),
                pilihan: x.pilihan.clone(),
                svg: x.svg.clone(),
                opsi_svg: x.opsi_svg.clone(),
            })
            .collect(),
        jawaban: s.jawaban.clone(),
        ragu: s.ragu.clone(),
    }
}

async fn api_ujian_aktif(State(st): State<AppState>) -> Json<serde_json::Value> {
    let map = st.ujian.lock().unwrap();
    let now_ts = now();
    if let Some(s) = map.values().find(|s| !s.selesai && now_ts < s.deadline) {
        Json(serde_json::json!({"ada": true, "sesi": to_info(s)}))
    } else {
        Json(serde_json::json!({"ada": false}))
    }
}

#[derive(Deserialize)]
struct JawabBody {
    no: usize,
    pilihan: Option<u8>,
}

async fn api_ujian_jawab(
    State(st): State<AppState>,
    Path(id): Path<String>,
    Json(b): Json<JawabBody>,
) -> Result<Json<serde_json::Value>, StatusCode> {
    let mut map = st.ujian.lock().unwrap();
    let s = map.get_mut(&id).ok_or(StatusCode::NOT_FOUND)?;
    if s.selesai || now() > s.deadline {
        return Err(StatusCode::CONFLICT);
    }
    if b.no < 1 || b.no > s.soal.len() {
        return Err(StatusCode::BAD_REQUEST);
    }
    match b.pilihan {
        Some(p) if (p as usize) < s.soal[b.no - 1].pilihan.len() => {
            s.jawaban.insert(b.no, p);
        }
        _ => {
            s.jawaban.remove(&b.no);
        }
    }
    Ok(Json(serde_json::json!({"ok": true})))
}

#[derive(Deserialize)]
struct RaguBody {
    no: usize,
    ragu: bool,
}

async fn api_ujian_ragu(
    State(st): State<AppState>,
    Path(id): Path<String>,
    Json(b): Json<RaguBody>,
) -> Result<Json<serde_json::Value>, StatusCode> {
    let mut map = st.ujian.lock().unwrap();
    let s = map.get_mut(&id).ok_or(StatusCode::NOT_FOUND)?;
    if s.selesai || now() > s.deadline {
        return Err(StatusCode::CONFLICT);
    }
    if b.no < 1 || b.no > s.soal.len() {
        return Err(StatusCode::BAD_REQUEST);
    }
    if b.ragu {
        s.ragu.insert(b.no);
    } else {
        s.ragu.remove(&b.no);
    }
    Ok(Json(serde_json::json!({"ok": true})))
}

async fn api_ujian_kumpul(
    State(st): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<HasilUjian>, StatusCode> {
    let hasil = {
        let mut map = st.ujian.lock().unwrap();
        let s = map.get_mut(&id).ok_or(StatusCode::NOT_FOUND)?;
        if s.selesai {
            return s
                .hasil
                .clone()
                .map(Json)
                .ok_or(StatusCode::NOT_FOUND);
        }
        let mut h = nilai_ujian(s);
        let max_dur = s.deadline.saturating_sub(s.mulai);
        h.durasi_pakai = now().saturating_sub(s.mulai).min(max_dur);
        s.selesai = true;
        s.hasil = Some(h.clone());
        h
    };
    let mut rw = st.riwayat.lock().unwrap();
    rw.insert(0, hasil.clone());
    rw.truncate(100);
    if let Some(parent) = st.riwayat_path.parent() {
        let _ = fs::create_dir_all(parent);
    }
    if let Err(err) = fs::write(
        &st.riwayat_path,
        serde_json::to_string_pretty(&*rw).unwrap_or_default(),
    ) {
        eprintln!("[warn] gagal menyimpan riwayat ke {:?}: {err}", st.riwayat_path);
    }
    Ok(Json(hasil))
}

async fn api_ujian_batalkan(
    State(st): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<serde_json::Value>, StatusCode> {
    let mut map = st.ujian.lock().unwrap();
    if let Some(s) = map.get_mut(&id) {
        if !s.selesai {
            s.selesai = true;
        }
    }
    Ok(Json(serde_json::json!({"ok": true})))
}

async fn api_riwayat(State(st): State<AppState>) -> Json<Vec<HasilUjian>> {
    Json(st.riwayat.lock().unwrap().clone())
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------

fn data_dir() -> PathBuf {
    if let Some(dir) = std::env::var_os("CPNS_DATA_DIR") {
        return PathBuf::from(dir);
    }
    #[cfg(target_os = "windows")]
    let base = std::env::var_os("APPDATA").map(PathBuf::from);
    #[cfg(target_os = "macos")]
    let base =
        std::env::var_os("HOME").map(|h| PathBuf::from(h).join("Library/Application Support"));
    #[cfg(not(any(target_os = "windows", target_os = "macos")))]
    let base = std::env::var_os("XDG_DATA_HOME")
        .map(PathBuf::from)
        .or_else(|| std::env::var_os("HOME").map(|h| PathBuf::from(h).join(".local/share")));
    base.map(|p| p.join("Binpoin/Simulasi SKD/data"))
        .unwrap_or_else(|| PathBuf::from("data"))
}

fn app_dir() -> PathBuf {
    std::env::current_exe()
        .ok()
        .and_then(|path| path.parent().map(PathBuf::from))
        .or_else(|| std::env::current_dir().ok())
        .unwrap_or_else(|| PathBuf::from("."))
}

fn data_file(name: &str) -> PathBuf {
    let user = data_dir().join(name);
    if user.exists() {
        return user;
    }
    let beside_exe = app_dir().join("data").join(name);
    if beside_exe.exists() {
        return beside_exe;
    }
    PathBuf::from("data").join(name)
}

fn static_dir() -> PathBuf {
    let beside_exe = app_dir().join("static");
    if beside_exe.join("index.html").exists() {
        return beside_exe;
    }
    PathBuf::from("static")
}

fn muat_soal() -> Vec<Soal> {
    let p = data_file("questions.json");
    match fs::read_to_string(&p) {
        Ok(txt) => match serde_json::from_str(&txt) {
            Ok(v) => v,
            Err(e) => {
                eprintln!("[error] gagal parse {}: {e}", p.display());
                Vec::new()
            }
        },
        Err(e) => {
            eprintln!("[warn] {} tidak ditemukan ({e}) — bank kosong", p.display());
            Vec::new()
        }
    }
}

fn muat_materi() -> Vec<Materi> {
    let p = data_file("materi.json");
    match fs::read_to_string(&p) {
        Ok(txt) => match serde_json::from_str(&txt) {
            Ok(v) => v,
            Err(e) => {
                eprintln!("[error] gagal parse {}: {e}", p.display());
                Vec::new()
            }
        },
        Err(_) => Vec::new(),
    }
}

fn muat_riwayat(p: &PathBuf) -> Vec<HasilUjian> {
    fs::read_to_string(p)
        .ok()
        .and_then(|t| serde_json::from_str(&t).ok())
        .unwrap_or_default()
}

fn muat_video() -> serde_json::Value {
    let p = data_file("video.json");
    fs::read_to_string(&p)
        .ok()
        .and_then(|t| serde_json::from_str(&t).ok())
        .unwrap_or_else(|| serde_json::json!({ "TWK": [], "TIU": [], "TKP": [] }))
}

fn load_dotenv_map() -> HashMap<String, String> {
    let mut map = HashMap::new();
    let mut candidates = vec![PathBuf::from(".env")];
    if let Ok(exe) = std::env::current_exe() {
        if let Some(dir) = exe.parent() {
            candidates.push(dir.join(".env"));
        }
    }
    for path in candidates {
        let Ok(content) = fs::read_to_string(&path) else {
            continue;
        };
        for raw_line in content.lines() {
            let line = raw_line.trim();
            if line.is_empty() || line.starts_with('#') {
                continue;
            }
            let line = line.strip_prefix("export ").unwrap_or(line);
            if let Some((k, v)) = line.split_once('=') {
                let key = k.trim();
                let mut val = v.trim();
                if (val.starts_with('"') && val.ends_with('"') && val.len() >= 2)
                    || (val.starts_with('\'') && val.ends_with('\'') && val.len() >= 2)
                {
                    val = &val[1..val.len() - 1];
                }
                if !key.is_empty() && !map.contains_key(key) {
                    map.insert(key.to_string(), val.to_string());
                }
            }
        }
        break;
    }
    map
}

#[tokio::main]
async fn main() {
    let dotenv = load_dotenv_map();
    let soal = muat_soal();
    let materi = muat_materi();
    let video = muat_video();
    let riwayat_path = std::env::var("RIWAYAT_PATH")
        .map(PathBuf::from)
        .unwrap_or_else(|_| data_dir().join("riwayat.json"));
    if let Some(parent) = riwayat_path.parent() {
        let _ = fs::create_dir_all(parent);
    }
    let riwayat = muat_riwayat(&riwayat_path);
    let sessions_path = std::env::var("SESSIONS_PATH")
        .map(PathBuf::from)
        .unwrap_or_else(|_| data_dir().join("sessions.json"));
    if let Some(parent) = sessions_path.parent() {
        let _ = fs::create_dir_all(parent);
    }
    let sessions = muat_sessions(&sessions_path);
    let google_client_id = std::env::var("GOOGLE_CLIENT_ID")
        .ok()
        .or_else(|| dotenv.get("GOOGLE_CLIENT_ID").cloned())
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty());
    println!(
        "[simulasi-skd-binpoin] bank: {} soal | materi: {} | riwayat: {} | google_oauth: {}",
        soal.len(),
        materi.len(),
        riwayat.len(),
        if google_client_id.is_some() { "aktif" } else { "belum diset (mode guest siap)" }
    );

    let state = AppState {
        soal,
        materi,
        video,
        ujian: Arc::new(Mutex::new(HashMap::new())),
        riwayat_path,
        riwayat: Arc::new(Mutex::new(riwayat)),
        sessions_path,
        sessions: Arc::new(Mutex::new(sessions)),
        google_client_id,
    };

    let sdir = static_dir();
    let inner = Router::new()
        .route("/", get(hal_utama))
        .route("/api/auth/me", get(api_auth_me))
        .route("/api/auth/guest", post(api_auth_guest))
        .route("/api/auth/google", post(api_auth_google))
        .route("/api/auth/logout", post(api_auth_logout))
        .route("/api/meta", get(api_meta))
        .route("/api/materi", get(api_materi))
        .route("/api/materi/{id}", get(api_materi_satu))
        .route("/api/video", get(api_video))
        .route("/api/bank", get(api_bank))
        .route("/api/latihan/start", post(api_latihan_start))
        .route("/api/ujian/start", post(api_ujian_start))
        .route("/api/ujian/aktif", get(api_ujian_aktif))
        .route("/api/ujian/{id}/jawab", post(api_ujian_jawab))
        .route("/api/ujian/{id}/ragu", post(api_ujian_ragu))
        .route("/api/ujian/{id}/kumpul", post(api_ujian_kumpul))
        .route("/api/ujian/{id}/batalkan", post(api_ujian_batalkan))
        .route("/api/riwayat", get(api_riwayat))
        .fallback_service(ServeDir::new(sdir))
        .with_state(state);

    let base_path = std::env::var("APP_BASE_PATH")
        .ok()
        .map(|s| s.trim().trim_end_matches('/').to_string())
        .filter(|s| !s.is_empty() && s != "/");

    let app = if let Some(prefix) = base_path {
        let with_slash = format!("{prefix}/");
        Router::new()
            .route(&with_slash, get(hal_utama))
            .nest(&prefix, inner)
    } else {
        inner
    };

    let addr = std::env::var("BIND").unwrap_or_else(|_| {
        if let Ok(port) = std::env::var("PORT") {
            format!("0.0.0.0:{port}")
        } else {
            "127.0.0.1:8787".to_string()
        }
    });
    let listener = if addr.ends_with(":0") {
        let std_listener = StdTcpListener::bind(&addr).expect("port lokal tidak tersedia");
        std_listener
            .set_nonblocking(true)
            .expect("gagal set nonblocking");
        tokio::net::TcpListener::from_std(std_listener).expect("gagal membuat listener")
    } else {
        tokio::net::TcpListener::bind(&addr)
            .await
            .expect("gagal bind alamat")
    };
    let actual_addr = listener.local_addr().expect("alamat listener");
    println!("[simulasi-skd-binpoin] web app mendengarkan di http://{actual_addr}");

    if std::env::var("OPEN_BROWSER").ok().as_deref() == Some("1") {
        #[cfg(target_os = "windows")]
        let _ = std::process::Command::new("cmd")
            .args(["/C", "start", "", &format!("http://{actual_addr}")])
            .spawn();
        #[cfg(target_os = "macos")]
        let _ = std::process::Command::new("open")
            .arg(format!("http://{actual_addr}"))
            .spawn();
        #[cfg(target_os = "linux")]
        let _ = std::process::Command::new("xdg-open")
            .arg(format!("http://{actual_addr}"))
            .spawn();
    }

    axum::serve(listener, app).await.expect("server berhenti");
}

async fn hal_utama() -> Html<String> {
    let index_path = static_dir().join("index.html");
    let html = fs::read_to_string(&index_path).unwrap_or_else(|_| {
        "<!doctype html><title>Simulasi SKD</title><p>Build frontend terlebih dahulu dengan npm run build.</p>"
            .to_string()
    });
    Html(html)
}

// ---------------------------------------------------------------------------
// Auth (Guest + Google Sign-In)
// ---------------------------------------------------------------------------

const SESSION_COOKIE: &str = "skd_session";

fn muat_sessions(path: &PathBuf) -> HashMap<String, AuthUser> {
    fs::read_to_string(path)
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

fn simpan_sessions(path: &PathBuf, sessions: &HashMap<String, AuthUser>) {
    if let Ok(json) = serde_json::to_string_pretty(sessions) {
        let _ = fs::write(path, json);
    }
}

fn extract_cookie(headers: &HeaderMap, name: &str) -> Option<String> {
    let raw = headers.get(header::COOKIE)?.to_str().ok()?;
    for part in raw.split(';') {
        let trimmed = part.trim();
        if let Some((k, v)) = trimmed.split_once('=') {
            if k.trim() == name {
                return Some(v.trim().to_string());
            }
        }
    }
    None
}

fn gen_token() -> String {
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_nanos();
    let mut a = (nanos as u64) ^ 0x9e37_79b9_7f4a_7c15;
    let mut b = ((nanos >> 64) as u64) ^ (std::process::id() as u64).wrapping_mul(0xbf58_476d_1ce4_e5b9);
    a ^= a << 13;
    a ^= a >> 7;
    a ^= a << 17;
    b ^= b << 13;
    b ^= b >> 7;
    b ^= b << 17;
    format!("{a:016x}{b:016x}")
}

fn cookie_secure_flag() -> &'static str {
    match std::env::var("COOKIE_SECURE").ok().as_deref() {
        Some("1") | Some("true") | Some("TRUE") => "; Secure",
        _ => "",
    }
}

fn set_session_cookie(token: &str) -> HeaderValue {
    let sec = cookie_secure_flag();
    HeaderValue::from_str(&format!(
        "{SESSION_COOKIE}={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000{sec}"
    ))
    .unwrap()
}

fn clear_session_cookie() -> HeaderValue {
    let sec = cookie_secure_flag();
    HeaderValue::from_str(&format!(
        "{SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0{sec}"
    ))
    .unwrap()
}

fn decode_base64url(input: &str) -> Option<Vec<u8>> {
    let mut buf = Vec::with_capacity(input.len() * 3 / 4);
    let mut acc: u32 = 0;
    let mut bits: u32 = 0;
    for b in input.bytes() {
        let val = match b {
            b'A'..=b'Z' => (b - b'A') as u32,
            b'a'..=b'z' => (b - b'a' + 26) as u32,
            b'0'..=b'9' => (b - b'0' + 52) as u32,
            b'-' | b'+' => 62,
            b'_' | b'/' => 63,
            b'=' => break,
            _ => return None,
        };
        acc = (acc << 6) | val;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            buf.push(((acc >> bits) & 0xff) as u8);
        }
    }
    Some(buf)
}

async fn api_auth_me(State(st): State<AppState>, headers: HeaderMap) -> Response {
    let user = extract_cookie(&headers, SESSION_COOKIE).and_then(|tok| {
        st.sessions
            .lock()
            .ok()
            .and_then(|map| map.get(&tok).cloned())
    });
    Json(serde_json::json!({
        "authenticated": user.is_some(),
        "user": user,
        "google_client_id": st.google_client_id,
    }))
    .into_response()
}

#[derive(Deserialize, Default)]
struct GuestReq {
    #[serde(default)]
    name: Option<String>,
}

async fn api_auth_guest(
    State(st): State<AppState>,
    payload: Option<Json<GuestReq>>,
) -> Response {
    let chosen_name = payload
        .and_then(|Json(p)| p.name)
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty())
        .unwrap_or_else(|| "Tamu".to_string());
    let token = gen_token();
    let user = AuthUser {
        id: format!("guest-{}", &token[..12]),
        role: "guest".to_string(),
        name: chosen_name,
        email: None,
        avatar: None,
    };
    if let Ok(mut map) = st.sessions.lock() {
        map.insert(token.clone(), user.clone());
        simpan_sessions(&st.sessions_path, &map);
    }
    let mut res = Json(serde_json::json!({ "user": user })).into_response();
    res.headers_mut()
        .insert(header::SET_COOKIE, set_session_cookie(&token));
    res
}

#[derive(Deserialize)]
struct GoogleAuthReq {
    credential: String,
}

async fn api_auth_google(
    State(st): State<AppState>,
    Json(req): Json<GoogleAuthReq>,
) -> Response {
    let Some(expected_aud) = st.google_client_id.as_deref() else {
        return (
            StatusCode::SERVICE_UNAVAILABLE,
            Json(serde_json::json!({
                "error": "GOOGLE_CLIENT_ID belum dikonfigurasi di server."
            })),
        )
            .into_response();
    };
    let parts: Vec<&str> = req.credential.split('.').collect();
    if parts.len() != 3 {
        return (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": "Token Google tidak valid." })),
        )
            .into_response();
    }
    let Some(bytes) = decode_base64url(parts[1]) else {
        return (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": "Gagal membaca payload token Google." })),
        )
            .into_response();
    };
    let Ok(claims) = serde_json::from_slice::<serde_json::Value>(&bytes) else {
        return (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": "Payload token Google tidak valid." })),
        )
            .into_response();
    };
    let iss = claims.get("iss").and_then(|v| v.as_str()).unwrap_or("");
    let iss_ok = iss == "https://accounts.google.com" || iss == "accounts.google.com";
    let aud = claims.get("aud").and_then(|v| v.as_str()).unwrap_or("");
    let exp = claims.get("exp").and_then(|v| v.as_u64()).unwrap_or(0);
    if !iss_ok || aud != expected_aud || exp <= now() {
        return (
            StatusCode::UNAUTHORIZED,
            Json(serde_json::json!({ "error": "Sesi token Google tidak cocok atau sudah kedaluwarsa." })),
        )
            .into_response();
    }
    let sub = claims
        .get("sub")
        .and_then(|v| v.as_str())
        .unwrap_or("unknown");
    let name = claims
        .get("name")
        .and_then(|v| v.as_str())
        .unwrap_or("Peserta CPNS")
        .to_string();
    let email = claims
        .get("email")
        .and_then(|v| v.as_str())
        .map(|s| s.to_string());
    let avatar = claims
        .get("picture")
        .and_then(|v| v.as_str())
        .map(|s| s.to_string());

    let token = gen_token();
    let user = AuthUser {
        id: format!("google-{sub}"),
        role: "google".to_string(),
        name,
        email,
        avatar,
    };
    if let Ok(mut map) = st.sessions.lock() {
        map.insert(token.clone(), user.clone());
        simpan_sessions(&st.sessions_path, &map);
    }
    let mut res = Json(serde_json::json!({ "user": user })).into_response();
    res.headers_mut()
        .insert(header::SET_COOKIE, set_session_cookie(&token));
    res
}

async fn api_auth_logout(State(st): State<AppState>, headers: HeaderMap) -> Response {
    if let Some(tok) = extract_cookie(&headers, SESSION_COOKIE) {
        if let Ok(mut map) = st.sessions.lock() {
            map.remove(&tok);
            simpan_sessions(&st.sessions_path, &map);
        }
    }
    let mut res = Json(serde_json::json!({ "ok": true })).into_response();
    res.headers_mut()
        .insert(header::SET_COOKIE, clear_session_cookie());
    res
}

#[cfg(test)]
mod tests {
    use super::{Kat, Soal, pilih_soal_latihan, skor_soal};
    use std::collections::HashSet;

    fn sample_soal(kat: Kat, sub: &str, kunci: u8, skor_pilihan: Option<Vec<u8>>) -> Soal {
        Soal {
            id: 1,
            kat,
            sub: sub.to_string(),
            teks: String::from("Soal tes"),
            pilihan: vec![
                String::from("A"),
                String::from("B"),
                String::from("C"),
                String::from("D"),
                String::from("E"),
            ],
            kunci,
            skor_pilihan,
            pembahasan: None,
            sumber: String::new(),
            svg: None,
            opsi_svg: None,
        }
    }

    #[test]
    fn tkp_uses_per_option_scores() {
        let q = sample_soal(Kat::Tkp, "Pelayanan Publik", 2, Some(vec![1, 3, 5, 4, 2]));
        assert_eq!(skor_soal(&q, Some(2)), 5);
        assert_eq!(skor_soal(&q, Some(3)), 4);
        assert_eq!(skor_soal(&q, None), 0);
    }

    #[test]
    fn latihan_filters_selected_subs() {
        let mut q1 = sample_soal(Kat::Tiu, "Penalaran Induktif", 0, None);
        q1.id = 1;
        let mut q2 = sample_soal(Kat::Tiu, "Penalaran Matriks", 1, None);
        q2.id = 2;
        let mut q3 = sample_soal(Kat::Twk, "Nasionalisme", 0, None);
        q3.id = 3;
        let picked = pilih_soal_latihan(
            &[q1, q2, q3],
            Kat::Tiu,
            &[String::from("Penalaran Matriks")],
            10,
            42,
        );
        assert_eq!(picked.len(), 1);
        let subs: HashSet<&str> = picked.iter().map(|s| s.sub.as_str()).collect();
        assert!(subs.contains("Penalaran Matriks"));
    }
}
