from django.contrib import admin

from .models import Tool, ToolPlatform


class ToolPlatformInline(admin.TabularInline):
    model = ToolPlatform
    extra = 1
    fields = ("operating_system", "direct_download_url", "cli_command")


@admin.register(Tool)
class ToolAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "category", "version", "updated_at")
    list_filter = ("category",)
    search_fields = ("id", "name")
    readonly_fields = ("updated_at",)
    inlines = (ToolPlatformInline,)
    list_per_page = 50


@admin.register(ToolPlatform)
class ToolPlatformAdmin(admin.ModelAdmin):
    list_display = ("tool", "operating_system", "direct_download_url")
    list_filter = ("operating_system",)
    search_fields = ("tool__id", "tool__name", "cli_command")
    list_select_related = ("tool",)
    list_per_page = 50
