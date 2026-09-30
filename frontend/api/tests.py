import json
import tempfile
from pathlib import Path

from django.contrib.auth import get_user_model
from django.test import SimpleTestCase, TestCase, override_settings
from django.urls import reverse
from rest_framework.test import APIClient

from . import catalog


class CatalogApiTests(SimpleTestCase):
    def setUp(self):
        catalog._catalog = None
        catalog._signature = None
        self.temp_dir = tempfile.TemporaryDirectory()
        self.catalog_path = Path(self.temp_dir.name) / "catalog.json"
        self.catalog_path.write_text(
            json.dumps(
                {
                    "schema_version": 1,
                    "generated_at": "2026-09-27T00:00:00Z",
                    "tools": [
                        {
                            "id": "python",
                            "name": "Python",
                            "category": "language",
                            "version": "3.14.0",
                            "icon": "python",
                            "platforms": {
                                "windows": {
                                    "download_url": (
                                        "https://github.com/python/cpython/"
                                        "releases/download/v3.14.0/python.exe"
                                    ),
                                    "cli_command": "winget install --id Python.Python.3 -e",
                                },
                                "mac": {
                                    "download_url": None,
                                    "cli_command": "brew install python",
                                },
                                "linux": {
                                    "download_url": None,
                                    "cli_command": "sudo apt-get install python3",
                                },
                            },
                        }
                    ],
                }
            ),
            encoding="utf-8",
        )
        self.settings_override = override_settings(
            DEVSTORE_CATALOG_FILE=self.catalog_path
        )
        self.settings_override.enable()
        self.client = APIClient()

    def tearDown(self):
        self.settings_override.disable()
        self.temp_dir.cleanup()
        catalog._catalog = None
        catalog._signature = None

    def test_tools_returns_python_and_platform_commands(self):
        response = self.client.get("/api/tools/")

        self.assertEqual(response.status_code, 200)
        python = response.data["tools"][0]
        self.assertEqual(python["id"], "python")
        self.assertEqual(
            python["platforms"]["windows"]["cli_command"],
            "winget install --id Python.Python.3 -e",
        )

    def test_download_redirects_to_verified_https_release_asset(self):
        response = self.client.get("/api/download/python/?os=windows")

        self.assertEqual(response.status_code, 302)
        self.assertEqual(
            response["Location"],
            "https://github.com/python/cpython/releases/download/v3.14.0/python.exe",
        )

    def test_download_redirects_to_configured_macos_and_linux_assets(self):
        data = json.loads(self.catalog_path.read_text(encoding="utf-8"))
        data["tools"][0]["platforms"]["mac"]["download_url"] = (
            "https://downloads.python.org/test-assets/python-macos.pkg"
        )
        data["tools"][0]["platforms"]["linux"]["download_url"] = (
            "https://downloads.python.org/test-assets/python-linux.tar.xz"
        )
        self.catalog_path.write_text(json.dumps(data), encoding="utf-8")
        catalog._catalog = None
        catalog._signature = None

        for platform, url in (
            ("macos", "https://downloads.python.org/test-assets/python-macos.pkg"),
            ("linux", "https://downloads.python.org/test-assets/python-linux.tar.xz"),
        ):
            with self.subTest(platform=platform):
                response = self.client.get(
                    f"/api/download/python/?os={platform}"
                )
                self.assertEqual(response.status_code, 302)
                self.assertEqual(response["Location"], url)

    def test_download_rejects_unsupported_platform(self):
        response = self.client.get("/api/download/python/?os=plan9")
        self.assertEqual(response.status_code, 400)

    def test_download_does_not_redirect_when_no_asset_is_available(self):
        response = self.client.get("/api/download/python/?os=linux")
        self.assertEqual(response.status_code, 404)

    def test_download_rejects_untrusted_hosts(self):
        data = json.loads(self.catalog_path.read_text(encoding="utf-8"))
        data["tools"][0]["platforms"]["windows"]["download_url"] = (
            "https://attacker.example/file.exe"
        )
        self.catalog_path.write_text(json.dumps(data), encoding="utf-8")
        catalog._catalog = None
        catalog._signature = None

        response = self.client.get("/api/download/python/?os=windows")
        self.assertEqual(response.status_code, 502)

    def test_tools_does_not_expose_untrusted_urls(self):
        data = json.loads(self.catalog_path.read_text(encoding="utf-8"))
        data["tools"][0]["platforms"]["windows"]["download_url"] = (
            "https://github.com:444/python/cpython/file.exe"
        )
        self.catalog_path.write_text(json.dumps(data), encoding="utf-8")
        catalog._catalog = None
        catalog._signature = None

        response = self.client.get("/api/tools/")
        self.assertEqual(response.status_code, 502)

    @override_settings(DEVSTORE_CATALOG_FILE=Path("missing-devstore-catalog.json"))
    def test_missing_catalog_is_reported_as_unavailable(self):
        response = self.client.get("/api/tools/")
        self.assertEqual(response.status_code, 503)


class DjangoAdminTests(TestCase):
    def test_admin_index_requires_authentication(self):
        response = self.client.get(reverse("admin:index"))
        self.assertRedirects(
            response,
            f"{reverse('admin:login')}?next={reverse('admin:index')}",
        )

    def test_staff_can_manage_tools_with_platform_inline(self):
        user_model = get_user_model()
        admin_user = user_model.objects.create_superuser(
            username="devstore-admin",
            email="admin@example.com",
            password="test-password",
        )
        self.client.force_login(admin_user)

        response = self.client.get(reverse("admin:api_tool_changelist"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Tools")

        add_response = self.client.get(reverse("admin:api_tool_add"))
        self.assertEqual(add_response.status_code, 200)
        self.assertContains(add_response, "operating_system")
