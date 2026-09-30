# DevStore Python API

This Django REST API currently publishes the Python catalog only. It reads the
atomically written `api/data.json` snapshot instead of querying PostgreSQL for
catalog requests. A download redirect is returned only when a direct HTTPS
installer URL is configured for the selected platform; missing links return
`404` rather than a fabricated URL.

## Run locally

From the repository root:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 127.0.0.1:8010
```

Endpoints:

- `GET /api/tools/`
- `GET /api/download/python/?os=windows|mac|linux`
- Django administration: `http://127.0.0.1:8010/admin/`

The admin lets staff manage tools and their per-platform download URLs and CLI
commands. Sign in with the superuser created by `createsuperuser`.

PostgreSQL is selected when `POSTGRES_DB` is set; provide `POSTGRES_USER`,
`POSTGRES_PASSWORD`, `POSTGRES_HOST`, and optionally `POSTGRES_PORT`. Without
`POSTGRES_DB`, local development uses SQLite. `CORS_ALLOWED_ORIGINS` is a
comma-separated allowlist and defaults to the local Next.js origins. Set
`DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`, and `DJANGO_DEBUG=false` for
production.

## Build the C++20 scanner

Install CMake, libcurl, and `nlohmann_json` so CMake can find both libraries,
then run these commands from the repository root:

```powershell
cmake -S cpp_engine -B build\python-scanner
cmake --build build\python-scanner --config Release
.\build\python-scanner\Release\devstore-python-scanner.exe
```

The scanner checks the CPython GitHub release and Homebrew's official Python
formula in parallel, then atomically replaces `api/data.json`. Run Django and
the scanner with the same `DEVSTORE_CATALOG_FILE` value when using a custom
snapshot path.

## Configure Python installer links

To try verified installer URLs without building the scanner, edit
`api/data.json` and set the platform `download_url` fields, keeping the
existing `cli_command` values:

```json
{
  "windows": {
    "download_url": "https://www.python.org/your-direct-installer.exe"
  },
  "mac": {
    "download_url": "https://www.python.org/your-direct-installer.pkg"
  },
  "linux": {
    "download_url": "https://downloads.python.org/your-direct-installer.tar.xz"
  }
}
```

Use direct HTTPS file URLs, not release or download landing pages. The API
accepts only `python.org`, `downloads.python.org`, or GitHub's official release
asset hosts. After saving, Django detects the new snapshot and the frontend
enables **Download** for platforms with a configured link. The button uses
Django's validated redirect endpoint.

Alternatively, set the link environment variables in the same PowerShell
session before running the C++ scanner:

```powershell
$env:DEVSTORE_PYTHON_WINDOWS_URL = "https://www.python.org/..."
$env:DEVSTORE_PYTHON_MACOS_URL = "https://www.python.org/..."
$env:DEVSTORE_PYTHON_LINUX_URL = "https://downloads.python.org/..."
.\build\python-scanner\Release\devstore-python-scanner.exe
```
