from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import VendibleViewSet

router = DefaultRouter()
router.register(r"vendibles", VendibleViewSet)

urlpatterns = router.urls
