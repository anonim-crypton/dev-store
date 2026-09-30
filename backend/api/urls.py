from django.urls import path

from . import views

app_name = "api"

urlpatterns = [
    path("tools/", views.tools_list, name="tools-list"),
    path("download/<slug:tool_id>/", views.download_redirect, name="download"),
    path("auth/register/", views.register_view, name="register"),
]
