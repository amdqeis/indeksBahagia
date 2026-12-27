<div align="center">
  <img src="frontend/public/logo_arrafi.png" alt="Logo Survey Arrafi" width="84" />
  <h1>【 Indeks Bahagia — Survey Arrafi 】</h1>
  <p>Platform pemantauan dan analisis survei indeks kebahagiaan siswa (School Happiness Index) di lingkungan Sekolah Arrafi.</p>
</div>

<div align="center">

![Last Commit](https://img.shields.io/github/last-commit/amdqeis/indeksBahagia?style=for-the-badge&color=0284c7&logo=git&logoColor=ffffff&labelColor=0f172a)
![License](https://img.shields.io/badge/LICENSE-MIT-16a34a?style=for-the-badge&logo=open-source-initiative&logoColor=ffffff&labelColor=0f172a)
![Repo Size](https://img.shields.io/github/repo-size/amdqeis/indeksBahagia?style=for-the-badge&color=2563eb&logo=files&logoColor=ffffff&label=SIZE&labelColor=0f172a)

</div>

<div align="center">
  <h2>• overview •</h2>
</div>

<details>
  <summary>Features</summary>

  - **Dashboard Analitik SHI**: filter kelas dan periode (`7/14/30` hari, rentang kustom, atau per bulan), grafik perbandingan skor per kelas, 3 kartu peringatan otomatis (SHI rendah, laporan bullying, tren menurun), tabel top tren siswa, serta heatmap harian per siswa.
  - **Kontrol Survei Harian &amp; Mingguan**: pembukaan/penutupan sesi survei, gauge rata-rata SHI harian dan mingguan dengan kategori warna (`<40`, `40–59`, `60–79`, `80–100`), penghitung partisipasi, dan **WordCloud** dari refleksi terbuka siswa.
  - **Formulir Survei Siswa**: pengisian kuesioner harian (8 indikator termasuk stres dan dukungan teman/guru) serta mingguan (termasuk beban belajar, rasa aman, tidur, kehadiran, dan pertanyaan terbuka).
  - **Manajemen Akun &amp; Kelas**: pengelolaan akun admin/guru/siswa, impor massal melalui templat CSV, reset kata sandi, dan pemindahan kelas massal.
  - **Catatan Konseling &amp; Ekspor**: pencatatan tindak lanjut wali kelas per siswa serta ekspor skor SHI ke Google Spreadsheet (opsional).

</details>

<details>
  <summary>Tech stack</summary>

  | Layer | Technology | Purpose |
  | --- | --- | --- |
  | Frontend | Next.js 16, React, TypeScript, Tailwind CSS 4, Radix UI | Antarmuka survei, dashboard analitik, dan manajemen akun |
  | Visualization | Recharts 3, D3 / `react-d3-cloud`, Syncfusion HeatMap, `react-gauge-component` | Grafik batang/tren, heatmap skor harian, gauge SHI, dan WordCloud |
  | Backend | Python 3.12, Flask 3.1, Flask-SQLAlchemy, Flask-Migrate, Gunicorn | REST API `/api/*`, agregasi analitik, dan RBAC |
  | Database | PostgreSQL | Penyimpanan akun, kelas, rekaman survei harian/mingguan, dan catatan |
  | Security &amp; Mail | Flask-Bcrypt, Flask-CORS, Flask-Mail | Hashing kata sandi, cookie sesi `HttpOnly`, dan reset sandi via SMTP |
  | Optional Integration | `gspread`, `google-auth` | Ekspor data SHI ke Google Sheets bila kredensial dikonfigurasi |
  | Deployment | Docker, Docker Compose | Containerisasi backend dan frontend pada jaringan `caddy_net` |

</details>

<details>
  <summary>Quick start (prerequisites &amp; installation)</summary>

  Prasyarat:
  - Python 3.12 dan `pip` atau `uv`
  - Node.js `>= 20` dan npm
  - PostgreSQL

  Langkah menjalankan backend (Flask di `http://127.0.0.1:8000`):

  ```bash
  git clone https://github.com/amdqeis/indeksBahagia.git
  cd indeksBahagia/backend

  python3 -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt
  ```

  Buat file `backend/.env` berisi `DATABASE_URL`, `SECRET_KEY`, dan `FRONTEND_URL`, lalu inisialisasi database dan jalankan server:

  ```bash
  flask --app wsgi db upgrade
  flask --app wsgi init-db
  flask --app wsgi run --host 127.0.0.1 --port 8000
  ```

  Catatan: perintah `init-db` membuat kelas bawaan, pengaturan survei aktif, dan akun awal administrator. Untuk server produksi gunakan `gunicorn -w 4 -b 0.0.0.0:8000 wsgi:app`.

  Langkah menjalankan frontend (Next.js di `http://127.0.0.1:3000`):

  ```bash
  cd ../frontend
  npm install --legacy-peer-deps
  NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 npm run dev
  ```

  Catatan: nilai `NEXT_PUBLIC_API_URL` diisi tanpa akhiran `/api`. Flag `--legacy-peer-deps` diperlukan karena constraint peer `react` pada paket `react-d3-cloud`.

</details>

<details>
  <summary>Repository structure &amp; architecture overview</summary>

  ```text
  .
  ├── backend/
  │   ├── app/
  │   │   ├── api/                 # auth, form, table, analytical, user, admin/*
  │   │   ├── constants/           # Daftar kelas tetap (FIXED_CLASS_LIST)
  │   │   ├── models/              # User, SchoolClass, RecordSiswaHarian/Mingguan, Note, SystemSetting
  │   │   ├── services/            # Ekspor Google Sheets opsional
  │   │   ├── __init__.py          # App factory &amp; CLI init-db
  │   │   └── rbac.py              # Pembantu otorisasi peran
  │   ├── migrations/              # Skema migrasi Flask-Migrate / Alembic
  │   ├── config.py                # Konfigurasi database, sesi, SMTP, dan CORS
  │   ├── requirements.txt         # Dependensi Python backend
  │   └── wsgi.py                  # Entrypoint WSGI Gunicorn
  ├── docs/                        # Aset preview aplikasi
  ├── frontend/
  │   ├── app/                     # dashboard, survey, survey-control, data-siswa, admin/*
  │   ├── components/              # Navbar, gauge, chart, heatmap, wordcloud, form
  │   ├── hooks/                   # Context autentikasi (use-auth)
  │   ├── lib/                     # Helper fetch REST API (api.ts)
  │   └── public/                  # Logo Sekolah Arrafi dan aset statis
  └── docker-compose.yml           # Konfigurasi Compose backend &amp; frontend
  ```

  Alur arsitektur sistem:

  ```text
  [Browser: Next.js 16 + Recharts + HeatMap + WordCloud]
                         |
                         v  /api/* (cookie session HttpOnly + credentials: include)
               [Flask Backend (wsgi.py)]
                 |-- Kalkulasi skor SHI, alert, tren, dan ekspor
                         |                         |
                         v                         v
                   [PostgreSQL]        [Google Sheets (opsional)]
  (users, school_classes, daily/weekly records,
   notes, system_settings)
  ```

</details>

<div align="center">
  <h2>• preview •</h2>
</div>

| Dashboard Analitik, Alert &amp; Heatmap | Kontrol Survei, Gauge SHI &amp; WordCloud |
| :---: | :---: |
| <img src="docs/demo-dashboard-analitik.gif" alt="Preview Dashboard Analitik Indeks Bahagia" /> | <img src="docs/demo-survei-manajemen.gif" alt="Preview Kontrol Survei dan WordCloud Indeks Bahagia" /> |

<div align="center">
  <h2>• api, authentication &amp; configuration •</h2>
</div>

<details>
  <summary>Authentication &amp; role-based access</summary>

  - Endpoint `POST /api/login` memverifikasi kata sandi dengan `Flask-Bcrypt` dan menyimpan `user_id`, `email`, `role`, serta `kelas` pada cookie sesi `HttpOnly` berdurasi 24 jam.
  - Peran yang didukung adalah `admin` (akses seluruh kelas dan manajemen akun), `guru` (dibatasi pada kelas yang ditugaskan), dan `user` / siswa (mengisi survei harian dan mingguan).
  - Permintaan lintas origin dari frontend dibatasi pada `FRONTEND_URL` dengan `credentials: "include"`.

</details>

<details>
  <summary>API endpoints &amp; examples</summary>

  | Method | Endpoint | Description |
  | --- | --- | --- |
  | `POST` | `/api/login`, `/api/logout` | Autentikasi sesi pengguna dan logout |
  | `GET` | `/api/check-auth`, `/api/access-classes` | Validasi sesi aktif dan daftar kelas yang dapat diakses |
  | `POST/PUT` | `/api/forgot-password`, `/api/reset-password` | Alur lupa dan reset kata sandi melalui email |
  | `POST` | `/api/submit-form-harian`, `/api/submit-form-mingguan` | Simpan jawaban survei harian dan mingguan beserta skor SHI |
  | `GET/POST` | `/api/status-survey`, `/api/counter-submit` | Status buka/tutup survei dan jumlah responden hari ini |
  | `POST` | `/api/shi-overall`, `/api/word-cloud`, `/api/heatmap` | Agregasi gauge SHI, frekuensi kata, dan heatmap harian per kelas |
  | `POST` | `/api/get-alerts`, `/api/get-top-low-tren`, `/api/get-barchart` | Kartu peringatan, tren siswa, dan grafik batang per kelas |
  | `GET` | `/api/siswa`, `/api/siswa/dashboard/<id>`, `/api/tren/overall/*` | Daftar siswa, profil riwayat individu, dan tren keseluruhan |
  | `POST` | `/api/notes`, `/api/export-shi-spreadsheet` | Tambah catatan wali kelas dan ekspor Google Spreadsheet |
  | `GET/POST/PUT/DELETE` | `/api/admin/accounts`, `/api/admin/accounts/import-csv`, `/api/admin/classes/move` | Manajemen akun, impor CSV massal, dan pindah kelas |

  Contoh `POST /api/login`:

  ```json
  {
    "email": "admin@arrafi.local",
    "password": "your-password"
  }
  ```

  Contoh `POST /api/heatmap`:

  ```json
  {
    "kelas": "Semua Kelas",
    "start_date": "2026-12-01",
    "end_date": "2026-12-27",
    "page": 1,
    "limit": 20
  }
  ```

</details>

<details>
  <summary>Environment variables</summary>

  Variabel berikut mengacu pada [backend/config.py](backend/config.py), `backend/app/services/google_sheets_export.py`, dan `frontend/lib/api.ts`.

  | Variable | Scope | Required | Description |
  | --- | --- | --- | --- |
  | `DATABASE_URL` | Backend | Yes | DSN koneksi PostgreSQL |
  | `SECRET_KEY` | Backend | Yes | Kunci penandatanganan sesi Flask |
  | `FRONTEND_URL` | Backend | Yes | Origin frontend untuk CORS dan tautan reset kata sandi |
  | `MAIL_USERNAME`, `MAIL_PASSWORD` | Backend | No | Kredensial Gmail SMTP untuk email pemulihan kata sandi |
  | `GOOGLE_SERVICE_ACCOUNT_JSON` / `GOOGLE_SERVICE_ACCOUNT_FILE` | Backend | No | Kredensial layanan Google Sheets untuk fitur ekspor spreadsheet |
  | `GOOGLE_SHEET_ID_SHI_EXPORT`, `GOOGLE_SHEET_EXPORT_MODE`, `GOOGLE_SHEET_TAB_SHI_EXPORT`, `GOOGLE_SHEET_ADMIN_TAB` | Backend | No | Target spreadsheet, mode, dan nama tab ekspor SHI |
  | `NEXT_PUBLIC_API_URL` | Frontend | Yes | URL dasar backend Flask tanpa akhiran `/api` |

</details>

<div align="center">
  <h2>• testing, ci &amp; deployment •</h2>
</div>

<details>
  <summary>Verification &amp; deployment</summary>

  Pemeriksaan build frontend lokal:

  ```bash
  cd frontend
  NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 npm run build
  ```

  Repositori ini belum menyertakan suite pengujian otomatis maupun workflow CI. Deployment container dikonfigurasi melalui [docker-compose.yml](docker-compose.yml) pada jaringan eksternal `caddy_net` dengan `backend/.env` dan `frontend/.env.local`.

</details>

<div align="center">
  <h2>• versioning, contributing &amp; license •</h2>
</div>

<details>
  <summary>Versioning &amp; changelog</summary>

  Proyek ini mengikuti **Semantic Versioning** (`MAJOR.MINOR.PATCH`) dengan rilis resmi dicatat di GitHub Releases.

  | Version | Summary |
  | --- | --- |
  | `v1.0.0` | Rilis perdana indeksBahagia (Survey Arrafi) dengan survei harian/mingguan, dashboard analitik SHI, heatmap, WordCloud, manajemen akun CSV, dan dukungan ekspor Google Sheets |

</details>

<details>
  <summary>Contributing &amp; code of conduct</summary>

  1. **Fork** repositori `amdqeis/indeksBahagia` dan buat **feature branch** dari `master`.
  2. Siapkan PostgreSQL lokal, `backend/.env`, dan pasang dependensi frontend dengan `npm install --legacy-peer-deps`.
  3. Jalankan `npm run build` di `frontend/` sebelum membuka Pull Request.
  4. Gunakan gaya **Conventional Commits** (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).
  5. Buka **Pull Request** lengkap dengan nomor isu terkait dan tangkapan layar bila mengubah antarmuka.

  **Code of Conduct**: jaga diskusi teknis tetap profesional dan saling menghargai. Jangan mengunggah data siswa asli, file `.env`, atau kredensial akun layanan Google ke repositori publik.

</details>

<details>
  <summary>License</summary>

  Proyek ini dilisensikan di bawah [MIT License](LICENSE).

</details>
