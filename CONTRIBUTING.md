# Contributing to DevStore

Thank you for your interest in contributing to **DevStore**! Community contributions help keep the catalog accurate, cross-platform, and developer-friendly.

## How to Contribute

1. **Fork the repository** on GitHub.
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/<your-username>/DevStore.git
   cd DevStore
   ```
3. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
   Use clear prefixes such as `feat/`, `fix/`, `docs/`, or `chore/`.
4. **Make your changes** and verify them locally:
   - **Backend**:
     ```bash
     cd backend
     python manage.py test
     ```
   - **Frontend**:
     ```bash
     cd frontend
     npm run lint
     npm run build
     ```
5. **Commit your changes** using [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat: add Rust toolchain metadata for Linux arm64`
   - `fix: handle missing platform alias in download redirect`
   - `docs: update local PostgreSQL setup instructions`
6. **Push to your fork** and open a **Pull Request** against `main` with a clear description of what changed and why.

## Security & Hygiene Rules

- Never commit `.env` files, API keys, OAuth secrets, database dumps, or `venv/` / `node_modules/` directories.
- Ensure any newly added download URLs point only to official, HTTPS-verified upstream hosts.
- Keep PRs focused and well-scoped so they are easy to review.
