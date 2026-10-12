from django.urls import path

from .views import VendibleDetailView, VendibleListView

urlpatterns = [
    path("", VendibleListView.as_view(), name="board_list"),
    path("<int:pk>/", VendibleDetailView.as_view(), name="board_detail"),
]
