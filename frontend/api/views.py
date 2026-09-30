from urllib.parse import urlsplit

from django.http import HttpResponseRedirect

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .catalog import CatalogUnavailable, get_catalog
from .serializers import RegisterSerializer

DOWNLOAD_HOSTS = {
    "github.com",
    "objects.githubusercontent.com",
    "release-assets.githubusercontent.com",
    "downloads.python.org",
    "python.org",
    "www.python.org",
}
PLATFORM_ALIASES = {
    "windows": "windows",
    "mac": "mac",
    "macos": "mac",
    "linux": "linux",
}


def _is_verified_download_url(value: object) -> bool:
    if not isinstance(value, str):
        return False
    try:
        parsed_url = urlsplit(value)
        return (
            parsed_url.scheme == "https"
            and parsed_url.hostname in DOWNLOAD_HOSTS
            and parsed_url.port in (None, 443)
            and parsed_url.username is None
            and parsed_url.password is None
            and not parsed_url.fragment
            and not any(
                ord(character) <= 32 or ord(character) == 127 for character in value
            )
        )
    except ValueError:
        return False


def _catalog_or_error():
    try:
        return get_catalog(), None
    except CatalogUnavailable:
        return None, Response(
            {"detail": "The catalog is temporarily unavailable."},
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )


@api_view(["POST"])
@permission_classes([AllowAny])
def register_view(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response(
            {
                "message": "User registered successfully",
                "username": user.username,
                "email": user.email,
            },
            status=status.HTTP_201_CREATED,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([AllowAny])
def tools_list(_request):
    catalog, error = _catalog_or_error()
    if error is not None:
        return error
    for tool in catalog["tools"]:
        for platform_info in tool["platforms"].values():
            if not isinstance(platform_info, dict):
                continue
            download_url = platform_info.get("download_url")
            if download_url is not None and not _is_verified_download_url(
                download_url
            ):
                return Response(
                    {"detail": "The catalog contains an untrusted download URL."},
                    status=status.HTTP_502_BAD_GATEWAY,
                )
    return Response(catalog)


@api_view(["GET"])
@permission_classes([AllowAny])
def download_redirect(_request, tool_id: str):
    catalog, error = _catalog_or_error()
    if error is not None:
        return error

    platform = PLATFORM_ALIASES.get(_request.query_params.get("os", "").lower())
    if platform is None:
        return Response(
            {"detail": "Use os=windows, os=mac, or os=linux."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    tool = next((entry for entry in catalog["tools"] if entry["id"] == tool_id), None)
    if tool is None:
        return Response({"detail": "Tool not found."}, status=status.HTTP_404_NOT_FOUND)

    platform_info = tool["platforms"].get(platform)
    download_url = (
        platform_info.get("download_url")
        if isinstance(platform_info, dict)
        else None
    )
    if not isinstance(download_url, str):
        return Response(
            {"detail": "No verified direct download is available for this platform."},
            status=status.HTTP_404_NOT_FOUND,
        )

    if not _is_verified_download_url(download_url):
        return Response(
            {"detail": "The catalog contains an untrusted download URL."},
            status=status.HTTP_502_BAD_GATEWAY,
        )

    return HttpResponseRedirect(download_url, status=302)
