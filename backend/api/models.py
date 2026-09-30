from django.db import models


class Tool(models.Model):
    class Category(models.TextChoices):
        LANGUAGE = "language", "Programming language"
        SOFTWARE = "software", "Software"
        SYSTEM = "system", "Operating system"

    id = models.SlugField(primary_key=True, max_length=100)
    name = models.CharField(max_length=160)
    category = models.CharField(max_length=20, choices=Category.choices)
    version = models.CharField(max_length=40, blank=True)
    icon = models.CharField(max_length=200, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("name",)

    def __str__(self) -> str:
        return f"{self.name} {self.version}".strip()


class ToolPlatform(models.Model):
    class OperatingSystem(models.TextChoices):
        WINDOWS = "windows", "Windows"
        MACOS = "mac", "macOS"
        LINUX = "linux", "Linux"

    tool = models.ForeignKey(
        Tool, related_name="platforms", on_delete=models.CASCADE
    )
    operating_system = models.CharField(
        max_length=10, choices=OperatingSystem.choices
    )
    direct_download_url = models.URLField(max_length=2048, blank=True)
    cli_command = models.CharField(max_length=500, blank=True)

    class Meta:
        ordering = ("operating_system",)
        constraints = [
            models.UniqueConstraint(
                fields=("tool", "operating_system"),
                name="unique_tool_operating_system",
            )
        ]

    def __str__(self) -> str:
        return f"{self.tool_id} for {self.operating_system}"
