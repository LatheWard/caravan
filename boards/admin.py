from django.contrib import admin
from .models import Vendible


class VendibleAdmin(admin.ModelAdmin):
    list_display = ("title", "description", "price")


admin.site.register(Vendible, VendibleAdmin)
