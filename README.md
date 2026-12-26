# Indeks Bahagia (Survey Arrafi)

Full-stack web platform for monitoring school happiness index surveys at Sekolah Arrafi.

## Features

- Authentication and role-based access control (RBAC)
- Survey form submission
- Data table management
- Analytics dashboard and word cloud visualization
- Admin management for user accounts and classes

## Tech Stack

- **Frontend**: Next.js, TypeScript, Tailwind CSS, Radix UI, WordCloud
- **Backend**: Python, Flask, SQLAlchemy, Flask-Migrate (Alembic), Flask-Mail, Flask-Bcrypt, Gunicorn
- **Database**: PostgreSQL
- **Deployment**: Docker Compose (with external `caddy_net` network)

## Environment Variables

Configure these files before running:

- `backend/.env`:
  - `DATABASE_URL`
  - `SECRET_KEY`
  - `MAIL_USERNAME`
  - `MAIL_PASSWORD`
  - `FRONTEND_URL`
- `frontend/.env.local`: frontend runtime/API environment variables.

## Setup and Run

### Local Development

Backend:

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
gunicorn -w 4 -b 0.0.0.0:8000 wsgi:app
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

### Docker Compose

Ensure the external Docker network `caddy_net` exists, then run:

```bash
docker compose up --build
```
