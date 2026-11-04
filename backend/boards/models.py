from django.db import models
from django.conf import settings


class Vendible(models.Model):
    class VendibleType(models.TextChoices):
        KEYBOARDS = "KY", "Keyboards"
        GAMING_EQUIPMENT = "Gaming Equipment"
        RETRO_TECH = "RT", "Retro Tech"
        AV_GEAR = "AV", "Audio-Video Gear"

    title = models.CharField(max_length=100)
    description = models.CharField(max_length=300)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    category = models.CharField(VendibleType.choices)
    lister = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="vendibles"
    )

    def __str__(self):
        return self.title
