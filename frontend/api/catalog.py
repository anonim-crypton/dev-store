import json
import logging
from pathlib import Path
from threading import RLock
from typing import Any

from django.conf import settings

logger = logging.getLogger(__name__)
_lock = RLock()
_signature: tuple[int, int, int, int] | None = None
_catalog: dict[str, Any] | None = None


class CatalogUnavailable(Exception):
    """Raised when the scanner's published catalog cannot be used."""


def _validate_catalog(data: Any) -> dict[str, Any]:
    if not isinstance(data, dict) or data.get("schema_version") != 1:
        raise CatalogUnavailable("Catalog has an unsupported schema.")
    tools = data.get("tools")
    if not isinstance(tools, list):
        raise CatalogUnavailable("Catalog is missing its tools list.")
    for tool in tools:
        if not isinstance(tool, dict) or not isinstance(tool.get("id"), str):
            raise CatalogUnavailable("Catalog contains an invalid tool record.")
        platforms = tool.get("platforms")
        if not isinstance(platforms, dict):
            raise CatalogUnavailable("Catalog contains an invalid platform map.")
    return data


def get_catalog() -> dict[str, Any]:
    global _catalog, _signature

    path = Path(settings.DEVSTORE_CATALOG_FILE)
    with _lock:
        try:
            stat = path.stat()
        except OSError as exc:
            raise CatalogUnavailable("The catalog file is not available.") from exc

        signature = (stat.st_mtime_ns, stat.st_ctime_ns, stat.st_size, stat.st_ino)
        if _catalog is not None and signature == _signature:
            return _catalog

        try:
            with path.open("r", encoding="utf-8") as catalog_file:
                catalog = _validate_catalog(json.load(catalog_file))
        except (OSError, json.JSONDecodeError, CatalogUnavailable) as exc:
            logger.error("Could not load DevStore catalog from %s: %s", path, exc)
            raise CatalogUnavailable("The catalog file is invalid or unreadable.") from exc

        _catalog = catalog
        _signature = signature
        return catalog
