
from django.contrib import admin
from django.urls import include, path

admin.site.site_header = "DevStore administration"
admin.site.site_title = "DevStore admin"
admin.site.index_title = "Catalog management"

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/users/', include('users.urls')),
]
