# DevStore

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Django](https://img.shields.io/badge/Django-5-092E20?logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**DevStore** is an open-source, cross-platform developer resource hub for discovering, filtering, and downloading curated SDKs, programming languages, runtimes, and CLI toolchains—built with **Next.js 16**, **TypeScript**, and **Django 5**.

---

## Key Features

- **Cross-Platform Catalog**: Browse curated toolchains and installers tailored for **Windows**, **macOS**, and **Linux**.
- **Verified Toolchains & Hosts**: Download redirects are validated against an allowlist of official upstream hosts (GitHub Releases, `python.org`, `nodejs.org`, `typescriptlang.org`, `npmjs.com`).
- **Fast Search & Filtering**: Instant search dock, category tabs, and version-level cards powered by a clean REST API.
- **Versioned Releases**: Track multiple versions and platform-specific download targets per tool.
- **Modern UI & Theming**: Built with Tailwind CSS v4, shadcn/ui primitives, light/dark theme switching, and smooth motion transitions.

---

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript 5
- **Styling & UI**: Tailwind CSS v4, shadcn/ui, Lucide icons, Motion

### Backend
- **Framework**: Django 5 & Django REST Framework (DRF)
- **Database**: PostgreSQL (production) / SQLite (local development)
- **Storage & Auth Integrations**: Cloudflare R2, Google OAuth, Supabase (configurable via environment variables)

---

## Quick Start / Local Setup

### Prerequisites
- **Node.js** 20+ and `npm`
- **Python** 3.11+ and `pip`
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/crypton-oss/DevStore.git
cd DevStore
```

### 2. Configure Environment Variables

Copy the template file and adjust values as needed for your local setup:

```bash
cp .env.example backend/.env
```

> **Note:** Local development works out of the box with SQLite and default `DJANGO_DEBUG=true` settings. Never commit `.env` files with real credentials.

### 3. Backend Setup (Django 5)

```bash
cd backend
python -m venv venv

# Windows (PowerShell)
.\venv\Scripts\Activate.ps1
# macOS / Linux
source venv/bin/activate

pip install -r ../frontend/requirements.txt
python manage.py migrate
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000` (e.g., `/api/tools/`).

### 4. Frontend Setup (Next.js 16)

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```text
DevStore/
├── backend/                # Django 5 + DRF API & catalog management
│   ├── api/                # Tools catalog models, serializers, views, tests
│   ├── core/               # Django settings, root URLs, WSGI/ASGI
│   ├── users/              # User & authentication endpoints
│   └── manage.py
├── frontend/               # Next.js 16 + TypeScript + Tailwind CSS v4 app
│   ├── app/                # App Router pages & layouts
│   ├── components/         # UI components & shadcn/ui primitives
│   └── package.json
├── .env.example            # Environment variable template
├── CONTRIBUTING.md         # Contribution guidelines
└── LICENSE                 # MIT License
```

---

## Contributing

Contributions are welcome! Whether it is adding new verified developer tools, improving UI accessibility, or fixing backend edge cases, please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a Pull Request.

---

## License

This project is licensed under the [MIT License](LICENSE) — Copyright (c) 2026 Ozodbek Usmonqulov (`crypton-oss`).
